import type { ReactNode } from "react";
import {
  ArrowUpRight,
  LogOut,
  MapPin,
  Package,
  ShieldCheck,
  User,
} from "lucide-react";

export interface IMenuItem {
  id: string;
  icon: ReactNode;
  title: string;
  link?: string;
  adminOnly?: boolean;
  isLogout?: boolean;
}

// ۱. آیتم‌های منو در حالت «لاگین‌نشده» (مربوط به منوی موبایل)
export const guestMenuItems: IMenuItem[] = [
  {
    id: "signin",
    title: "Sign In",
    link: "/login",
    icon: <User className="w-4 h-4 text-zinc-500" />,
  },
  {
    id: "products",
    title: "Products",
    link: "/products",
    icon: <ArrowUpRight className="w-4 h-4 text-zinc-500" />,
  },
  {
    id: "deals",
    title: "Deals",
    link: "/deals",
    icon: <ArrowUpRight className="w-4 h-4 text-zinc-500" />,
  },
];

// ۲. آیتم‌های منو در حالت «لاگین‌شده» (دراپ‌داون پروفایل کاربر)
export const userMenuItems: IMenuItem[] = [
  {
    id: "orders",
    title: "My Orders",
    link: "/orders",
    icon: <Package className="w-4 h-4 text-zinc-500" />,
  },
  {
    id: "addresses",
    title: "Addresses",
    link: "/addresses",
    icon: <MapPin className="w-4 h-4 text-zinc-500" />,
  },
  {
    id: "products",
    title: "Products",
    link: "/products",
    icon: <ArrowUpRight className="w-4 h-4 text-zinc-500" />,
  },
  {
    id: "deals",
    title: "Deals",
    link: "/deals",
    icon: <ArrowUpRight className="w-4 h-4 text-zinc-500" />,
  },
  {
    id: "admin",
    title: "Admin Panel",
    link: "/admin",
    adminOnly: true,
    icon: <ShieldCheck className="w-4 h-4 text-orange-600" />,
  },
  {
    id: "logout",
    title: "Logout",
    isLogout: true,
    icon: <LogOut className="w-4 h-4 text-rose-500" />,
  },
];

