import CartDrawer from "../common/cart/CartDrawer";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar"
import {Outlet} from 'react-router'

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#fbf9f4] flex flex-col font-sans text-neutral-900">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
      <Footer/>
      <CartDrawer/>
    </div>
  );
};

export default MainLayout