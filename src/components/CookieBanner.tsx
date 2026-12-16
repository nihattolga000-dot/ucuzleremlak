'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const consent = window.localStorage.getItem('ucuzler_cookie_consent');
        if (!consent) {
          const timer = setTimeout(() => setShow(true), 1000);
          return () => clearTimeout(timer);
        }
      } else {
        setShow(true);
      }
    } catch (e) {
      // If access to localStorage is denied (e.g., privacy/iframe settings)
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('ucuzler_cookie_consent', 'accepted');
      }
    } catch (e) {}
    setShow(false);
  };

  const handleDecline = () => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('ucuzler_cookie_consent', 'essential_only');
      }
    } catch (e) {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <aside
      aria-label="Çerez Politikası Bildirimi"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 animate-in fade-in slide-in-from-bottom duration-500"
    >
      <div className="bg-inverse-surface/95 backdrop-blur-md text-surface border border-white/10 rounded-2xl p-space-md shadow-2xl flex flex-col gap-space-sm">
        <div className="flex items-start gap-space-sm">
          <div className="w-9 h-9 rounded-lg bg-primary-fixed/20 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary-fixed text-label-lg">cookie</span>
          </div>
          <div>
            <h4 className="font-headline-sm text-sm font-bold text-surface-bright">Çerez ve Gizlilik Bildirimi</h4>
            <p className="font-body-sm text-xs text-surface-dim/80 mt-1 leading-relaxed">
              Deneyiminizi geliştirmek ve mevzuata uygun hizmet sunabilmek için çerezler kullanıyoruz.{' '}
              <Link href="/cerez-politikasi" className="text-tertiary-fixed underline hover:text-white transition-colors">
                Çerez Politikası
              </Link>{' '}
              ve{' '}
              <Link href="/kvkk" className="text-tertiary-fixed underline hover:text-white transition-colors">
                KVKK Metni
              </Link>
              'mizi inceleyebilirsiniz.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-space-sm pt-1">
          <button
            onClick={handleAccept}
            className="flex-1 py-2 px-space-md rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-sm text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer text-center"
          >
            Tümünü Kabul Et
          </button>
          <button
            onClick={handleDecline}
            className="py-2 px-space-md rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-dim hover:text-surface font-label-sm text-xs transition-colors cursor-pointer text-center"
          >
            Sadece Zorunlu
          </button>
        </div>
      </div>
    </aside>
  );
}
