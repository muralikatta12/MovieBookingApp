using Backend.Models;
using Backend.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers;

[Route("api/v1.0/moviebooking")]
[ApiController]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketService;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public TicketsController(ITicketService ticketService, IHttpContextAccessor httpContextAccessor)
    {
        _ticketService = ticketService;
        _httpContextAccessor = httpContextAccessor;
    }

    private string GetCurrentUserLoginId()
    {
        return _httpContextAccessor.HttpContext?.User?.FindFirst(System.Security.Claims.ClaimTypes.Name)?.Value ?? "";
    }

    // POST /api/v1.0/moviebooking/{movieName}/add
    [HttpPost("{movieName}/add")]
    [Authorize] // Any logged-in user
    public async Task<IActionResult> BookTicket(string movieName, [FromBody] BookTicketDto dto)
    {
        dto.MovieName = movieName;
        var userLoginId = GetCurrentUserLoginId();

        var result = await _ticketService.BookTicketAsync(new Ticket
        {
            MovieName = dto.MovieName,
            TheatreName = dto.TheatreName,
            NumberOfTickets = dto.NumberOfTickets,
            SeatNumbers = dto.SeatNumbers
        }, userLoginId);

        if (result.Contains("success"))
            return Ok(new { message = result });
        else
            return BadRequest(new { message = result });
    }

    // GET /api/v1.0/moviebooking/mytickets
    [HttpGet("mytickets")]
    [Authorize]
    public async Task<IActionResult> GetMyTickets()
    {
        var userLoginId = GetCurrentUserLoginId();
        var tickets = await _ticketService.GetTicketsByUserAsync(userLoginId);
        return Ok(tickets);
    }
}

