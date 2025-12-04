import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Category } from '../../../core/models/category.model';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-filter.html',
  styleUrl: './category-filter.scss'
})
export class CategoryFilterComponent {
  categories = input.required<Category[]>();

  categorySelected = output<Category | null>();

  selectedCategory = signal<Category | null>(null);

  selectCategory(category: Category): void {
    if (this.selectedCategory()?.categoryId === category.categoryId) {
      this.selectedCategory.set(null);
      this.categorySelected.emit(null);
    } else {
      this.selectedCategory.set(category);
      this.categorySelected.emit(category);
    }
  }

  clearSelection(): void {
    this.selectedCategory.set(null);
    this.categorySelected.emit(null);
  }


  getCategoryIcon(categoryName: string): string {
    const name = categoryName.toLowerCase().trim();

    if (name.includes('main') || name.includes('entree') || name.includes('course')) {
      return '🍽️';
    }

    if (name.includes('appetizer') || name.includes('starter') || name.includes('finger')) {
      return '🥟';
    }

    if (name.includes('dessert') || name.includes('sweet') || name.includes('cake') || name.includes('pastry')) {
      return '🍰';
    }

    if (name.includes('side') || name.includes('accompaniment')) {
      return '🍟';
    }

    if (name.includes('drink') || name.includes('beverage') || name.includes('juice') || name.includes('coffee') || name.includes('tea')) {
      return '🥤';
    }

    if (name.includes('soup') || name.includes('broth') || name.includes('stew')) {
      return '🍲';
    }

    if (name.includes('salad') || name.includes('green')) {
      return '🥗';
    }

    if (name.includes('bread') || name.includes('baked') || name.includes('roll') || name.includes('toast')) {
      return '🥖';
    }

    if (name.includes('pizza')) {
      return '🍕';
    }

    if (name.includes('burger') || name.includes('sandwich')) {
      return '🍔';
    }

    if (name.includes('pasta') || name.includes('noodle') || name.includes('spaghetti')) {
      return '🍝';
    }

    if (name.includes('sushi') || name.includes('sashimi') || name.includes('roll')) {
      return '🍱';
    }

    if (name.includes('breakfast') || name.includes('brunch')) {
      return '🍳';
    }

    if (name.includes('seafood') || name.includes('fish') || name.includes('shrimp')) {
      return '🦞';
    }

    if (name.includes('meat') || name.includes('steak') || name.includes('bbq') || name.includes('grill')) {
      return '🥩';
    }

    if (name.includes('chicken') || name.includes('poultry')) {
      return '🍗';
    }

    if (name.includes('vegan') || name.includes('vegetarian') || name.includes('plant')) {
      return '🥑';
    }

    if (name.includes('mexican') || name.includes('taco') || name.includes('burrito')) {
      return '🌮';
    }

    if (name.includes('asian') || name.includes('chinese') || name.includes('japanese') || name.includes('thai')) {
      return '🍜';
    }

    if (name.includes('indian') || name.includes('curry')) {
      return '🍛';
    }

    if (name.includes('fast food') || name.includes('fries')) {
      return '🍟';
    }

    if (name.includes('snack') || name.includes('chip')) {
      return '🍿';
    }

    return '🍴';
  }


  formatCategoryName(categoryName: string): string {
    return categoryName
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
