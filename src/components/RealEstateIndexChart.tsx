'use client';

import { useState, useMemo } from 'react';
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface Props {
  location: string;
  price: number;
  area: number;
  type: string; // e.g. "Konut", "İşyeri"
  status: string; // e.g. "Satılık", "Kiralık"
}

export default function RealEstateIndexChart({ location, price, area, type, status }: Props) {
  const [timeRange, setTimeRange] = useState<1 | 2 | 4>(4);
  const [currency, setCurrency] = useState<'TL' | 'USD' | 'EUR'>('TL');

  // Parse location to get city and district
  const parts = location.split(',').map(p => p.trim());
  const city = parts.length > 0 ? parts[parts.length - 1] : 'İl';
  const district = parts.length > 1 ? parts[parts.length - 2] : 'İlçe';

  // Base m2 price
  const baseM2Price = area > 0 ? Math.round(price / area) : 500;

  // Generate realistic looking data
  const chartData = useMemo(() => {
    const data = [];
    const now = new Date();
    const months = timeRange * 12;
    
    // Simulate historical data backwards from today
    let currentDistrictPrice = baseM2Price;
    let currentCityPrice = baseM2Price * 1.15; // City average usually slightly different
    
    // Currency multiplier
    const cMult = currency === 'TL' ? 1 : currency === 'USD' ? 0.03 : 0.028;

    for (let i = months; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthStr = d.toLocaleString('tr-TR', { month: 'short' });
      const yearStr = d.getFullYear();
      
      // Random fluctuation but generally increasing trend
      const trend = 1 - (i * 0.015); // Older prices were lower
      const noise1 = 1 + (Math.random() * 0.04 - 0.02);
      const noise2 = 1 + (Math.random() * 0.04 - 0.02);

      data.push({
        date: `${monthStr} ${yearStr}`,
        timestamp: d.getTime(),
        districtPrice: Math.round(currentDistrictPrice * trend * noise1 * cMult),
        cityPrice: Math.round(currentCityPrice * trend * noise2 * cMult),
      });
    }
    return data;
  }, [baseM2Price, timeRange, currency]);

  const currentAvg = chartData[chartData.length - 1].districtPrice;
  const oldAvg = chartData[0].districtPrice;
  const percentChange = (((currentAvg - oldAvg) / oldAvg) * 100).toFixed(2);
  const isPositive = Number(percentChange) >= 0;

  const monthName = new Date().toLocaleString('tr-TR', { month: 'long' }).toUpperCase();
  const year = new Date().getFullYear();

  return (
    <div className="bg-white rounded-xl border border-zinc-200 shadow-sm p-6 mb-8 text-zinc-800">
      <h3 className="text-xl font-semibold mb-6">
        {status} {type} Metrekare Fiyatı
      </h3>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex bg-zinc-100 rounded-full p-1">
          {[1, 2, 4].map(y => (
            <button
              key={y}
              onClick={() => setTimeRange(y as 1 | 2 | 4)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                timeRange === y ? 'bg-white shadow text-blue-600 border border-blue-100' : 'text-zinc-500 hover:text-zinc-700'
              }`}
            >
              {y} yıl
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {['TL', 'USD', 'EUR'].map(c => (
            <button
              key={c}
              onClick={() => setCurrency(c as any)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                currency === c ? 'bg-blue-50 border-blue-300 text-blue-600' : 'border-zinc-200 text-zinc-500 hover:border-zinc-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="border border-zinc-100 rounded-lg p-4 bg-zinc-50/50">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 mb-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            {monthName} {year} ORTALAMASI
          </div>
          <div className="text-2xl font-bold text-zinc-800">
            {currentAvg.toLocaleString('tr-TR')} {currency}
          </div>
        </div>

        <div className="border border-zinc-100 rounded-lg p-4 bg-zinc-50/50">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400 mb-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            {timeRange} YILLIK DEĞİŞİM
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-zinc-800">
              % {Math.abs(Number(percentChange))}
            </span>
            <span className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-md ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              <svg className={`w-4 h-4 ${!isPositive && 'rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              {isPositive ? 'Artış' : 'Düşüş'}
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mb-6 px-2 border-b border-zinc-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-amber-400"></div>
          <span className="text-sm font-medium">{city}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-600"></div>
          <span className="text-sm font-medium">{district}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[300px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDistrict" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#a1a1aa', fontSize: 12 }}
              minTickGap={30}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#a1a1aa', fontSize: 12 }}
              tickFormatter={(val) => `${val.toLocaleString()} ${currency}`}
            />
            <Tooltip
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value: any, name: any) => [`${Number(value || 0).toLocaleString()} ${currency}`, name === 'districtPrice' ? district : city]}
              labelStyle={{ color: '#52525b', fontWeight: 600, marginBottom: '4px' }}
            />
            
            <Area 
              type="monotone" 
              dataKey="districtPrice" 
              stroke="#2563eb" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorDistrict)" 
            />
            <Line 
              type="monotone" 
              dataKey="cityPrice" 
              stroke="#fbbf24" 
              strokeWidth={2} 
              strokeDasharray="5 5" 
              dot={false}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      
      <div className="text-center mt-6">
        <p className="text-xs text-zinc-500 mb-3">Emlak özelliklerine göre filtreleme ve konum karşılaştırma gibi birçok ek özelliğe Emlak Endeksi sayfasından ulaşabilirsiniz.</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-6 rounded-md transition-colors shadow-sm">
          Emlak Endeksine Git
        </button>
      </div>
    </div>
  );
}
