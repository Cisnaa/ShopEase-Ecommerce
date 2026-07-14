using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Common;

namespace EcommerceApi.Server.Services.Interfaces
{
    public interface IAuthService
    {
        Task<ApiResponse<AuthResponse>> RegisterAsync(RegisterRequest request);
        Task<ApiResponse<AuthResponse>> LoginAsync(LoginRequest request);
        Task<ApiResponse<string>> ForgotPasswordAsync(
    ForgotPasswordRequest request);

Task<ApiResponse<string>> ResetPasswordAsync(
    ResetPasswordRequest request);
    }
}