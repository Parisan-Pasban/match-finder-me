using api.DTOs;
using api.InterFaces;
using api.Models;
using api.Settings;
using MongoDB.Driver;

namespace api.Repositorys;

public class UserRepository : IUserRepository
{
    #region Db and Token Settings<
    private readonly IMongoCollection<AppUser> _collection;

    // constructor - dependency injections
    public UserRepository(IMongoClient client, IMongoDbSettings dbSettings)
    {
        var dbName = client.GetDatabase(dbSettings.DatabaseName);
        _collection = dbName.GetCollection<AppUser>("users");
    }

    public IMongoCollection<AppUser> Collection => _collection;
    #endregion

    public async Task<MemberDto?> UpdateUserByIdAsync(string userId, AppUser userInput, CancellationToken cancellationToken)
    {
        AppUser user = await Collection.Find(doc => doc.Id == userId).FirstOrDefaultAsync(cancellationToken);

        if (user is null)
        {
            return null;
        }

        if (user.Email == userInput.Email)
        {
            return null;
        }

        UpdateDefinition<AppUser> updatedDef = Builders<AppUser>.Update.Set(doc => doc.Email, userInput.Email);

        UpdateResult updateResult = await Collection.UpdateOneAsync(doc => doc.Id == userId, updatedDef, null, cancellationToken);

        AppUser updatedUser = await Collection.Find(user => user.Id == userId).FirstOrDefaultAsync(cancellationToken);

        if (updatedUser is null)
        {
            return null;
        }

        MemberDto memberDto = new(
            Email: updatedUser.Email,
            UserName: updatedUser.UserName,
            Age: updatedUser.Age,
            Gender: updatedUser.Gender,
            City: updatedUser.City,
            Country: updatedUser.Country
        );

        return memberDto;
    }
}