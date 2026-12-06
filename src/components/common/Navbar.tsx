import { User, X } from "lucide-react";
import { useState } from "react";
const Navbar = () => {
  const [isOpen,setIsOpen] = useState(false)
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
        <form className="w-full flex items-center justify-end gap-4 lg:gap-10">
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
            <a href="">Home</a>
            <a href="">Products</a>
            <a href="">Deals</a>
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
        </form>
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
            <div className="flex-center gap-2">
              <a
                href=""
                className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-950 rounded-full hover:bg-green-950-light transition-colors"
              >
                <User />
                SignIn
              </a>
               {setIsOpen && (
              <button type="button" onClick={() => setIsOpen((prev) => !prev)}> 
                    
                :<X/>
              </button>
                )}

              
             
            
              {isOpen && (
                <>
                  <nav className="flex flex-col gap-4 mt-6 text-sm text-zinc-700">
                    <a
                      href="/"
                      onClick={() => setIsOpen(false)}
                      className="hover:text-app-orange transition-colors"
                    >
                      Home
                    </a>
                    <a
                      href="/products"
                      onClick={() => setIsOpen(false)}
                      className="hover:text-app-orange transition-colors"
                    >
                      Products
                    </a>
                    <a
                      href="/deals"
                      onClick={() => setIsOpen(false)}
                      className="hover:text-app-orange transition-colors"
                    >
                      Deals
                    </a>
                  </nav>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar