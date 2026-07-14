using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using EcommerceApi.Server.Services.Interfaces;

namespace EcommerceApi.Server.Services.Implementations
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _productRepository;
        private readonly ICategoryRepository _categoryRepository;

        public ProductService(
            IProductRepository productRepository,
            ICategoryRepository categoryRepository)
        {
            _productRepository = productRepository;
            _categoryRepository = categoryRepository;
        }

        public async Task<ApiResponse<List<ProductResponse>>> GetAllAsync()
        {
            var products = await _productRepository.GetAllAsync();

            var response = products.Select(p => new ProductResponse
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                ImageUrl = p.ImageUrl,
                CategoryId = p.CategoryId,
                CreatedDate = p.CreatedDate
            }).ToList();

            return ApiResponse<List<ProductResponse>>.Ok(response);
        }

        public async Task<ApiResponse<ProductResponse>> GetByIdAsync(int id)
        {
            var product = await _productRepository.GetByIdAsync(id);

            if (product == null)
                return ApiResponse<ProductResponse>.Fail("Product not found");

            var response = new ProductResponse
            {
                Id = product.Id,
                Name = product.Name,
                Description = product.Description,
                Price = product.Price,
                Stock = product.Stock,
                ImageUrl = product.ImageUrl,
                CategoryId = product.CategoryId,
                CreatedDate = product.CreatedDate
            };

            return ApiResponse<ProductResponse>.Ok(response);
        }

        public async Task<ApiResponse<string>> CreateAsync(ProductRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Name))
                return ApiResponse<string>.Fail("Product name is required");

            if (request.Price <= 0)
                return ApiResponse<string>.Fail("Price must be greater than zero");

            if (request.Stock < 0)
                return ApiResponse<string>.Fail("Stock cannot be negative");

            var category = await _categoryRepository.GetByIdAsync(request.CategoryId);

            if (category == null)
                return ApiResponse<string>.Fail("Invalid category");

            var product = new Product
            {
                Name = request.Name,
                Description = request.Description,
                Price = request.Price,
                Stock = request.Stock,
                ImageUrl = request.ImageUrl,
                CategoryId = request.CategoryId
            };

            await _productRepository.CreateAsync(product);

            return ApiResponse<string>.Ok("", "Product created successfully");
        }

        public async Task<ApiResponse<string>> UpdateAsync(int id, ProductRequest request)
        {
            var existingProduct = await _productRepository.GetByIdAsync(id);

            if (existingProduct == null)
                return ApiResponse<string>.Fail("Product not found");

            var category = await _categoryRepository.GetByIdAsync(request.CategoryId);

            if (category == null)
                return ApiResponse<string>.Fail("Invalid category");

            existingProduct.Name = request.Name;
            existingProduct.Description = request.Description;
            existingProduct.Price = request.Price;
            existingProduct.Stock = request.Stock;
            existingProduct.ImageUrl = request.ImageUrl;
            existingProduct.CategoryId = request.CategoryId;

            await _productRepository.UpdateAsync(existingProduct);

            return ApiResponse<string>.Ok("", "Product updated successfully");
        }

        public async Task<ApiResponse<string>> DeleteAsync(int id)
        {
            var existingProduct = await _productRepository.GetByIdAsync(id);

            if (existingProduct == null)
                return ApiResponse<string>.Fail("Product not found");

            await _productRepository.DeleteAsync(id);

            return ApiResponse<string>.Ok("", "Product deleted successfully");
        }
    }
}