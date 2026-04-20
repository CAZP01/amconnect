import React, { useState } from 'react';
import logoAMC from "../assets/Logo_New.png";
import petMiu from "../assets/Pet.png";
import profilMiu from "../assets/profilMiu.png";
import waifuBatlle from "../assets/WaifuBattle.png";
import miuChibi from "../assets/miuChibi.jpeg";
import miuHikari from "../assets/miuHikari.png";
import welcomeMiu from "../assets/welcomeMiu.png";
import { p } from 'framer-motion/client';


const LandingPage = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const events = [
    { 
      id: 1, 
      name: "Waifu Battle", 
      date: "Winter 2026", 
      img: waifuBatlle
    },
    // { 
    //   id: 2, 
    //   name: "Cosplay Competition", 
    //   date: "15 Januari 2025", 
    //   img: "https://via.placeholder.com/500x300?text=Cosplay+Photo" 
    // },
    // { 
    //   id: 3, 
    //   name: "Online Fanart Workshop", 
    //   date: "10 Februari 2025", 
    //   img: "https://via.placeholder.com/500x300?text=Workshop+Photo" 
    // },
  ];

  // Data dummy untuk maskot
  const mascots = [
    { id: 1, name: "Miu Hikari", img: miuHikari },
    { id: 2, name: "Miu Profil", img: profilMiu },
    { id: 3, name: "Miu Pet", img: petMiu },
    { id: 4, name: "Miu Chibi", img: miuChibi },
  ];

  return (
    // Menambahkan scroll-smooth agar perpindahan sesi halus
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans scroll-smooth">
      
      {/* --- SESSION 1: HEADER & NAVBAR --- */}
      <header className="flex justify-between items-center px-8 py-6 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="flex items-center">
            <div className="h-10 mr-3 flex items-center justify-center text-white font-bold overflow-hidden">
                <img src={logoAMC} alt="AMC Logo" className="w-full h-full object-cover" />
            </div>
        </div>
        
        <nav>
          <ul className="flex gap-6 font-medium text-slate-600">
            <li><a href="#home" className="hover:text-indigo-600 transition">Home</a></li>
            <li><a href="#about" className="hover:text-indigo-600 transition">About</a></li>
            <li><a href="#socials" className="hover:text-indigo-600 transition">Socials</a></li>
            <li><a href="#maskot" className="hover:text-indigo-600 transition">Mascot</a></li>
            <li><a href="#events" className="hover:text-indigo-600 transition">Events</a></li>
          </ul>
        </nav>
      </header>

      {/* HERO / HOME SESSION */}
      <section id="home" className="pt-20"></section>

      {/* --- SESSION 2: ABOUT --- */}
      <section id="about" className="max-w-6xl mx-auto px-8 py-24 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
          <div className="aspect-square bg-slate-200 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img 
              src= {welcomeMiu}
              alt="About AMC" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-4xl font-extrabold text-slate-900">Tentang <span className="text-indigo-600">AMC</span></h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Animiu Connect (AMC) adalah wadah bagi para penggemar pop culture dan kreator untuk saling terhubung.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Misi kami adalah membangun komunitas yang suportif dan penuh semangat kreatif.
          </p>
        </div>
      </section>

      {/* --- SESSION 3: CORE (SOCIAL MEDIA LINKS) --- */}
      <section id="socials" className="bg-indigo-900 py-24">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-10">Connect With Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <a href="https://www.instagram.com/animiu_connects/" className="bg-white/10 hover:bg-white text-white hover:text-indigo-900 py-4 px-6 rounded-xl border border-white/20 transition duration-300 font-semibold">
              Instagram
            </a>
            <a href="https://www.facebook.com/miu.hikari.2025" className="bg-white/10 hover:bg-white text-white hover:text-indigo-900 py-4 px-6 rounded-xl border border-white/20 transition duration-300 font-semibold">
              Facebook
            </a>
            <a href="https://www.threads.com/@animiu_connects" className="bg-white/10 hover:bg-white text-white hover:text-indigo-900 py-4 px-6 rounded-xl border border-white/20 transition duration-300 font-semibold">
              Threads
            </a>
            <a href="https://bili.im/xeSRB0q" className="bg-white/10 hover:bg-white text-white hover:text-indigo-900 py-4 px-6 rounded-xl border border-white/20 transition duration-300 font-semibold">
              Bstation
            </a>
          </div>
        </div>
      </section>

        {/* --- SESSION: MASKOT (NEW) --- */}
      <section id="maskot" className="py-24 bg-slate-100">
        <div className="max-w-6xl mx-auto px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Maskot Kami</h2>
            <p className="text-slate-500 mt-2">Geser untuk melihat detail maskot AMC</p>
          </div>

          {/* Draggable/Scrollable Container */}
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
            {mascots.map((m) => (
              <div key={m.id} className="min-w-[280px] md:min-w-[350px] snap-center" onClick={() => setSelectedImg(m.img)}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <img src={m.img} alt={m.name} className="cursor-pointer w-full h-[400px] object-cover" />
                  <div className="p-4 text-center font-bold text-indigo-900 bg-white">
                    {m.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-slate-400 mt-4 italic">
            ← Geser ke samping →
          </div>
        </div>
      </section>

      {/* --- SESSION 4: EVENTS (Updated with Photos) --- */}
      <section id="events" className="max-w-6xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Event Sebelumnya</h2>
          <div className="h-1 w-20 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
        </div>
        
        {/* Grid Layout untuk Event */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
              {/* Tempat Foto Event */}
              <div className="relative h-52 overflow-hidden cursor-pointer" onClick={() => setSelectedImg(event.img)}>
                <img 
                  src={event.img} 
                  alt={event.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Completed
                  </span>
                </div>
              </div>
              
              {/* Detail Event */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  {event.name}
                </h3>
                <div className="flex items-center text-slate-500 text-sm">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {event.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="py-10 border-t border-slate-200 text-center text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} Animiu Connect (AMC).
      </footer>

      {/* --- MODAL POP-UP --- */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImg(null)} // Klik di mana saja untuk menutup
        >
          <button 
            className="absolute top-6 right-6 text-white text-4xl hover:text-indigo-400"
            onClick={() => setSelectedImg(null)}
          >
            &times;
          </button>
          
          <img 
            src={selectedImg} 
            alt="Full Preview" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain animate-in zoom-in duration-300" 
          />
        </div>
      )}
    </div>
  );
};

export default LandingPage;