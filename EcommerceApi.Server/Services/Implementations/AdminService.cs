using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Repositories.Interfaces;
using EcommerceApi.Server.Services.Interfaces;

namespace EcommerceApi.Server.Services.Implementations
{
    public class AdminService : IAdminService
    {
        private readonly IUserRepository _userRepository;
        private readonly IProductRepository _productRepository;
        private readonly ICategoryRepository _categoryRepository;
        private readonly IOrderRepository _orderRepository;

        public AdminService(
            IUserRepository userRepository,
            IProductRepository productRepository,
            ICategoryRepository categoryRepository,
            IOrderRepository orderRepository)
        {
            _userRepository = userRepository;
            _productRepository = productRepository;
            _categoryRepository = categoryRepository;
            _orderRepository = orderRepository;
        }

        public async Task<ApiResponse<List<UserResponse>>> GetUsersAsync()
        {
            var users = await _userRepository.GetAllUsersAsync();

            var response = users.Select(u => new UserResponse
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                CreatedDate = u.CreatedDate
            }).ToList();

            return ApiResponse<List<UserResponse>>.Ok(response);
        }

        public async Task<ApiResponse<DashboardStatsResponse>> GetStatsAsync()
        {
            var users = await _userRepository.GetAllUsersAsync();
            var products = await _productRepository.GetAllAsync();
            var categories = await _categoryRepository.GetAllAsync();
            var orders = await _orderRepository.GetAllOrdersAsync();

            var response = new DashboardStatsResponse
            {
                TotalUsers = users.Count,
                TotalProducts = products.Count,
                TotalCategories = categories.Count,
                TotalOrders = orders.Count
            };

            return ApiResponse<DashboardStatsResponse>.Ok(response);
        }
    }
}