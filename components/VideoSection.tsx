'use client';

import { useState } from 'react';

export default function VideoSection() {
  const [activeVideo, setActiveVideo] = useState(0);

  const videos = [
    {
      id: 1,
      title: 'Premium Sahiwal Cattle Collection',
      youtubeId: 'dQw4w9WgXcQ',
      thumbnail: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Explore our exclusive collection of premium Sahiwal cattle',
    },
    {
      id: 2,
      title: 'Professional Palai Services',
      youtubeId: 'dQw4w9WgXcQ',
      thumbnail: 'https://images.pexels.com/photos/460537/pexels-photo-460537.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Learn about our expert animal care and fattening services',
    },
    {
      id: 3,
      title: 'Cattle Market Tour - Karachi',
      youtubeId: 'dQw4w9WgXcQ',
      thumbnail: 'https://images.pexels.com/photos/36347/cow-pasture-animal-almabtrieb.jpg?auto=compress&cs=tinysrgb&w=800',
      description: 'Virtual tour of our state-of-the-art cattle market facility',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-neutral-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxNmEzNGEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Featured Videos
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            See Our <span className="gradient-text">Collection</span>
          </h2>
          <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
            Watch our featured videos showcasing premium livestock and professional services
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-hard bg-neutral-900 mb-8 animate-scale-in">
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videos[activeVideo].youtubeId}?rel=0&modestbranding=1`}
                title={videos[activeVideo].title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="text-center mb-8">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-neutral-900 mb-2">
              {videos[activeVideo].title}
            </h3>
            <p className="text-neutral-600 text-lg">
              {videos[activeVideo].description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => setActiveVideo(index)}
                className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${
                  activeVideo === index
                    ? 'ring-4 ring-primary-500 shadow-hard scale-105'
                    : 'hover:ring-2 hover:ring-primary-300 hover:shadow-medium hover:scale-102'
                }`}
              >
                <div className="relative h-48">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${
                    activeVideo === index ? 'scale-0' : 'group-hover:scale-110'
                  }`}>
                    <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-hard">
                      <svg className="w-8 h-8 text-primary-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>

                  {activeVideo === index && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="px-4 py-2 bg-primary-600 text-white rounded-full text-sm font-semibold shadow-medium">
                        Now Playing
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h4 className="text-white font-semibold text-sm line-clamp-2">
                      {video.title}
                    </h4>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://youtube.com/@cattlemarketkarachi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-red-600 text-white px-8 py-4 rounded-xl font-bold shadow-medium hover:shadow-hard transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>Visit Our YouTube Channel</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}