import React from 'react';
import Link from 'next/link';

export default function Page() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_4px_20px_-4px_rgba(19,27,46,0.06)]"><div className="h-20 w-full max-w-7xl mx-auto px-margin flex items-center justify-between gap-space-md"><div className="flex items-center gap-space-sm shrink-0"><div className="w-11 h-11 rounded-lg bg-surface-container-high flex items-center justify-center p-space-xs"><span className="material-symbols-outlined text-primary text-headline-sm">real_estate_agent</span></div><div className="flex flex-col"><span className="font-headline-sm text-headline-sm tracking-tight text-on-surface uppercase font-bold leading-tight">ÜÇÜZLER</span><span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Emlak &amp; Bina Yönetimi</span></div></div><nav className="hidden lg:flex items-center gap-space-lg" data-active-classes="bg-secondary-container text-on-secondary-fixed font-bold rounded-lg px-space-sm py-space-xs"><Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors py-space-xs px-space-sm" data-path="satilik-portfoy" href="/properties/1">Satılık</Link><Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors py-space-xs px-space-sm" data-path="kiralik-portfoy" href="/properties/1">Kiralık</Link><Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors py-space-xs px-space-sm" data-path="markali-projeler" href="/properties/1">Projeler</Link><Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors py-space-xs px-space-sm" data-path="danismanlarimiz" href="/properties/1">Danışmanlarımız</Link><Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors py-space-xs px-space-sm" data-path="bina-yonetimi" href="/properties/1">Bina Yönetimi</Link><Link className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors py-space-xs px-space-sm" data-path="kurumsal" href="/properties/1">Kurumsal</Link></nav><div className="flex items-center gap-space-sm shrink-0"><Link className="hidden sm:flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-path="karsilastirma" href="/properties/1"><span className="material-symbols-outlined text-body-lg text-secondary">compare_arrows</span><span className="font-label-sm text-label-sm">Karşılaştır</span><span className="w-5 h-5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">2</span></Link><Link className="hidden sm:flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-path="favoriler" href="/properties/1"><span className="material-symbols-outlined text-body-lg text-primary">favorite</span><span className="w-5 h-5 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center justify-center font-bold">5</span></Link><div className="hidden md:flex items-center bg-surface-container-low rounded-lg p-space-xs"><span className="font-label-sm text-label-sm px-space-xs py-space-xs rounded bg-surface-container-lowest font-bold text-on-surface">TRY</span><span className="font-label-sm text-label-sm px-space-xs py-space-xs text-secondary hover:text-on-surface cursor-pointer">USD</span><span className="font-label-sm text-label-sm px-space-xs py-space-xs text-secondary hover:text-on-surface cursor-pointer">EUR</span></div><Link className="flex items-center gap-space-xs bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-space-md py-space-sm rounded-lg transition-all shadow-[0_8px_16px_-4px_rgba(220,38,38,0.25)]" data-path="ilan-ver" href="/properties/1"><span className="material-symbols-outlined text-body-md">add_home_work</span><span className="hidden xl:inline">+ İlan Ver / Mülkünüzü Satın</span><span className="xl:hidden">+ İlan Ver</span></Link><img alt="Profile" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20" src="https://lh3.googleusercontent.com/aida/AEtjO1UGTfLPwBOFfn36CyDvcXeHSeV4PgpmHVoBoJgP1lxJu3z_hI_ifQdJp-cWKSWFw5QUiSLAhrDDyxi273IBzgn1ZsBw9gy7sCRBDIDpK7ZA3_Z18qxkMfTb_45kkztCWHNrSmqm5WuQlkqlDZHuSkI7HOkgIvFR6Z6p_ZpZNy98S_bV8eieNVsD5a5eEeDSH_CJm0Zylw84yIEj8RrnYVEelPxtiKwJZmKarlT0lmvrZYuZ2wz4TyFEMlKT30vFoq0RRmOmzfwKdw"/></div></div></header><main className="w-full pt-20 bg-surface min-h-[calc(100vh-80px)]"><div className="flex flex-col w-full relative">

