import React from 'react';
import { Award, Users, ShieldCheck } from 'lucide-react';
import { LEADERS, ORG_INFO } from '../data/ngoData';

export default function MembersPage({ onOpenJoin }) {
  return (
    <div className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
          Leadership & Members
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C6B]">
          যাদের অক্লান্ত পরিশ্রমে সংগঠন দাঁড়িয়ে আছে
        </h1>
        <p className="text-slate-600">
          দক্ষিণ ২৪ পরগণা জেলার বিভিন্ন ব্লকের ৭০০+ সাউন্ড ও লাইট ব্যবসায়ী পরিবার আমাদের এই সংগঠনের
          সদস্য।
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {LEADERS.map((leader, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-4"
          >
            <div className="w-14 h-14 rounded-full bg-[#0B2C6B] text-white font-bold flex items-center justify-center shrink-0">
              <Award className="w-7 h-7 text-orange-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900">{leader.name}</h3>
              <p className="text-sm text-slate-500 font-medium">{leader.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#0B2C6B] text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center shrink-0">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold">নতুন সদস্যপদ ও পরিচয়পত্র</h3>
            <p className="text-blue-200 text-sm">
              সংগঠনের সদস্য হতে ও অফিসিয়াল আইডি কার্ড পেতে আজই আবেদন করুন। (Reg: {ORG_INFO.regNo})
            </p>
          </div>
        </div>
        <button
          onClick={onOpenJoin}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition shrink-0 cursor-pointer flex items-center gap-2"
        >
          <ShieldCheck className="w-5 h-5" />
          সদস্য হোন (Join Now)
        </button>
      </div>
    </div>
  );
}
