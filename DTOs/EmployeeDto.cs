namespace VisionApi.DTOs;

public record EmployeeDto(
    int Id,
    string Name,
    string Position,
    string Email,
    string CardNumber
);

public record CreateEmployeeDto(
    string Name,
    string Position,
    string Email
);

public record UpdateEmployeeDto(
    string Name,
    string Position,
    string Email
);
