import { listingsApi } from "../listingsApi";
import { Listing, ListingsFilters } from "@/types/listings";

// Mock fetch globally
global.fetch = jest.fn();

describe("listingsApi - Product Filtering Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("buildSortParam", () => {
    it("should return correct sort param for newest", () => {
      const result = listingsApi.buildSortParam("newest");
      expect(result).toBe("&sort=created_at&order=desc");
    });

    it("should return correct sort param for oldest", () => {
      const result = listingsApi.buildSortParam("oldest");
      expect(result).toBe("&sort=created_at&order=asc");
    });

    it("should return correct sort param for price-low", () => {
      const result = listingsApi.buildSortParam("price-low");
      expect(result).toBe("&sort=base_price&order=asc");
    });

    it("should return correct sort param for price-high", () => {
      const result = listingsApi.buildSortParam("price-high");
      expect(result).toBe("&sort=base_price&order=desc");
    });

    it("should return correct sort param for popular", () => {
      const result = listingsApi.buildSortParam("popular");
      expect(result).toBe("&sort=views_count&order=desc");
    });
  });

  describe("sortListings", () => {
    const mockListings: Listing[] = [
      {
        id: "1",
        name: "Product A",
        slug: "product-a",
        base_price: 100,
        created_at: "2024-01-01T00:00:00Z",
        views_count: 50,
        listing_type: "product",
      } as Listing,
      {
        id: "2",
        name: "Product B",
        slug: "product-b",
        base_price: 200,
        created_at: "2024-01-02T00:00:00Z",
        views_count: 100,
        listing_type: "product",
      } as Listing,
      {
        id: "3",
        name: "Product C",
        slug: "product-c",
        base_price: 50,
        created_at: "2024-01-03T00:00:00Z",
        views_count: 25,
        listing_type: "product",
      } as Listing,
    ];

    it("should sort by newest first", () => {
      const sorted = listingsApi.sortListings(mockListings, "newest");
      expect(sorted[0].id).toBe("3");
      expect(sorted[1].id).toBe("2");
      expect(sorted[2].id).toBe("1");
    });

    it("should sort by oldest first", () => {
      const sorted = listingsApi.sortListings(mockListings, "oldest");
      expect(sorted[0].id).toBe("1");
      expect(sorted[1].id).toBe("2");
      expect(sorted[2].id).toBe("3");
    });

    it("should sort by price low to high", () => {
      const sorted = listingsApi.sortListings(mockListings, "price-low");
      expect(sorted[0].base_price).toBe(50);
      expect(sorted[1].base_price).toBe(100);
      expect(sorted[2].base_price).toBe(200);
    });

    it("should sort by price high to low", () => {
      const sorted = listingsApi.sortListings(mockListings, "price-high");
      expect(sorted[0].base_price).toBe(200);
      expect(sorted[1].base_price).toBe(100);
      expect(sorted[2].base_price).toBe(50);
    });

    it("should sort by popularity (views)", () => {
      const sorted = listingsApi.sortListings(mockListings, "popular");
      expect(sorted[0].views_count).toBe(100);
      expect(sorted[1].views_count).toBe(50);
      expect(sorted[2].views_count).toBe(25);
    });

    it("should handle listings with missing base_price", () => {
      const listingsWithNull = [
        { ...mockListings[0], base_price: 0 },
        mockListings[1],
      ];
      const sorted = listingsApi.sortListings(listingsWithNull, "price-low");
      expect(sorted[0].base_price).toBe(0);
      expect(sorted[1].base_price).toBe(200);
    });

    it("should not mutate original array", () => {
      const original = [...mockListings];
      listingsApi.sortListings(mockListings, "price-high");
      expect(mockListings).toEqual(original);
    });
  });

  describe("fetchProducts", () => {
    it("should fetch products successfully", async () => {
      const mockProducts = [
        { id: "1", name: "Product 1", base_price: 100 },
        { id: "2", name: "Product 2", base_price: 200 },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: async () => ({ products: mockProducts }),
      });

      const result = await listingsApi.fetchProducts(
        "electronics",
        "&sort=created_at&order=desc"
      );

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/products/category/electronics")
      );
      expect(result).toHaveLength(2);
      expect(result[0].listing_type).toBe("product");
    });

    it("should return empty array on error", async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(
        new Error("Network error")
      );

      const result = await listingsApi.fetchProducts("electronics", "");
      expect(result).toEqual([]);
    });

    it("should handle empty products response", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: async () => ({ products: null }),
      });

      const result = await listingsApi.fetchProducts("electronics", "");
      expect(result).toEqual([]);
    });
  });

  describe("fetchServices", () => {
    it("should fetch services successfully", async () => {
      const mockServices = [
        { id: "1", name: "Service 1", base_price: 150 },
        { id: "2", name: "Service 2", base_price: 250 },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: async () => ({ services: mockServices }),
      });

      const result = await listingsApi.fetchServices(
        "cleaning",
        "&sort=created_at&order=desc"
      );

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/services/category/cleaning")
      );
      expect(result).toHaveLength(2);
      expect(result[0].listing_type).toBe("service");
    });

    it("should return empty array on error", async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(
        new Error("Network error")
      );

      const result = await listingsApi.fetchServices("cleaning", "");
      expect(result).toEqual([]);
    });
  });

  describe("fetchListings - Integration Tests", () => {
    const mockProducts = [
      {
        id: "p1",
        name: "Product 1",
        base_price: 100,
        created_at: "2024-01-01T00:00:00Z",
      },
      {
        id: "p2",
        name: "Product 2",
        base_price: 200,
        created_at: "2024-01-02T00:00:00Z",
      },
    ];

    const mockServices = [
      {
        id: "s1",
        name: "Service 1",
        base_price: 150,
        created_at: "2024-01-01T12:00:00Z",
      },
      {
        id: "s2",
        name: "Service 2",
        base_price: 250,
        created_at: "2024-01-03T00:00:00Z",
      },
    ];

    it('should fetch only products when type is "products"', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: async () => ({ products: mockProducts }),
      });

      const filters: ListingsFilters = {
        type: "products",
        category: "electronics",
        sort: "newest",
      };

      const result = await listingsApi.fetchListings(filters);

      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(result).toHaveLength(2);
      expect(result.every((item) => item.listing_type === "product")).toBe(
        true
      );
    });

    it('should fetch only services when type is "services"', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: async () => ({ services: mockServices }),
      });

      const filters: ListingsFilters = {
        type: "services",
        category: "cleaning",
        sort: "newest",
      };

      const result = await listingsApi.fetchListings(filters);

      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(result).toHaveLength(2);
      expect(result.every((item) => item.listing_type === "service")).toBe(
        true
      );
    });

    it('should fetch both products and services when type is "all"', async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          json: async () => ({ products: mockProducts }),
        })
        .mockResolvedValueOnce({
          json: async () => ({ services: mockServices }),
        });

      const filters: ListingsFilters = {
        type: "all",
        category: "all",
        sort: "newest",
      };

      const result = await listingsApi.fetchListings(filters);

      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(result).toHaveLength(4);
    });

    it('should sort combined results when type is "all"', async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          json: async () => ({ products: mockProducts }),
        })
        .mockResolvedValueOnce({
          json: async () => ({ services: mockServices }),
        });

      const filters: ListingsFilters = {
        type: "all",
        category: "all",
        sort: "price-low",
      };

      const result = await listingsApi.fetchListings(filters);

      expect(result[0].base_price).toBe(100);
      expect(result[1].base_price).toBe(150);
      expect(result[2].base_price).toBe(200);
      expect(result[3].base_price).toBe(250);
    });

    it("should apply correct sort parameter to API calls", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        json: async () => ({ products: mockProducts }),
      });

      const filters: ListingsFilters = {
        type: "products",
        category: "electronics",
        sort: "price-high",
      };

      await listingsApi.fetchListings(filters);

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("&sort=base_price&order=desc")
      );
    });
  });

  describe("fetchCategories", () => {
    it("should fetch both product and service categories", async () => {
      const mockProductCategories = [
        { id: 1, name: "Electronics", slug: "electronics" },
        { id: 2, name: "Clothing", slug: "clothing" },
      ];

      const mockServiceCategories = [
        { id: 3, name: "Cleaning", slug: "cleaning" },
        { id: 4, name: "Repair", slug: "repair" },
      ];

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          json: async () => ({ categories: mockProductCategories }),
        })
        .mockResolvedValueOnce({
          json: async () => ({ categories: mockServiceCategories }),
        });

      const result = await listingsApi.fetchCategories();

      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(result.productCategories).toEqual(mockProductCategories);
      expect(result.serviceCategories).toEqual(mockServiceCategories);
    });

    it("should handle missing categories in response", async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({
          json: async () => ({}),
        })
        .mockResolvedValueOnce({
          json: async () => ({}),
        });

      const result = await listingsApi.fetchCategories();

      expect(result.productCategories).toEqual([]);
      expect(result.serviceCategories).toEqual([]);
    });
  });
});
