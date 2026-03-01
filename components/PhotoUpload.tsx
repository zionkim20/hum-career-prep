'use client';

import { useCallback, useRef, useState } from 'react';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

interface PhotoUploadProps {
  currentPhotoUrl?: string | null;
  firstName?: string;
  lastName?: string;
  onUploadComplete: (url: string) => void;
}

function getInitials(firstName?: string, lastName?: string): string {
  const first = firstName?.trim().charAt(0).toUpperCase() || '';
  const last = lastName?.trim().charAt(0).toUpperCase() || '';
  return first + last || '?';
}

export default function PhotoUpload({
  currentPhotoUrl,
  firstName,
  lastName,
  onUploadComplete,
}: PhotoUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    currentPhotoUrl || null
  );
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);

      if (!ALLOWED_TYPES.includes(file.type)) {
        setError('Please upload a JPG, PNG, or WebP image.');
        return;
      }

      if (file.size > MAX_SIZE) {
        setError('Image must be under 5MB.');
        return;
      }

      // Show local preview immediately
      const localUrl = URL.createObjectURL(file);
      setPreviewUrl(localUrl);
      setUploading(true);

      try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Upload failed');
        }

        setPreviewUrl(data.url);
        onUploadComplete(data.url);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Upload failed');
        // Revert to previous photo on error
        setPreviewUrl(currentPhotoUrl || null);
      } finally {
        setUploading(false);
        URL.revokeObjectURL(localUrl);
      }
    },
    [currentPhotoUrl, onUploadComplete]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset so re-selecting the same file triggers onChange
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const initials = getInitials(firstName, lastName);

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        disabled={uploading}
        className={`
          relative w-24 h-24 rounded-full overflow-hidden
          border-4 transition-all cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-terra-clay/40 focus:ring-offset-2
          ${dragOver
            ? 'border-terra-clay scale-105 shadow-hum-lg'
            : 'border-hum-sand hover:border-terra-clay/50 shadow-hum-md'
          }
          ${uploading ? 'opacity-70' : ''}
        `}
        aria-label="Upload profile photo"
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={`${firstName || ''} ${lastName || ''} profile photo`.trim()}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-terra-clay flex items-center justify-center">
            <span className="text-white text-2xl font-display">
              {initials}
            </span>
          </div>
        )}

        {/* Upload overlay */}
        <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center group">
          <svg
            className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>

        {/* Loading spinner */}
        {uploading && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleInputChange}
        className="hidden"
        aria-hidden="true"
      />

      <p className="text-xs text-hum-gray">
        {uploading ? 'Uploading...' : 'Click or drag to upload photo'}
      </p>

      {error && (
        <p className="text-xs text-red-600 text-center" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
