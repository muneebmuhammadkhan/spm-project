import React from 'react'

const HowItWorks = () => {
  return (
    <div>
      <section id="howitworks" className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl text-white font-bold mb-10">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            
            <div className="flex flex-col items-center rounded-2xl bg-[rgba(255,255,255,.1)] border border-gray-100 py-3 transition-all ease-in-out hover:scale-105 hover:bg-red-500 duration-700">
              <img
                src="../Images/canteen.jpg"
                alt="step1"
                className="w-95 h-60 object-cover rounded-2xl mb-4"
              />
              <h3 className="font-semibold text-white text-lg mb-2">
                Choose your Favourite Canteen
              </h3>
              <p className="text-white text-center text-sm">
                Pick from all the canteens across campus offering delicious meals.
              </p>
            </div>

            
            <div className="flex flex-col items-center rounded-2xl bg-[rgba(255,255,255,.1)] border border-gray-100 py-3 transition-all ease-in-out hover:scale-105 hover:bg-red-500 duration-700">
              <img
                src="../Images/Track-your-order.webp"
                alt="step2"
                className="w-95 h-60 object-cover rounded-2xl mb-4"
              />
              <h3 className="font-semibold text-white text-lg mb-2">Track in real-time</h3>
              <p className="text-white text-center text-sm">
                Watch your food being prepared and delivered live on the map.
              </p>
            </div>

            
            <div className="flex flex-col items-center rounded-2xl bg-[rgba(255,255,255,.1)] border border-gray-100 py-3 transition-all ease-in-out hover:scale-105 hover:bg-red-500 duration-700">
              <img
                src="../Images/payment.jpg"
                alt="step3"
                className="w-95 h-60 object-cover rounded-2xl mb-4"
              />
              <h3 className="font-semibold text-white text-lg mb-2">
                Easy & reliable payments
              </h3>
              <p className="text-white text-center text-sm">
                Multiple secure payment options for a smooth checkout experience.
              </p>
            </div>
          </div>
        </div>

        
        <div className="flex justify-center mt-16 mb-4">
          <hr className="w-3/4 border-t-2 border-white" />
        </div>
      </section>
    </div>
  )
}

export default HowItWorks