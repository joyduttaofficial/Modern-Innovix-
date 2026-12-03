import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { X, Clock, Calendar, Images, ChevronLeft, ChevronRight } from 'lucide-react';

export const BlogModal: React.FC = () => {
  const { activeBlogModal, setActiveBlogModal } = useData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!activeBlogModal) return null;

  const allImages = [
    activeBlogModal.imageUrl,
    ...(activeBlogModal.galleryUrls || [])
  ].filter((img, idx, arr) => img && arr.indexOf(img) === idx);

  const activeImage = allImages[selectedImageIndex] || activeBlogModal.imageUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setActiveBlogModal(null)}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-[#201F1B] hover:bg-[#1B6046] hover:text-white transition-colors z-10 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#1B6046] text-white text-xs font-semibold">
              {activeBlogModal.category}
            </span>
            <span className="text-xs text-[#77736B] font-mono flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {activeBlogModal.readTime}
            </span>
            <span className="text-xs text-[#77736B] font-mono flex items-center gap-1 ml-2">
              <Calendar className="w-3.5 h-3.5" />
              {activeBlogModal.date}
            </span>
          </div>

          <h3 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#201F1B] leading-snug">
            {activeBlogModal.title}
          </h3>
        </div>

        {/* Article Image Gallery */}
        <div className="space-y-3 mb-6">
          <div className="relative rounded-2xl border border-[#E3DED6] bg-[#FAF6F1] overflow-hidden aspect-16/9 group">
            <img
              src={activeImage}
              alt={activeBlogModal.title}
              className="w-full h-full object-cover transition-all duration-300"
            />

            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-[#1B6046] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-[#1B6046] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {allImages.length > 1 && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1B6046]">
                <Images className="w-3.5 h-3.5" />
                <span>Article Photo Gallery ({allImages.length} Photos)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-16 h-12 rounded-lg border overflow-hidden transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-2 border-[#1B6046] ring-2 ring-[#1B6046]/30'
                        : 'border-[#E3DED6] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${activeBlogModal.title} image ${idx + 1}`} width={64} height={48} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Article Prose Body */}
        <div className="prose prose-stone max-w-none text-sm sm:text-base text-[#201F1B] leading-relaxed whitespace-pre-line mb-8">
          {activeBlogModal.content}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-4 border-t border-[#E3DED6]">
          <button
            onClick={() => setActiveBlogModal(null)}
            className="px-6 py-2.5 rounded-full bg-[#1B6046] text-white text-xs font-semibold hover:bg-[#164e38] transition-all cursor-pointer"
          >
            Finished Reading
          </button>
        </div>

      </div>
    </div>
  );
};
