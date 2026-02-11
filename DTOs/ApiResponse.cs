namespace VisionApi.DTOs;

public record ApiResponse<T>(
    string Message,
    T Data
);
