using EcommerceApi.Server.Data;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using Microsoft.Data.SqlClient;

namespace EcommerceApi.Server.Repositories.Implementations
{
    public class UserRepository : IUserRepository
    {
        private readonly DbConnectionFactory _dbFactory;

        public UserRepository(DbConnectionFactory dbFactory)
        {
            _dbFactory = dbFactory;
        }

        public async Task<User?> GetByEmailAsync(string email)
        {
            using SqlConnection conn = _dbFactory.CreateConnection();

            await conn.OpenAsync();

            string query = @"
                SELECT *
                FROM Users
                WHERE Email = @Email";

            using SqlCommand cmd = new(query, conn);

            cmd.Parameters.AddWithValue("@Email", email);

            using SqlDataReader reader = await cmd.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new User
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    Email = reader["Email"].ToString()!,
                    PasswordHash = reader["PasswordHash"].ToString()!,
                    Role = reader["Role"].ToString()!,
                    CreatedDate = Convert.ToDateTime(reader["CreatedDate"])
                };
            }

            return null;
        }

        public async Task<int> CreateUserAsync(User user)
        {
            using SqlConnection conn = _dbFactory.CreateConnection();

            await conn.OpenAsync();

            string query = @"
                INSERT INTO Users
                (
                    Name,
                    Email,
                    PasswordHash,
                    Role
                )
                VALUES
                (
                    @Name,
                    @Email,
                    @PasswordHash,
                    @Role
                )";

            using SqlCommand cmd = new(query, conn);

            cmd.Parameters.AddWithValue("@Name", user.Name);
            cmd.Parameters.AddWithValue("@Email", user.Email);
            cmd.Parameters.AddWithValue("@PasswordHash", user.PasswordHash);
            cmd.Parameters.AddWithValue("@Role", user.Role);

            return await cmd.ExecuteNonQueryAsync();
        }

        public async Task<List<User>> GetAllUsersAsync()
        {
            var users = new List<User>();

            using SqlConnection conn = _dbFactory.CreateConnection();

            await conn.OpenAsync();

            string query = @"
                SELECT Id, Name, Email, Role, CreatedDate
                FROM Users
                ORDER BY Id DESC";

            using SqlCommand cmd = new(query, conn);

            using SqlDataReader reader = await cmd.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                users.Add(new User
                {
                    Id = Convert.ToInt32(reader["Id"]),
                    Name = reader["Name"].ToString()!,
                    Email = reader["Email"].ToString()!,
                    Role = reader["Role"].ToString()!,
                    CreatedDate = Convert.ToDateTime(reader["CreatedDate"])
                });
            }

            return users;
        }
        public async Task UpdateResetTokenAsync(string email, string token, DateTime expiry)
{
    using var conn = _dbFactory.CreateConnection();
    await conn.OpenAsync();

    string query = @"
        UPDATE Users
        SET ResetToken = @Token,
            ResetTokenExpiry = @Expiry
        WHERE Email = @Email";

    using var cmd = new SqlCommand(query, conn);
    cmd.Parameters.AddWithValue("@Email", email);
    cmd.Parameters.AddWithValue("@Token", token);
    cmd.Parameters.AddWithValue("@Expiry", expiry);

    await cmd.ExecuteNonQueryAsync();
}
public async Task<User?> GetByResetTokenAsync(string email, string token)
{
    using var conn = _dbFactory.CreateConnection();
    await conn.OpenAsync();

    string query = @"
        SELECT *
        FROM Users
        WHERE Email = @Email
        AND ResetToken = @Token
        AND ResetTokenExpiry > GETDATE()";

    using var cmd = new SqlCommand(query, conn);
    cmd.Parameters.AddWithValue("@Email", email);
    cmd.Parameters.AddWithValue("@Token", token);

    using var reader = await cmd.ExecuteReaderAsync();

    if (await reader.ReadAsync())
    {
        return new User
        {
            Id = Convert.ToInt32(reader["Id"]),
            Name = reader["Name"].ToString()!,
            Email = reader["Email"].ToString()!,
            PasswordHash = reader["PasswordHash"].ToString()!,
            Role = reader["Role"].ToString()!,
            CreatedDate = Convert.ToDateTime(reader["CreatedDate"]),
            ResetToken = reader["ResetToken"] == DBNull.Value ? null : reader["ResetToken"].ToString(),
            ResetTokenExpiry = reader["ResetTokenExpiry"] == DBNull.Value ? null : Convert.ToDateTime(reader["ResetTokenExpiry"])
        };
    }

    return null;
}
public async Task UpdatePasswordAsync(int userId, string passwordHash)
{
    using var conn = _dbFactory.CreateConnection();
    await conn.OpenAsync();

    string query = @"
        UPDATE Users
        SET PasswordHash = @PasswordHash,
            ResetToken = NULL,
            ResetTokenExpiry = NULL
        WHERE Id = @Id";

    using var cmd = new SqlCommand(query, conn);
    cmd.Parameters.AddWithValue("@Id", userId);
    cmd.Parameters.AddWithValue("@PasswordHash", passwordHash);

    await cmd.ExecuteNonQueryAsync();
}
    }
}