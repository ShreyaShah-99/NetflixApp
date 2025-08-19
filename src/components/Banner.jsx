import React from 'react';
import image from '../assets/bannerbg.jpg'

const Banner = () => {
  return (
    <section className="relative h-[100vh] flex items-center justify-center text-center">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.8) 100%), url(${image})`
        }}
      />
      
      <div className="relative z-10 max-w-3xl px-4">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
          Unlimited movies, TV shows and more
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-4 text-white">
          Watch anywhere. Cancel anytime.
        </p>
        <p className="text-base md:text-lg mb-8 text-white">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto">
          <input 
            type="email" 
            placeholder="Email address"
            className="flex-1 px-4 py-3 text-black rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-netflix-red"
          />
          <button className="bg-netflix-red text-white px-6 py-3 rounded-sm font-semibold hover:bg-red-700 transition-colors text-lg">
            Get Started 
          </button>
        </div>
      </div>
    </section>
  );
};

export default Banner;