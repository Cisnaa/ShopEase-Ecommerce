using EcommerceApi.Server.Data;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using Microsoft.Data.SqlClient;

namespace EcommerceApi.Server.Repositories.Implementations
{
    public class ProductRepository : IProductRepository
    {
        private readonly DbConnectionFactory _dbFactory;

        public ProductRepository(DbConnectionFactory dbFactory)
        {
            _dbFactory = dbFactory;
        }

        public async Task<List<Product>> GetAllAsync()
        {
            var products = new List<Product>();

            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                SELECT *
                FROM Products
                ORDER BY Id DESC";

            using var cmd = new SqlCommand(query, conn);
            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                products.Add(new Product
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    Description = reader["Description"]?.ToString(),
                    Price = Convert.ToDecimal(reader["Price"]),
                    Stock = Convert.ToInt32(reader["Stock"]),
                    ImageUrl = reader["ImageUrl"]?.ToString(),
                    CategoryId = Convert.ToInt32(reader["CategoryId"]),
                    CreatedDate = Convert.ToDateTime(reader["CreatedDate"])
                });
            }

            return products;
        }

        public async Task<Product?> GetByIdAsync(int id)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = "SELECT * FROM Products WHERE Id=@Id";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@Id", id);

            using var reader = await cmd.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new Product
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    Description = reader["Description"]?.ToString(),
                    Price = Convert.ToDecimal(reader["Price"]),
                    Stock = Convert.ToInt32(reader["Stock"]),
                    ImageUrl = reader["ImageUrl"]?.ToString(),
                    CategoryId = Convert.ToInt32(reader["CategoryId"]),
                    CreatedDate = Convert.ToDateTime(reader["CreatedDate"])
                };
            }

            return null;
        }

        public async Task<int> CreateAsync(Product product)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                INSERT INTO Products
                (
                    Name,
                    Description,
                    Price,
                    Stock,
                    ImageUrl,
                    CategoryId
                )
                VALUES
                (
                    @Name,
                    @Description,
                    @Price,
                    @Stock,
                    @ImageUrl,
                    @CategoryId
                )";

            using var cmd = new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@Name", product.Name);
            cmd.Parameters.AddWithValue("@Description", (object?)product.Description ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@Price", product.Price);
            cmd.Parameters.AddWithValue("@Stock", product.Stock);
            cmd.Parameters.AddWithValue("@ImageUrl", (object?)product.ImageUrl ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@CategoryId", product.CategoryId);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<int> UpdateAsync(Product product)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                UPDATE Products
                SET
                    Name=@Name,
                    Description=@Description,
                    Price=@Price,
                    Stock=@Stock,
                    ImageUrl=@ImageUrl,
                    CategoryId=@CategoryId
                WHERE Id=@Id";

            using var cmd = new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@Id", product.Id);
            cmd.Parameters.AddWithValue("@Name", product.Name);
            cmd.Parameters.AddWithValue("@Description", (object?)product.Description ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@Price", product.Price);
            cmd.Parameters.AddWithValue("@Stock", product.Stock);
            cmd.Parameters.AddWithValue("@ImageUrl", (object?)product.ImageUrl ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@CategoryId", product.CategoryId);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<int> DeleteAsync(int id)
{
    using var conn = _dbFactory.CreateConnection();
    await conn.OpenAsync();

    string query = @"
        DELETE FROM CartItems
        WHERE ProductId = @Id;

        DELETE FROM OrderItems
        WHERE ProductId = @Id;

        DELETE FROM Products
        WHERE Id = @Id;
    ";

    using var cmd = new SqlCommand(query, conn);
    cmd.Parameters.AddWithValue("@Id", id);

    return await cmd.ExecuteNonQueryAsync();
}
    }
}