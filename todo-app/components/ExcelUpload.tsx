'use client';

import { useState, useRef } from 'react';

interface ExcelUploadProps {
  onUploadSuccess: () => void;
}

export default function ExcelUpload({ onUploadSuccess }: ExcelUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.name.match(/\.(xlsx|xls)$/i)) {
      alert('Please upload a valid Excel file (.xlsx or .xls)');
      return;
    }

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      setIsUploading(false);
      setUploaded(true);
      
      // Show success for 2 seconds, then proceed
      setTimeout(() => {
        onUploadSuccess();
      }, 2000);
    }, 1500);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  if (uploaded) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white/80 backdrop-blur-sm p-12 shadow-xl dark:bg-slate-800/80">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <svg
            className="h-10 w-10 text-green-600 dark:text-green-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Excel Updated
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Your file has been successfully uploaded
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-xl dark:bg-slate-800/80">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
          Upload Excel File
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Please upload your Excel file to continue
        </p>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
        className={`mt-8 cursor-pointer rounded-xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-900/20'
            : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50 dark:border-slate-600 dark:hover:border-blue-500 dark:hover:bg-slate-700/50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileInputChange}
          className="hidden"
          disabled={isUploading}
        />

        {isUploading ? (
          <div className="flex flex-col items-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent dark:border-blue-400"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Uploading...</p>
          </div>
        ) : (
          <>
            <svg
              className="mx-auto h-16 w-16 text-slate-400 dark:text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300">
              Drag and drop your Excel file here
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              or click to browse
            </p>
            <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
              Supports .xlsx and .xls files
            </p>
          </>
        )}
      </div>
    </div>
  );
}

