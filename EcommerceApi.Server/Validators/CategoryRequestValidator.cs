using EcommerceApi.Server.DTOs.Requests;
using FluentValidation;

namespace EcommerceApi.Server.Validators
{
    public class CategoryRequestValidator : AbstractValidator<CategoryRequest>
    {
        public CategoryRequestValidator()
        {
            RuleFor(x => x.Name)
                .NotEmpty().WithMessage("Category name is required")
                .MinimumLength(2).WithMessage("Category name must be at least 2 characters");
        }
    }
}