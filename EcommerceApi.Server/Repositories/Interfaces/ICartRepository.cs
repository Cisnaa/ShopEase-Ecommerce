using EcommerceApi.Server.Models;

namespace EcommerceApi.Server.Repositories.Interfaces
{
    public interface ICartRepository
    {
        Task<List<CartItem>> GetByUserIdAsync(int userId);

        Task<CartItem?> GetCartItemAsync(int userId, int productId);

        Task<int> AddAsync(CartItem cartItem);

        Task<int> UpdateAsync(CartItem cartItem);

        Task<int> DeleteAsync(int id);
    }
}