<div className="w-full opacity-35 filter blur-sm pointer-events-none select-none max-w-7xl mx-auto px-margin py-space-lg flex flex-col gap-space-lg">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-sm text-secondary font-label-md">
<span>Portföy</span>
<span className="material-symbols-outlined text-body-sm">chevron_right</span>
<span>İstanbul</span>
<span className="material-symbols-outlined text-body-sm">chevron_right</span>
<span>Sarıyer / Tarabya</span>
<span className="material-symbols-outlined text-body-sm">chevron_right</span>
<span className="text-on-surface font-semibold">İlan No: #UCZ-982415</span>
</div>
<span className="font-headline-md text-primary font-bold">148.500.000 ₺</span>
</div>
<div className="grid grid-cols-12 gap-space-md h-96">
<div className="col-span-8 bg-surface-container-high rounded-xl overflow-hidden relative">
<img className="w-full h-full object-cover" data-alt="Ultra-luxurious triplex mansion in Tarabya Sariyer overlooking the Bosphorus strait, expansive terrace with infinity reflection pool, floor-to-ceiling panoramic bronze glass, manicured private pine grove garden at golden hour" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCULIVKJY02N8_lhphBbj3c8Gwt9qLGskadAVKL1CXGxspYfUa30QWTICl86NsBMOXtz0vKX6H9B0NZufIWS7uwZmFa-wos3tEBz9sCCjxPckN8TDnuTidX5BNK79-xihLh_QgrLpq410n4IYBxloILgh0vJrZ4rgwfUWXRGmWXUjKtXkhqxsb-URA_rTaymRhdj6yOwxJLQ480wAylXjDzfxKdnfhrLmwdOtqt428OL3CrdFL6EvB16A"/>
</div>
<div className="col-span-4 flex flex-col gap-space-sm">
<div className="h-1/2 bg-surface-container rounded-xl overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Modern double-height luxury mansion living room with custom marble fireplace, Gaggenau kitchen visible in background, contemporary Scandinavian furniture and warm accent downlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs1ZAvw4gG5fSomhzSUK4buR2JZYMSzs55jrZXAbv4dn4Y6_OFx9X2ChY6RM_AgBZuTfW9A8EOBw2qt55HIA8y9XEt3aBFpvpODm96k7apJLz9m140Vg3YGZCDpFfM9xbC_dxXvwGw4vCPtKyEi0NdLGdOhCCtJGsOHYLqV6RswIuGUWgx6ukx4OrhS1V__2FU31b68JS4f0LyvGEkelTmW9RwZazmymsVlCGoJZCLRYY9IGjpvPYFSg"/>
</div>
<div className="h-1/2 bg-surface-container-high rounded-xl overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Spacious private master suite with glass en-suite bath overlooking Istanbul Bosphorus water view, warm oak wood cladding and ambient architectural recessed lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFlA-p8Izl7qhuFuateEi5HbrtAw8mN9jjgDVGmUN8DZfhmZLPIvyckIh6-U0UGFrCM017QSEHQKGtMB-DgA6moyKXjewF0e0G63qXIfKJ3JD9d-487g1FL08rcHn0j9hjn95bcXuqsawtb8YlYGWXhj6NB0TzCxhJtflPchpzqKQ1wazrZEXy6FXdSPPd6BD0anpIKF6herSHfuNuinfAJ0suUkL545IGLp8RLHhdu3956KzumQE3Dw"/>
</div>
</div>
</div>
</div>

<div className="fixed inset-0 z-50 flex flex-col bg-inverse-surface text-inverse-on-surface overflow-hidden" id="tour-modal">

<header className="w-full h-18 bg-inverse-surface/95 backdrop-blur-xl px-margin flex items-center justify-between z-30 shrink-0 shadow-lg border-b-0">

<div className="flex items-center gap-space-md min-w-0">
<Link className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-inverse-on-surface transition-all shrink-0" href="/properties/1">
<span className="material-symbols-outlined text-body-lg">arrow_back</span>
<span className="font-label-lg text-label-lg font-bold hidden sm:inline">İlana Dön</span>
</Link>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-sm">
<h1 className="font-headline-sm text-headline-sm text-surface-bright font-bold truncate">Tarabya Korusu ve Boğaz Manzaralı Özel Bahçeli Akıllı Tripleks</h1>
<span className="hidden md:inline-flex items-center gap-space-xs px-space-xs py-0.5 rounded bg-tertiary-container/30 text-tertiary-fixed font-label-sm text-label-sm uppercase tracking-wide">
<span className="material-symbols-outlined text-label-sm" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
              Doğrulanmış Portföy
            </span>
</div>
<div className="flex items-center gap-space-md text-surface-dim font-body-sm text-body-sm">
<span className="font-mono">#UCZ-982415</span>
<span className="hidden lg:inline">•</span>
<span className="hidden lg:inline">Sarıyer, Tarabya Mahallesi</span>
<span className="hidden lg:inline">•</span>
<span className="hidden lg:inline font-semibold text-inverse-primary">450 m² Brüt / 395 m² Net</span>
</div>
</div>
</div>

