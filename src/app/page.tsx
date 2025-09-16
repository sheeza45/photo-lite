"use client";

import { useState } from "react";
import UploadForm from "../components/UploadForm";
import Preview from "../components/Preview";

export default function HomePage() {
  const [images, setImages] = useState<{ original: string; compressed: string } | null>(null);

  const handleCompress = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const originalUrl = e.target?.result as string;

      const img = new Image();
      img.src = originalUrl;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        const scale = 0.5; // 50% size reduce
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

        const compressedUrl = canvas.toDataURL("image/jpeg", 0.6); // quality 60%

        setImages({ original: originalUrl, compressed: compressedUrl });
      };
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <UploadForm onCompress={handleCompress} />
      {images && <Preview original={images.original} compressed={images.compressed} />}
    </div>
  );
}
