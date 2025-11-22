import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaSearch } from "react-icons/fa";

const Header = () => {
  const navigate1 = useNavigate();
  const navigate2 = useNavigate();

  const handelsearchClick = () => {
    navigate1("/shop?search=true");
  };

  const addTocart = () => {
    navigate2("/cart")
  };
 

  return (
    <header className="w-full h-[50px] bg-[#9F9FA9] flex items-center justify-between px-8 shadow-md">
      <div className="flex items-center">
        <span className="text-2xl font-extrabold text-black tracking-wide">
          GGOCI
        </span>
      </div>

      <nav className="flex items-center gap-6">
        <Link
          to="/"
          className="text-sm text-black font-semibold cursor-pointer hover:underline"
        >
          HOME
        </Link>
        <Link
          to="/shop"
          className="text-sm text-black font-semibold cursor-pointer hover:underline"
        >
          SHOP
        </Link>
        <Link
          to="/about"
          className="text-sm text-black font-semibold cursor-pointer hover:underline"
        >
          ABOUT US
        </Link>
        <Link
          to="/contact"
          className="text-sm text-black font-semibold cursor-pointer hover:underline"
        >
          CONTACT
        </Link>
      </nav>

      <div className="flex items-center gap-4">
       
        <FaSearch
          onClick={handelsearchClick}
          className="text-black text-xl cursor-pointer hover:text-red-700 transition-colors duration-200"
        />

        <FaShoppingCart 
        onClick={addTocart}
        className="text-black text-xl cursor-pointer hover:text-red-700 transition-colors duration-200" />
      </div>
    </header>
  );
};

export default Header;
