using api.Controllers.Helper;
using api.DTOs;
using api.Interfaces;
using api.Models;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace api.Controllers;
public class AccountController(IAccountRepository accountRepository) : BaseApiController
{
    [HttpPost("register")]
    public async Task<ActionResult<LoggedInDto>> RegisterUser(AppUser userInput, CancellationToken cancellationToken)
    {
        if (userInput.Password != userInput.ConfirmPassword)
        {
            return BadRequest("Your passwords do not match!");
        }

        LoggedInDto? loggedInDto = await accountRepository.RegisterUserAsync(
            userInput, cancellationToken);

        if (loggedInDto is null)
        {
            return BadRequest("This email is already exist!");
        }

        return loggedInDto;
    }


    [HttpPost("login")]
    public async Task<ActionResult<LoggedInDto?>> Login(LoginDto userInput, CancellationToken cancellationToken)
    {
        LoggedInDto? loggedInDto = await accountRepository.LoginAsync(userInput, cancellationToken);

        if (loggedInDto is null)
        {
            return Unauthorized("UserName or Password is wrong");
        }

        return loggedInDto;
    }

    [HttpDelete("delete-by-id/{userId}")]
    public async Task<ActionResult<DeleteResult>> DeleteUserById(string userId, CancellationToken cancellationToken)
    {
        DeleteResult? result = await accountRepository.DeleteUserByIdAsync(userId, cancellationToken);

        if (result is null)
        {
            return NotFound("User not found");
        }

        return result;
    }
}