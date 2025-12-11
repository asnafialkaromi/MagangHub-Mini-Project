import type { Product, ProductApiResponse } from "@/types/productTypes";
import { http } from "./http";

export const productService = {
    async getProducts(): Promise<Product[]> {
        const response = await http.get<ProductApiResponse>("/products");
        return response.data.products;
    }
}