using System.ComponentModel.DataAnnotations;
using System;

namespace Backend.Models;

public  class Ticket
{
    [Key]
    public int TicketId {get; set;}

    [Required]
    public string MovieName {get;set;} = string.Empty;

    [Required]
    public string TheatreName {get;set;} = string.Empty;

    [Required]
    public int NumberOfTickets {get;set;}

    [Required]
    public string SeatNumbers {get;set;} = string.Empty;
    [Required]
    public string UserLoginId {get;set;} = string.Empty;

    // Date and time when the ticket was booked
    public DateTime DateBooked { get; set; } = DateTime.UtcNow;
}