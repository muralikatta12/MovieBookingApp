using Backend.Models;

namespace Backend.Services.Interfaces;


public interface ITicketService
{
    Task<string>BookTicketAsync(Ticket ticket, string userLoginId);
    Task<List<Ticket>>GetTicketsByUserAsync(string userLoginId);
}