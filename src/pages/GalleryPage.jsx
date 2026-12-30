import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/ngoData';

export default function GalleryPage() {
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <div className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
          Press & Photo Gallery
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C6B]">
          সংবাদপত্র প্রতিবেদন ও অনুষ্ঠানের ছবি
        </h1>
        <p className="text-slate-600">ছবির উপর ক্লিক করে বড় আকারে দেখুন।</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {GALLERY_ITEMS.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setLightboxImg(item)}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition cursor-pointer group"
          >
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-sm text-[#0B2C6B] line-clamp-2">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full max-h-[80vh] object-contain bg-slate-900"
            />
            <div className="p-4 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-[#0B2C6B]">{lightboxImg.title}</h4>
                <p className="text-xs text-slate-500">{lightboxImg.subtitle}</p>
              </div>
              <button className="text-sm font-semibold text-orange-600">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
