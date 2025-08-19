import React from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieSlider from './components/MovieSlider';
import ReasonsToJoin from './components/ReasonsToJoin';
import FAQ from './components/FAQ';
import './index.css';

function App() {
  return (
    <div className="bg-netflix-black min-h-screen">
      <Header />
      <Banner />
      <div className="relative -mt-20 z-20">
        <div className="bg-netflix-black pt-16">
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mb-8" style={{borderRadius: '200px 200px 0 0'}}></div>
          <div className="" style={{borderRadius: '80% 80% 40% 40%'}}>
            <MovieSlider title="Trending Now" />
          </div>
        </div>
      </div>
      <ReasonsToJoin />
      <FAQ />
    </div>
  );
}

export default App;