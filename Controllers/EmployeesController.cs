using Microsoft.AspNetCore.Mvc;
using VisionApi.DTOs;
using VisionApi.Models;
using VisionApi.Repositories;

namespace VisionApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
    private readonly IEmployeeRepository _repository;

    public EmployeesController(IEmployeeRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EmployeeDto>>> GetEmployees()
    {
        var employees = await _repository.GetAllAsync();
        var dtos = employees.Select(e => new EmployeeDto(e.Id, e.Name, e.Position, e.Email, e.CardNumber));
        return Ok(dtos);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EmployeeDto>> GetEmployee(int id)
    {
        var employee = await _repository.GetByIdAsync(id);
        if (employee == null) return NotFound();
        
        return Ok(new EmployeeDto(employee.Id, employee.Name, employee.Position, employee.Email, employee.CardNumber));
    }

    [HttpPost]
    public async Task<ActionResult<ApiResponse<EmployeeDto>>> CreateEmployee(CreateEmployeeDto dto)
    {
        var random = new Random();
        var cardNumber = "EMP-" + random.Next(10000, 99999);
        
        var employee = new Employee
        {
            Name = dto.Name,
            Position = dto.Position,
            Email = dto.Email,
            CardNumber = cardNumber
        };

        await _repository.CreateAsync(employee);

        var resultDto = new EmployeeDto(employee.Id, employee.Name, employee.Position, employee.Email, employee.CardNumber);
        return Ok(new ApiResponse<EmployeeDto>("insert success", resultDto));
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<ApiResponse<EmployeeDto>>> UpdateEmployee(int id, UpdateEmployeeDto dto)
    {
        var employee = await _repository.GetByIdAsync(id);
        if (employee == null) return NotFound();

        employee.Name = dto.Name;
        employee.Position = dto.Position;
        employee.Email = dto.Email;

        await _repository.UpdateAsync(employee);
        
        var resultDto = new EmployeeDto(employee.Id, employee.Name, employee.Position, employee.Email, employee.CardNumber);
        return Ok(new ApiResponse<EmployeeDto>("update success", resultDto));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult<ApiResponse<object>>> DeleteEmployee(int id)
    {
        var employee = await _repository.GetByIdAsync(id);
        if (employee == null) return NotFound();

        await _repository.DeleteAsync(id);
        return Ok(new ApiResponse<object>("remove success", null!));
    }
}
