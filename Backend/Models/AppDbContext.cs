
using Microsoft.EntityFrameworkCore;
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
            new Movie { MovieName= "Movie1", TheatreName="Theatre1",TotalTickets=100 ,AvailableTickets=100},
            new Movie { MovieName= "Movie2", TheatreName="Theatre2",TotalTickets=150 ,AvailableTickets=150},
            new Movie { MovieName= "Movie3", TheatreName="Theatre3",TotalTickets=100 ,AvailableTickets=100},
            new Movie { MovieName= "Movie4", TheatreName="Theatre4",TotalTickets=150 ,AvailableTickets=150}
        ); 

        
        
    }

}