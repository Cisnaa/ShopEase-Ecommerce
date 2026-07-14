using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using EcommerceApi.Server.Services.Interfaces;

namespace EcommerceApi.Server.Services.Implementations
{
    public class OrderService : IOrderService
    {
        private readonly IOrderRepository _orderRepository;
        private readonly ICartRepository _cartRepository;
        private readonly IProductRepository _productRepository;

        public OrderService(
            IOrderRepository orderRepository,
            ICartRepository cartRepository,
            IProductRepository productRepository)
        {
            _orderRepository = orderRepository;
            _cartRepository = cartRepository;
            _productRepository = productRepository;
        }

        public async Task<ApiResponse<string>> CreateOrderAsync(int userId)
        {
            var cartItems = await _cartRepository.GetByUserIdAsync(userId);

            if (!cartItems.Any())
                return ApiResponse<string>.Fail("Cart is empty");

            decimal totalAmount = 0;

            foreach (var item in cartItems)
            {
                var product = await _productRepository.GetByIdAsync(item.ProductId);

                if (product != null)
                {
                    totalAmount += product.Price * item.Quantity;
                }
            }

            var order = new Order
            {
                UserId = userId,
                TotalAmount = totalAmount,
                Status = "Paid"
            };

            int orderId = await _orderRepository.CreateOrderAsync(order);

            foreach (var item in cartItems)
            {
                var product = await _productRepository.GetByIdAsync(item.ProductId);

                if (product != null)
                {
                    var orderItem = new OrderItem
                    {
                        OrderId = orderId,
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        Price = product.Price
                    };

                    await _orderRepository.AddOrderItemAsync(orderItem);
                    await _cartRepository.DeleteAsync(item.Id);
                }
            }

            return ApiResponse<string>.Ok("", "Order placed successfully");
        }

        public async Task<ApiResponse<List<OrderResponse>>> GetMyOrdersAsync(int userId)
        {
            var orders = await _orderRepository.GetOrdersByUserIdAsync(userId);

            var response = orders.Select(o => new OrderResponse
            {
                Id = o.Id,
                UserId = o.UserId,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CreatedDate = o.CreatedDate
            }).ToList();

            return ApiResponse<List<OrderResponse>>.Ok(response);
        }

        public async Task<ApiResponse<List<OrderResponse>>> GetAllOrdersAsync()
        {
            var orders = await _orderRepository.GetAllOrdersAsync();

            var response = orders.Select(o => new OrderResponse
            {
                Id = o.Id,
                UserId = o.UserId,
                TotalAmount = o.TotalAmount,
                Status = o.Status,
                CreatedDate = o.CreatedDate
            }).ToList();

            return ApiResponse<List<OrderResponse>>.Ok(response);
        }
        public async Task UpdateOrderStatusAsync(int orderId, string status)
        {
            await _orderRepository.UpdateOrderStatusAsync(orderId, status);
        }
    }
}