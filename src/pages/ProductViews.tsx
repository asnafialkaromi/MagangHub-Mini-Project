import React from "react";
import ProductBar from "../components/ProductBar";
import ProductList from "../components/ProductList";
import ProductGrid from "../components/ProductGrid";
import { productService } from "@/api/productService";
import type { Product } from "@/types/productTypes";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductListSkeleton from "@/components/ProductListSkeleton";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

export default function ProductViews() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string>("");
  const [isGrid, setIsGrid] = React.useState(true);
  const [products, setProducts] = React.useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await productService.getProducts();
      setProducts(data);
    } catch (error) {
      setError("Gagal mengambil data produk");
    } finally {
      setLoading(false);
    }
  };

  const getIsGridLocalStorage = () => {
    const isGrid = localStorage.getItem("isGrid") as string;
    setIsGrid(isGrid === "true");
  };

  const setGridView = () => {
    setIsGrid((prevIsGrid: boolean | null) => {
      const newIsGrid = !prevIsGrid;
      localStorage.setItem("isGrid", newIsGrid ? "true" : "false");
      return newIsGrid;
    });
  };

  React.useEffect(() => {
    fetchProducts();
    getIsGridLocalStorage();
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <div className="p-4 space-y-4 overflow-hidden">
      <ProductBar isGrid={isGrid} onClick={setGridView} />
      {loading && (isGrid ? <ProductGridSkeleton /> : <ProductListSkeleton />)}

      {error && <p className="text-center text-red-500">{error}</p>}

      {products?.length === 0 && !loading && !error && (
        <p className="text-center text-gray-600">Tidak ada produk</p>
      )}

      {!loading && isGrid ? (
        <ProductGrid products={products} />
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
}
