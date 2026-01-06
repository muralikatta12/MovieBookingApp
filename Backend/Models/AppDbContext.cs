
using Microsoft.EntityFrameworkCore;
// using BCrypt.Net;
// using System;
namespace Backend.Models;

public class AppDbContext:DbContext
{
    public DbSet<User> Users {get;set;} 
    public DbSet<Movie> Movies {get;set;}
    public DbSet<Ticket> Tickets {get;set;}
    
    public AppDbContext(DbContextOptions<AppDbContext>options):base(options){}

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Movie>()
        .HasKey(m=>new {m.MovieName,m.TheatreName});


        modelBuilder.Entity<Ticket>()
            .HasOne<Movie>()
            .WithMany()
            .HasForeignKey(t=>new{t.MovieName,t.TheatreName})
            .OnDelete(DeleteBehavior.Cascade);
            //cascade delete tickets when a movie is deleted

        modelBuilder.Entity<Ticket>()
            .HasIndex(t=>t.UserLoginId);

        modelBuilder.Entity<Ticket>().HasIndex(t=>t.UserLoginId);

        modelBuilder.Entity<User>().HasIndex(u=> u.LoginId).IsUnique();

        modelBuilder.Entity<User>().HasIndex(u=> u.Email).IsUnique();

        modelBuilder.Entity<Movie>().HasData(     
            new Movie { MovieName= "Movie1", TheatreName="Theatre1",TotalTickets=100 ,AvailableTickets=100, Status = "AVAILABLE"},
            new Movie { MovieName= "Movie2", TheatreName="Theatre2",TotalTickets=150 ,AvailableTickets=150, Status = "AVAILABLE"},
            new Movie { MovieName= "Movie3", TheatreName="Theatre3",TotalTickets=100 ,AvailableTickets=100, Status = "AVAILABLE"},
            new Movie { MovieName= "Movie4", TheatreName="Theatre4",TotalTickets=150 ,AvailableTickets=150, Status = "AVAILABLE"}
        ); 

        // Seed a deterministic admin user (development only)
        modelBuilder.Entity<User>().HasData(
            new User
            {
                Id = 1,
                FirstName = "Admin",
                LastName = "User",
                Email = "admin@movieapp.local",
                LoginId = "admin",
                // Deterministic bcrypt hash for 'Admin@123' so migrations are stable
                Password = "$2a$11$LHvv7H1gO991Tf28KMfkxeHnEaClhNGpLiUL1.gDmTgMR1t.d9BTu",
                ContactNumber = "0000000000",
                Role = "Admin"
            }
        );
        
    }

}