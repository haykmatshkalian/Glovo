import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CategoryFilterComponent } from '../../shared/components/category-filter/category-filter';
import { RestaurantCardComponent } from '../../shared/components/restaurant-card/restaurant-card';
import { FilterSidebarComponent, FilterOptions } from '../../shared/components/filter-sidebar/filter-sidebar';
import { RestaurantService } from '../../core/services/restaurant.service';
import { CategoryService } from '../../core/services/category.service';
import { Restaurant } from '../../core/models/restaurant.model';
import { Category } from '../../core/models/category.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    // CategoryFilterComponent,
    RestaurantCardComponent,
    FilterSidebarComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {

  allRestaurants = signal<Restaurant[]>([]);
  categories = signal<Category[]>([]);


  selectedCategory = signal<Category | null>(null);
  searchQuery = signal<string>('');
  filterOptions = signal<FilterOptions>({});


  isLoading = signal<boolean>(true);


  filteredRestaurants = computed(() => {
    let restaurants = this.allRestaurants();
    const search = this.searchQuery();
    const filters = this.filterOptions();


    if (search) {
      restaurants = restaurants.filter(r =>
        r.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
        r.cuisineType.toLowerCase().includes(search.toLowerCase())
      );
    }


    if (filters.minRating) {
      restaurants = restaurants.filter(r =>
        (r.rating || 0) >= filters.minRating!
      );
    }

    return restaurants;
  });

  constructor(
    private restaurantService: RestaurantService,
    private categoryService: CategoryService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.subscribeToQueryParams();
  }


  loadData(): void {
    this.isLoading.set(true);


    this.restaurantService.getAllRestaurants().subscribe({
      next: (restaurants) => {
        this.allRestaurants.set(restaurants);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading restaurants:', err);
        this.isLoading.set(false);
      }
    });


    this.categoryService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }


  subscribeToQueryParams(): void {
    this.route.queryParams.subscribe(params => {
      const search = params['search'] || '';
      this.searchQuery.set(search);
    });
  }


  onCategorySelected(category: Category | null): void {
    this.selectedCategory.set(category);
  }


  onFiltersChanged(filters: FilterOptions): void {
    this.filterOptions.set(filters);
  }


  onRestaurantClicked(restaurant: Restaurant): void {
    console.log('Restaurant clicked:', restaurant);
  }
}
