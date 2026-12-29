import { HttpParams, httpResource } from '@angular/common/http';
import { linkedSignal, Service, signal } from '@angular/core';
import { Pagination } from '../../shared/pagination.model';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';
import { ShopParams } from '../models/shop-params.model';

@Service()
export class ShopService {
  private baseUrl = environment.baseUrl;
  shopParams = signal<ShopParams>({
    brands: [],
    types: [],
    sort: 'name',
    pageNumber: 1,
    pageSize: 10,
    search: '',
  });

  readonly productsResource = httpResource<Pagination<Product>>(() => {
    const { brands, types, sort, pageNumber, pageSize, search } = this.shopParams();

    let params = new HttpParams();

    if (brands.length > 0) params = params.append('brands', brands.join(','));
    if (types.length > 0) params = params.append('types', types.join(','));
    if (search) params = params.append('search', search);
    params = params.append('sort', sort);
    params = params.append('pageIndex', pageNumber);
    params = params.append('pageSize', pageSize);

    return {
      url: `${this.baseUrl}/products`,
      params,
    };
  });

  readonly brandsResource = httpResource<string[]>(() => `${this.baseUrl}/products/brands`);
  readonly typesResource = httpResource<string[]>(() => `${this.baseUrl}/products/types`);

  readonly displayedProducts = linkedSignal<
    Pagination<Product> | undefined,
    Pagination<Product> | undefined
  >({
    source: () => this.productsResource.value(),
    computation: (value, previous) => value ?? previous?.value,
  });
}
