import { Bike, Lock, Mail, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useSignUp } from "@/hooks/useSignUp";
import type { SignUpRequest } from "@/types/auth";

const SignUpForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpRequest>();

  const { mutate, isPending, error } = useSignUp();
  const navigate = useNavigate();

  const onSubmit = (formData: SignUpRequest) => {
    mutate(formData, {
      onSuccess: () => {
        navigate("/"); // هدایت به صفحه اصلی پس از ثبت‌نام موفق
      },
    });
  };

  return (
    <main className="min-h-screen bg-[#faf8f1] md:grid md:grid-cols-2">
      {/* بخش بنر تصویر */}
      <section className="relative hidden min-h-screen items-center justify-center overflow-hidden md:flex">
        <img
          src="/hero_bg.jpeg"
          alt="vegetables image"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#003b22]/70" />

        <div className="relative z-10 max-w-xl px-10 text-center text-white">
          <h1 className="text-4xl font-bold leading-tight lg:text-5xl">
            Welcome to InstantMart
          </h1>

          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-white/90">
            Fresh groceries and organic produce, delivered to your doorstep.
          </p>
        </div>
      </section>

      {/* بخش فرم ثبت‌نام */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          {/* لوگو */}
          <div className="mb-8 flex items-center justify-center gap-2">
            <Bike className="h-8 w-8 text-[#063b22]" strokeWidth={2.5} />
            <span className="text-2xl font-bold text-[#063b22]">
              InstantMart
            </span>
          </div>

          {/* عنوان و لینک ورود */}
          <header className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-[#17251d] sm:text-3xl">
              Sign up for an account
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-orange-600 hover:text-orange-700"
              >
                Sign in
              </Link>
            </p>
          </header>

          {/* نمایش خطای سرور */}
          {error && (
            <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600 border border-red-200">
              {(error as any)?.response?.data?.message ||
                "Registration failed. Please try again."}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* فیلد نام (Name) */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#26352c]"
              >
                Name
              </label>

              <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 transition focus-within:border-green-800 focus-within:ring-2 focus-within:ring-green-800/15">
                <User className="h-5 w-5 shrink-0 text-gray-500" />

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  })}
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
              {errors.name && (
                <span className="mt-1 block text-xs text-red-500">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* فیلد ایمیل (Email) */}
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
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email format",
                    },
                  })}
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
              {errors.email && (
                <span className="mt-1 block text-xs text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* فیلد رمز عبور (Password) */}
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
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
              {errors.password && (
                <span className="mt-1 block text-xs text-red-500">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* دکمه ثبت‌نام */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl bg-[#003b22] py-3 text-sm font-semibold text-white transition hover:bg-[#07532f] focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isPending ? "Creating account..." : "Sign Up"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default SignUpForm;
