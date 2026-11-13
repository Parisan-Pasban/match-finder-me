using api.Extensions;
using api.Interfaces;
using api.InterFaces;
using api.Repositories;
using api.Repositorys;
using api.Settings;
using Microsoft.Extensions.Options;
using MongoDB.Driver;

var builder = WebApplication.CreateBuilder(args);
// Add services to the container.

builder.Services.AddApplicationService(builder.Configuration);

builder.Services.AddRepositoryService();

builder.Services.AddControllers();

var app = builder.Build();

// Configure the HTTP request pipeline.

app.UseHttpsRedirection();

app.UseCors();

app.UseAuthorization();

app.MapControllers();

app.Run();