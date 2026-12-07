import { Menu, User, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-app-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4">
        <span className="flex items-center gap-2 text-[22px] font-medium shrink-0">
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
        </span>
        <div className="w-full flex items-center justify-end gap-4 lg:gap-10">
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
            <Link to="/">Home</Link>
           <Link to="/products">Products</Link>
            <Link to="/Deals">Deals</Link>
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
                className="w-full pl-8 p-2 bg-orange-50 rounded-full ring ring-app-orange/15 focus:ring-app-orange/30"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-xl">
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
              className="lucide lucide-shopping-cart size-5 text-zinc-900"
              aria-hidden="true"
            >
              <circle cx="8" cy="21" r="1"></circle>
              <circle cx="19" cy="21" r="1"></circle>
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
            </svg>
          </button>
          <div className="relative">
            <div className="flex items-center gap-2">
              <a
                href=""
                className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-950 rounded-full hover:bg-green-950-light transition-colors"
              >
                <User />
                SignIn
              </a>
              <button
                type="button"
                className="md:hidden text-zinc-900 relative z-50"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle menu"
              >
                {isOpen ? <X /> : <Menu />}
              </button>

              {isOpen && (
                <>
                  <nav className="md:hidden absolute right-0 top-12 w-48 bg-white border border-zinc-200 rounded-2xl shadow-lg p-4 z-40">
                    <div className="flex flex-col gap-3 text-sm font-medium text-zinc-700">
                      <a
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="hover:text-orange-500 transition-colors"
                      >
                        Home
                      </a>
                      <a
                        href="/products"
                        onClick={() => setIsOpen(false)}
                        className="hover:text-orange-500 transition-colors"
                      >
                        Products
                      </a>
                      <a
                        href="/deals"
                        onClick={() => setIsOpen(false)}
                        className="hover:text-orange-500 transition-colors"
                      >
                        Deals
                      </a>
                    </div>
                  </nav>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
