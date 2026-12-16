'use client';

import { useState, useEffect } from 'react';

interface PropertyDetailActionsProps {
  id: string;
  title: string;
  propertyNo: string;
  priceText: string;
}

export function TopShareActions({ id, title, propertyNo, priceText }: PropertyDetailActionsProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    try {
      const favs = JSON.parse(localStorage.getItem('ucuzler_favorites') || '[]');
      setIsFavorite(favs.includes(id));
    } catch {
      // ignore
    }
  }, [id]);

  const toggleFavorite = () => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem('ucuzler_favorites') || '[]');
      let updated: string[];
      if (favs.includes(id)) {
        updated = favs;
        setIsFavorite(true);
      } else {
        updated = [...favs, id];
        setIsFavorite(true);
      }
      localStorage.setItem('ucuzler_favorites', JSON.stringify(updated));
      window.dispatchEvent(new Event('favorites-updated'));
      window.open('/favoriler', '_blank');
    } catch {
      // ignore
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `${title} (${priceText}) - İlan No: ${propertyNo}`;

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`, '_blank');
    setShareOpen(false);
  };

  const handleShareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`, '_blank');
    setShareOpen(false);
  };

  const handleShareWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${currentUrl}`)}`, '_blank');
    setShareOpen(false);
  };

  const handleShareWhatsAppStory = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url: currentUrl });
        setShareOpen(false);
        return;
      } catch {
        // fallback
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${currentUrl}`)}`, '_blank');
    setShareOpen(false);
  };

  const handleShareInstagramStory = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url: currentUrl });
        setShareOpen(false);
        return;
      } catch {
        // fallback
      }
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
    window.open('https://www.instagram.com/', '_blank');
    setShareOpen(false);
  };

  const handleShareTelegram = () => {
    window.open(`https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
    setShareOpen(false);
  };

  const handleShareLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`, '_blank');
    setShareOpen(false);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
    setShareOpen(false);
  };

  return (
    <div className="flex items-center gap-4 text-[#0059ab] text-xs font-medium shrink-0 flex-wrap relative">
      <button 
        type="button" 
        onClick={toggleFavorite} 
        className={`flex items-center gap-1 transition-colors cursor-pointer ${isFavorite ? 'text-rose-600 font-bold' : 'hover:underline'}`}
      >
        <span className={`material-symbols-outlined text-[16px] ${isFavorite ? 'text-rose-600' : 'text-[#999]'}`}>
          {isFavorite ? 'favorite' : 'star'}
        </span>
        {isFavorite ? 'Favorilerinizde' : 'Favorilerime Ekle'}
      </button>

      <button 
        type="button" 
        onClick={handlePrint} 
        className="flex items-center gap-1 hover:underline cursor-pointer"
      >
        <span className="material-symbols-outlined text-[16px] text-[#999]">print</span>
        Yazdır
      </button>

      <div className="flex items-center gap-1.5 relative">
        <button
          type="button"
          onClick={handleShareFacebook}
          title="Facebook'ta Paylaş"
          className="w-6 h-6 bg-[#1877F2] hover:opacity-90 text-white flex items-center justify-center rounded-md cursor-pointer"
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
        </button>
        <button
          type="button"
          onClick={handleShareTwitter}
          title="X (Twitter)'da Paylaş"
          className="w-6 h-6 bg-black hover:opacity-90 text-white flex items-center justify-center rounded-md cursor-pointer"
        >
          <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShareOpen(!shareOpen)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px] text-[#b70011]">share</span>
            <span>{copied ? 'Kopyalandı!' : 'Paylaş'}</span>
          </button>

          {shareOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 text-slate-700">
              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-5 h-5 rounded bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .406.016.594.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.266.688-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/></svg>
                </span>
                WhatsApp
              </button>
              <button
                type="button"
                onClick={handleShareInstagramStory}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-5 h-5 rounded bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </span>
                Instagram Hikaye
              </button>
              <a
                href={`sms:?body=${encodeURIComponent(`${shareText} ${currentUrl}`)}`}
                onClick={() => setShareOpen(false)}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-emerald-600">sms</span>
                Mesajlar (SMS)
              </a>
              <button
                type="button"
                onClick={handleShareTelegram}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-5 h-5 rounded bg-[#0088cc] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </span>
                Telegram
              </button>
              <a
                href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${shareText}\n${currentUrl}`)}`}
                onClick={() => setShareOpen(false)}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px] text-slate-600">mail</span>
                E-posta
              </a>
              <button
                type="button"
                onClick={handleShareLinkedIn}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-5 h-5 rounded bg-[#0A66C2] text-white flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                </span>
                LinkedIn
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full px-4 py-2 text-left text-xs font-semibold hover:bg-slate-50 flex items-center gap-2.5 text-[#b70011] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">link</span>
                Bağlantıyı Kopyala
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ContactCardActions({
  agentName = "Mustafa AÇIKYÜREK",
  phone = "+90 545 559 62 12",
  title = "İlan",
  propertyNo = ""
}: {
  agentName?: string;
  phone?: string;
  title?: string;
  propertyNo?: string;
}) {
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  const waPhone = '905455596212';
  const waText = encodeURIComponent(`Merhaba, ${title} (İlan No: ${propertyNo}) hakkında bilgi almak istiyorum.`);
  const waUrl = `https://wa.me/${waPhone}?text=${waText}`;

  return (
    <div className="border border-[#e5e5e5] bg-white shadow-sm rounded-sm overflow-hidden">
      <div className="p-4 bg-[#f8f8f8] border-b border-[#e5e5e5] flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
          {agentName.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-[#333] text-sm leading-tight">{agentName}</div>
          <div className="text-[11px] text-[#888] mt-0.5">Üçüzler Emlak Yetkili Danışmanı</div>
        </div>
      </div>
      
      <div className="p-4 flex flex-col gap-2.5">
        {/* Call Link */}
        <a 
          href={`tel:${cleanPhone || '+905455596212'}`}
          className="flex justify-between items-center bg-[#fafafa] hover:bg-[#f0f4f9] border border-[#ccc] hover:border-[#428bca] p-2.5 rounded transition-all group"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-[#0059ab]">call</span>
            <span className="text-[#666] text-xs font-semibold">Telefon</span>
          </div>
          <span className="font-bold text-[#111] group-hover:text-[#0059ab] text-sm tracking-tight transition-colors">
            {phone || '+90 545 559 62 12'}
          </span>
        </a>

        {/* WhatsApp Button */}
        <a 
          href={waUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm py-2.5 px-4 rounded transition-all shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">chat</span>
          <span>WhatsApp ile Bilgi Al</span>
        </a>
      </div>
    </div>
  );
}
