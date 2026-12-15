import {  useParams } from "react-router";
import { useProducts } from "../hooks/useProducts";
import { Minus, Plus, Star } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { useState } from "react";
import ProductReviews from "@/components/Product_details/ProductReviews";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: products, isPending, isError } = useProducts();
  const { items, addToCart } = useCartStore();
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  // ۱. اول لودینگ و خطا
  if (isPending) return <div>در حال دریافت اطلاعات...</div>;
  if (isError) return <div>خطا در ارتباط با سرور!</div>;

  // ۲. اینجا اول محصول را پیدا می‌کنی:
  const product = products?.find((item) => String(item.id) === id);

  // ۳. بررسی می‌کنی اگر نبود، خارج شود:
  if (!product) {
    return <div>محصول پیدا نشد!</div>;
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-10">
            {/* ستون تصویر */}
            <div className="flex items-center justify-center bg-zinc-50 rounded-xl p-6">
              <img
                src={product.image}
                alt={product.name}
                className="max-height: 400px;
 object-contain rounded-lg"
              />
            </div>

            {/* ستون جزئیات و قیمت */}
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="text-2xl md:text-3xl font-bold text-zinc-800">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-orange-500">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-zinc-400 line-through text-sm">
                    ${product.originalPrice}
                  </span>
                )}
                {product.unit && (
                  <span className="text-zinc-500 text-sm">
                    / {product.unit}
                  </span>
                )}
              </div>

              {product.description && (
                <p className="text-zinc-600 leading-relaxed text-sm">
                  {product.description}
                </p>
              )}

              {/* دکمه افزودن به سبد خرید */}
              <div className="flex pt-4 items-center gap-8">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="w-full md:w-auto px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors shadow-sm"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() =>
                    setSelectedQuantity((quantity) => Math.max(1, quantity - 1))
                  }
                  className="flex h-6 w-6 items-center justify-center rounded border border-gray-300 bg-white text-gray-600 hover:bg-gray-50"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-4 text-center text-xs font-bold">
                  {selectedQuantity}
                </span>
                <button
                  onClick={() =>
                    setSelectedQuantity((quantity) => quantity + 1)
                  }
                  className="flex h-6 w-6 items-center justify-center rounded border border-gray-300 bg-white text-gray-600 hover:bg-gray-50"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section>
        <ProductReviews productId={product.id}/>
      </section>
    </div>
  );
};

export default ProductDetailPage;