<nav className="hidden xl:flex items-center bg-surface-container-lowest/10 p-1 rounded-xl">
<button className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg font-bold shadow-md transition-all" id="tab-3d" >
<span className="material-symbols-outlined text-body-lg">view_in_ar</span>
<span>3D Matterport Tur</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg text-surface-dim hover:text-surface-bright font-label-lg text-label-lg transition-all" id="tab-plan" >
<span className="material-symbols-outlined text-body-lg">architecture</span>
<span>Röleve &amp; Kat Planı</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg text-surface-dim hover:text-surface-bright font-label-lg text-label-lg transition-all" id="tab-drone" >
<span className="material-symbols-outlined text-body-lg">flight</span>
<span>4K Drone Çevre</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-space-xs rounded-lg text-surface-dim hover:text-surface-bright font-label-lg text-label-lg transition-all" id="tab-sun" >
<span className="material-symbols-outlined text-body-lg">wb_sunny</span>
<span>Güneş Simülasyonu</span>
</button>
</nav>

<div className="flex items-center gap-space-sm shrink-0">

<div className="relative">
<select className="bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright text-label-md font-label-md py-space-xs pl-space-md pr-space-xl rounded-lg appearance-none cursor-pointer focus:outline-none" id="floorSelector" >
<option className="bg-inverse-surface text-surface-bright" defaultValue="floor-0">Bahçe Katı (140 m²)</option>
<option className="bg-inverse-surface text-surface-bright" defaultValue="floor-1">Giriş Katı / Salon (150 m²)</option>
<option className="bg-inverse-surface text-surface-bright" defaultValue="floor-2">1. Kat Süitler (160 m²)</option>
<option className="bg-inverse-surface text-surface-bright" defaultValue="floor-all">Tüm Malikane (Dollhouse)</option>
</select>
<span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-surface-dim text-body-md">unfold_more</span>
</div>

<button className="hidden lg:flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-high/20 hover:bg-surface-container-high/30 text-tertiary-fixed font-label-md text-label-md font-bold transition-all">
<span className="material-symbols-outlined text-body-md">headset_mic</span>
<span>Canlı Rehberli Gezinti</span>
</button>
<button className="w-10 h-10 rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright flex items-center justify-center transition-all" title="Paylaş">
<span className="material-symbols-outlined text-body-lg">share</span>
</button>
<button className="w-10 h-10 rounded-lg bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-bright flex items-center justify-center transition-all"  title="Mimari Plan Panelini Aç/Kapat">
<span className="material-symbols-outlined text-body-lg">vertical_split</span>
</button>
</div>
</header>

<div className="relative flex-1 w-full h-[calc(100vh-72px)] flex overflow-hidden">

<div className="relative flex-1 h-full bg-on-surface overflow-hidden cursor-grab active:cursor-grabbing select-none" id="viewport-3d">

<div className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform scale-100" data-alt="High-resolution panoramic luxury interior view of Tarabya triplex mansion grand living room with soaring 4.2 meter ceilings, Italian travertine marble floors, floor-to-ceiling glass panorama overlooking Istanbul Bosphorus and lush green pine forest, designer minimalist furniture, bronze accents and soft twilight natural lighting" id="tour-panorama" style={{"backgroundImage":"url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxtK2Wumy8ehH1tHTlSOOj-i57KcfzwIt8P_tJzgddy63Kekkuk8eY94doaOJoaSGEEfYhdUAtgeCSr5GbEXy1EJzMWQJoKcnfK-Hb8trCz1AedtAbN2z5LEh64VWB2-W8oUz4lno425G41YD12sAp5Vv5qCr1ajdwnzjWZ8RfDZtY_okXdWt2vsveyIe984hzYYeNRkcXUCGk-utgOqj2KS31dCEQgXBFOqmsmo3wVzEmdMGDOy2H_g')"}}>

<div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-inverse-surface/40 pointer-events-none"></div>
</div>


<div className="absolute top-[48%] left-[24%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20" >
<div className="relative flex items-center justify-center">
<span className="absolute w-8 h-8 rounded-full bg-primary/40 animate-ping"></span>
<div className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-125">
<span className="material-symbols-outlined text-label-md">arrow_forward</span>
</div>

<div className="absolute bottom-9 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-inverse-surface/90 backdrop-blur-md px-space-md py-space-xs rounded-xl shadow-2xl min-w-56 pointer-events-none">
<span className="font-label-sm text-label-sm text-tertiary-fixed uppercase tracking-wider font-bold">Alan Geçişi</span>
<span className="font-headline-sm text-label-lg text-surface-bright font-bold">Ada Mutfak &amp; Kiler (32 m²)</span>
<span className="font-body-sm text-body-sm text-surface-dim">Gaggenau 400 Serisi &amp; Şarap Mahzeni</span>
</div>
</div>
</div>

