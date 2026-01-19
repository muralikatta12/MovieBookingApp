using Backend.Models;
using Backend.Services;
using Backend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Backend.Controllers;

[Route("api/v1.0/moviebooking")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IAuthService _authService;
    private readonly ILogger<AuthController> _logger;

    public AuthController(AppDbContext context, IAuthService authService, ILogger<AuthController> logger)
    {
        _context = context;
        _authService = authService;
        _logger = logger;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto)
    {
        try
        {
            _logger.LogInformation($"Register called for LoginId: {dto.LoginId}");

            if (dto.Password != dto.ConfirmPassword)
            {
                _logger.LogWarning($"Password mismatch during registration for: {dto.LoginId}");
                return BadRequest(new { message = "Passwords do not match" });
            }

            if (await _context.Users.AnyAsync(u => u.LoginId == dto.LoginId))
            {
                _logger.LogWarning($"LoginId already exists: {dto.LoginId}");
                return BadRequest(new { message = "LoginId already exists" });
            }

            if (await _context.Users.AnyAsync(u => u.Email == dto.Email))
            {
                _logger.LogWarning($"Email already exists: {dto.Email}");
                return BadRequest(new { message = "Email already exists" });
            }

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                LoginId = dto.LoginId,
                Password = _authService.HashPassword(dto.Password),
                ContactNumber = dto.ContactNumber,
                Role = "User"
            };
            _context.Users.Add(user);

            await _context.SaveChangesAsync();

            _logger.LogInformation($"User registered successfully: {dto.LoginId}");
            return Ok(new { message = "Registration successful" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error during registration");
            return StatusCode(500, new { message = "Registration failed", error = ex.Message });
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        try
        {
            _logger.LogInformation($"Login attempt for LoginId: {dto.LoginId}");

            var user = await _context.Users.FirstOrDefaultAsync(u => u.LoginId == dto.LoginId);

            if (user == null || !_authService.ValidatePassword(dto.Password, user.Password))
            {
                _logger.LogWarning($"Invalid login attempt for LoginId: {dto.LoginId}");
                return BadRequest(new { message = "Invalid LoginId or Password" });
            }

            var token = _authService.GenerateToken(user);

            _logger.LogInformation($"Login successful for: {dto.LoginId}");
            return Ok(new
            {
                message = "Login successful",
                token = token,
                role = user.Role,
                loginId = user.LoginId,
                firstName = user.FirstName
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Error during login for: {dto.LoginId}");
            return StatusCode(500, new { message = "Login failed", error = ex.Message });
        }
    }

    [HttpGet("{loginId}/forgot")]
    public IActionResult ForgotPassword(string loginId)
    {
        try
        {
            _logger.LogInformation($"ForgotPassword called for LoginId: {loginId}");
            return Ok(new { message = $"Password reset link sent to the registered email for {loginId}" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, $"Error during forgot password for: {loginId}");
            return StatusCode(500, new { message = "Failed to process forgot password request", error = ex.Message });
        }
    }
}