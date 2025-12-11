import type { Product } from "@/types/productTypes";
import starIcon from "../assets/starIcon.svg";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
      data-aos="fade-up"
    >
      {products.map((product, index) => (
        <div
          key={product.id}
          className="border rounded-lg p-4 bg-white hover:shadow-lg transition cursor-pointer space-y-4"
          data-aos="fade-up"
          data-aos-delay={index * 50}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-48 w-full object-contain bg-gray-100 rounded-md"
          />

          <h2 className="text-lg text-gray-900 font-semibold line-clamp-1">
            {product.title}
          </h2>
          <p className="text-sm text-gray-600 line-clamp-3 mt-1">
            {product.description}
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
            <span>$ {product.price}</span>
            <div className="h-4 w-px bg-gray-300" />
            <span className="flex items-center gap-1">
              <img src={starIcon} alt="Star Icon" className="w-4" />
              {product.rating}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
