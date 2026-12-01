using api.DTOs;
using api.Interfaces;
using api.InterFaces;
using api.Models;
using api.Settings;
using MongoDB.Driver;

namespace api.Repositories;

public class AccountRepository : IAccountRepository
{
    #region dependency injections
    private readonly IMongoCollection<AppUser> _collection;
    private readonly ITokenService _tokenService;

    // constructor - dependency injections
    public AccountRepository(IMongoClient client, IMongoDbSettings dbSettings, ITokenService tokenService)
    {
        var dbName = client.GetDatabase(dbSettings.DatabaseName);
        _collection = dbName.GetCollection<AppUser>("users");
        _tokenService = tokenService;
    }
    #endregion


    public async Task<LoggedInDto?> RegisterUserAsync(AppUser userInput, CancellationToken cancellationToken)
    {
        AppUser appUser = await _collection.Find(doc =>
            doc.Email == userInput.Email).FirstOrDefaultAsync(cancellationToken);

        if (appUser is not null)
        {
            return null;
        }

        await _collection.InsertOneAsync(userInput, null, cancellationToken);

        string token = _tokenService.CreateToken(userInput);

        LoggedInDto loggedInDto = Mappers.ConvertAppUserToLoggedInDto(userInput, token);

        return loggedInDto;
    }

    public async Task<LoggedInDto?> LoginAsync(LoginDto userInput, CancellationToken cancellationToken)
    {
        AppUser appUser = await _collection.Find(doc =>
                  doc.UserName == userInput.UserName && doc.Password == userInput.Password).FirstOrDefaultAsync(cancellationToken);

        if (appUser is null)
        {
            return null;
        }

        string token = _tokenService.CreateToken(appUser);

        LoggedInDto loggedRes = Mappers.ConvertAppUserToLoggedInDto(appUser, token);

        return loggedRes;
    }

    public async Task<DeleteResult?> DeleteUserByIdAsync(string userId, CancellationToken cancellationToken)
    {
        AppUser user = await _collection.Find(doc => doc.Id == userId).FirstOrDefaultAsync(cancellationToken);

        if (user is null)
        {
            return null;
        }

        return await _collection.DeleteOneAsync(doc => doc.Id == userId, cancellationToken);
    }
}