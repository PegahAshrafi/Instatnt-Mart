import ProductList from "../modules/ProductList";
import Hero from "./Hero";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProductList />
    </div>
  );
};

export default HomePage;
