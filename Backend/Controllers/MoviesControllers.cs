using Backend.Models;
using Backend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Backend.Services;
using Microsoft.Extensions.Logging;

namespace Backend.Controllers;

[Route("api/v1.0/moviebooking")]
[ApiController]
public class MoviesController : ControllerBase
{
    private readonly IMovieService _movieService;
    private readonly ILogger<MoviesController> _logger;

    public MoviesController(IMovieService movieservice, ILogger<MoviesController> logger)
    {
        _movieService = movieservice;
        _logger = logger;
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAllMovies()
    {
        try
        {
            _logger.LogInformation("GetAllMovies called");
            var movies = await _movieService.GetAllMoviesAsync();
            _logger.LogInformation($"Retrieved {movies.Count} movies");
            return Ok(movies);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting all movies");
            return StatusCode(500, new { message = "Internal server error", error = ex.Message });
        }
    }

    [HttpGet("movies/search")]
    public async Task<IActionResult> SearchMovies(
        [FromQuery] string? movieName = null,
        [FromQuery] string? theatreName = null,
        [FromQuery] string? status = null)
    {
        try
        {
            _logger.LogInformation($"SearchMovies called with filters - movieName: {movieName}, theatreName: {theatreName}, status: {status}");
            var movies = await _movieService.SearchMoviesAdvancedAsync(movieName, theatreName, status);
            _logger.LogInformation($"Search returned {movies.Count} movies");
            return Ok(movies);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error searching movies");
            return StatusCode(500, new { message = "Error searching movies", error = ex.Message });
        }
    }

    [HttpGet("movies/search/{movieName}")]
    public async Task<IActionResult> SearchMovie(string movieName)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(movieName))
            {
                _logger.LogWarning("SearchMovie called with empty movieName");
                return BadRequest(new { message = "Movie name cannot be empty" });
            }

            _logger.LogInformation($"SearchMovie called with: {movieName}");
            var movies = await _movieService.SearchMoviesAsync(movieName);
            _logger.LogInformation($"Search returned {movies.Count} movies for: {movieName}");
            return Ok(movies);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Error searching movies with name: {movieName}");
            return StatusCode(500, new { message = "Error searching movies", error = ex.Message });
        }
    }

    [HttpGet("movies/search-advanced")]
    public async Task<IActionResult> SearchMoviesAdvanced([FromQuery] string? movieName, [FromQuery] string? theatreName, [FromQuery] string? status)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(movieName) && string.IsNullOrWhiteSpace(theatreName) && string.IsNullOrWhiteSpace(status))
            {
                _logger.LogWarning("SearchMoviesAdvanced called with no search parameters");
                return BadRequest(new { message = "At least one search parameter is required" });
            }

            _logger.LogInformation($"SearchMoviesAdvanced called with - movieName: {movieName}, theatreName: {theatreName}, status: {status}");
            var movies = await _movieService.SearchMoviesAdvancedAsync(movieName, theatreName, status);
            _logger.LogInformation($"Advanced search returned {movies.Count} movies");
            return Ok(movies);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in advanced movie search");
            return StatusCode(500, new { message = "Error searching movies", error = ex.Message });
        }
    }

    [HttpPost("movies/add")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> AddMovie([FromBody] Movie movie)
    {
        try
        {
            if (movie == null || string.IsNullOrWhiteSpace(movie.MovieName) || string.IsNullOrWhiteSpace(movie.TheatreName))
            {
                _logger.LogWarning("AddMovie called with invalid movie data");
                return BadRequest(new { message = "Movie name and theatre name are required" });
            }

            _logger.LogInformation($"AddMovie called for: {movie.MovieName} @ {movie.TheatreName}");
            var added = await _movieService.AddMovieAsync(movie);
            _logger.LogInformation($"Movie added successfully: {added.MovieName}");
            return Ok(added);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error adding movie");
            return StatusCode(500, new { message = "Error adding movie", error = ex.Message });
        }
    }

    [HttpDelete("movies/delete/{movieName}/{theatreName}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteMovie(string movieName, string theatreName)
    {
        try
        {
            _logger.LogInformation($"DeleteMovie called for: {movieName} @ {theatreName}");
            await _movieService.DeleteMovieAsync(movieName, theatreName);
            _logger.LogInformation($"Movie deleted successfully: {movieName}");
            return Ok(new { message = "Movie deleted successfully" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Error deleting movie: {movieName}");
            return StatusCode(500, new { message = "Error deleting movie", error = ex.Message });
        }
    }

    [HttpPut("movies/update/{movieName}/{theatreName}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(string movieName, string theatreName)
    {
        try
        {
            _logger.LogInformation($"UpdateStatus called for: {movieName} @ {theatreName}");
            await _movieService.UpdateMovieStatusAsync(movieName, theatreName);
            _logger.LogInformation($"Status updated for: {movieName}");
            return Ok(new { message = "Status updated successfully" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Error updating status for: {movieName}");
            return StatusCode(500, new { message = "Error updating status", error = ex.Message });
        }
    }

    [HttpPut("movies/manualstatus")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ManualStatus([FromBody] ManualStatusDto dto)
    {
        try
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.MovieName) || string.IsNullOrWhiteSpace(dto.NewStatus))
            {
                _logger.LogWarning("ManualStatus called with invalid data");
                return BadRequest(new { message = "Invalid status update data" });
            }

            _logger.LogInformation($"ManualStatus called for: {dto.MovieName} with status: {dto.NewStatus}");
            await _movieService.ManuallyUpdateStatusAsync(dto.MovieName, dto.TheatreName, dto.NewStatus);
            _logger.LogInformation($"Manual status updated for: {dto.MovieName}");
            return Ok(new { message = "Status manually updated" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating manual status");
            return StatusCode(500, new { message = "Error updating status", error = ex.Message });
        }
    }
}
