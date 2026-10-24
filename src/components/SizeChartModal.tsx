import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Ruler } from 'lucide-react';

export const SizeChartModal: React.FC = () => {
  const { isSizeChartOpen, setIsSizeChartOpen } = useStore();
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isSizeChartOpen) return null;

  const dataInches = [
    { size: 'S', chest: '42"', length: '28"', shoulder: '21"', sleeve: '9"' },
    { size: 'M', chest: '44"', length: '29"', shoulder: '22"', sleeve: '9.5"' },
    { size: 'L', chest: '46"', length: '30"', shoulder: '23"', sleeve: '10"' },
    { size: 'XL', chest: '48"', length: '31"', shoulder: '24"', sleeve: '10.5"' },
    { size: 'XXL', chest: '50"', length: '32"', shoulder: '25"', sleeve: '11"' },
  ];

  const dataCm = [
    { size: 'S', chest: '107 cm', length: '71 cm', shoulder: '53 cm', sleeve: '23 cm' },
    { size: 'M', chest: '112 cm', length: '74 cm', shoulder: '56 cm', sleeve: '24 cm' },
    { size: 'L', chest: '117 cm', length: '76 cm', shoulder: '58 cm', sleeve: '25 cm' },
    { size: 'XL', chest: '122 cm', length: '79 cm', shoulder: '61 cm', sleeve: '27 cm' },
    { size: 'XXL', chest: '127 cm', length: '81 cm', shoulder: '64 cm', sleeve: '28 cm' },
  ];

  const activeData = unit === 'inches' ? dataInches : dataCm;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-xl bg-[#121217] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-white" />
            <h3 className="text-base font-bold text-white uppercase tracking-tight">
              VIK Streetwear Size Guide
            </h3>
          </div>
          <button
            onClick={() => setIsSizeChartOpen(false)}
            className="text-zinc-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Selector */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-400 uppercase font-semibold">Measurements</span>
          <div className="flex bg-[#1a1a24] p-1 rounded-md border border-white/10">
            <button
              onClick={() => setUnit('inches')}
              className={`px-3 py-1 rounded text-xs font-mono uppercase font-semibold transition-colors ${
                unit === 'inches' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Inches
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 rounded text-xs font-mono uppercase font-semibold transition-colors ${
                unit === 'cm' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Centimeters
            </button>
          </div>
        </div>

        {/* Sizing Table */}
        <div className="border border-white/10 rounded-xl overflow-hidden bg-[#181820]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#20202a] text-zinc-400 uppercase tracking-wider border-b border-white/5">
              <tr>
                <th className="py-2.5 px-3">Size</th>
                <th className="py-2.5 px-3">Chest (Width)</th>
                <th className="py-2.5 px-3">Length</th>
                <th className="py-2.5 px-3">Shoulder</th>
                <th className="py-2.5 px-3">Sleeve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-200">
              {activeData.map((row) => (
                <tr key={row.size} className="hover:bg-white/5">
                  <td className="py-2.5 px-3 font-bold text-white">{row.size}</td>
                  <td className="py-2.5 px-3">{row.chest}</td>
                  <td className="py-2.5 px-3">{row.length}</td>
                  <td className="py-2.5 px-3">{row.shoulder}</td>
                  <td className="py-2.5 px-3">{row.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fit Recommendation Note */}
        <div className="p-4 bg-[#181820] rounded-xl border border-white/5 text-xs text-zinc-300 space-y-1">
          <div className="font-bold text-white uppercase text-[11px]">Fit Advice from Vedanth &amp; Ruthvik:</div>
          <p className="leading-relaxed">
            Our signature pieces feature an extended shoulder drop and boxy chest. If you normally wear Size L, order Size L for an oversized streetwear silhouette. If you prefer a fitted aesthetic, size down to M.
          </p>
        </div>
      </div>
    </div>
  );
};
