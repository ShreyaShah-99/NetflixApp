import React from 'react';

const ReasonsToJoin = () => {
  const reasons = [
    {
      title: "Enjoy on your TV",
      description: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
      image: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png",
      video: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-0819.m4v"
    },
    {
      title: "Download your shows to watch offline",
      description: "Save your favorites easily and always have something to watch.",
      image: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg"
    },
    {
      title: "Watch everywhere",
      description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      image: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/device-pile-in.png",
      video: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-devices-in.m4v"
    },
    {
      title: "Create profiles for kids",
      description: "Send kids on adventures with their favorite characters in a space made just for them—free with your membership.",
      image: "https://occ-0-2482-2164.1.nflxso.net/dnm/api/v6/19OhWN2dO19C9txTON9tvTFtefw/AAAABVr8nYuAg0xDpXDv0VI9HUoH7r2aGp4TKRCsKNQrMwxzTtr-NlwOHeS8bCI2oeZddmu3nMYr3j9MjYhHyjBASb1FaOGYZNYvPBCL.png?r=54d"
    }
  ];

  return (
    <section className="bg-netflix-black ">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-white text-3xl md:text-3xl font-bold text-center mb-16">
          More reasons to join
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-6 backdrop-blur-sm border border-gray-700/30">
              <div className="relative mb-4 h-32 flex items-center justify-center">
                {reason.video ? (
                  <div className="relative">
                    <img src={reason.image} alt={reason.title} className="h-24 object-contain" />
                    <video 
                      className="absolute top-2 left-4 h-16 w-auto" 
                      autoPlay 
                      playsInline 
                      muted 
                      loop
                    >
                      <source src={reason.video} type="video/mp4" />
                    </video>
                  </div>
                ) : (
                  <img src={reason.image} alt={reason.title} className="h-24 object-contain" />
                )}
              </div>
              
              <h3 className="text-white text-xl font-semibold mb-3">
                {reason.title}
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonsToJoin;