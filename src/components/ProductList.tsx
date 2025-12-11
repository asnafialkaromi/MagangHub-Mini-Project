import type { Product } from "@/types/productTypes";
import starIcon from "../assets/starIcon.svg";

export default function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="flex gap-4 bg-white border rounded-lg p-4 hover:shadow-md transition cursor-pointer"
          data-aos="fade-up"
          data-aos-delay={index * 50}
        >
          <div className="w-32 h-32 shrink-0">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-contain bg-gray-100 rounded-md"
            />
          </div>
          <div className="flex flex-col justify-between grow">
            <div>
              <h2 className="text-lg text-gray-900 font-semibold line-clamp-1">
                {product.title}
              </h2>
              <p className="text-sm text-gray-600 line-clamp-2">
                {product.description}
              </p>
            </div>

            <div className="flex items-center justify-between mt-2">
              <span className="text-xl font-bold text-gray-900">
                ${product.price}
              </span>
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <img src={starIcon} alt="Star Icon" className="w-4" />{" "}
                {product.rating}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
