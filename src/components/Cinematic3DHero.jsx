import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getAssetUrl } from '../utils/assets';
import { MessageSquare, ArrowDown, Sparkles, CheckCircle2, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Live mini-marquee strips inside the Laptop screen
const LAPTOP_STRIPS = {
  strip1: [
    { title: 'أوناش أولاد حجازي', img: getAssetUrl('/assets/images/winch_mostashar_real.png'), badge: 'أوناش 🇪🇬' },
    { title: 'ونش السعيد السريع', img: getAssetUrl('/assets/images/winch_elsaeed_real.png'), badge: 'طوارئ 24/7' },
    { title: 'ونش علي سكر', img: getAssetUrl('/assets/images/winch_alisoker_real.jpg'), badge: 'إنقاذ سريع' },
    { title: 'ونش ربيع والغلابة', img: getAssetUrl('/assets/images/winch_rabie_real.jpg'), badge: 'أكتوبر والهرم' },
    { title: 'ونش الشروق', img: getAssetUrl('/assets/images/winch_shorouk_real.jpg'), badge: 'طريق السويس' }
  ],
  strip2: [
    { title: 'البيت اللامع (السعودية)', img: getAssetUrl('/assets/images/campaign_round_ksa_1.jpg'), badge: 'حفر الباطن 🇸🇦' },
    { title: 'المجال للأمن والسلامة', img: getAssetUrl('/assets/images/almajal_hero.webp'), badge: 'مكافحة الحريق' },
    { title: 'مدير الصيانة المعتمد', img: getAssetUrl('/assets/images/modir_syana_preview.webp'), badge: 'صيانة منزلية' },
    { title: 'سبيرو سباتس', img: getAssetUrl('/assets/images/campaign_spiro_spathis_clean.png'), badge: 'ROAS 18.7x' }
  ]
};

// Syntax-highlighted programming code lines (pure floating code, NO boxes/squares)
const FLOATING_CODE_LINES = [
  [
    { text: 'const ', color: '#c084fc' },
    { text: 'agency ', color: '#38bdf8' },
    { text: '= ', color: '#f8fafc' },
    { text: "'AM Marketing'", color: '#fbbf24' },
    { text: ';', color: '#94a3b8' }
  ],
  [
    { text: 'import ', color: '#c084fc' },
    { text: '{ React, ThreeJS } ', color: '#38bdf8' },
    { text: 'from ', color: '#c084fc' },
    { text: "'@core/ui'", color: '#34d399' },
    { text: ';', color: '#94a3b8' }
  ],
  [
    { text: '<WinchFleet ', color: '#38bdf8' },
    { text: 'live', color: '#fbbf24' },
    { text: '={true} ', color: '#34d399' },
    { text: '/>', color: '#38bdf8' }
  ],
  [
    { text: 'export async function ', color: '#c084fc' },
    { text: 'buildWebsite', color: '#60a5fa' },
    { text: '() {', color: '#fbbf24' }
  ],
  [
    { text: '<?php ', color: '#f472b6' },
    { text: "wp_enqueue_theme('pro'); ", color: '#38bdf8' },
    { text: '?>', color: '#f472b6' }
  ],
  [
    { text: 'Shopify.', color: '#34d399' },
    { text: 'checkout', color: '#60a5fa' },
    { text: "({ roas: '18.7x' });", color: '#fbbf24' }
  ],
  [
    { text: 'Salla.', color: '#38bdf8' },
    { text: 'syncStore', color: '#c084fc' },
    { text: "({ market: 'KSA' });", color: '#34d399' }
  ],
  [
    { text: 'SELECT ', color: '#c084fc' },
    { text: '* FROM ', color: '#f8fafc' },
    { text: 'projects ', color: '#38bdf8' },
    { text: 'ORDER BY ', color: '#c084fc' },
    { text: 'country;', color: '#fbbf24' }
  ],
  [
    { text: 'git ', color: '#f472b6' },
    { text: 'push origin ', color: '#38bdf8' },
    { text: 'main --deploy', color: '#34d399' }
  ],
  [
    { text: 'return ', color: '#c084fc' },
    { text: '<EnterprisePortal ', color: '#38bdf8' },
    { text: 'responsive="100%" />', color: '#fbbf24' }
  ],
  [
    { text: 'const ', color: '#c084fc' },
    { text: 'camera ', color: '#38bdf8' },
    { text: '= new ', color: '#f8fafc' },
    { text: 'THREE.PerspectiveCamera();', color: '#34d399' }
  ],
  [
    { text: 'npm run ', color: '#f472b6' },
    { text: 'build ', color: '#fbbf24' },
    { text: '&& deploy()', color: '#34d399' }
  ]
];

export default function Cinematic3DHero({ onExploreProjects }) {
  const containerRef = useRef(null);
  const glContainerRef = useRef(null);
  const spacerRef = useRef(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMarqueeHovered, setIsMarqueeHovered] = useState(false);

  // Draw pure glowing syntax-highlighted programming code text (NO box/square background!)
  const createCodeLineTexture = (tokens) => {
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 84;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.font = 'bold 30px "Fira Code", Consolas, monospace';
    ctx.textBaseline = 'middle';

    let totalWidth = 0;
    tokens.forEach((tok) => {
      totalWidth += ctx.measureText(tok.text).width;
    });

    let cursorX = (canvas.width - totalWidth) / 2;
    tokens.forEach((tok) => {
      ctx.shadowColor = tok.color;
      ctx.shadowBlur = 14;
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, cursorX, 42);
      cursorX += ctx.measureText(tok.text).width;
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  };

  useEffect(() => {
    const glContainer = glContainerRef.current;
    const spacer = spacerRef.current;
    if (!glContainer || !spacer) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060712, 0.022);

    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0.6, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    glContainer.innerHTML = '';
    glContainer.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const goldLight = new THREE.DirectionalLight(0xffbd59, 2.0);
    goldLight.position.set(5, 8, 6);
    scene.add(goldLight);

    const cyanLight = new THREE.PointLight(0x00f3ff, 2.8, 30);
    cyanLight.position.set(-4, 2, -6);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 2.5, 35);
    purpleLight.position.set(4, 2, -20);
    scene.add(purpleLight);

    // 1. GLOWING 3D PORTAL BOX (WE FLY STRAIGHT INSIDE IT ON SCROLL!)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0.4, -4);

    const portalEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(5.6, 3.8, 5.6)),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
    );
    portalGroup.add(portalEdges);

    const innerEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(4.4, 2.9, 4.4)),
      new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.55 })
    );
    portalGroup.add(innerEdges);

    const portalGlass = new THREE.Mesh(
      new THREE.BoxGeometry(5.55, 3.75, 5.55),
      new THREE.MeshBasicMaterial({
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.04,
        side: THREE.DoubleSide
      })
    );
    portalGroup.add(portalGlass);
    scene.add(portalGroup);

    // 2. FLOATING PROGRAMMING CODE LINES (NO BOXES!)
    const codeParticles = [];
    for (let i = 0; i < 24; i++) {
      const tokens = FLOATING_CODE_LINES[i % FLOATING_CODE_LINES.length];
      const tex = createCodeLineTexture(tokens);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.54), mat);
      plane.position.set(
        (Math.random() - 0.5) * 11,
        -3.5 + Math.random() * 8,
        4 - Math.random() * 24
      );
      plane.userData = {
        speedY: 0.012 + Math.random() * 0.018,
        baseX: plane.position.x,
        phase: Math.random() * Math.PI * 2
      };
      codeParticles.push(plane);
      scene.add(plane);
    }

    // 3. 3D LAPTOP INSIDE THE PORTAL (z = -22)
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.8, -22);

    const lapBase = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.22, 4.4),
      new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.85, roughness: 0.2 })
    );
    laptopGroup.add(lapBase);

    const kbPad = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.2),
      new THREE.MeshBasicMaterial({ color: 0x1e1b4b })
    );
    kbPad.rotation.x = -Math.PI / 2;
    kbPad.position.set(0, 0.12, -0.3);
    laptopGroup.add(kbPad);

    const screenPiv = new THREE.Group();
    screenPiv.position.set(0, 0.12, -2.15);

    const sBack = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 4.3, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.2 })
    );
    sBack.position.set(0, 2.15, 0);
    screenPiv.add(sBack);

    const screenBorder = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(6.65, 4.15, 0.14)),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    screenBorder.position.set(0, 2.15, 0);
    screenPiv.add(screenBorder);

    // Start closed, opens smoothly as we enter the box
    screenPiv.rotation.x = -Math.PI / 2;
    laptopGroup.add(screenPiv);
    scene.add(laptopGroup);

    // Animation loop
    const clock = new THREE.Clock();
    let animId;

    function animate() {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      portalGroup.rotation.y = Math.sin(t * 0.4) * 0.12;
      innerEdges.rotation.y = -t * 0.25;
      innerEdges.rotation.z = Math.sin(t * 0.3) * 0.08;

      codeParticles.forEach((p) => {
        p.position.y += p.userData.speedY;
        p.position.x = p.userData.baseX + Math.sin(t * 1.2 + p.userData.phase) * 0.25;
        if (p.position.y > 5.5) {
          p.position.y = -4.2;
          p.position.x = (Math.random() - 0.5) * 11;
          p.userData.baseX = p.position.x;
        }
      });

      renderer.render(scene, camera);
    }
    animate();

    // GSAP ScrollTrigger — Fly STRAIGHT INSIDE the 3D Box to the opening Laptop!
    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 901px)',
        isMobile: '(max-width: 900px)'
      },
      (context) => {
        const { isMobile } = context.conditions;
        camera.position.set(0, 0.6, isMobile ? 12 : 9.5);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: spacer,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            onUpdate: (self) => {
              setScrollProgress(self.progress);
            }
          }
        });

        // Step 1 (0 -> 0.4): Camera enters directly INSIDE the 3D Box
        tl.to(camera.position, {
          z: -6,
          y: 0.45,
          duration: 4,
          ease: 'power1.inOut'
        }).to(
          portalGroup.scale,
          {
            x: 1.5,
            y: 1.5,
            z: 1.5,
            duration: 4,
            ease: 'power1.inOut'
          },
          '<'
        );

        // Step 2 (0.4 -> 0.75): Inside the portal, arrive in front of the 3D Laptop & open its lid
        tl.to(camera.position, {
          z: isMobile ? -15.5 : -16.8,
          y: 0.8,
          duration: 3.5,
          ease: 'power2.out'
        }).to(
          screenPiv.rotation,
          {
            x: -0.04,
            duration: 2.5,
            ease: 'power2.out'
          },
          '-=2.5'
        );

        // Step 3 (0.75 -> 1.0): Hold laptop open so user sees our Start Screen, then glide into Projects
        tl.to(camera.position, {
          z: isMobile ? -16.2 : -17.4,
          duration: 2.5
        });
      }
    );

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      renderer.dispose();
    };
  }, []);

  const handleScrollToProjects = () => {
    if (onExploreProjects) {
      onExploreProjects();
    } else {
      const el = document.getElementById('category-gallery');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Stage visibility calculations
  const stage1Opacity = Math.max(0, 1 - scrollProgress * 4.5);
  const stage2Opacity = scrollProgress > 0.16 && scrollProgress < 0.48
    ? Math.sin(((scrollProgress - 0.16) / 0.32) * Math.PI)
    : 0;

  // Laptop Screen opens between progress 0.44 and 0.65 and stays open inside the 3D laptop bezel
  const laptopOpenRatio = Math.max(0, Math.min(1, (scrollProgress - 0.44) / 0.22));
  const showLaptopScreen = scrollProgress > 0.44;
  const heroFadeOut = scrollProgress > 0.94 ? Math.max(0, 1 - (scrollProgress - 0.94) / 0.06) : 1;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* FIXED 3D VIEWPORT */}
      <div className="wfs-fixed-background" style={{ opacity: heroFadeOut }}>
        <div id="canvas-container" ref={glContainerRef} />

        {/* STAGE 1: ENTRANCE OVERLAY */}
        <div className="wfs-ui-layer pointer-events-none" style={{ opacity: stage1Opacity }}>
          <div className="text-center px-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-cyan-500/50 text-amber-400 text-xs font-black tracking-widest uppercase mb-4 shadow-[0_0_25px_rgba(6,182,212,0.25)]">
              <Terminal size={14} className="text-cyan-400" />
              <span>AM MARKETING • FULL STACK &amp; SYSTEMS</span>
            </div>
            <h1 className="wfs-h1 mb-3">
              CODE • WEBSITES • SYSTEMS
            </h1>
            <p className="text-cyan-300 text-xs sm:text-base font-cairo font-bold">
              انزل بالسكرول للدخول داخل المنظومة وفتح اللابتوب واستعراض البداية والمشاريع ↓
            </p>
          </div>
        </div>

        {/* STAGE 2: ENTERING INSIDE THE BOX */}
        <div className="wfs-ui-layer pointer-events-none" style={{ opacity: stage2Opacity }}>
          <div className="text-center px-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/50 text-amber-300 text-xs font-black tracking-widest uppercase mb-3">
              <Sparkles size={14} className="animate-spin" />
              <span>ENTERING THE 3D WORKSPACE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              جاري الدخول وفتح شاشة البداية...
            </h2>
          </div>
        </div>

        {/* STAGE 3: OUR START SCREEN INSIDE THE OPENING 3D LAPTOP SCREEN */}
        {showLaptopScreen && (
          <div
            className="fixed inset-0 z-20 flex items-center justify-center p-3 sm:p-6 pt-16 pointer-events-none"
            style={{
              opacity: laptopOpenRatio,
              perspective: '1400px'
            }}
          >
            <div
              className="w-full max-w-5xl rounded-2xl sm:rounded-3xl bg-[#070913]/95 border-[3px] border-cyan-400/60 shadow-[0_0_70px_rgba(6,182,212,0.35)] overflow-hidden pointer-events-auto transition-transform duration-150"
              style={{
                transformOrigin: 'bottom center',
                transform: `rotateX(${(1 - laptopOpenRatio) * 75}deg) scale(${0.86 + laptopOpenRatio * 0.14})`
              }}
            >
              {/* Laptop Screen Top Bezel Bar */}
              <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800/90 text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-cyan-300 font-bold hidden sm:inline">
                    abdel-salam://am-marketing-os
                  </span>
                </div>
                <div className="flex items-center gap-2 text-amber-300 font-cairo font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>شاشة البداية المباشرة • 100% Live</span>
                </div>
              </div>

              {/* Inside Laptop Screen: Split Left (Our Profile & Skills) + Right (Live Projects Preview) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.08),transparent_60%)]">
                {/* Our Start / Developer Identity (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                  <div className="flex items-center gap-4">
                    {/* Clean 3D AM Marketing Emblem */}
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-amber-400 via-cyan-400 to-purple-500 opacity-75 blur-sm" />
                      <img
                        src={getAssetUrl('/assets/images/am_marketing_3d_logo.jpg')}
                        alt="AM Marketing — Abdel Salam"
                        className="relative w-full h-full rounded-2xl object-cover border-2 border-amber-400/80 shadow-2xl"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 p-1 rounded-full border-2 border-slate-950">
                        <CheckCircle2 size={14} />
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] sm:text-xs font-mono font-black text-amber-400 uppercase tracking-wider">
                        FULL STACK DEVELOPER • WORDPRESS • SHOPIFY • SALLA
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white leading-tight mt-0.5">
                        عبد السلام | AM Marketing
                      </h2>
                      <p className="text-slate-300 text-xs sm:text-sm font-cairo mt-1 leading-relaxed">
                        تصميم وبرمجة المواقع المتكاملة، المتاجر، مواقع الأوناش والشركات، وإدارة الحملات الإعلانية بأعلى عائد استثماري.
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 sm:gap-2">
                    {[
                      'React',
                      'WordPress',
                      'Shopify',
                      'Salla 🇸🇦',
                      'WooCommerce',
                      'Three.js',
                      'PHP',
                      'Custom Themes',
                      'Custom Plugins',
                      'Google Ads'
                    ].map((skill) => (
                      <div
                        key={skill}
                        className="px-2 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/70 hover:border-amber-400/70 text-center text-[10px] sm:text-[11px] font-bold text-slate-200 transition"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleScrollToProjects}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/25 cursor-pointer transition"
                    >
                      <span>MY PROJECTS • تصفح المشاريع</span>
                      <ArrowDown size={15} />
                    </button>
                    <a
                      href="https://wa.me/201098174992"
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition"
                    >
                      <MessageSquare size={15} className="text-emerald-400" />
                      <span>CONTACT ME • 01098174992</span>
                    </a>
                  </div>
                </div>

                {/* Live Mini Preview of Our Flagship Sites Inside Laptop (5 cols) */}
                <div
                  className="lg:col-span-5 hidden sm:block h-[240px] lg:h-[290px] overflow-hidden rounded-2xl bg-[#05060d] border border-slate-800 p-2 relative"
                  onMouseEnter={() => setIsMarqueeHovered(true)}
                  onMouseLeave={() => setIsMarqueeHovered(false)}
                >
                  <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-[#05060d] to-transparent z-10 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[#05060d] to-transparent z-10 pointer-events-none" />
                  <div className="grid grid-cols-2 gap-2 h-full">
                    <div className="relative overflow-hidden h-full">
                      <div className={`marquee-strip strip-up ${isMarqueeHovered ? 'paused' : ''}`}>
                        {[...LAPTOP_STRIPS.strip1, ...LAPTOP_STRIPS.strip1].map((p, idx) => (
                          <LaptopCard key={`s1-${idx}`} project={p} />
                        ))}
                      </div>
                    </div>
                    <div className="relative overflow-hidden h-full">
                      <div className={`marquee-strip strip-down ${isMarqueeHovered ? 'paused' : ''}`}>
                        {[...LAPTOP_STRIPS.strip2, ...LAPTOP_STRIPS.strip2].map((p, idx) => (
                          <LaptopCard key={`s2-${idx}`} project={p} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SCROLL SPACER */}
      <div ref={spacerRef} className="wfs-scroll-spacer" />
    </div>
  );
}

function LaptopCard({ project }) {
  return (
    <div className="bg-[#101020] border border-slate-800 rounded-xl overflow-hidden mb-2 shadow-md">
      <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[8px] font-black bg-slate-950/85 text-amber-300 border border-slate-800">
          {project.badge}
        </span>
      </div>
      <div className="p-1.5 text-center bg-[#0d0d1a]">
        <div className="text-[10px] font-bold text-white truncate">{project.title}</div>
      </div>
    </div>
  );
}
