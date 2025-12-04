import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { CategoryFilterComponent } from '../../shared/components/category-filter/category-filter';
import { MenuItemCardComponent } from '../../shared/components/menu-item-card/menu-item-card';
import { RestaurantService } from '../../core/services/restaurant.service';
import { MenuItemService } from '../../core/services/menu-item.service';
import { CategoryService } from '../../core/services/category.service';
import { CartService } from '../../core/services/cart.service';
import { Restaurant } from '../../core/models/restaurant.model';
import { MenuItem } from '../../core/models/menu-item.model';
import { Category } from '../../core/models/category.model';
import {FilterOptions, FilterSidebarComponent} from '../../shared/components/filter-sidebar/filter-sidebar';

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [
    CommonModule,
    CategoryFilterComponent,
    RouterLink,
    MenuItemCardComponent,
    FilterSidebarComponent
  ],
  templateUrl: './restaurant-detail.html',
  styleUrl: './restaurant-detail.scss'
})
export class RestaurantDetailComponent implements OnInit {

  restaurant = signal<Restaurant | null>(null);
  allMenuItems = signal<MenuItem[]>([]);
  categories = signal<Category[]>([]);
  filterOptions = signal<FilterOptions>({});


  selectedCategory = signal<Category | null>(null);


  isLoading = signal<boolean>(true);

  searchQuery = signal<string>('');

  filteredMenuItems = computed(() => {
    let items = this.allMenuItems();
    const category = this.selectedCategory();
    const search = this.searchQuery();
    const filters = this.filterOptions();



    const rest = this.restaurant();
    if (rest) {
      items = items.filter(item =>
        item.restaurant.restaurantId === rest.restaurantId
      );
    }


    if (category) {
      items = items.filter(item =>
        item.category.categoryId === category.categoryId
      );
    }


    if (search) {
      items = items.filter(m =>
        m.itemName.toLowerCase().includes(search.toLowerCase()));
    }

    if (filters.minRating) {
      items = items.filter(r =>
        (r.averageRating || 0) >= filters.minRating!
      );
    }

    if (filters.maxPrice) {
      items = items.filter(r =>
        r.price != null && r.price <= filters.maxPrice!
      );
    }

    if (filters.minPrice) {
      items = items.filter(r =>
        r.price != null && r.price >= filters.minPrice!
      );
    }

    if (filters.isVegetarian === true) {
      items = items.filter(r =>
        r.isVegetarian === true
      );
    }

    return items;
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private restaurantService: RestaurantService,
    private menuItemService: MenuItemService,
    private categoryService: CategoryService,
    public cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const restaurantId = +params['id'];
      if (restaurantId) {
        this.loadRestaurantData(restaurantId);
      }
    });

    this.loadCategories();
  }


  loadRestaurantData(restaurantId: number): void {
    this.isLoading.set(true);


    this.restaurantService.getRestaurantById(restaurantId).subscribe({
      next: (restaurant) => {
        this.restaurant.set(restaurant);
      },
      error: (err) => {
        console.error('Error loading restaurant:', err);
        this.router.navigate(['/']);
      }
    });


    this.menuItemService.getAllMenuItems().subscribe({
      next: (items) => {
        this.allMenuItems.set(items);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading menu items:', err);
        this.isLoading.set(false);
      }
    });
  }


  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }


  onCategorySelected(category: Category | null): void {
    this.selectedCategory.set(category);
  }


  onItemAdded(item: MenuItem): void {
    console.log('Item added to cart:', item);
  }


  goBack(): void {
    this.router.navigate(['/']);
  }


  getStars(): number[] {
    const rating = this.restaurant()?.rating || 0;
    return Array(Math.floor(rating)).fill(0);
  }


  getCuisineIcon(cuisineType: string): string {
    const iconMap: { [key: string]: string } = {
      'Italian': '🍝',
      'Chinese': '🥡',
      'American': '🍔',
      'Mexican': '🌮',
      'Japanese': '🍱',
      'Indian': '🍛',
      'Vegetarian': '🥗',
      'Mediterranean': '🫒'
    };
    return iconMap[cuisineType] || '🍽️';
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  onFiltersChanged(filters: FilterOptions): void {
    this.filterOptions.set(filters);
  }



}
