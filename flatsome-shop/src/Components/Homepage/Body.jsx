import React from 'react'
import pic11 from "../../pictures/pic1.jpg";
const Body = () => {
  
  return (
    <div>
         <div className=' w-full h-[451px] bg-[#460809]  flex items-center justify-between px-10  '>
          
          <div className="w-1/2">
        <h2 className="text-5xl font-bold ">ELEVATE YOUR</h2>
        <h1 className='text-7xl font-bold mb-10'>STYLE!</h1>
           <p className="text-gray-600 font-medium italic mb-6">
          Discover the best products at affordable prices. Find your favorites today!
        </p>
          <button
          className="bg-[#99A1AF] text-xs text-black px-2 py-1 rounded-full font-semibold 
                     hover:bg-[#99A1AF] hover:scale-105 transition-all duration-300 shadow-md"
        >
          Shop Now
        </button>
        
      </div>

       <div >
        <img
          src={pic11}
          alt="Shop"
         />
      </div>
      
         </div>

         <div className='w-full h-[700px] bg-[#E2E8F0]'>
          <div className='flex item-center justify-center'>
             <h1 className=' text-2xl font-bold mt-10'>THE BEST PRODUCTS</h1></div>
         </div>
    </div>
  )
}

export default Body