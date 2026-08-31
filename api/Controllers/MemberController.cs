using api.Controllers.Helper;
using api.DTOs;
using api.InterFaces;
using api.Models;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers;

public class MemberController(IMemberRepository memberRepository) : BaseApiController
{
    [HttpGet("get-all")]
    public async Task<ActionResult<List<LoggedInDto>>> GetAll(CancellationToken cancellationToken)
    {
        List<AppUser>? appUsers = await memberRepository.GetAllAsync(cancellationToken);

        if (appUsers is null)
        {
            return NoContent();
        }

        List<LoggedInDto> loggedInDtos = [];

        foreach (AppUser user in appUsers)
        {
            LoggedInDto userDto = new LoggedInDto(
                UserName: user.UserName,
                Age: user.Age
            );

            loggedInDtos.Add(userDto);
        }

        return loggedInDtos;
    }

    [HttpGet("get-by-username/{userInput}")]
    public async Task<ActionResult<MemberDto>> GetByUserName(string userInput, CancellationToken cancellationToken)
    {
        MemberDto? memberDto = await memberRepository.GetByUserNameAsync(userInput, cancellationToken);

        if (memberDto is null)
        {
            return NotFound("User not found!");
        }

        return memberDto;
    }
}