import React, { useState } from 'react';
import { useLocation } from "react-router-dom";
import products from "../../data/products.json";

const Shop = () => {
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);

 
  const showSearch = queryParams.get("search") === "true";

  const [searchText, setSearchText] = useState("");

  return (
    <div>

    
      {showSearch && (
        <input
        className='bg-black text-white p-2 m-4 rounded-lg w-1/2'
        
          type="text"
          placeholder="Search products..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      )}

      <div className="p-6 bg-[#FFEDD4] ">
        <h1 className="text-2xl font-bold mb-6 text-center">Our best products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 ">
          {products
            .filter(product =>
              product.title.toLowerCase().includes(searchText.toLowerCase())
            )
            .map(product => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover rounded-lg cursor-pointer"
                />

                <h3 className="text-lg font-semibold mt-3 cursor-pointer">{product.title}</h3>
                <p className="text-gray-600 mt-1 cursor-pointer">${product.price}</p>

                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                  Add to cart
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
