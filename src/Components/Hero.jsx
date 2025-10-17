import React from 'react'

const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-start justify-center text-left">
      <h1 className="text-4xl sm:text-5xl text-white font-extrabold leading-tight mb-5">
        Why stay hungry when you can order from <span className="text-red-600">KuEats</span>
      </h1>

      <p className="text-white text-xl mb-8 max-w-2xl">
        KuEats enables Karachi University students to conveniently order meals from any campus canteen — near or far.
        With efficient delivery, real-time tracking, and secure payment options, KuEats ensures your food arrives fresh,
        fast, and right on time, even during your busiest breaks.
      </p>

      <div className="flex flex-wrap gap-4">
        <button className="px-6 py-3 rounded-full bg-red-800 text-white font-semibold shadow hover:bg-red-500 transition-all ease-in-out duration-700">
          Order Now
        </button>
        <button className="px-6 py-3 rounded-full border text-white border-gray-300 hover:bg-red-700 transition-all ease-in-out duration-700 font-semibold">
          Download App
        </button>
      </div>

      <div className="mt-10 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500">⭐</div>
          <div>
            <div className="text-lg text-white font-bold">4.8</div>
            <div className="text-sm text-white">App rating</div>
          </div>
        </div>
        <div className="border-l h-10 border-gray-400" />
        <div className="text-white text-sm">2,381+ Downloads</div>
      </div>

      {/* White HR line */}
      <div className="flex justify-center mt-16 mb-4 w-full">
        <hr className="w-3/4 border-t-2 border-white" />
      </div>
    </div>
  )
}

export default Hero