<div className="absolute top-[42%] left-[68%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20" >
<div className="relative flex items-center justify-center">
<span className="absolute w-8 h-8 rounded-full bg-tertiary/40 animate-ping"></span>
<div className="w-7 h-7 rounded-full bg-tertiary-container text-on-tertiary flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-125">
<span className="material-symbols-outlined text-label-md">open_in_full</span>
</div>
<div className="absolute bottom-9 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-inverse-surface/90 backdrop-blur-md px-space-md py-space-xs rounded-xl shadow-2xl min-w-60 pointer-events-none">
<span className="font-label-sm text-label-sm text-tertiary-fixed uppercase tracking-wider font-bold">Manzara Noktası</span>
<span className="font-headline-sm text-label-lg text-surface-bright font-bold">Şömineli Kış Bahçesi &amp; Teras</span>
<span className="font-body-sm text-body-sm text-surface-dim">44.5 m² • Kesintisiz Tarabya Koyu</span>
</div>
</div>
</div>

<div className="absolute top-[36%] left-[45%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20" >
<div className="relative flex items-center justify-center">
<div className="w-6 h-6 rounded-full bg-surface-container-lowest/80 text-on-surface flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-125">
<span className="material-symbols-outlined text-label-md">arrow_upward</span>
</div>
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-inverse-surface/90 backdrop-blur-md px-space-sm py-space-xs rounded-lg shadow-xl min-w-48 pointer-events-none">
<span className="font-label-sm text-label-sm text-surface-dim font-bold uppercase">1. Kat Süitlerine Çıkış</span>
<span className="font-body-sm text-body-sm text-surface-bright">Cam Korkuluklu Galeri</span>
</div>
</div>
</div>

<div className="absolute top-[64%] left-[15%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20" >
<div className="relative flex items-center justify-center">
<div className="w-6 h-6 rounded-full bg-surface-container-lowest/80 text-on-surface flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-125">
<span className="material-symbols-outlined text-label-md">arrow_downward</span>
</div>
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-inverse-surface/90 backdrop-blur-md px-space-sm py-space-xs rounded-lg shadow-xl min-w-44 pointer-events-none">
<span className="font-label-sm text-label-sm text-surface-dim font-bold uppercase">Bahçe &amp; Spa Katı</span>
<span className="font-body-sm text-body-sm text-surface-bright">Nordic Sauna &amp; Havuz İnişi</span>
</div>
</div>
</div>

<div className="absolute top-[52%] left-[38%] w-64 pointer-events-none flex flex-col items-center" id="laser-measure">
<div className="w-full flex items-center justify-between text-tertiary-fixed font-mono text-label-sm bg-inverse-surface/80 px-2 py-0.5 rounded shadow">
<span>Laser Ölçüm</span>
<span className="font-bold text-on-tertiary-container">↔ 9.42 m</span>
</div>
<div className="w-full h-0.5 bg-gradient-to-r from-tertiary via-tertiary-fixed to-tertiary opacity-90 shadow-[0_0_8px_#89f5e7]"></div>
<div className="w-full flex justify-between">
<span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed -mt-0.5"></span>
<span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed -mt-0.5"></span>
</div>
</div>

<div className="absolute top-6 left-6 z-10 flex items-center gap-space-sm bg-inverse-surface/80 backdrop-blur-md px-space-md py-space-xs rounded-xl shadow-lg">
<div className="relative w-8 h-8 flex items-center justify-center">
<span className="material-symbols-outlined text-headline-sm text-tertiary-fixed transform -rotate-45">explore</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-surface-dim">Baktığı Cephe</span>
<span className="font-label-lg text-label-lg text-surface-bright font-bold">Güney - Doğu (G/D)</span>
</div>
</div>

