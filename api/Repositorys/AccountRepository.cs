using api.DTOs;
using api.Interfaces;
using api.Models;
using api.Settings;
using MongoDB.Driver;

namespace api.Repositories;

public class AccountRepository : IAccountRepository
{
    #region Db and Token Settings
    private readonly IMongoCollection<AppUser> _collection;

    // constructor - dependency injections
    public AccountRepository(IMongoClient client, IMongoDbSettings dbSettings)
    {
        var dbName = client.GetDatabase(dbSettings.DatabaseName);
        _collection = dbName.GetCollection<AppUser>("users");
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

        // DTO
        LoggedInDto loggedInDto = new LoggedInDto(
            UserName: userInput.UserName,
            Age: userInput.Age
        );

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

        LoggedInDto loggedRes = new LoggedInDto(
            UserName: appUser.UserName,
            Age: appUser.Age
        );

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