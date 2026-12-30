import React, { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { ORG_INFO } from '../data/ngoData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
      <div className="space-y-5">
        <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C6B]">
          সংগঠনের সাথে যুক্ত হতে বা যেকোনো প্রয়োজনে যোগাযোগ করুন
        </h1>
        <p className="text-slate-600">
          সাউন্ড ও লাইট ব্যবসার সাথে যুক্ত সমস্ত মানুষজনকে এক ছাতার তলায় নিয়ে আসাই আমাদের প্রধান
          উদ্দেশ্য।
        </p>
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
            <span className="font-medium text-slate-800">{ORG_INFO.addressBn}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-orange-500 shrink-0" />
            <span className="font-bold text-slate-900">
              {ORG_INFO.phones[0]} / {ORG_INFO.phones[1]}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-200">
        <h2 className="text-xl font-bold text-[#0B2C6B] mb-4">সদস্যপদ আবেদন / বার্তা পাঠান</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="আপনার নাম (Your Name)"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="tel"
            required
            placeholder="মোবাইল নম্বর (Mobile Number)"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="text"
            placeholder="এলাকা / ব্লক (Area / Block)"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <textarea
            rows={3}
            placeholder="আপনার বার্তা (Message)"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition cursor-pointer"
          >
            {submitted ? 'ধন্যবাদ! আপনার তথ্য জমা হয়েছে ✓' : 'আবেদন জমা দিন (Submit)'}
          </button>
        </form>
      </div>
    </div>
  );
}
