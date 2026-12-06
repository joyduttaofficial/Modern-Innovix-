import React, { useState } from 'react';
import { Upload, X, Plus, Image as ImageIcon, Link as LinkIcon, Check } from 'lucide-react';
import { compressImageFile, IMAGE_LIMITS } from '../utils/imageCompressor';

interface MultiImageUploaderProps {
  label: string;
  description?: string;
  images: string[];
  onChange: (newImages: string[]) => void;
  onError?: (message: string) => void;
  maxImages?: number;
}

export const MultiImageUploader: React.FC<MultiImageUploaderProps> = ({
  label,
  description = 'Upload multiple photos or paste image links to add to this gallery.',
  images = [],
  onChange,
  onError,
  maxImages = 8,
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsCompressing(true);
    const room = Math.max(0, maxImages - images.length);
    const selected = Array.from(files).slice(0, room);
    const added: string[] = [];
    const problems: string[] = [];

    // Each photo is compressed to a small JPEG so the whole record stays under Firestore's 1 MiB limit.
    for (const file of selected) {
      try {
        added.push(await compressImageFile(file, 1000, 1000, 0.8, IMAGE_LIMITS.gallery));
      } catch (err) {
        problems.push(err instanceof Error ? err.message : String(err));
      }
    }
    if (files.length > room) {
      problems.push(`Only ${maxImages} photos are allowed here; ${files.length - room} were not added.`);
    }

    if (added.length) onChange([...images, ...added].slice(0, maxImages));
    if (problems.length) onError?.(problems.join(' '));
    setIsCompressing(false);
    e.target.value = '';
  };

  const handleAddUrl = () => {
    if (!urlInput.trim()) return;
    const updated = [...images, urlInput.trim()].slice(0, maxImages);
    onChange(updated);
    setUrlInput('');
  };

  const handleRemoveImage = (indexToRemove: number) => {
    const updated = images.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  return (
    <div className="p-4 rounded-2xl bg-[#FDFDFB] border border-[#E3DED6] space-y-3">
      <div>
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-[#201F1B] flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-[#273C8B]" />
            <span>{label}</span>
          </label>
          <span className="text-[11px] font-mono text-[#77736B]">
            {images.length} / {maxImages} Photos
          </span>
        </div>
        {description && (
          <p className="text-[11px] text-[#77736B] mt-0.5">{description}</p>
        )}
      </div>

      {/* Image Gallery Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 pt-1">
          {images.map((imgUrl, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-xl border border-[#E3DED6] bg-[#FAF6F1] overflow-hidden group shadow-2xs"
            >
              <img
                src={imgUrl}
                alt={`Uploaded #${idx + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop';
                }}
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 cursor-pointer"
                title="Remove photo"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-[9px] font-mono text-white">
                #{idx + 1}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Controls: Multi-File Picker & URL Input */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors shadow-2xs">
          <Upload className="w-3.5 h-3.5" />
          <span>{isCompressing ? 'Processing Photos...' : 'Select Multiple Photos'}</span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={isCompressing || images.length >= maxImages}
            className="hidden"
            onChange={handleFileSelect}
          />
        </label>

        <div className="flex-1 flex items-center gap-1.5 min-w-[220px]">
          <div className="relative flex-1">
            <LinkIcon className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#77736B]" />
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddUrl();
                }
              }}
              placeholder="Or paste photo URL..."
              disabled={images.length >= maxImages}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-mono text-[#201F1B]"
            />
          </div>
          <button
            type="button"
            onClick={handleAddUrl}
            disabled={!urlInput.trim() || images.length >= maxImages}
            className="px-3 py-1.5 rounded-xl bg-[#E3DED6] text-[#201F1B] text-xs font-semibold hover:bg-[#d5cfc5] transition-colors disabled:opacity-50"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
