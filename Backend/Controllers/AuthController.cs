

using Backend.Models;
using Backend.Services;
using Backend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace Backend.Controllers;


[Route("api/v1.0/moviebooking")]
[ApiController]

public class AuthController : ControllerBase
{
    
    private readonly AppDbContext _context;

    private readonly IAuthService _authService;

    public AuthController(AppDbContext context, IAuthService authService)
    {
        _context = context;
        _authService =  authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto )
    {
        if(dto.Password != dto.ConfirmPassword)
        {
            return BadRequest("Passwords do not match");
        }

        if(await _context.Users.AnyAsync(u => u.LoginId == dto.LoginId))
        return BadRequest("LoginId already exists");


        if(await _context.Users.AnyAsync(u=> u.Email == dto.Email))
            return BadRequest("Email already exists");

        var user  = new User
        {
            FirstName =  dto.FirstName,
            LastName =  dto.LastName,
            Email =  dto.Email,
            LoginId = dto.LoginId,
            Password =  _authService.HashPassword(dto.Password),
            ContactNumber =  dto.ContactNumber,
            Role  =  "User"
        };
        _context.Users.Add(user);

        await   _context.SaveChangesAsync();

        return Ok(new {message =  "Registration successful"});
    }
    


    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody]LoginDto dto)
    {
        
        var user  =  await _context.Users.FirstOrDefaultAsync(u=> u.LoginId == dto.LoginId);

        if(user == null  || !_authService.ValidatePassword(dto.Password,user.Password))
        {
            return BadRequest("Invalid LoginIs or Password");
        }

        var token = _authService.GenerateToken(user);


        return Ok(new
        {
            message = "Login successful",
            token = token,
            role = user.Role,
            loginId = user.LoginId,
            firstName = user.FirstName
        });

    }

    [HttpGet("{loginId}/forgot")]
    public IActionResult ForgotPassword(string loginId)
    {
        return Ok(new {message = $"password reset link sent to the registered email for {loginId}"});
    }




}