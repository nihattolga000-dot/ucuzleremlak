'use client';

import React, { useState } from 'react';

interface MortgageCalculatorProps {
  price: number;
  currencySymbol: string;
  propertyTitle: string;
}

export default function MortgageCalculator({
  price,
  currencySymbol,
  propertyTitle,
}: MortgageCalculatorProps) {
  // Down payment default 20%
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  // Term in months: 120 months (10 years) standard
  const [months, setMonths] = useState<number>(120);
  // Monthly interest rate % (e.g., 2.79%)
  const [monthlyRatePercent, setMonthlyRatePercent] = useState<number>(2.79);

  const downPayment = Math.round((price * downPaymentPercent) / 100);
  const loanAmount = Math.max(0, price - downPayment);

  // Monthly interest rate as fraction
  const r = (monthlyRatePercent / 100);
  let monthlyPayment = 0;
  let totalPayment = 0;
  let totalInterest = 0;

  if (loanAmount > 0 && r > 0 && months > 0) {
    const factor = Math.pow(1 + r, months);
    monthlyPayment = Math.round((loanAmount * (r * factor)) / (factor - 1));
    totalPayment = monthlyPayment * months;
    totalInterest = Math.max(0, totalPayment - loanAmount);
  }

  const whatsappInquiryUrl = `https://wa.me/905455596212?text=${encodeURIComponent(
    `Merhaba, "${propertyTitle}" ilanı için ${loanAmount.toLocaleString('tr-TR')} TL konut kredisi ve taksit olanakları hakkında danışmak istiyorum.`
  )}`;

  return (
    <div className="bg-white border border-[#e5e5e5] rounded-xl p-5 shadow-sm mt-6">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0059ab] flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">calculate</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Konut Kredisi ve Taksit Simülatörü</h3>
            <p className="text-[11px] text-gray-500">Bu ilana özel tahmini aylık ödeme planınızı hesaplayın</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#0059ab]">
          Tahmini Plan
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Down payment */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Peşinat Oranı (%{downPaymentPercent})
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="10"
              max="80"
              step="5"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-[#0059ab]"
            />
          </div>
          <div className="text-[11px] text-gray-500 mt-1 flex justify-between">
            <span>Peşinat:</span>
            <span className="font-semibold text-gray-800">{downPayment.toLocaleString('tr-TR')} {currencySymbol}</span>
          </div>
        </div>

        {/* Term in Months */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Vade Süresi ({months} Ay / {months / 12} Yıl)
          </label>
          <div className="flex gap-1">
            {[36, 60, 84, 120].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonths(m)}
                className={`flex-1 py-1 text-xs rounded border transition-all ${
                  months === m
                    ? 'bg-[#0059ab] text-white border-[#0059ab] font-bold'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {m} Ay
              </button>
            ))}
          </div>
          <div className="text-[11px] text-gray-500 mt-1 flex justify-between">
            <span>Kredi Tutarı:</span>
            <span className="font-semibold text-gray-800">{loanAmount.toLocaleString('tr-TR')} {currencySymbol}</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Aylık Faiz Oranı (%)
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.05"
              min="0.5"
              max="8"
              value={monthlyRatePercent}
              onChange={(e) => setMonthlyRatePercent(Number(e.target.value))}
              className="w-full py-1 px-3 border border-gray-200 rounded text-xs font-semibold text-gray-800 focus:outline-none focus:border-[#0059ab]"
            />
            <span className="absolute right-3 top-1 text-xs text-gray-400">%</span>
          </div>
          <div className="text-[11px] text-gray-400 mt-1">
            Piyasa ortalama konut kredisi faizi
          </div>
        </div>
      </div>

      {/* Results banner */}
      <div className="bg-gradient-to-r from-blue-50/70 via-gray-50 to-blue-50/40 rounded-xl p-4 border border-blue-100/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full md:w-auto">
          <div>
            <div className="text-[11px] text-gray-500">Aylık Taksit</div>
            <div className="text-lg md:text-xl font-bold text-[#0059ab]">
              {monthlyPayment.toLocaleString('tr-TR')} {currencySymbol}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-gray-500">Toplam Geri Ödeme</div>
            <div className="text-xs md:text-sm font-semibold text-gray-800">
              {totalPayment.toLocaleString('tr-TR')} {currencySymbol}
            </div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <div className="text-[11px] text-gray-500">Toplam Faiz Tutarı</div>
            <div className="text-xs md:text-sm font-semibold text-gray-600">
              {totalInterest.toLocaleString('tr-TR')} {currencySymbol}
            </div>
          </div>
        </div>

        <a
          href={whatsappInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto shrink-0 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">chat</span>
          Kredi Detayı Sorun
        </a>
      </div>
    </div>
  );
}
