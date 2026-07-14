using EcommerceApi.Server.Data;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using Microsoft.Data.SqlClient;

namespace EcommerceApi.Server.Repositories.Implementations
{
    public class OrderRepository : IOrderRepository
    {
        private readonly DbConnectionFactory _dbFactory;

        public OrderRepository(DbConnectionFactory dbFactory)
        {
            _dbFactory = dbFactory;
        }

        public async Task<int> CreateOrderAsync(Order order)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                INSERT INTO Orders
                (
                    UserId,
                    TotalAmount,
                    Status
                )
                OUTPUT INSERTED.Id
                VALUES
                (
                    @UserId,
                    @TotalAmount,
                    @Status
                )";

            using var cmd = new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@UserId", order.UserId);
            cmd.Parameters.AddWithValue("@TotalAmount", order.TotalAmount);
            cmd.Parameters.AddWithValue("@Status", order.Status);

            return Convert.ToInt32(await cmd.ExecuteScalarAsync());
        }

        public async Task<int> AddOrderItemAsync(OrderItem item)
        {
            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                INSERT INTO OrderItems
                (
                    OrderId,
                    ProductId,
                    Quantity,
                    Price
                )
                VALUES
                (
                    @OrderId,
                    @ProductId,
                    @Quantity,
                    @Price
                )";

            using var cmd = new SqlCommand(query, conn);

            cmd.Parameters.AddWithValue("@OrderId", item.OrderId);
            cmd.Parameters.AddWithValue("@ProductId", item.ProductId);
            cmd.Parameters.AddWithValue("@Quantity", item.Quantity);
            cmd.Parameters.AddWithValue("@Price", item.Price);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<List<Order>> GetOrdersByUserIdAsync(int userId)
        {
            var orders = new List<Order>();

            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = @"
                SELECT *
                FROM Orders
                WHERE UserId = @UserId
                ORDER BY Id DESC";

            using var cmd = new SqlCommand(query, conn);
            cmd.Parameters.AddWithValue("@UserId", userId);

            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                orders.Add(new Order
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    UserId = Convert.ToInt32(reader["UserId"]),
                    TotalAmount = Convert.ToDecimal(reader["TotalAmount"]),
                    Status = reader["Status"].ToString()!,
                    CreatedDate = Convert.ToDateTime(reader["CreatedDate"])
                });
            }

            return orders;
        }

        public async Task<List<Order>> GetAllOrdersAsync()
        {
            var orders = new List<Order>();

            using var conn = _dbFactory.CreateConnection();
            await conn.OpenAsync();

            string query = "SELECT * FROM Orders ORDER BY Id DESC";

            using var cmd = new SqlCommand(query, conn);
            using var reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                orders.Add(new Order
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    UserId = Convert.ToInt32(reader["UserId"]),
                    TotalAmount = Convert.ToDecimal(reader["TotalAmount"]),
                    Status = reader["Status"].ToString()!,
                    CreatedDate = Convert.ToDateTime(reader["CreatedDate"])
                });
            }

            return orders;
        }
        public async Task UpdateOrderStatusAsync(int orderId, string status)
        {
            using var connection = _dbFactory.CreateConnection();

            const string sql = @"
                UPDATE Orders
                SET Status = @Status
                WHERE Id = @OrderId";

            using var command = new SqlCommand(sql, connection);

            command.Parameters.AddWithValue("@Status", status);
            command.Parameters.AddWithValue("@OrderId", orderId);

            await connection.OpenAsync();
            await command.ExecuteNonQueryAsync();
        }
    }
}