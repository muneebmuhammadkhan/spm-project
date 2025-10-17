import React from 'react'

const OurFeatures = () => {
  return (
    <div>
      <section id="features" className="px-6 md:px-16 py-3">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl text-white font-bold mb-10">Our Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="border border-gray-100  bg-[rgba(255,255,255,.1)] rounded-2xl shadow p-8">
              <div className="text-4xl mb-3">📱📲</div>
              <h3 className="font-bold text-xl text-white mb-2">Easy To Order</h3>
              <p className="text-white text-sm">
                Select your favorite canteen and place your order in seconds.
              </p>
            </div>

            <div className="border border-gray-100 bg-[rgba(255,255,255,.1)] rounded-2xl shadow p-8">
              <div className="text-4xl mb-3">🛵</div>
              <h3 className="font-bold text-xl text-white mb-2">Fastest Delivery</h3>
              <p className="text-white text-sm">
                On Campus Riders will deliver the food hot & fresh with minimal charges.
              </p>
            </div>

            <div className="border border-gray-100 bg-[rgba(255,255,255,.1)] rounded-2xl shadow p-8">
              <div className="text-4xl mb-3">💷💳</div>
              <h3 className="font-bold text-xl text-white mb-2">Flexible Payments</h3>
              <p className="text-white text-sm">
                We offer multiple payment options (POS, COD, Bank Transfer), etc.
              </p>
            </div>
          </div>
        </div>

        {/* Fixed HR */}
        <div className="flex justify-center mt-12 mb-4">
          <hr className="w-3/4 border-t-2 border-white" />
        </div>
      </section>
    </div>
  )
}

export default OurFeatures
