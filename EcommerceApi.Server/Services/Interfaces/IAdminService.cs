using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Responses;

namespace EcommerceApi.Server.Services.Interfaces
{
    public interface IAdminService
    {
        Task<ApiResponse<List<UserResponse>>> GetUsersAsync();
        Task<ApiResponse<DashboardStatsResponse>> GetStatsAsync();
    }
}