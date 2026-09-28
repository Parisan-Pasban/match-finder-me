using api.Controllers.Helper;
using api.DTOs;
using api.InterFaces;
using api.Models;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers;

public class MemberController(IMemberRepository memberRepository) : BaseApiController
{
    [HttpGet("get-all")]
    public async Task<ActionResult<List<MemberDto>>> GetAll(CancellationToken cancellationToken)
    {
        List<AppUser>? appUsers = await memberRepository.GetAllAsync(cancellationToken);

        if (appUsers is null)
        {
            return NoContent();
        }

        List<MemberDto> MemberDtos = [];

        foreach (AppUser user in appUsers)
        {
            MemberDto userDto = new MemberDto(
             Email: user.Email,
                UserName: user.UserName,
                Age: user.Age,
                Gender: user.Gender,
                City: user.City,
                Country: user.Country
            );

            MemberDtos.Add(userDto);
        }

        return MemberDtos;
    }

    [HttpGet("get-by-username/{userInput}")]
    public async Task<ActionResult<MemberDto>> GetByUserName(string userInput, CancellationToken cancellationToken)
    {
        MemberDto? MemberDto = await memberRepository.GetByUserNameAsync(userInput, cancellationToken);

        if (MemberDto is null)
        {
            return NotFound("User not found!");
        }

        return MemberDto;
    }
}