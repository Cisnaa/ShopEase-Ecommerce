using EcommerceApi.Server.Data;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using Microsoft.Data.SqlClient;

namespace EcommerceApi.Server.Repositories.Implementations
{
    public class CategoryRepository : ICategoryRepository
    {
        private readonly DbConnectionFactory _dbFactory;

        public CategoryRepository(DbConnectionFactory dbFactory)
        {
            _dbFactory = dbFactory;
        }

        public async Task<List<Category>> GetAllAsync()
        {
            var categories = new List<Category>();

            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = "SELECT Id, Name, ImageUrl FROM Categories ORDER BY Id DESC";

            using var cmd = new SqlCommand(query, conn);
            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                categories.Add(new Category
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    ImageUrl = reader["ImageUrl"] == DBNull.Value ? null : reader["ImageUrl"].ToString()
                });
            }

            return categories;
        }

        public async Task<Category?> GetByIdAsync(int id)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = "SELECT Id, Name, ImageUrl FROM Categories WHERE Id = @Id";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Id", id);

            using var reader = await cmd.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new Category
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    ImageUrl = reader["ImageUrl"] == DBNull.Value ? null : reader["ImageUrl"].ToString()
                };
            }

            return null;
        }

        public async Task<int> CreateAsync(Category category)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                INSERT INTO Categories (Name, ImageUrl)
                VALUES (@Name, @ImageUrl)";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Name", category.Name);
            cmd.Parameters.AddWithValue("@ImageUrl", (object?)category.ImageUrl ?? DBNull.Value);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<int> UpdateAsync(Category category)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                UPDATE Categories
                SET Name = @Name,
                    ImageUrl = @ImageUrl
                WHERE Id = @Id";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Id", category.Id);
            cmd.Parameters.AddWithValue("@Name", category.Name);
            cmd.Parameters.AddWithValue("@ImageUrl", (object?)category.ImageUrl ?? DBNull.Value);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<int> DeleteAsync(int id)
{
    using var conn = _dbFactory.CreateConnection();
    await conn.OpenAsync();

    string query = @"
        DELETE FROM CartItems
        WHERE ProductId IN (
            SELECT Id FROM Products WHERE CategoryId = @Id
        );

        DELETE FROM OrderItems
        WHERE ProductId IN (
            SELECT Id FROM Products WHERE CategoryId = @Id
        );

        DELETE FROM Products
        WHERE CategoryId = @Id;

        DELETE FROM Categories
        WHERE Id = @Id;
    ";

    using var cmd = new SqlCommand(query, conn);
    cmd.Parameters.AddWithValue("@Id", id);

    return await cmd.ExecuteNonQueryAsync();
}
    }
}