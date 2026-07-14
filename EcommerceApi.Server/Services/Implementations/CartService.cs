using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using EcommerceApi.Server.Services.Interfaces;

namespace EcommerceApi.Server.Services.Implementations
{
    public class CartService : ICartService
    {
        private readonly ICartRepository _cartRepository;
        private readonly IProductRepository _productRepository;

        public CartService(ICartRepository cartRepository, IProductRepository productRepository)
        {
            _cartRepository = cartRepository;
            _productRepository = productRepository;
        }

        public async Task<ApiResponse<List<CartItemResponse>>> GetCartAsync(int userId)
        {
            var cartItems = await _cartRepository.GetByUserIdAsync(userId);
            var response = new List<CartItemResponse>();

            foreach (var item in cartItems)
            {
                var product = await _productRepository.GetByIdAsync(item.ProductId);

                if (product != null)
                {
                    response.Add(new CartItemResponse
                    {
                        Id = item.Id,
                        ProductId = item.ProductId,
                        ProductName = product.Name,
                        Price = product.Price,
                        Quantity = item.Quantity
                    });
                }
            }

            return ApiResponse<List<CartItemResponse>>.Ok(response);
        }

        public async Task<ApiResponse<string>> AddToCartAsync(int userId, AddToCartRequest request)
        {
            if (request.Quantity <= 0)
                return ApiResponse<string>.Fail("Quantity must be greater than zero");

            var product = await _productRepository.GetByIdAsync(request.ProductId);

            if (product == null)
                return ApiResponse<string>.Fail("Product not found");

            var existingItem = await _cartRepository.GetCartItemAsync(userId, request.ProductId);

            if (existingItem != null)
            {
                existingItem.Quantity += request.Quantity;
                await _cartRepository.UpdateAsync(existingItem);
            }
            else
            {
                var cartItem = new CartItem
                {
                    UserId = userId,
                    ProductId = request.ProductId,
                    Quantity = request.Quantity
                };

                await _cartRepository.AddAsync(cartItem);
            }

            return ApiResponse<string>.Ok("", "Product added to cart");
        }

        public async Task<ApiResponse<string>> UpdateQuantityAsync(
            int userId,
            UpdateCartQuantityRequest request)
        {
            var cartItems = await _cartRepository.GetByUserIdAsync(userId);

            var item = cartItems.FirstOrDefault(x =>
                x.Id == request.CartItemId);

            if (item == null)
            {
                return ApiResponse<string>.Fail("Item not found");
            }

            item.Quantity = request.Quantity;

            await _cartRepository.UpdateAsync(item);

            return ApiResponse<string>.Ok("", "Quantity updated");
        }
        public async Task<ApiResponse<string>> RemoveFromCartAsync(int cartItemId)
        {
            await _cartRepository.DeleteAsync(cartItemId);

            return ApiResponse<string>.Ok("", "Item removed from cart");
        }
    }
}