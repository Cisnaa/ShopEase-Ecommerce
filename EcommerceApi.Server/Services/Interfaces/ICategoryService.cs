using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;

namespace EcommerceApi.Server.Services.Interfaces
{
    public interface ICategoryService
    {
        Task<ApiResponse<List<CategoryResponse>>> GetAllAsync();
        Task<ApiResponse<CategoryResponse>> GetByIdAsync(int id);
        Task<ApiResponse<string>> CreateAsync(CategoryRequest request);
        Task<ApiResponse<string>> UpdateAsync(int id, CategoryRequest request);
        Task<ApiResponse<string>> DeleteAsync(int id);
    }
}