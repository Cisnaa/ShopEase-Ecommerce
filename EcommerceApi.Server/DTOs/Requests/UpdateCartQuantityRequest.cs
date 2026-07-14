namespace EcommerceApi.Server.DTOs.Requests
{
    public class UpdateCartQuantityRequest
    {
        public int CartItemId { get; set; }
        public int Quantity { get; set; }
    }
}