namespace api.DTOs
{
    public record LoginDto(
        string Email,
        string Password
    )
    {
        public string UserName { get; internal set; }
    }

}