<div className="absolute bottom-6 left-6 z-10 hidden sm:flex flex-col bg-inverse-surface/85 backdrop-blur-md p-space-md rounded-2xl shadow-2xl max-w-sm">
<div className="flex items-center justify-between gap-space-md pb-space-xs border-b border-surface-dim/20">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse"></span>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary-fixed font-bold">Canlı Konum</span>
</div>
<span className="font-label-sm text-label-sm text-surface-dim font-mono">Sensör: 6-Axis Lidar</span>
</div>
<h2 className="font-headline-md text-headline-sm text-surface-bright font-bold mt-space-xs">Galeri Boşluklu Salon</h2>
<div className="grid grid-cols-2 gap-space-sm mt-space-sm font-body-sm text-body-sm">
<div className="flex flex-col bg-surface-container-lowest/5 p-space-xs rounded-lg">
<span className="text-surface-dim font-label-sm">Net Süpürülebilir</span>
<span className="text-surface-bright font-bold text-label-lg">85.4 m²</span>
</div>
<div className="flex flex-col bg-surface-container-lowest/5 p-space-xs rounded-lg">
<span className="text-surface-dim font-label-sm">Tavan Yüksekliği</span>
<span className="text-surface-bright font-bold text-label-lg">4.20 metre</span>
</div>
<div className="flex flex-col bg-surface-container-lowest/5 p-space-xs rounded-lg">
<span className="text-surface-dim font-label-sm">Zemin Kaplaması</span>
<span className="text-surface-bright">Doğal İtalyan Traverten</span>
</div>
<div className="flex flex-col bg-surface-container-lowest/5 p-space-xs rounded-lg">
<span className="text-surface-dim font-label-sm">Otomasyon</span>
<span className="text-surface-bright">Control4 / KNX Akıllı</span>
</div>
</div>
</div>

<div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center bg-inverse-surface/90 backdrop-blur-xl px-space-sm py-space-xs rounded-2xl shadow-2xl gap-1">
<button className="flex flex-col items-center gap-0.5 px-space-sm py-1.5 rounded-xl hover:bg-surface-container-lowest/15 text-surface-bright transition-all" id="btn-measure"  title="Lazer Mesafe Ölçer">
<span className="material-symbols-outlined text-body-xl text-tertiary-fixed">straighten</span>
<span className="font-label-sm text-[10px] tracking-tight">Ölçüm Yap</span>
</button>
<button className="flex flex-col items-center gap-0.5 px-space-sm py-1.5 rounded-xl hover:bg-surface-container-lowest/15 text-surface-bright transition-all"  title="Kat Planı Mini Harita">
<span className="material-symbols-outlined text-body-xl">map</span>
<span className="font-label-sm text-[10px] tracking-tight">2D Plan</span>
</button>
<button className="flex flex-col items-center gap-0.5 px-space-sm py-1.5 rounded-xl hover:bg-surface-container-lowest/15 text-surface-bright transition-all"  title="Dollhouse 3D Model Görünümü">
<span className="material-symbols-outlined text-body-xl">deployed_code</span>
<span className="font-label-sm text-[10px] tracking-tight">Dollhouse</span>
</button>
<div className="h-7 w-px bg-surface-dim/20 my-auto mx-1"></div>
<button className="flex items-center gap-space-xs px-space-md py-2 rounded-xl bg-primary-container text-on-primary font-label-md text-label-md font-bold transition-all shadow-md" id="btn-play"  title="Otomatik Tur Oynat">
<span className="material-symbols-outlined text-body-lg">play_arrow</span>
<span className="hidden md:inline">Oto-Tur</span>
</button>
<div className="h-7 w-px bg-surface-dim/20 my-auto mx-1"></div>
<button className="flex flex-col items-center gap-0.5 px-space-sm py-1.5 rounded-xl hover:bg-surface-container-lowest/15 text-surface-bright transition-all" title="WebXR / Sanal Gerçeklik Gözlüğü Modu">
<span className="material-symbols-outlined text-body-xl">vrpano</span>
<span className="font-label-sm text-[10px] tracking-tight">VR Modu</span>
</button>
<button className="flex flex-col items-center gap-0.5 px-space-sm py-1.5 rounded-xl hover:bg-surface-container-lowest/15 text-surface-bright transition-all" title="Görüş Açısı (FOV) ve Lens Ayarı">
<span className="material-symbols-outlined text-body-xl">center_focus_strong</span>
<span className="font-label-sm text-[10px] tracking-tight">FOV 90°</span>
</button>
<button className="flex flex-col items-center gap-0.5 px-space-sm py-1.5 rounded-xl hover:bg-surface-container-lowest/15 text-surface-bright transition-all"  title="Tam Ekran">
<span className="material-symbols-outlined text-body-xl">fullscreen</span>
<span className="font-label-sm text-[10px] tracking-tight">Tam Ekran</span>
</button>
</div>

