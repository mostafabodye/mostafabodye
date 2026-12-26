import React from 'react';
import { Truck, ShieldCheck, MapPin, Phone, MessageSquare, ExternalLink, ArrowUpRight, Clock, Award, Navigation } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';

export const WINCH_FLEET = [
  {
    id: 'onash-masr',
    name: 'منصة أوناش مصر الموحدة',
    nameEn: 'Onash Masr Nationwide Network',
    url: 'https://winchmagdyelharby.com/',
    phone: '01098174992',
    image: getAssetUrl('/assets/images/winch_elsaeed_real.png'),
    badge: 'المنصة الوطنية الموحدة 🇪🇬',
    coverage: 'كافة محافظات ومحاور مصر (350+ ونش)',
    features: ['توجيه GPS آلي', 'حساب عمولة 50 ج أوتوماتيك', 'تتبع السائق لحظياً']
  },
  {
    id: 'winch-alisoker',
    name: 'ونش أولاد سكر للإنقاذ السريع',
    nameEn: 'Ali Soker Winch Fleet',
    url: 'https://alisokerwinch.com/',
    phone: '01098174992',
    image: getAssetUrl('/assets/images/winch_alisoker_real.jpg'),
    badge: 'أسطول هيدروليك وفلات بد 🚗',
    coverage: 'القاهرة، الجيزة، الدائري، وطريق السويس',
    features: ['معدات إنقاذ هيدروليك', 'خدمة طوارئ 24/7', 'وصول خلال 10 دقائق']
  },
  {
    id: 'winch-elsaeed',
    name: 'ونش السعيد لإنقاذ السيارات',
    nameEn: 'Elsaeed Rescue Winch',
    url: 'https://elsaeedwinch.com/',
    phone: '01098174992',
    image: getAssetUrl('/assets/images/winch_elsaeed_real.png'),
    badge: 'طوارئ الطرق والمحاور 🛣️',
    coverage: 'طريق مصر إسكندرية الصحراوي والدائري الإقليمي',
    features: ['أوناش لجميع أنواع الملاكي والنقل', 'أحدث ونش فلات بد', 'دعم فني كامل']
  },
  {
    id: 'winch-rabie',
    name: 'ونش ربيع الهرم وأكتوبر والشيخ زايد',
    nameEn: 'Winch Rabie Haram & Zayed',
    url: 'https://winch-rabie.com/',
    phone: '01098174992',
    image: getAssetUrl('/assets/images/winch_rabie_real.jpg'),
    badge: 'تغطية أكتوبر وزايد ⚡',
    coverage: 'أكتوبر، الشيخ زايد، حدائق الأهرام، والمحور',
    features: ['تغطية فورية لمحور 26 يوليو', 'سائقين محترفين ومعتمدين', 'أرخص تسعيرة كيلومتر']
  },
  {
    id: 'winch-shorouk',
    name: 'ونش الشروق والتجمع وبدر',
    nameEn: 'Winch Shorouk & New Cairo',
    url: 'https://winch-shorouk.com/',
    phone: '01098174992',
    image: getAssetUrl('/assets/images/winch_shorouk_real.jpg'),
    badge: 'تغطية مدن شرق القاهرة 📍',
    coverage: 'الشروق، التجمع الخامس، مدينتي، وبدر',
    features: ['تمرتكز دائم على طريق السويس', 'أوناش مجهزة للسيارات الفارهة', 'نظام فواتير معتمد']
  },
  {
    id: 'winch-mostashar',
    name: 'ونش المستشار للإنقاذ السريع',
    nameEn: 'Winch El-Mostashar Emergency',
    url: 'https://winchmagdyelharby.com/',
    phone: '01098174992',
    image: getAssetUrl('/assets/images/winch_mostashar_real.png'),
    badge: 'جاهزية طوارئ 24 ساعة 🕒',
    coverage: 'طريق الإسماعيلية، العاصمة الإدارية، والعين السخنة',
    features: ['إنقاذ السيارات المعطلة والحوادث', 'سرعة استجابة فائقة', 'ربط فوري بالديسباتش']
  }
];

export default function WinchFleetShowcase({ lang = 'ar' }) {
  const isRtl = lang === 'ar';

  return (
    <section id="winch-fleet" className="relative py-20 bg-[#080814] border-t-2 border-amber-500/30 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-950/50 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-black shadow-[0_0_25px_rgba(245,158,11,0.25)]">
            <Truck className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>منظومة أوناش مصر الموحدة • Flagship Fleet &amp; Dispatch Platforms</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            أكبر شبكة وطنية موحدة لإنقاذ السيارات في مصر{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              (+350 ونش مسجل)
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto font-cairo">
            منظومة ديسباتش سحابية متكاملة تدمج خوارزميات تحديد الموقع الآلي عبر الـ GPS وحساب المسافة والعمولة بدقة، وتربط العميل بأقرب ونش خلال ثوانٍ معدودة.
          </p>

          {/* Key Metric Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto">
            <div className="p-3.5 rounded-2xl bg-[#121226] border border-amber-500/30 text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">+350</div>
              <div className="text-xs text-slate-300 font-bold mt-1">ونش معتمد ومفحوص</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#121226] border border-cyan-500/30 text-center">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">10 دقائق</div>
              <div className="text-xs text-slate-300 font-bold mt-1">متوسط وقت الوصول</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#121226] border border-emerald-500/30 text-center">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">+1,400</div>
              <div className="text-xs text-slate-300 font-bold mt-1">استغاثة شهرية ناجحة</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#121226] border border-purple-500/30 text-center">
              <div className="text-2xl sm:text-3xl font-black text-purple-400 font-mono">24/7</div>
              <div className="text-xs text-slate-300 font-bold mt-1">تغطية طرق مصر كاملة</div>
            </div>
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WINCH_FLEET.map((winch) => (
            <div
              key={winch.id}
              className="group bg-[#101024] border border-purple-500/30 hover:border-amber-400/70 rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(245,158,11,0.2)] flex flex-col"
            >
              {/* Image Preview with Screen Look */}
              <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden border-b border-purple-500/20">
                <img
                  src={winch.image}
                  alt={winch.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = getAssetUrl('/assets/images/winch_elsaeed_real.png');
                  }}
                />
                <div className="absolute top-3 right-3 z-10">
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-slate-950/90 text-amber-300 border border-amber-400/40 shadow">
                    {winch.badge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-black text-white group-hover:text-amber-300 transition-colors">
                    {winch.name}
                  </h3>
                  <div className="text-xs font-mono text-cyan-400 font-bold mt-0.5">
                    {winch.nameEn}
                  </div>

                  {/* Coverage */}
                  <div className="flex items-center gap-2 mt-3 text-xs text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{winch.coverage}</span>
                  </div>

                  {/* Features Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {winch.features.map((f, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2.5 py-1 rounded-md bg-purple-950/50 border border-purple-500/30 text-purple-200 font-semibold"
                      >
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                  <a
                    href={winch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs text-center flex items-center justify-center gap-1.5 shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    <span>معاينة المنصة الحية</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={`https://wa.me/201098174992?text=${encodeURIComponent('مرحباً، أود الاستفسار عن منصة ' + winch.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/40 transition-colors"
                    title="طلب ونش عبر واتساب"
                  >
                    <MessageSquare size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
