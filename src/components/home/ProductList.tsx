import { useState } from "react";
import { useProducts } from "../../hooks/useProducts";
import { ArrowRight, Plus } from "lucide-react";
import ProductCard from "../common/ProductCard";
 

const ProductList = () => { 
  const { data: product, isLoading, isError } = useProducts();
   const [showAll, setShowAll] = useState(false);
   const VisibleProducts = showAll ? product : product?.slice(0, 6);
  if (isLoading) return <p>is Loading</p>;
  if (isError) return <p>Error</p>;
 
  return (
    <section>
      <div className="flex justify-between p-3 ">
        <div>
          <h2 className="text-2xl font-semibold px-1">Popular Products</h2>
          <p className="text-sm text-app-text-light mt-1">
            Top-rated products this season
          </p>
        </div>
        <button type="button" onClick={()=>setShowAll(true)}
        className="text-sm font-semibold text-orange-600 hover:text-orange-800 flex items-center gap-1 transition-colors"
          >
          View All
          <ArrowRight/>
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5  gap-4 xl:gap-8 ">
        {VisibleProducts?.map((item) => (
         <ProductCard key={item.id} product={item}/>
        ))}
        
      </div>
    </section>
  );
};

export default ProductList;
