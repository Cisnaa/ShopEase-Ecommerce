namespace EcommerceApi.Server.DTOs.Responses
{
    public class DashboardStatsResponse
    {
        public int TotalUsers { get; set; }
        public int TotalProducts { get; set; }
        public int TotalCategories { get; set; }
        public int TotalOrders { get; set; }
    }
}