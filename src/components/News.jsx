import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const News = () => {
  const newsItems = [
    {
      date: 'Oct 15, 2026',
      title: 'Government announces new tech subsidies for Dholera companies',
      excerpt: 'In a massive boost for investors, the state government has rolled out 30% capital subsidies for tech firms setting up in Dholera SIR.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
      category: 'Policy Updates'
    },
    {
      date: 'Sep 28, 2026',
      title: 'First phase of International Airport nearing completion',
      excerpt: 'The much-awaited Dholera International Airport is on track for its first commercial flight tests by early next year.',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop',
      category: 'Infrastructure'
    },
    {
      date: 'Aug 10, 2026',
      title: 'Global Semiconductor giant acquires 500 acres',
      excerpt: 'A major milestone for DMIC as leading tech manufacturer secures massive plot for their upcoming fab facility.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop',
      category: 'Industry'
    }
  ];

  return (
    <section id="news" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-2">Stay Updated</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">Latest Dholera News</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((news, idx) => (
            <article key={idx} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300 group flex flex-col h-full">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  {news.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {news.date}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-emerald-600 transition-colors cursor-pointer">
                  {news.title}
                </h4>
                <p className="text-gray-600 line-clamp-3 mb-6 flex-grow">
                  {news.excerpt}
                </p>
                <a href="#" className="inline-flex items-center text-emerald-600 font-semibold hover:text-emerald-700 mt-auto">
                  Read Full Story
                  <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
