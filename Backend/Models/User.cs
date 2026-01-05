
using System.ComponentModel.DataAnnotations;
using Microsoft.Net.Http.Headers;

namespace Backend.Models;
public class User
{
    
    [Key]
    public int Id {get; set;}
    [Required]

    public string FirstName {get;set;} = string.Empty;

    [Required]
    public string LastName{get;set;} = string.Empty; 

    [Required,EmailAddress]
    public string Email{get;set;} = string.Empty;

    [Required]
    public string LoginId{get;set;} = string.Empty;

    [Required]
    public string Password{get;set;} = string.Empty;

    [Required]
    public string ContactNumber{get;set;} = string.Empty;
    public string Role {get;set;} = "User";


}