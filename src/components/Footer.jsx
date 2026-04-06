import React from 'react';
import { Landmark, Mail, Phone, MapPin } from 'lucide-react';

const Footer = ({ openPrivacyPolicy }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Landmark className="h-8 w-8 text-emerald-500" />
              <span className="text-2xl font-bold tracking-tight text-white">
                Dholera<span className="text-emerald-500">Prime</span>
              </span>
            </div>
            <p className="mb-6 text-gray-400">
              Your trusted partner for premium plot investments in Dholera SIR - India's first platinum-rated smart city.
            </p>
            {/* <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-emerald-600 text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-emerald-600 text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-emerald-600 text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-emerald-600 text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div> */}
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['About Dholera', 'Our Projects', 'Investment Guide', 'NRI Corner', 'Location Map'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-emerald-400 transition-colors flex items-center">
                    <span className="h-1 w-1 bg-emerald-500 rounded-full mr-3"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Residential Plots', 'Commercial Plots', 'Industrial Land', 'Townships', 'Latest News'].map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="hover:text-emerald-400 transition-colors flex items-center">
                    <span className="h-1 w-1 bg-emerald-500 rounded-full mr-3"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-emerald-500 mr-3 mt-1 flex-shrink-0" />
                <span>2216-17,22nd Floor,B-Tower, Bhutani Alphathum, Sector 90, Noida, Uttar Pradesh 201305</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                <span>+91 73039 75006</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                <span>info@trustbridgegroup.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Trust Bridge Group. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={openPrivacyPolicy} className="hover:text-white transition-colors">Privacy Policy</button>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
