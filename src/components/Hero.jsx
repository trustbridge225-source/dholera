import React from 'react';
import { ArrowRight, MapPin, ShieldCheck, TrendingUp } from 'lucide-react';

const Hero = ({ openForm }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden w-full bg-slate-900">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Dholera Smart City Architecture" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-linear-to-tr from-gray-950 via-gray-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full md:top-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/15 backdrop-blur-md border border-emerald-500/30 px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-100 text-xs sm:text-sm font-medium tracking-wide uppercase">Premium Plots in Dholera SIR</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
            Invest in India's <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-teal-300 to-emerald-200">
              First Smart City
            </span>
          </h1>
          
          <p className="text-base sm:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
            Experience the future of urban living in Dholera SIR. Secure high-yield residential and commercial plots in the world's most advanced industrial city.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-16">
            <button 
              className="bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center group" 
              onClick={() => window.open('/brochure.pdf', '_blank')}
            >
              Download Brochure
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={openForm} 
              className="bg-white/10 hover:bg-white/20 active:scale-95 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all text-center"
            >
              Schedule Site Visit
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-12 py-10 border-t border-white/10">
            {[
              { icon: MapPin, title: 'Strategic Location', desc: 'Direct access to Ahmedabad-Dholera Expressway' },
              { icon: ShieldCheck, title: 'Government Approved', desc: 'Clear title & RERA registered projects' },
              { icon: TrendingUp, title: 'Unmatched Growth', desc: 'Poised for high capital appreciation' }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start space-x-4 group">
                <div className="bg-emerald-500/20 p-3 rounded-2xl group-hover:bg-emerald-500/30 transition-colors shrink-0">
                  <feature.icon className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