<div className="absolute bottom-6 right-6 z-20 hidden md:flex items-center gap-space-sm bg-inverse-surface/90 backdrop-blur-xl p-space-xs pl-space-sm rounded-2xl shadow-2xl">
<div className="relative">
<img className="w-11 h-11 rounded-xl object-cover" data-alt="Professional headshot of senior luxury real estate director Selim Erdem wearing tailored charcoal navy suit with warm confident expression against architectural background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk1fNaBOsLIUc0OEc5Ox7io7ZQ9lWPgSyE_hgQ4FkM7TpTfUnxo-Ai-wv5gSxzM4BMxzWyf22uze7jshULmsDZ6jjP-Nawt-LKwnVT73cdMoQrZydb2HNeNoXzEJwYKL71x0nuY8pQC03xniZXMG_nrfBrxPBiXyhGqRbKBWbqwpmugirKnxwrqyU8BpjMRXZO-k9RGmiurkoLVni9CZ76ZJ5Butca_q_POWPxy5VNdHSk-n6SjmAiAA"/>
<span className="w-3 h-3 rounded-full bg-tertiary absolute -bottom-0.5 -right-0.5 ring-2 ring-inverse-surface"></span>
</div>
<div className="flex flex-col pr-space-xs">
<span className="font-label-md text-label-md text-surface-bright font-bold">Selim Erdem</span>
<span className="font-label-sm text-[11px] text-surface-dim">Kıdemli Gayrimenkul Direktörü</span>
</div>
<div className="flex items-center gap-1">
<button className="px-space-sm py-space-xs rounded-xl bg-primary-container hover:bg-primary text-on-primary font-label-sm text-label-sm font-bold flex items-center gap-1 transition-all">
<span className="material-symbols-outlined text-body-md">videocam</span>
<span>Canlı Gez</span>
</button>
<button className="w-9 h-9 rounded-xl bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-tertiary-fixed flex items-center justify-center transition-all" title="WhatsApp ile İletişim">
<span className="material-symbols-outlined text-body-lg">chat</span>
</button>
</div>
</div>
</div>

<aside className="w-96 shrink-0 h-full bg-surface-container-lowest text-on-surface flex flex-col z-30 shadow-2xl transition-all duration-300" id="architectural-panel">

<div className="p-space-md bg-surface-container flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-headline-sm">floor</span>
<div>
<h3 className="font-headline-sm text-headline-sm font-bold">Mimari Kat Planı</h3>
<p className="font-label-sm text-label-sm text-secondary">Giriş Katı Röleve &amp; Net Alanlar</p>
</div>
</div>
<button className="w-8 h-8 rounded-lg bg-surface-container-high hover:bg-surface-container-highest flex items-center justify-center text-secondary" >
<span className="material-symbols-outlined text-body-lg">close</span>
</button>
</div>
<div className="flex-1 overflow-y-auto p-space-md flex flex-col gap-space-lg">

<div className="w-full bg-surface-container-low rounded-xl p-space-md flex flex-col items-center justify-center relative overflow-hidden">
<div className="w-full flex items-center justify-between text-secondary font-label-sm pb-space-xs">
<span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-tertiary"></span> Ölçek: 1/50</span>
<span className="font-mono">Rev: 2024.11-CAD</span>
</div>

<svg className="w-full h-44 my-space-xs text-on-surface" fill="none" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">

<rect fill="#F8FAFC" height="180" rx="4" stroke="currentColor" strokeDasharray="0" strokeWidth="2.5" width="300" x="10" y="10"></rect>

<line stroke="currentColor" strokeWidth="1.8" x1="180" x2="180" y1="10" y2="190"></line>
<line stroke="currentColor" strokeWidth="1.8" x1="10" x2="180" y1="90" y2="90"></line>
<line stroke="currentColor" strokeWidth="1.8" x1="180" x2="310" y1="110" y2="110"></line>

<rect fill="#00655C" fill-opacity="0.12" height="94" width="124" x="183" y="13"></rect>
<text fill="#00655C" fontSize="11" fontWeight="700" text-anchor="middle" x="245" y="55">SALON</text>
<text fill="#565D79" fontSize="9" text-anchor="middle" x="245" y="70">85.4 m²</text>

<circle cx="245" cy="80" fill="#DC2626" r="5"></circle>
<circle className="animate-spin" cx="245" cy="80" r="10" stroke="#DC2626" strokeDasharray="2 2" strokeWidth="1.5"></circle>

<rect fill="#F1F5F9" height="74" width="164" x="13" y="13"></rect>
<text fill="#131B2E" fontSize="10" fontWeight="600" text-anchor="middle" x="95" y="48">ADA MUTFAK</text>
<text fill="#565D79" fontSize="8.5" text-anchor="middle" x="95" y="62">32.0 m²</text>

<rect fill="#F8FAFC" height="74" width="124" x="183" y="113"></rect>
<text fill="#131B2E" fontSize="10" fontWeight="600" text-anchor="middle" x="245" y="148">TERAS BAHÇE</text>
<text fill="#565D79" fontSize="8.5" text-anchor="middle" x="245" y="162">44.5 m²</text>

<text fill="#131B2E" fontSize="10" fontWeight="600" text-anchor="middle" x="95" y="145">ANTRE &amp; GALERİ</text>
<text fill="#565D79" fontSize="8.5" text-anchor="middle" x="95" y="160">28.1 m²</text>

