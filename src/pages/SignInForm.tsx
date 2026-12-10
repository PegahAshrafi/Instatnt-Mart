import { Bike, Lock, Mail } from "lucide-react";
const SignInForm = () => {
  return (
    <main className="min-h-screen bg-[#faf8f1] md:grid md:grid-cols-2">
      {/* بخش تصویر؛ در موبایل مخفی است */}
      <section className="relative hidden min-h-screen items-center justify-center overflow-hidden md:flex">
        <img
            src="public/hero_bg.jpeg"
             alt="vegtables image"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* لایه تیره روی تصویر */}
        <div className="absolute inset-0 bg-[#003b22]/70" />

        <div className="relative z-10 max-w-xl px-10 text-center text-white">
          <h1 className="text-4xl font-bold leading-tight lg:text-5xl">
            Welcome back to InstantMart
          </h1>

          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-white/90">
            Fresh groceries and organic produce, delivered to your doorstep.
          </p>
        </div>
      </section>

      {/* بخش فرم */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* لوگو */}
          <div className="mb-8 flex items-center justify-center gap-2">
            <Bike className="h-8 w-8 text-[#063b22]" strokeWidth={2.5} />
            <span className="text-2xl font-bold text-[#063b22]">
              InstantMart
            </span>
          </div>

          {/* عنوان و لینک ثبت‌نام */}
          <header className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-[#17251d] sm:text-3xl">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <a
                href="/signup"
                className="font-semibold text-orange-600 hover:text-orange-700"
              >
                Create one
              </a>
            </p>
          </header>

          {/* فرم ورود */}
          <form className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#26352c]"
              >
                Email Address
              </label>

              <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 transition focus-within:border-green-800 focus-within:ring-2 focus-within:ring-green-800/15">
                <Mail className="h-5 w-5 shrink-0 text-gray-500" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#26352c]"
              >
                Password
              </label>

              <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 transition focus-within:border-green-800 focus-within:ring-2 focus-within:ring-green-800/15">
                <Lock className="h-5 w-5 shrink-0 text-gray-500" />

                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#003b22] py-3 text-sm font-semibold text-white transition hover:bg-[#07532f] focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2"
            >
              Sign In
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default SignInForm;
