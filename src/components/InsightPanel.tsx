'use client';

import { Clock, Factory, AlertTriangle, TrendingUp, Cpu } from 'lucide-react';

export default function InsightPanel() {
  return (
    <div className="stock-card p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
          <TrendingUp className="text-[#34c759]" size={20} />
          The Trillion Dollar Club
        </h2>
        <p className="text-[#8e8e93] text-sm leading-relaxed">
          A visualization of companies that have crossed the trillion-dollar market cap threshold, 
          with annotations showing when they hit $500B and $1T milestones.
        </p>
      </div>

      <div className="border-t border-[#2c2c2e] pt-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2 text-[#af52de]">
          <Cpu size={16} />
          AI Valuation Premium
        </h3>
        <p className="text-sm text-[#8e8e93] leading-relaxed mb-3">
          &ldquo;If you look at the history of top market-cap companies, for a long time companies bumped around $500 billion. 
          Then it was a trillion even pre-AI. Now, anything involved in AI is getting a huge valuation premium.&rdquo;
        </p>
        <p className="text-xs text-[#8e8e93] italic">— Bill & Chase, discussing market dynamics</p>
      </div>

      <div className="border-t border-[#2c2c2e] pt-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2 text-[#ff9500]">
          <Factory size={16} />
          The Manufacturing Challenge
        </h3>
        <p className="text-sm text-[#8e8e93] leading-relaxed">
          Taiwan is the biggest hub for electronic manufacturing services and original design manufacturers—the 
          companies making server boards for data centers. These boards have leading-edge logic and much more.
        </p>
        <div className="mt-3 bg-[#ff9500]/10 border border-[#ff9500]/30 rounded-lg p-3">
          <p className="text-sm text-[#ff9500]">
            <strong>TSMC in Arizona:</strong> Just committed to expanding capacity in the U.S., 
            but building 6-12 fabs in a cluster is a decade-plus challenge.
          </p>
        </div>
      </div>

      <div className="border-t border-[#2c2c2e] pt-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2 text-[#007aff]">
          <Clock size={16} />
          The Time Constant
        </h3>
        <p className="text-sm text-[#8e8e93] leading-relaxed">
          &ldquo;This is a 15-year problem to solve, not something an administration can fix. 
          Multiple U.S. administrations need to tackle it over time.&rdquo;
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="bg-[#1c1c1e] border border-[#2c2c2e] rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-[#007aff]">4-5</p>
            <p className="text-xs text-[#8e8e93]">Years to build & ramp a fab</p>
          </div>
          <div className="bg-[#1c1c1e] border border-[#2c2c2e] rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-[#007aff]">10+</p>
            <p className="text-xs text-[#8e8e93]">Years for fab cluster</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2c2c2e] pt-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2 text-[#ff3b30]">
          <AlertTriangle size={16} />
          Risk Not Priced In
        </h3>
        <p className="text-sm text-[#8e8e93] leading-relaxed">
          &ldquo;I&apos;m not going to fully comment on valuations, but I don&apos;t think it&apos;s priced in.&rdquo;
        </p>
        <p className="text-sm text-[#8e8e93] leading-relaxed mt-2">
          The concentration of semiconductor manufacturing in Taiwan represents geopolitical risk 
          that current market valuations may not fully account for.
        </p>
      </div>

      <div className="border-t border-[#2c2c2e] pt-4">
        <h3 className="font-semibold mb-3">Milestone Legend</h3>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs px-3 py-1.5 rounded-full bg-[#ff9500]/20 text-[#ff9500]">
            $500B Milestone
          </span>
          <span className="text-xs px-3 py-1.5 rounded-full bg-[#af52de]/20 text-[#af52de]">
            $1T Milestone
          </span>
          <span className="text-xs px-3 py-1.5 rounded-full bg-[#007aff]/20 text-[#007aff]">
            $2T Milestone
          </span>
          <span className="text-xs px-3 py-1.5 rounded-full bg-[#34c759]/20 text-[#34c759]">
            $3T Milestone
          </span>
        </div>
      </div>
    </div>
  );
}
