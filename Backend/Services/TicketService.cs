

using Backend.Models;
using Backend.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
namespace Backend.Services;
public class TicketService : ITicketService
{
    private readonly AppDbContext _context;
    private readonly IMovieService _movieService;

    public TicketService(AppDbContext context, IMovieService movieService)
    {
        _context = context;
        _movieService   = movieService;
    }

    public async Task<string> BookTicketAsync(Ticket ticket, string userLoginId)
    {
        var movie =  await _context.Movies.FirstOrDefaultAsync(m => m.MovieName == ticket.MovieName && m.TheatreName == ticket.TheatreName);

        if(movie == null)
        {
            return "Movie not found";
        }

        if(movie.AvailableTickets < ticket.NumberOfTickets)
        {
            return "Not enough tickets available";
        }

        if(movie.Status == "SOLD OUT")
        {
            return "Movie is sold out";
        }

        ticket.UserLoginId =  userLoginId;
        _context.Tickets.Add(ticket);


        movie.AvailableTickets  -= ticket.NumberOfTickets;

        if(movie.AvailableTickets == 0)
        {
            movie.Status = "SOLD OUT";

        }
        else if (movie.AvailableTickets <= movie.TotalTickets/2)
        {
            movie.Status = "BOOK ASAP";
        }
        else
        {
            movie.Status = "AVAILABLE";
        }

        await _context.SaveChangesAsync();
        return "Ticket booked successfully";
    }

    public async Task<List<Ticket>> GetTicketsByUserAsync(string userLoginId)
    {
        return await _context.Tickets
            .Where(t=>t.UserLoginId == userLoginId).ToListAsync();
    }


}