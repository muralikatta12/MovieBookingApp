
using Backend.Models;
namespace Backend.Services.Interfaces;
public interface IAuthService
{
    string GenerateToken(User user);
    string HashPassword(string password);
    bool ValidatePassword(string password, string hashedPassword);
}