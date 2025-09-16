"use client";

import { useState } from "react";

interface UploadFormProps {
  onCompress: (file: File) => void;
}

export default function UploadForm({ onCompress }: UploadFormProps) {
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (file) {
      onCompress(file);
    } else {
      alert("Please select an image!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-6">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="block w-full border p-2 rounded"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Compress Image
      </button>
    </form>
  );
}
