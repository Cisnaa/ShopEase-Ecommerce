using EcommerceApi.Server.Data;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using Microsoft.Data.SqlClient;

namespace EcommerceApi.Server.Repositories.Implementations
{
    public class CartRepository : ICartRepository
    {
        private readonly DbConnectionFactory _dbFactory;

        public CartRepository(DbConnectionFactory dbFactory)
        {
            _dbFactory = dbFactory;
        }

        public async Task<List<CartItem>> GetByUserIdAsync(int userId)
        {
            var cartItems = new List<CartItem>();

            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = "SELECT * FROM CartItems WHERE UserId = @UserId";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@UserId", userId);

            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                cartItems.Add(new CartItem
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    UserId = Convert.ToInt32(reader["UserId"]),
                    ProductId = Convert.ToInt32(reader["ProductId"]),
                    Quantity = Convert.ToInt32(reader["Quantity"])
                });
            }

            return cartItems;
        }

        public async Task<CartItem?> GetCartItemAsync(int userId, int productId)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                SELECT *
                FROM CartItems
                WHERE UserId = @UserId AND ProductId = @ProductId";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@UserId", userId);
            cmd.Parameters.AddWithValue("@ProductId", productId);

            using var reader = await cmd.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new CartItem
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    UserId = Convert.ToInt32(reader["UserId"]),
                    ProductId = Convert.ToInt32(reader["ProductId"]),
                    Quantity = Convert.ToInt32(reader["Quantity"])
                };
            }

            return null;
        }

        public async Task<int> AddAsync(CartItem cartItem)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                INSERT INTO CartItems (UserId, ProductId, Quantity)
                VALUES (@UserId, @ProductId, @Quantity)";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@UserId", cartItem.UserId);
            cmd.Parameters.AddWithValue("@ProductId", cartItem.ProductId);
            cmd.Parameters.AddWithValue("@Quantity", cartItem.Quantity);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<int> UpdateAsync(CartItem cartItem)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                UPDATE CartItems
                SET Quantity = @Quantity
                WHERE Id = @Id";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Id", cartItem.Id);
            cmd.Parameters.AddWithValue("@Quantity", cartItem.Quantity);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<int> DeleteAsync(int id)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = "DELETE FROM CartItems WHERE Id = @Id";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Id", id);

            return await cmd.ExecuteNonQueryAsync();
        }
    }
}