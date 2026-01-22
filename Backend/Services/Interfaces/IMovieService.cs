

using Backend.Models;

namespace Backend.Services.Interfaces; 

public interface IMovieService
{
    Task<List<Movie>>GetAllMoviesAsync();

    Task<List<Movie>>SearchMoviesAsync(string movieName);

    Task<List<Movie>>SearchMoviesAdvancedAsync(string? movieName, string? theatreName, string? status);

    Task<Movie>AddMovieAsync(Movie movie);
    Task DeleteMovieAsync(string movieName, string theatreName);
    Task UpdateMovieStatusAsync(string movieName, string theatreName);

    Task ManuallyUpdateStatusAsync(string movieName,string theatreName,string newStatus);

    Task<Movie?> SearchMovieByNameAndTheatreAsync(string movieName, string theatreName);
}