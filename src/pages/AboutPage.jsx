import React from 'react';
import { ShieldCheck, CheckCircle2, HeartPulse, GraduationCap, Leaf } from 'lucide-react';
import { ORG_INFO, CHARTER_POINTS, SERVICES } from '../data/ngoData';

const iconMap = {
  HeartPulse,
  GraduationCap,
  ShieldCheck,
  Leaf,
};

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
          About Us & 6-Point Charter
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C6B]">
          সংগঠনের পরিচিতি ও ৬ দফা নীতিমালা
        </h1>
        <p className="text-slate-600">
          রেজিস্টার নম্বর: <strong className="text-slate-900">{ORG_INFO.regNo}</strong> | DARPAN ID:{' '}
          <strong className="text-slate-900">{ORG_INFO.darpanId}</strong> | প্রধান কার্যালয়:{' '}
          <strong className="text-slate-900">{ORG_INFO.addressBn}</strong>
        </p>
      </div>

      {/* 6-Point Charter */}
      <div className="grid md:grid-cols-2 gap-5">
        {CHARTER_POINTS.map((point) => (
          <div
            key={point.id}
            className={`p-5 rounded-2xl border ${point.color} flex items-start gap-4 shadow-sm`}
          >
            <span className="w-9 h-9 rounded-full bg-white/90 font-extrabold text-lg flex items-center justify-center shrink-0 shadow-sm">
              {point.id}
            </span>
            <p className="text-base font-medium leading-relaxed">{point.text}</p>
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="space-y-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C6B] text-center">
          আমাদের সামাজিক ও কল্যাণমূলক কাজ
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = iconMap[srv.icon] || CheckCircle2;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-orange-300 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#0B2C6B] mb-1">{srv.titleBn}</h3>
                <p className="text-xs font-semibold text-orange-600 mb-2">{srv.titleEn}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
