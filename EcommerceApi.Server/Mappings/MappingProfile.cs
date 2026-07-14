using AutoMapper;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.DTOs.Responses;

namespace EcommerceApi.Server.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<User, UserResponse>();
            CreateMap<Category, CategoryResponse>();
            CreateMap<Product, ProductResponse>();
            CreateMap<Order, OrderResponse>();
        }
    }
}