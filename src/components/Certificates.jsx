import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import certImg from '../assets/Screenshot 2026-07-15 191503.png';

export default function Certificates() {
  const [ref, isVisible] = useScrollAnimation();
  const [showZoom, setShowZoom] = useState(false);

  return (
    <section id="certificates" className="py-24 bg-neutral-50/80 border-t border-neutral-100">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ── Header ── */}
        <div className={`mb-14 anim-fade-up ${isVisible ? 'visible' : ''}`}>
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-5">
            <svg className="w-7 h-7 text-neutral-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <p className="text-xs font-bold text-neutral-400 tracking-[0.2em] uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900">
            Certificates & Credentials
          </h2>
        </div>

        {/* ── Certificate display ── */}
        <div className={`flex justify-center anim-fade-up ${isVisible ? 'visible' : ''}`}>
          <div className="max-w-3xl w-full bg-white rounded-3xl p-6 shadow-xl shadow-neutral-200/50 border border-neutral-100 transition-all duration-300 hover:shadow-2xl">
            <div 
              onClick={() => setShowZoom(true)}
              className="relative rounded-2xl overflow-hidden cursor-pointer group aspect-[1.414/1] bg-neutral-100 border border-neutral-200"
            >
              <img 
                src={certImg} 
                alt="Certificate" 
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/30 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-semibold bg-neutral-900/70 backdrop-blur-sm px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Click to Zoom →
                </span>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-neutral-900">Professional Training Certificate</h3>
                <p className="text-sm text-neutral-500 mt-1">Verified achievement and training credentials</p>
              </div>
              <button 
                onClick={() => setShowZoom(true)}
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-neutral-800 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shrink-0"
              >
                View Certificate
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* ── Zoom Modal ── */}
      {showZoom && (
        <div 
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowZoom(false)}
        >
          <button 
            onClick={() => setShowZoom(false)}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative max-w-5xl w-full max-h-[90vh] flex justify-center items-center">
            <img 
              src={certImg} 
              alt="Certificate Zoom" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}
