using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;

namespace EcommerceApi.Server.Services.Interfaces
{
    public interface IProductService
    {
        Task<ApiResponse<List<ProductResponse>>> GetAllAsync();
        Task<ApiResponse<ProductResponse>> GetByIdAsync(int id);
        Task<ApiResponse<string>> CreateAsync(ProductRequest request);
        Task<ApiResponse<string>> UpdateAsync(int id, ProductRequest request);
        Task<ApiResponse<string>> DeleteAsync(int id);
    }
}