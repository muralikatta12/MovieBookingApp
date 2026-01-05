using Backend.Models;
using Backend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Backend.Services;
namespace Backend.Controllers;











[Route("api/v1.0/moviebooking")]
[ApiController]
public class MoviesController : ControllerBase
{


    private readonly IMovieService _movieService;
    public MoviesController(IMovieService movieservice)
    {
        _movieService =  movieservice;
    }

    [HttpGet("all")]
    public async Task<IActionResult>GetAllMovies()
    {
        var movies  = await _movieService.GetAllMoviesAsync();
        return Ok(movies);
    }

    [HttpGet("movies/search/{movieName}")]
    public async Task<IActionResult>SearchMovie(string movieName)
    {
        var movies =  await _movieService.SearchMoviesAsync(movieName);
        return Ok(movies);
    }

    [HttpPost("movies/add")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult>AddMovie([FromBody] Movie movie)
    {
        var added  =  await _movieService.AddMovieAsync(movie);
        return Ok(added);
    }

[HttpDelete("movies/delete/{movieName}/{theatreName}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteMovie(string movieName, string theatreName)
    {
        await _movieService.DeleteMovieAsync(movieName, theatreName);
        return Ok(new { message = "Movie deleted successfully" });
    }

[HttpPut("movies/update/{movieName}/{theatreName}")]
[Authorize(Roles = "Admin")]
public async Task<IActionResult> UpdateStatus(string movieName,string theatreName)
    {
        await _movieService.UpdateMovieStatusAsync( movieName, theatreName);
        return Ok(new {message = "Status updated successfully"});
    }


[HttpPut("movies/manualstatus")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ManualStatus([FromBody] ManualStatusDto dto)
    {
        await _movieService.ManuallyUpdateStatusAsync(dto.MovieName, dto.TheatreName, dto.NewStatus);
        return Ok(new { message = "Status manually updated" });
    }



}