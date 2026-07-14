namespace EcommerceApi.Server.Models
{
    public class Order
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } = "Paid";
        public DateTime CreatedDate { get; set; }
    }
}