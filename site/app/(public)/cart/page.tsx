import CartPage from "@/components/CartPage";
import type { Metadata } from "next";

export default function CartRoute() {
  return <CartPage />;
}

export const metadata: Metadata = {
  title: "Cart",
  robots: {
    index: false,
    follow: false,
  },
};
