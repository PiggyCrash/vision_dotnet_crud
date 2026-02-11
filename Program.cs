using Microsoft.OpenApi.Models;
using Microsoft.EntityFrameworkCore;
using VisionApi.Data;
using VisionApi.Repositories;
using VisionApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Employee CRUD API", Version = "v1" });
});

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        builder =>
        {
            builder.AllowAnyOrigin()
                   .AllowAnyMethod()
                   .AllowAnyHeader();
        });
});

var app = builder.Build();

app.UseCors("AllowAll");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseDefaultFiles();

app.MapGet("/", () => Results.Redirect("/index.html"));

app.UseAuthorization();
app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<AppDbContext>();
    
context.Database.EnsureCreated();

    if (!context.Employees.Any())
    {
        context.Employees.AddRange(
            new Employee { Name = "Alice Johnson", Position = "Project Manager", Email = "alice@example.com", CardNumber = "EMP-00001" },
            new Employee { Name = "Bob Smith", Position = "Software Engineer", Email = "bob@example.com", CardNumber = "EMP-00002" },
            new Employee { Name = "Charlie Davis", Position = "UI Designer", Email = "charlie@example.com", CardNumber = "EMP-00003" }
        );
        context.SaveChanges();
    }
}

app.Run();
