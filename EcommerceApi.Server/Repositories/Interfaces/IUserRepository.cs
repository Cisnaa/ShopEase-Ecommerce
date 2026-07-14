using EcommerceApi.Server.Models;

namespace EcommerceApi.Server.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);
        Task<int> CreateUserAsync(User user);
        Task<List<User>> GetAllUsersAsync();
        Task UpdateResetTokenAsync(string email, string token, DateTime expiry);
Task<User?> GetByResetTokenAsync(string email, string token);
Task UpdatePasswordAsync(int userId, string passwordHash);

    }
}