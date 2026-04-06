import React from 'react';
import { Plane, Train, Zap, Building2, Leaf, Globe } from 'lucide-react';

const Highlights = () => {
  const highlights = [
    {
      icon: Plane,
      title: 'International Airport',
      description: 'Dholera International Airport, capable of handling 50 million passengers annually, bringing global connectivity.'
    },
    {
      icon: Train,
      title: 'High-Speed Connectivity',
      description: 'Ahmedabad-Dholera Expressway and MRTS (Metro) ensuring seamless travel within 45 minutes.'
    },
    {
      icon: Zap,
      title: 'Smart Infrastructure',
      description: 'Underground utility network, ICT-enabled administration, and 24x7 un-interrupted power & water supply.'
    },
    {
      icon: Building2,
      title: 'Industrial Hub',
      description: 'Home to defense, aviation, and electronics manufacturing hubs with immense employment opportunities.'
    },
    {
      icon: Leaf,
      title: 'Sustainable City',
      description: 'Green building certified infrastructure with extensive water recycling and renewable energy integration.'
    },
    {
      icon: Globe,
      title: 'Global Scale',
      description: 'Covering 920 sq km, Dholera SIR is the largest node on the Delhi-Mumbai Industrial Corridor (DMIC).'
    }
  ];

  return (
    <section id="highlights" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-2">Why Invest in Dholera?</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">World-Class Infrastructure</h3>
          <p className="text-gray-500 text-lg">
            Dholera Special Investment Region (SIR) is being developed with state-of-the-art facilities, making it a lucrative destination for real estate investment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div key={index} className="group p-8 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="h-7 w-7 text-emerald-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
