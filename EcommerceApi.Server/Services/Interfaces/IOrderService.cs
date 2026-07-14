using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Responses;

namespace EcommerceApi.Server.Services.Interfaces
{
    public interface IOrderService
    {
        Task<ApiResponse<string>> CreateOrderAsync(int userId);
        Task<ApiResponse<List<OrderResponse>>> GetMyOrdersAsync(int userId);
        Task<ApiResponse<List<OrderResponse>>> GetAllOrdersAsync();
        Task UpdateOrderStatusAsync(int orderId, string status);
    }
}