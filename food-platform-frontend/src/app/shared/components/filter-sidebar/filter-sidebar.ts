import { Component, output, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterOptions {
  minRating?: number;
  maxRating?: number;
  minPrice?: number;
  maxPrice?: number;
  isVegetarian?: boolean;
  isAvailable?: boolean;
}

@Component({
  selector: 'app-filter-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-sidebar.html',
  styleUrl: './filter-sidebar.scss'
})
export class FilterSidebarComponent {





  filtersChanged = output<FilterOptions>();

  hideStarFilter = input(false);
  hidePriceFilter = input(false);
  hideOptionsFilter = input(false);

  selectedRating = signal<number | null>(null);
  selectedPriceRange = signal<string | null>(null);
  isVegetarianOnly = signal<boolean>(false);
  isAvailableOnly = signal<boolean>(true);

  priceRanges = [
    { label: '$', value: 'low', min: 0, max: 10 },
    { label: '$$', value: 'medium', min: 0, max: 20 },
    { label: '$$$', value: 'high', min: 0, max: 50 },
    { label: '$$$$', value: 'premium', min: 0, max: 1000 }
  ];

  ratingOptions = [5, 4.7, 4.5, 4, 3.5, 3, 2, 1];

  constructor() {}

  selectRating(rating: number): void {
    if (this.selectedRating() === rating) {
      this.selectedRating.set(null);
    } else {
      this.selectedRating.set(rating);
    }
    this.emitFilters();
  }

  selectPriceRange(range: string): void {
    if (this.selectedPriceRange() === range) {
      this.selectedPriceRange.set(null);
    } else {
      this.selectedPriceRange.set(range);
    }
    this.emitFilters();
  }

  toggleVegetarian(): void {
    this.isVegetarianOnly.set(!this.isVegetarianOnly());
    this.emitFilters();
  }

  toggleAvailable(): void {
    this.isAvailableOnly.set(!this.isAvailableOnly());
    this.emitFilters();
  }

  clearAllFilters(): void {
    this.selectedRating.set(null);
    this.selectedPriceRange.set(null);
    this.isVegetarianOnly.set(false);
    this.isAvailableOnly.set(true);
    this.emitFilters();
  }

  private emitFilters(): void {
    const filters: FilterOptions = {};

    if (this.selectedRating() !== null) {
      filters.minRating = this.selectedRating()!;
      filters.maxRating = 5;
    }

    if (this.selectedPriceRange() !== null) {
      const range = this.priceRanges.find(r => r.value === this.selectedPriceRange());
      if (range) {
        filters.minPrice = range.min;
        filters.maxPrice = range.max;
      }
    }

    if (this.isVegetarianOnly()) {
      filters.isVegetarian = true;
    }

    if (this.isAvailableOnly()) {
      filters.isAvailable = true;
    }

    this.filtersChanged.emit(filters);
  }

  getStars(count: number): number[] {
    count = Math.floor(count);
    return Array(count).fill(0);
  }

  hasActiveFilters(): boolean {
    return this.selectedRating() !== null ||
      this.selectedPriceRange() !== null ||
      this.isVegetarianOnly() ||
      !this.isAvailableOnly();
  }


}
