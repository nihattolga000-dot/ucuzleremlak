'use client';
import React, { useState, useEffect } from 'react';

interface Props {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Esc tuşu ile modalı kapatma
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
      if (isModalOpen) {
        if (e.key === 'ArrowRight') nextImage(e as any);
        if (e.key === 'ArrowLeft') prevImage(e as any);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, images.length]);

  if (!images || images.length === 0) {
    return (
      <div className="w-full rounded-xl overflow-hidden bg-white">
        <div className="relative aspect-[4/3] bg-gray-100 flex items-center justify-center text-gray-400">
          Fotoğraf Yok
        </div>
      </div>
    );
  }

  const nextImage = (e: React.MouseEvent | KeyboardEvent) => {
    e.stopPropagation?.();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  
  const prevImage = (e: React.MouseEvent | KeyboardEvent) => {
    e.stopPropagation?.();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <div className="w-full rounded-xl overflow-hidden bg-white">
        {/* Main Image */}
        <div 
          className="relative aspect-[16/10] max-h-[460px] w-full bg-gray-100 mb-1 cursor-pointer group overflow-hidden rounded-lg"
          onClick={() => setIsModalOpen(true)}
        >
          <img src={images[currentIndex]} alt={title} className="w-full h-full object-cover" />
          
          {images.length > 1 && (
            <>
              <button 
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-[20px]">chevron_right</span>
              </button>
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="flex border-t border-b border-[#e5e5e5]">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-1 py-1.5 flex justify-center items-center gap-1 text-[#0059ab] font-medium text-xs hover:bg-gray-50"
          >
            <span className="material-symbols-outlined text-[16px]">search</span> Büyük Fotoğraf
          </button>
          <div className="w-px bg-[#e5e5e5]"></div>
          <button className="flex-1 py-1.5 flex justify-center items-center gap-1 text-[#ccc] font-medium text-xs cursor-not-allowed">
            <span className="material-symbols-outlined text-[16px]">play_circle</span> Video
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-1 mt-1 overflow-x-auto pb-1 scrollbar-hide">
          {images.map((img, i) => (
            <div 
              key={i} 
              onClick={() => setCurrentIndex(i)}
              className={`w-[78px] h-[58px] shrink-0 border cursor-pointer hover:border-[#0059ab] ${i === currentIndex ? 'border-[#0059ab]' : 'border-[#e5e5e5]'}`}
            >
              <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="text-xs text-gray-500 mt-1 pl-1">{currentIndex + 1}/{images.length} Fotoğraf</div>
      </div>

      {/* Lightbox Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col" onClick={() => setIsModalOpen(false)}>
          {/* Top Bar */}
          <div className="flex justify-between items-center p-4 text-white" onClick={(e) => e.stopPropagation()}>
            <div className="font-medium text-lg opacity-90">{title}</div>
            <div className="flex items-center gap-6">
              <span className="text-sm font-medium tracking-wide">{currentIndex + 1} / {images.length}</span>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="hover:text-gray-300 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>
          </div>
          
          {/* Main Modal Image Area */}
          <div className="flex-1 relative flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
             {images.length > 1 && (
               <button 
                 onClick={prevImage}
                 className="absolute left-4 md:left-8 w-14 h-14 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm z-10"
               >
                 <span className="material-symbols-outlined text-[36px]">chevron_left</span>
               </button>
             )}
             
             <img 
               src={images[currentIndex]} 
               alt={title} 
               className="max-w-[1200px] max-h-[75vh] w-auto h-auto object-contain select-none shadow-2xl rounded-sm" 
             />
             
             {images.length > 1 && (
               <button 
                 onClick={nextImage}
                 className="absolute right-4 md:right-8 w-14 h-14 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-sm z-10"
               >
                 <span className="material-symbols-outlined text-[36px]">chevron_right</span>
               </button>
             )}
          </div>

          {/* Modal Thumbnails */}
          <div className="h-28 md:h-32 bg-black/80 p-3 md:p-4 flex gap-2 md:gap-3 overflow-x-auto items-center justify-center border-t border-white/10" onClick={(e) => e.stopPropagation()}>
            {images.map((img, i) => (
              <div 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={`h-full aspect-[4/3] shrink-0 cursor-pointer transition-all duration-200 rounded-sm overflow-hidden ${i === currentIndex ? 'ring-2 ring-white scale-105 opacity-100' : 'opacity-40 hover:opacity-100 hover:scale-100'}`}
              >
                <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
