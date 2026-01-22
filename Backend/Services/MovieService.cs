using Backend.Models;
using Backend.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Backend.Services;

public class MovieService : IMovieService
{
    
    private readonly AppDbContext _context;

    public MovieService(AppDbContext context)
    {
        _context =  context;
    }

    public  async Task<List<Movie>> GetAllMoviesAsync()
    {
        return await _context.Movies.ToListAsync();
    }

    public async Task<List<Movie>> SearchMoviesAsync(string movieName)
    {
        return await _context.Movies.Where(m=> m.MovieName.Contains(movieName,System.StringComparison.OrdinalIgnoreCase)).ToListAsync();
    }

    public async Task<List<Movie>> SearchMoviesAdvancedAsync(string? movieName, string? theatreName, string? status)
    {
        var query = _context.Movies.AsQueryable();

        if (!string.IsNullOrWhiteSpace(movieName))
        {
            query = query.Where(m => m.MovieName.Contains(movieName, System.StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(theatreName))
        {
            query = query.Where(m => m.TheatreName.Contains(theatreName, System.StringComparison.OrdinalIgnoreCase));
        }

        if (!string.IsNullOrWhiteSpace(status))
        {
            query = query.Where(m => m.Status.Contains(status, System.StringComparison.OrdinalIgnoreCase));
        }

        return await query.ToListAsync();
    }

    public async Task<Movie>AddMovieAsync(Movie movie)
    {
        movie.AvailableTickets =  movie.TotalTickets;
        movie.Status = "AVAILABLE";
        _context.Movies.Add(movie);
        await _context.SaveChangesAsync();
        return movie;
    }

    public async Task  DeleteMovieAsync(string movieName, string  theatreName)
    {
        var movie =  await _context.Movies.FirstOrDefaultAsync(m=> m.MovieName  == movieName && m.TheatreName == theatreName);

        if(movie !=null)
        {
            _context.Movies.Remove(movie);
            await _context.SaveChangesAsync();
        }
    }

    public async Task UpdateMovieStatusAsync(string movieName, string theatreName)
    {

        var movie  =  await _context.Movies.FirstOrDefaultAsync(m => m.MovieName == movieName && m.TheatreName == theatreName);

        if(movie == null) return;

        var  booked = await _context.Tickets.Where(t => t.MovieName == movieName && t.TheatreName == theatreName).SumAsync(t => t.NumberOfTickets) ;


        movie.AvailableTickets =  movie.TotalTickets - booked;

        if(movie.AvailableTickets == 0)
        
            movie.Status  = "SOLD OUT";
        else if (movie.AvailableTickets <= movie.TotalTickets/2)
            movie.Status = "Book ASAP";

        else 
             movie.Status  = "AVAILABLE";
        
        await _context.SaveChangesAsync();
    }

    public async Task ManuallyUpdateStatusAsync(string movieName, string theatreName, string newStatus)
    {
        var movie = await _context.Movies.FirstOrDefaultAsync(m => m.MovieName == movieName  && m.TheatreName == theatreName);

        if(movie != null && (newStatus == "SOLD OUT" || newStatus == "BOOK ASAP" || newStatus == "AVAILABLE" || newStatus == "NO AVAILABLE"))
        {
           movie.Status = newStatus;
           await _context.SaveChangesAsync();

       }

    }

    public async Task<Movie?> SearchMovieByNameAndTheatreAsync(string movieName, string theatreName)
    {
        var movie = await _context.Movies.FirstOrDefaultAsync(m => m.MovieName == movieName && m.TheatreName == theatreName);
        return movie;
    }
}