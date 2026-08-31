using api.DTOs;
using api.Models;

namespace api.InterFaces;

public interface IMemberRepository
{
    public Task<List<AppUser>?> GetAllAsync(CancellationToken cancellationToken);

    public Task<MemberDto?> GetByUserNameAsync(string userInput, CancellationToken cancellationToken);
}