import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[url('/assets/img/LandingPageBackground.png')] bg-cover bg-center flex items-center justify-center text-white relative">
      {/* Overlay to dim the background if there was one in legacy css */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-wider">
          <span className="text-[#ff7700]">Nirmana</span> Herath
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 italic">
          Code. Conquer. Create.
        </p>
        
        <Link 
          to="/home" 
          className="inline-block px-8 py-3 rounded-full border-2 border-[#ff7700] text-[#ff7700] text-lg font-bold uppercase tracking-wide hover:bg-[#ff7700] hover:text-white transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(255,119,0,0.5)] hover:shadow-[0_0_25px_rgba(255,119,0,0.8)]"
        >
          Enter the Realm
        </Link>
      </div>
    </div>
  );
}