<path d="M 183 102 L 307 102" marker-end="dot" marker-start="dot" stroke="#00655C" strokeWidth="1"></path>
<text fill="#00655C" fontFamily="monospace" fontSize="7.5" text-anchor="middle" x="245" y="99">9.40 m</text>
</svg>
<span className="font-body-sm text-body-sm text-secondary text-center mt-1">Harita üzerindeki odalara tıklayarak anında ışınlanabilirsiniz.</span>
</div>

<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">Bu Kattaki Odalar</span>
<button className="flex items-center justify-between p-space-sm rounded-xl bg-tertiary-container/15 text-on-surface hover:bg-tertiary-container/25 transition-all text-left" >
<div className="flex items-center gap-space-sm">
<span className="w-3 h-3 rounded-full bg-tertiary shrink-0"></span>
<div>
<span className="font-label-lg text-label-lg font-bold block text-tertiary">Galeri Boşluklu Salon (Mevcut)</span>
<span className="font-body-sm text-body-sm text-secondary">Tavan: 4.20 m • Boğaz Cephesi</span>
</div>
</div>
<span className="font-mono font-bold text-label-md">85.4 m²</span>
</button>
<button className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low hover:bg-surface-container transition-all text-left" >
<div className="flex items-center gap-space-sm">
<span className="w-3 h-3 rounded-full bg-secondary shrink-0"></span>
<div>
<span className="font-label-lg text-label-lg font-bold block">Ada Tasarım Mutfak</span>
<span className="font-body-sm text-body-sm text-secondary">Gaggenau Donanımlı &amp; Kilerli</span>
</div>
</div>
<span className="font-mono font-bold text-label-md">32.0 m²</span>
</button>
<button className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low hover:bg-surface-container transition-all text-left" >
<div className="flex items-center gap-space-sm">
<span className="w-3 h-3 rounded-full bg-secondary shrink-0"></span>
<div>
<span className="font-label-lg text-label-lg font-bold block">Özel Kış Bahçesi Terası</span>
<span className="font-body-sm text-body-sm text-secondary">Isıtmalı Mermer Zemin &amp; Şömine</span>
</div>
</div>
<span className="font-mono font-bold text-label-md">44.5 m²</span>
</button>
<button className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-low hover:bg-surface-container transition-all text-left" >
<div className="flex items-center gap-space-sm">
<span className="w-3 h-3 rounded-full bg-secondary shrink-0"></span>
<div>
<span className="font-label-lg text-label-lg font-bold block">Giriş Holü &amp; Vestiyer Odası</span>
<span className="font-body-sm text-body-sm text-secondary">Güvenlik Kontrol Paneli Odası</span>
</div>
</div>
<span className="font-mono font-bold text-label-md">28.1 m²</span>
</button>
</div>

<div className="flex flex-col gap-space-xs bg-surface-container-low p-space-md rounded-xl">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">SPK Lisanslı Lazer Röleve</span>
<span className="material-symbols-outlined text-tertiary text-body-md">verified</span>
</div>
<p className="font-body-sm text-body-sm text-secondary">TMMOB onaylı Leica 3D Disto lazer tarayıcı ile taranmış milimetrik süpürülebilir net ölçümlerdir.</p>
<div className="grid grid-cols-2 gap-space-xs mt-space-xs font-mono text-body-sm">
<div className="bg-surface-container-lowest p-space-xs rounded flex justify-between">
<span className="text-secondary">Duvar A:</span>
<span className="font-bold">9.40 m</span>
</div>
<div className="bg-surface-container-lowest p-space-xs rounded flex justify-between">
<span className="text-secondary">Duvar B:</span>
<span className="font-bold">6.80 m</span>
</div>
<div className="bg-surface-container-lowest p-space-xs rounded flex justify-between">
<span className="text-secondary">Tavan H:</span>
<span className="font-bold">4.20 m</span>
</div>
<div className="bg-surface-container-lowest p-space-xs rounded flex justify-between">
<span className="text-secondary">Hacim:</span>
<span className="font-bold">268.6 m³</span>
</div>
</div>
</div>

<div className="flex items-center gap-space-sm pt-space-xs pb-space-sm">
<Link className="flex-1 flex items-center justify-center gap-space-xs bg-surface-container hover:bg-surface-container-high py-space-sm rounded-lg text-on-surface font-label-md font-bold transition-colors" href="/">
<span className="material-symbols-outlined text-body-md">picture_as_pdf</span>
<span>Kat Planı PDF İndir</span>
</Link>
<button className="w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-secondary" title="Röleve CAD Dosyasını Talep Et">
<span className="material-symbols-outlined text-body-md">download_for_offline</span>
</button>
</div>
</div>

