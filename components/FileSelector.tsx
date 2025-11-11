
import React, { useRef } from 'react';
import { UploadIcon } from './Icons';

interface FileSelectorProps {
  onFilesSelected: (files: FileList) => void;
}

export const FileSelector: React.FC<FileSelectorProps> = ({ onFilesSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onFilesSelected(event.target.files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mb-4">
      <input
        type="file"
        multiple
        accept="video/*,audio/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={handleClick}
        className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
      >
        <UploadIcon className="w-5 h-5 mr-2" />
        Select Media Files
      </button>
    </div>
  );
};
