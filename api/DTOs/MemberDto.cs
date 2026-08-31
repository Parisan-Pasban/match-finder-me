namespace api.DTOs
{
    public record MemberDto(
        String Email,
        string UserName,
        int Age,
        string Gender,
        string City,
        string Country
        
    );
}