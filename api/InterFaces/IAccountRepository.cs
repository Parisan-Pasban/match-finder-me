using api.DTOs;
using api.Models;
using MongoDB.Driver;

namespace api.Interfaces;

public interface IAccountRepository
{
    public Task<LoggedInDto?> RegisterUserAsync(AppUser userInput, CancellationToken cancellationToken);

    public Task<LoggedInDto?> LoginAsync(LoginDto userInput, CancellationToken cancellationToken);

    public Task<DeleteResult?> DeleteUserByIdAsync(string userId, CancellationToken cancellationToken);
}