import React from 'react';
import { PlayCircle, ExternalLink, Calendar } from 'lucide-react';
import { FACEBOOK_VIDEOS } from '../data/ngoData';

export default function EventsPage() {
  return (
    <div className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
          Events & Video Highlights
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C6B]">
          অনুষ্ঠান, বিজয়া সম্মিলনী ও ভিডিও গ্যালারি
        </h1>
        <p className="text-slate-600">
          মথুরাপুর বজরংবলী কমিউনিটি হল ও পূর্ব গোপালনগরে আয়োজিত বিভিন্ন সামাজিক ও সাংগঠনিক
          অনুষ্ঠানের ভিডিও।
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {FACEBOOK_VIDEOS.map((vid, idx) => (
          <a
            key={idx}
            href={vid.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#0B2C6B] text-white rounded-2xl p-6 shadow-md hover:-translate-y-1 transition flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                {vid.tag}
              </span>
              <h3 className="text-lg font-bold leading-snug group-hover:text-orange-300 transition">
                {vid.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-orange-300">
              <PlayCircle className="w-5 h-5" />
              <span>ফেসবুকে ভিডিও দেখুন</span>
              <ExternalLink className="w-4 h-4 ml-auto" />
            </div>
          </a>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex items-start gap-4">
        <Calendar className="w-8 h-8 text-orange-500 shrink-0 mt-1" />
        <div>
          <h3 className="text-xl font-bold text-[#0B2C6B]">
            বিজয়া সম্মিলনী, ভ্রাতৃত্ব বন্ধন ও মিলন উৎসব
          </h3>
          <p className="text-slate-600 mt-1 leading-relaxed">
            স্থান: পূর্ব গোপালনগর, জগদীশপুর অঞ্চল এবং মথুরাপুর বজরংবলী কমিউনিটি ভবন। জেলার বিভিন্ন
            ব্লক থেকে আগত সাউন্ড সিস্টেম ও লাইট ব্যবসায়ীদের নিয়ে প্রতি বছর এই মিলন উৎসব ও সাধারণ সভা
            অনুষ্ঠিত হয়।
          </p>
        </div>
      </div>
    </div>
  );
}
