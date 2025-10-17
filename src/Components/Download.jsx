import React from 'react'

const Download = () => {
  return (
       <div className="max-w-7xl mx-auto px-4 text-center py-20">
          <h2 className="text-4xl text-white font-bold mb-6">Download the KuEats App</h2>
          <p className="text-white mb-8">Order your favorite food anytime, anywhere. Get it now on Android or iOS . Also get 10% discount on your first order.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 rounded-xl bg-black text-white flex items-center gap-2 font-semibold"><span>G</span>Google Play</button>
            <button className="px-6 py-3 rounded-xl bg-gray-800 text-white flex items-center gap-2 font-semibold"><span>A</span>App Store</button>
          </div>
        </div>
    
  )
}

export default Download
