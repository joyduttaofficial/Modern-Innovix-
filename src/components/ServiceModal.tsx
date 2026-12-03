import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { X, Check, ArrowRight, Clock, ShieldCheck, Cpu, Layers, Images, ChevronLeft, ChevronRight } from 'lucide-react';

export const ServiceModal: React.FC = () => {
  const { activeServiceModal, setActiveServiceModal } = useData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!activeServiceModal) return null;

  const handleStartInquiry = () => {
    setActiveServiceModal(null);
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const gallery = activeServiceModal.galleryUrls || [];
  const activeImage = gallery[selectedImageIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative animate-in zoom-in-95 duration-200 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setActiveServiceModal(null)}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-[#201F1B] hover:bg-[#273C8B] hover:text-white transition-colors z-10 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-[#273C8B]/10 text-[#273C8B] font-mono text-xs font-bold">
              SERVICE {activeServiceModal.number}
            </span>
            {activeServiceModal.subtitle && (
              <span className="text-xs font-mono text-[#77736B] uppercase tracking-wider font-semibold">
                • {activeServiceModal.subtitle}
              </span>
            )}
          </div>
          <h3 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#201F1B] tracking-tight">
            {activeServiceModal.title}
          </h3>
        </div>

        {/* Detailed Description */}
        <div className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] leading-relaxed">
          <p>{activeServiceModal.fullDescription || activeServiceModal.description}</p>
        </div>

        {/* Service Gallery Showcase */}
        {gallery.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#273C8B]">
              <Images className="w-4 h-4" />
              <span>Service Portfolio Showcase ({gallery.length} Photos)</span>
            </div>
            <div className="relative rounded-2xl border border-[#E3DED6] bg-[#FAF6F1] overflow-hidden aspect-16/9 group">
              <img
                src={activeImage}
                alt={`${activeServiceModal.title} work example`}
                width={1200}
                height={675}
                decoding="async"
                className="w-full h-full object-cover transition-all duration-300"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImageIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-[#273C8B] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImageIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-[#273C8B] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {gallery.map((img, idx) => (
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
                    <img src={img} alt={`${activeServiceModal.title} example ${idx + 1}`} width={64} height={48} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Key Client Benefits */}
        {activeServiceModal.benefits && activeServiceModal.benefits.length > 0 && (
          <div>
            <h4 className="text-xs font-mono uppercase text-[#201F1B] font-bold mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#273C8B]" />
              <span>Key Client Benefits</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeServiceModal.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#E3DED6]/80">
                  <div className="w-4 h-4 rounded-full bg-[#273C8B]/15 text-[#273C8B] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="text-xs text-[#201F1B] font-medium leading-snug">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features & Deliverables Grid */}
        <div>
          <h4 className="text-xs font-mono uppercase text-[#201F1B] font-bold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#273C8B]" />
            <span>Scope of Deliverables</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeServiceModal.features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]">
                <div className="w-5 h-5 rounded-full bg-[#273C8B] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-xs font-semibold text-[#201F1B]">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack & Engineering Tools */}
        {activeServiceModal.techStack && activeServiceModal.techStack.length > 0 && (
          <div>
            <h4 className="text-xs font-mono uppercase text-[#201F1B] font-bold mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#273C8B]" />
              <span>Technology Stack & Architecture</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeServiceModal.techStack.map((tech, idx) => (
                <span key={idx} className="px-3 py-1.5 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-xs font-mono font-medium text-[#201F1B]">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Workflow Process Steps */}
        {activeServiceModal.processSteps && activeServiceModal.processSteps.length > 0 && (
          <div>
            <h4 className="text-xs font-mono uppercase text-[#201F1B] font-bold mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#273C8B]" />
              <span>Project Delivery Process</span>
            </h4>
            <div className="space-y-2.5">
              {activeServiceModal.processSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#E3DED6]">
                  <span className="font-mono text-xs font-bold text-[#273C8B] bg-[#273C8B]/10 px-2 py-0.5 rounded-md shrink-0">
                    {step.stepNumber}
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-[#201F1B]">{step.title}</h5>
                    <p className="text-[11px] text-[#77736B] leading-relaxed mt-0.5">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline & Action Footer */}
        <div className="pt-4 border-t border-[#E3DED6] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-[#77736B] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#273C8B]" />
            <span>{activeServiceModal.estimatedTimeline || 'Flexible Sprint Scheduling'}</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => setActiveServiceModal(null)}
              className="px-5 py-2.5 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#E3DED6] transition-all cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={handleStartInquiry}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-all shadow-xs cursor-pointer"
            >
              <span>Request Service Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
