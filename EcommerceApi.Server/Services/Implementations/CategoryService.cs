using EcommerceApi.Server.Common;
using EcommerceApi.Server.DTOs.Requests;
using EcommerceApi.Server.DTOs.Responses;
using EcommerceApi.Server.Models;
using EcommerceApi.Server.Repositories.Interfaces;
using EcommerceApi.Server.Services.Interfaces;

namespace EcommerceApi.Server.Services.Implementations
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryRepository _categoryRepository;

        public CategoryService(ICategoryRepository categoryRepository)
        {
            _categoryRepository = categoryRepository;
        }

        public async Task<ApiResponse<List<CategoryResponse>>> GetAllAsync()
        {
            var categories = await _categoryRepository.GetAllAsync();

            var response = categories.Select(c => new CategoryResponse
            {
                Id = c.Id,
                Name = c.Name,
                ImageUrl = c.ImageUrl
            }).ToList();

            return ApiResponse<List<CategoryResponse>>.Ok(response);
        }

        public async Task<ApiResponse<CategoryResponse>> GetByIdAsync(int id)
        {
            var category = await _categoryRepository.GetByIdAsync(id);

            if (category == null)
                return ApiResponse<CategoryResponse>.Fail("Category not found");

            var response = new CategoryResponse
            {
                Id = category.Id,
                Name = category.Name,
                ImageUrl = category.ImageUrl
            };

            return ApiResponse<CategoryResponse>.Ok(response);
        }

        public async Task<ApiResponse<string>> CreateAsync(CategoryRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Name))
                return ApiResponse<string>.Fail("Category name is required");

            var category = new Category
            {
                Name = request.Name,
                ImageUrl = request.ImageUrl
            };

            await _categoryRepository.CreateAsync(category);

            return ApiResponse<string>.Ok("", "Category created successfully");
        }

        public async Task<ApiResponse<string>> UpdateAsync(int id, CategoryRequest request)
        {
            var existingCategory = await _categoryRepository.GetByIdAsync(id);

            if (existingCategory == null)
                return ApiResponse<string>.Fail("Category not found");

            existingCategory.Name = request.Name;
            existingCategory.ImageUrl = request.ImageUrl;

            await _categoryRepository.UpdateAsync(existingCategory);

            return ApiResponse<string>.Ok("", "Category updated successfully");
        }

        public async Task<ApiResponse<string>> DeleteAsync(int id)
        {
            var existingCategory = await _categoryRepository.GetByIdAsync(id);

            if (existingCategory == null)
                return ApiResponse<string>.Fail("Category not found");

            await _categoryRepository.DeleteAsync(id);

            return ApiResponse<string>.Ok("", "Category deleted successfully");
        }
    }
}