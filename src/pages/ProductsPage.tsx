import { Link } from "react-router";

import { ArrowDown, Home, SlidersHorizontal } from "lucide-react";
import Sidebar from "../components/ProductsComponents/Sidebar";
import ProductCard from "../components/common/ProductCard";

import { useProducts } from "../hooks/useProducts";
import { useState } from "react";

const ProductsPage = () => {
  const { data: products, isError } = useProducts();
   const [selectedCategory, setSelectedCategory] = useState("ALL");
  if (isError) return <p>Error</p>;
  
  return (
    <div className="min-h-screen">
      <div className=" min-h-screen bg-app-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="flex items-center gap-2 text-sm text-app-text-light mb-6">
            <Link to="/">
              <Home />
            </Link>
            <span>All products</span>
          </nav>
          <div className="flex">
            <Sidebar />
            <div>
              <div className="">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h1 className="text-2xl font-semibold text-app-green">
                      All Products
                    </h1>
                    <p className="text-sm text-app-text-light mt-0.5">
                      25 products found
                    </p>
                  </div>
                  <div className="flex flex-col lg:items-center gap-3 text-sm   border-green-950">
                    <button className="flex lg:hidden border rounded-xl p-2 gap-1 items-center cursor-pointer hover:bg-gray-50">
                      <SlidersHorizontal size={21}/>
                      Filters
                    </button>
                    <select className="p-2 text-sm  rounded-xl border border-green-950 focus:border-green-600 cursor-pointer">
                      <option>Newest</option>
                      <option >Price: Low → High</option>
                      <option>Price: High → Low</option>
                      <option>Top Rated</option>
                      <option>A → Z</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-8">
                  {products?.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
