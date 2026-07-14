using EcommerceApi.Server.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace EcommerceApi.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class OrderController : ControllerBase
    {
        private readonly IOrderService _orderService;

        public OrderController(IOrderService orderService)
        {
            _orderService = orderService;
        }

        private int GetUserId()
        {
            return Convert.ToInt32(
                User.FindFirstValue(ClaimTypes.NameIdentifier)
            );
        }

        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout()
        {
            int userId = GetUserId();

            var result = await _orderService.CreateOrderAsync(userId);

            if (!result.Success)
                return BadRequest(result);

            return Ok(result);
        }

        [HttpGet("my-orders")]
        public async Task<IActionResult> GetMyOrders()
        {
            int userId = GetUserId();

            var result = await _orderService.GetMyOrdersAsync(userId);

            return Ok(result);
        }

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllOrders()
        {
            var result = await _orderService.GetAllOrdersAsync();

            return Ok(result);
        }
        [HttpPut("{orderId}/status")]
[Authorize(Roles = "Admin")]
public async Task<IActionResult> UpdateOrderStatus(int orderId, [FromBody] string status)
{
    await _orderService.UpdateOrderStatusAsync(orderId, status);

    return Ok(new
    {
        success = true,
        message = "Order status updated"
    });
}
    }
}