namespace Backend.Models;

public class Movie
{
    public string MovieName {get;set;} = string.Empty;
    public string TheatreName {get;set;} = string.Empty;

    public int TotalTickets {get;set;}

    public int AvailableTickets {get;set;}

    // Status values: "AVAILABLE", "BOOK ASAP", "SOLD OUT"
    public string Status {get;set;} = "AVAILABLE";
}