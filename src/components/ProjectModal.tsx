import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { X, ExternalLink, Trophy, CheckCircle2, Images, ChevronLeft, ChevronRight } from 'lucide-react';

export const ProjectModal: React.FC = () => {
  const { activeProjectModal, setActiveProjectModal } = useData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!activeProjectModal) return null;

  // Combine mockupUrl and galleryUrls into a full list of project pictures
  const allImages = [
    activeProjectModal.mockupUrl,
    ...(activeProjectModal.galleryUrls || [])
  ].filter((img, idx, arr) => img && arr.indexOf(img) === idx);

  const activeImage = allImages[selectedImageIndex] || activeProjectModal.mockupUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setActiveProjectModal(null)}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-[#201F1B] hover:bg-[#273C8B] hover:text-white transition-colors cursor-pointer z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-[#273C8B] text-white text-xs font-semibold">
              {activeProjectModal.status}
            </span>
            <span className="text-xs text-[#77736B] font-mono">
              {activeProjectModal.category}
            </span>
          </div>

          <h3 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#201F1B] mb-2">
            {activeProjectModal.title}
          </h3>

          {activeProjectModal.awardText && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#273C8B]/10 text-[#273C8B] text-xs font-medium mt-1">
              <Trophy className="w-3.5 h-3.5" />
              <span>{activeProjectModal.awardText}</span>
            </div>
          )}
        </div>

        {/* Main Preview Frame & Navigation */}
        <div className="space-y-3 mb-6">
          <div className="relative rounded-2xl border border-[#E3DED6] bg-[#FAF6F1] overflow-hidden aspect-16/10 group">
            <img
              src={activeImage}
              alt={`${activeProjectModal.title.trim()} screenshot`}
              width={1200}
              height={750}
              decoding="async"
              className="w-full h-full object-cover object-top transition-all duration-300"
            />

            {/* Slider Navigation Arrows if multiple pictures */}
            {allImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-[#273C8B] transition-colors cursor-pointer"
                  title="Previous Photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-[#273C8B] transition-colors cursor-pointer"
                  title="Next Photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Multiple Pictures Thumbnail Grid */}
          {allImages.length > 1 && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#273C8B]">
                <Images className="w-3.5 h-3.5" />
                <span>Project Gallery ({allImages.length} Screenshots)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-16 h-12 rounded-lg border overflow-hidden transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-2 border-[#273C8B] ring-2 ring-[#273C8B]/30'
                        : 'border-[#E3DED6] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${activeProjectModal.title.trim()} screenshot ${idx + 1}`} width={64} height={48} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Overview & Deep Details */}
        <div className="space-y-4 mb-6">
          <h4 className="font-serif-display text-lg font-bold text-[#201F1B]">
            Project Overview & Engineering Scope
          </h4>
          <p className="text-sm text-[#77736B] leading-relaxed">
            {activeProjectModal.fullDescription || activeProjectModal.description}
          </p>
        </div>

        {/* Feature Tags */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase text-[#201F1B] font-bold mb-3">
            Key Architecture & Features
          </h4>
          <div className="flex flex-wrap gap-2">
            {activeProjectModal.featureTags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#273C8B]" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E3DED6]">
          {activeProjectModal.websiteUrl && (
            <a
              href={activeProjectModal.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#164e38] transition-all shadow-xs"
            >
              <span>Visit Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            onClick={() => setActiveProjectModal(null)}
            className="px-6 py-2.5 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#E3DED6] transition-all cursor-pointer"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
