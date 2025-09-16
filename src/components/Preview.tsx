"use client";

interface PreviewProps {
  original: string;
  compressed: string;
}

export default function Preview({ original, compressed }: PreviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white shadow rounded p-2">
        <h3 className="font-semibold mb-2">Original</h3>
        <img src={original} alt="original" className="w-full rounded" />
      </div>
      <div className="bg-white shadow rounded p-2">
        <h3 className="font-semibold mb-2">Compressed</h3>
        <img src={compressed} alt="compressed" className="w-full rounded" />
        <a
          href={compressed}
          download="compressed.jpg"
          className="block mt-2 bg-green-600 text-white px-4 py-2 rounded text-center hover:bg-green-700"
        >
          Download
        </a>
      </div>
    </div>
  );
}