<div className="p-space-md bg-surface-container-high/50 flex flex-col gap-space-xs">
<button className="w-full py-space-sm bg-primary-container hover:bg-primary text-on-primary rounded-xl font-label-lg text-label-lg font-bold transition-all shadow-md flex items-center justify-center gap-space-xs">
<span className="material-symbols-outlined text-body-lg">calendar_month</span>
<span>Özel Yer Gösterme Randevusu Al</span>
</button>
<span className="font-body-sm text-[11px] text-secondary text-center">Gizlilik sözleşmesi kapsamında VIP portföy sunumu</span>
</div>
</aside>
</div>
</div>


</div></main><footer className="w-full bg-inverse-surface text-inverse-on-surface mt-space-2xl"><div className="max-w-7xl mx-auto px-margin py-space-2xl"><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-space-xl border-b border-surface-dim/10"><div className="lg:col-span-2 flex flex-col gap-space-md"><div className="flex items-center gap-space-sm"><div className="w-10 h-10 rounded-lg bg-surface-container-lowest/10 flex items-center justify-center"><span className="material-symbols-outlined text-inverse-primary text-headline-sm">domain</span></div><span className="font-headline-sm text-headline-sm uppercase tracking-tight text-surface-bright font-bold">ÜÇÜZLER EMLAK</span></div><p className="font-body-md text-body-md text-surface-dim/80 max-w-sm">Lüks konut, kurumsal gayrimenkul ve modern bina yönetimi danışmanlığında Sotheby's standartlarında şeffaf, güvenilir ve prestijli çözümler.</p><div className="flex items-center gap-space-sm mt-space-sm"><span className="material-symbols-outlined text-tertiary-fixed">verified_user</span><span className="font-label-md text-label-md text-surface-dim">Taşınmaz Ticareti Yetki Belgesi: No 3401928</span></div><div className="flex items-center gap-space-sm"><Link className="inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container-lowest/10 text-surface-bright hover:bg-surface-container-lowest/20 transition-colors" href="tel:+908503000000"><span className="material-symbols-outlined text-tertiary-fixed">support_agent</span><span className="font-label-lg text-label-lg font-bold">+90 850 300 00 00</span></Link></div></div><div className="flex flex-col gap-space-sm"><span className="font-headline-sm text-headline-sm text-surface-bright mb-space-xs font-semibold">Portföy</span><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="satilik-portfoy" href="/">Lüks Konut &amp; Rezidans</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="kiralik-portfoy" href="/">Kiralık Daire &amp; Villa</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="ticari-gayrimenkul" href="/">Ticari Gayrimenkul &amp; Plaza</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="arsa-arazi" href="/">Yatırımlık Arsa &amp; Proje Alanı</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="markali-projeler" href="/">Markalı Prestij Projeleri</Link></div><div className="flex flex-col gap-space-sm"><span className="font-headline-sm text-headline-sm text-surface-bright mb-space-xs font-semibold">Hizmetlerimiz</span><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="bina-yonetimi" href="/">Site &amp; Tesis Yönetimi</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="hukuki-danismanlik" href="/">Tapu &amp; Gayrimenkul Hukuku</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="ekspertiz-degerleme" href="/">Ekspertiz ve Değerleme</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="mulk-yonetimi" href="/">Özel Varlık &amp; Portföy Yönetimi</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="danismanlarimiz" href="/">Uzman Danışman Ekibimiz</Link></div><div className="flex flex-col gap-space-sm"><span className="font-headline-sm text-headline-sm text-surface-bright mb-space-xs font-semibold">Kurumsal &amp; Destek</span><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="kurumsal" href="/">Hakkımızda</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="iletisim" href="/">İletişim &amp; Lokasyonlar</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="gizlilik-kvkk" href="/">KVKK Aydınlatma Metni</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="cerez-politikasi" href="/">Çerez Politikası</Link><Link className="font-body-md text-body-md text-surface-dim/80 hover:text-surface-bright transition-colors" data-path="kullanim-kosullari" href="/">Kullanım Şartları</Link></div></div><div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md"><span className="font-body-sm text-body-sm text-surface-dim/60">© 2024 Üçüzler Emlak Danışmanlığı &amp; Bina Yönetimi A.Ş. Tüm hakları saklıdır. ucuzlerbinayonetimi.com</span><div className="flex items-center gap-space-md"><span className="font-body-sm text-body-sm text-surface-dim/60">İstanbul | Ankara | Bodrum | İzmir</span></div></div></div></footer>
    </>
  );
}
