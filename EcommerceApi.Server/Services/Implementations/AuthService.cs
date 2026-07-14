using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Helpers;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using EcommerceApi.Server.Services.Interfaces;
using EcommerceApi.Server.Authentication;

namespace EcommerceApi.Server.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;
        private readonly JwtTokenGenerator _jwtTokenGenerator;

        public AuthService(
            IUserRepository userRepository,
            JwtTokenGenerator jwtTokenGenerator)
        {
            _userRepository = userRepository;
            _jwtTokenGenerator = jwtTokenGenerator;
        }

        public async Task<ApiResponse<AuthResponse>> RegisterAsync(RegisterRequest request)
        {
            var existingUser = await _userRepository.GetByEmailAsync(request.Email);

            if (existingUser != null)
                return ApiResponse<AuthResponse>.Fail("Email already registered");

            var user = new User
            {
                Name = request.Name,
                Email = request.Email,
                PasswordHash = PasswordHelper.HashPassword(request.Password),
                Role = "User"
            };

            await _userRepository.CreateUserAsync(user);

            var savedUser = await _userRepository.GetByEmailAsync(user.Email);

            var token = _jwtTokenGenerator.GenerateToken(savedUser!);

            var response = new AuthResponse
            {
                Id = savedUser!.Id,
                Name = savedUser.Name,
                Email = savedUser.Email,
                Role = savedUser.Role,
                Token = token
            };

            return ApiResponse<AuthResponse>.Ok(response, "Registration successful");
        }

        public async Task<ApiResponse<AuthResponse>> LoginAsync(LoginRequest request)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email);

            if (user == null)
                return ApiResponse<AuthResponse>.Fail("Invalid email or password");

            bool isPasswordValid = PasswordHelper.VerifyPassword(
                request.Password,
                user.PasswordHash
            );

            if (!isPasswordValid)
                return ApiResponse<AuthResponse>.Fail("Invalid email or password");

            var token = _jwtTokenGenerator.GenerateToken(user);

            var response = new AuthResponse
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role,
                Token = token
            };

            return ApiResponse<AuthResponse>.Ok(response, "Login successful");
        }
        public async Task<ApiResponse<string>> ForgotPasswordAsync(
    ForgotPasswordRequest request)
{
    var user = await _userRepository.GetByEmailAsync(request.Email);

    if (user == null)
        return ApiResponse<string>.Fail("Email not found");

    string token = Guid.NewGuid().ToString();

    DateTime expiry = DateTime.Now.AddMinutes(15);

    await _userRepository.UpdateResetTokenAsync(
        request.Email,
        token,
        expiry
    );

    return ApiResponse<string>.Ok(
        token,
        "Reset token generated successfully"
    );
}
public async Task<ApiResponse<string>> ResetPasswordAsync(
    ResetPasswordRequest request)
{
    var user = await _userRepository.GetByResetTokenAsync(
        request.Email,
        request.Token
    );

    if (user == null)
        return ApiResponse<string>.Fail("Invalid reset token");

    if (user.ResetTokenExpiry < DateTime.Now)
        return ApiResponse<string>.Fail("Reset token expired");

    string newPasswordHash =
        PasswordHelper.HashPassword(request.NewPassword);

    await _userRepository.UpdatePasswordAsync(
        user.Id,
        newPasswordHash
    );

    return ApiResponse<string>.Ok(
        "",
        "Password reset successfully"
    );
}
    }
}