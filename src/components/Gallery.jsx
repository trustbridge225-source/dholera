import React, { useState } from 'react';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Plots', 'Infrastructure', 'Amenities'];

  const images = [
    { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2064&auto=format&fit=crop', category: 'Plots', title: 'Premium Residential Parcels' },
    { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop', category: 'Infrastructure', title: 'Smart City Roads' },
    { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070&auto=format&fit=crop', category: 'Amenities', title: 'Luxury Club House' },
    { src: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2070&auto=format&fit=crop', category: 'Infrastructure', title: 'Metro Connectivity' },
    { src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop', category: 'Plots', title: 'Commercial Zones' },
    { src: 'https://images.unsplash.com/photo-1542314831-c6a4d14b4c3b?q=80&w=2070&auto=format&fit=crop', category: 'Amenities', title: 'Lush Parks & Gardens' },
  ];

  const filteredImages = activeTab === 'All' ? images : images.filter(img => img.category === activeTab);

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl mb-8 md:mb-0">
            <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-2">Visual Tour</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">Our Masterpiece Gallery</h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === category 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
              <img 
                src={image.src} 
                alt={image.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2 block">{image.category}</span>
                <h4 className="text-white text-xl font-bold">{image.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
