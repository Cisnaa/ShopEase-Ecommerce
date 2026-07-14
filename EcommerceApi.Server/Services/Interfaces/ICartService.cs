using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;

namespace EcommerceApi.Server.Services.Interfaces
{
    public interface ICartService
    {
        Task<ApiResponse<List<CartItemResponse>>> GetCartAsync(int userId);
        Task<ApiResponse<string>> AddToCartAsync(int userId, AddToCartRequest request);
        Task<ApiResponse<string>> UpdateQuantityAsync(
    int userId,
    UpdateCartQuantityRequest request
);
        Task<ApiResponse<string>> RemoveFromCartAsync(int cartItemId);
    }
}