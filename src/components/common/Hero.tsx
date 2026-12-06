import { ArrowRight } from "lucide-react";


const Hero = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="">
        <section className="relative overflow-hidden  min-height: 540px mb-10 rounded-3xl flex items-center">
          <img
            src="public/hero_bg.jpeg"
            alt="vegtables image"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r  from-[#3d6b4a]"></div>

          {/* ----- */}
          <div className="relative sm:px-6 lg:px-8 py-20 ">
            <div className="max-w-xl xl:pl-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-orange-300 bg-orange-300/10 rounded-full mb-5">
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
                  className="lucide lucide-leaf size-3"
                  aria-hidden="true"
                >
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                </svg>
                Farm-Fresh & Organic
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5">
                Nourish your home with
                <span className="text-orange-300">Earth's finest</span>
              </h1>
              <p className="text-base text-white/70 leading-relaxed mb-8 max-w-md">
                Fresh, organic groceries delivered from local farms to your
                doorstep. Quality you can taste, convenience you deserve.
              </p>
              <div className="flex gap-3">
                <a
                  href=""
                  className="flex items-center px-7 py-3 bg-orange-400 text-white font-semibold rounded-full hover:bg-orange-500 transition-all flex-center gap-2 active:scale-[0.98]"
                >
                  Shop Now
                  <ArrowRight size={15} />
                </a>
                <a
                  href=""
                  className="px-7 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all border border-white/20"
                >
                  Browse Categories
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Hero