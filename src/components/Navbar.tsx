"use client";
import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";
import { useSelector } from "react-redux";
import { useGetUserQuery } from "@/services/authApi";
import { userInfoAPi } from "@/utilis/api";
import { useEffect, useState } from "react";
import api from "@/utilis/axios";

const Navbar = () => {
  // const user = useSelector((state: any) => state.auth.user);
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await api.get("/user");
        setUser(res.data);
      } catch (e) {
        console.log("User fetch error:", e);
      }
    }

    fetchUser();
  }, []);
  return (
    <nav className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      {/* LEFT */}
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.png"
          alt="TrendLama"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block text-md font-medium tracking-wider">
          TRENDLAMA.
        </p>
      </Link>
      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCartIcon />
        {user.name ? user.email : <Link href="/login">Sign in</Link>}
      </div>
    </nav>
  );
};

export default Navbar;
