import {
  ArrowUpRight,
  ChevronDown,
  LogOut,
  MapPin,
  Menu,
  Package,
  ShieldCheck,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCartStore } from "../../store/useCartStore";
import { guestMenuItems, userMenuItems } from "@/data/menuItems";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { guest, user } = useAuth();
  const navigate = useNavigate();
  const { openCart, items } = useCartStore();

  // انتخاب لیست منو بر اساس وضعیت ورود
  const currentMenuItems = guest ? userMenuItems : guestMenuItems;

  // تابع خروج از حساب کاربری
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsOpen(false);
    navigate("/login");
    window.location.reload();
  };
  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : user?.email
      ? user.email.charAt(0).toUpperCase()
      : "U";
  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-app-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[22px] font-medium shrink-0"
        >
          InstantMart
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-bike"
            aria-hidden="true"
          >
            <circle cx="18.5" cy="17.5" r="3.5"></circle>
            <circle cx="5.5" cy="17.5" r="3.5"></circle>
            <circle cx="15" cy="5" r="1"></circle>
            <path d="M12 17.5V14l-3-3 4-3 2 3h2"></path>
          </svg>
        </Link>

        {/* Center Links & Search */}
        <div className="w-full flex items-center justify-end gap-4 lg:gap-10">
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/deals">Deals</Link>
          </div>
          <div className="hidden sm:flex flex-1 max-w-sm text-xs sm:text-sm">
            <div className="relative w-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-search absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-zinc-500"
                aria-hidden="true"
              >
                <path d="m21 21-4.34-4.34"></path>
                <circle cx="11" cy="11" r="8"></circle>
              </svg>
              <input
                type="text"
                placeholder="Search for groceries..."
                className="w-full pl-8 p-2 bg-orange-50 rounded-full ring ring-app-orange/15 focus:ring-app-orange/30 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 relative">
          {/* Cart Button */}
          <button
            type="button"
            onClick={openCart}
            className="relative p-2 rounded-xl hover:bg-zinc-100 transition-colors"
          >
            <ShoppingCart className="h-6 w-6 text-gray-700" />
            {items.length > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                {items.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* User Profile Dropdown (وقتی کاربر لاگین کرده باشد) */}
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 focus:outline-none cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-emerald-950 text-white font-semibold flex items-center justify-center text-sm uppercase">
                  {userInitial}
                </span>
                <ChevronDown className="w-4 h-4 text-zinc-600" />
              </button>

              {/* دراپ‌داون پروفایل کاربر مطابق عکس */}
              {isUserMenuOpen && (
                <div className="absolute right-0 top-12 w-56 bg-white border border-zinc-200 rounded-2xl shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-zinc-100 mb-1">
                    <p className="text-sm font-semibold text-zinc-900 truncate">
                      {user.name || "User"}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">
                      {user.email}
                    </p>
                  </div>

                  <div className="flex flex-col">
                    {userMenuItems.map((item) => {
                      if (item.id === "logout") {
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors text-left border-t border-zinc-100 mt-1"
                          >
                            {item.icon}
                            {item.title}
                          </button>
                        );
                      }

                      return (
                        <Link
                          key={item.id}
                          to="{item.link}"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-2.5 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-orange-500 transition-colors"
                        >
                          <span className="flex items-center gap-3">
                            {item.icon}
                            {item.title}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            // اگر لاگین نبود: دکمه Sign In در دسکتاپ
            <Link
              to="/login"
              className="hidden md:flex items-center gap-2 px-4 py-2 text-sm  text-white bg-green-950 rounded-full hover:bg-green-900 transition-colors  whitespace-nowrap shrink-0 "
            >
              <User className="size-4 shrink-0" />
              Sign In
            </Link>
          )}

          {/* دکمه همبرگری موبایل */}
          {!user && (
             <button
            type="button"
            className="md:hidden text-zinc-900 p-1"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>

          )}
         
          {/* منوی بازشوی موبایل (حالت مهمان یا لیست عمومی) */}
          {!user && isOpen && (
            <div className="md:hidden absolute right-0 top-14 w-52 bg-white border border-zinc-200 rounded-2xl shadow-xl p-2 z-50 flex flex-col gap-1">
              {currentMenuItems.map((item) => {
                if (item.id === "logout") {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-left"
                    >
                      {item.icon}
                      {item.title}
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    to="{item.link}"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:text-orange-500 rounded-xl transition-colors"
                  >
                    {item.icon} className="size-4 text-zinc-500"
                    {item.title}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
