import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  ShieldCheck,
  Calendar,
  Volume2,
  Phone,
  HeartHandshake,
  HeartPulse,
  GraduationCap,
  Leaf,
  CheckCircle2,
} from 'lucide-react';
import { ORG_INFO, SERVICES } from '../data/ngoData';

const iconMap = {
  HeartPulse,
  GraduationCap,
  ShieldCheck,
  Leaf,
};

export default function HomePage({ onOpenJoin }) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/60 to-orange-50/50 pt-10 pb-20 lg:pt-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-orange-200">
              <HeartHandshake className="w-4 h-4 text-orange-600" />
              <span>{ORG_INFO.taglineBn}</span>
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                Welcome to Our Official Website
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2C6B] leading-tight">
                দক্ষিণ ২৪ পরগণা সাউন্ড এন্ড লাইট{' '}
                <span className="text-orange-500">ওনার ওয়েলফেয়ার অ্যাসোসিয়েশন</span>
              </h2>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              একটি ঐক্যবদ্ধ প্ল্যাটফর্ম — সাউন্ড ও লাইট ব্যবসায়ীদের কল্যাণ, উন্নয়ন ও সম্মানের জন্য
              আমরা প্রতিশ্রুতিবদ্ধ। মানবসেবা, রক্তদান শিবির, দুঃস্থ শিশুদের শিক্ষা ও দূষণমুক্ত সমাজ
              গড়াই আমাদের মূল লক্ষ্য।
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/about"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md shadow-orange-500/20 flex items-center gap-2 transition"
              >
                আমাদের সম্পর্কে জানুন <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={onOpenJoin}
                className="bg-white hover:bg-slate-100 text-[#0B2C6B] border border-slate-300 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-sm transition cursor-pointer"
              >
                <Users className="w-4 h-4 text-orange-500" />
                সদস্য হোন (Join Us)
              </button>
            </div>

            {/* Trust Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-xl">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-8 h-8 text-[#0B2C6B] shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">Registered NGO</p>
                  <p className="text-xs text-slate-500">নিবন্ধিত সংস্থা</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Users className="w-8 h-8 text-orange-500 shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">700+ Members</p>
                  <p className="text-xs text-slate-500">সদস্য পরিবার</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar className="w-8 h-8 text-[#0B2C6B] shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">Since 2021</p>
                  <p className="text-xs text-slate-500">স্থাপিত - ২০২১</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Emblem */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-orange-400/20 to-blue-600/20 rounded-full blur-2xl" />
              <img
                src="/images/logo.jpg"
                alt="Dakshin 24 Pargana Sound & Light Welfare Association Emblem"
                className="relative w-72 h-72 sm:w-96 sm:h-96 object-contain rounded-full bg-white p-3 shadow-2xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Quick Action Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/about"
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:-translate-y-1 transition flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Volume2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#0B2C6B]">আমাদের সেবা</h3>
              <p className="text-xs text-orange-600 font-semibold mb-1">Our Services</p>
              <p className="text-sm text-slate-600">
                রক্তদান, বিনামূল্যে চিকিৎসা, শিক্ষা সহায়তা ও সদস্যদের কল্যাণমূলক সেবা এক ছাদের নিচে।
              </p>
            </div>
          </Link>

          <Link
            to="/members"
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:-translate-y-1 transition flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#0B2C6B]">সদস্য তালিকা</h3>
              <p className="text-xs text-orange-600 font-semibold mb-1">Leadership & Members</p>
              <p className="text-sm text-slate-600">
                আমাদের সকল সম্মানিত প্রতিষ্ঠাতা, জেলা সম্পাদক ও সদস্যদের বিস্তারিত তথ্য দেখুন।
              </p>
            </div>
          </Link>

          <Link
            to="/contact"
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:-translate-y-1 transition flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-[#0B2C6B] text-white flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-[#0B2C6B]">যোগাযোগ করুন</h3>
              <p className="text-xs text-orange-600 font-semibold mb-1">Contact Us</p>
              <p className="text-sm text-slate-800 font-semibold">
                {ORG_INFO.phones[0]} / {ORG_INFO.phones[1]}
              </p>
              <p className="text-xs text-orange-600 mt-1 font-medium">এখনই কল করুন →</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Donation Highlight Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <div className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-xs uppercase tracking-wider text-orange-200 font-semibold">
              Humanitarian Appeal • মানবিক আবেদন
            </p>
            <h3 className="text-xl sm:text-2xl font-bold">{ORG_INFO.donationSlogan}</h3>
          </div>
          <button
            onClick={onOpenJoin}
            className="bg-white text-red-700 hover:bg-orange-50 font-bold px-6 py-3 rounded-xl shadow transition shrink-0 cursor-pointer"
          >
            সহযোগিতা করুন / Join Us
          </button>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
            Social Welfare
          </span>
          <h2 className="text-3xl font-extrabold text-[#0B2C6B]">
            আমাদের সামাজিক ও কল্যাণমূলক কাজ
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = iconMap[srv.icon] || CheckCircle2;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-orange-300 hover:shadow-md transition"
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
      </section>
    </>
  );
}
