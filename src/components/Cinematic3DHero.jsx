import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getAssetUrl } from '../utils/assets';
import { MessageSquare, ArrowDown, Sparkles, CheckCircle2, Terminal, Power } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Live mini-marquee strips inside the Laptop screen — 100% REAL & VERIFIED IMAGES!
const LAPTOP_STRIPS = {
  strip1: [
    { title: 'ونش أولاد حجازي', img: getAssetUrl('/assets/images/clients/winch-awlad-hegazy-og.webp'), badge: 'أولاد حجازي' },
    { title: 'ونش السعيد طه', img: getAssetUrl('/assets/images/clients/winch-elsaeed.webp'), badge: 'طوارئ 24/7' },
    { title: 'ونش الغلابة', img: getAssetUrl('/assets/images/clients/winch-elgalaba.jpg'), badge: 'الإنقاذ السريع' },
    { title: 'ونش المستشار', img: getAssetUrl('/assets/images/winch_mostashar_real.png'), badge: 'winch-enqaz' },
    { title: 'ونش مجدي الحربي', img: getAssetUrl('/assets/images/clients/winch-magdy.jpg'), badge: 'طريق السويس' }
  ],
  strip2: [
    { title: 'البيت اللامع (السعودية)', img: getAssetUrl('/assets/images/clients/albayt-ellam3.jpg'), badge: 'حفر الباطن 🇸🇦' },
    { title: 'المجال للأمن والسلامة', img: getAssetUrl('/assets/images/almajal_hero.webp'), badge: 'مكافحة الحريق' },
    { title: 'ونش راشد', img: getAssetUrl('/assets/images/clients/winch-rashed.jpg'), badge: '24 ساعة' },
    { title: 'ونش علي سكر', img: getAssetUrl('/assets/images/clients/winch-alisoker.jpg'), badge: 'إنقاذ VIP' },
    { title: 'مدير الصيانة المعتمد', img: getAssetUrl('/assets/images/modir_syana_preview.webp'), badge: 'صيانة منزلية' }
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
    { text: '<EnterpriseApp ', color: '#38bdf8' },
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
    { text: '<WebPlatform ', color: '#38bdf8' },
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

// Full Realistic MacBook Pro Keyboard Rows
const KB_ROWS = [
  [
    { label: 'esc', w: 'flex-[1.35]', small: true },
    { label: 'F1', w: 'flex-1', small: true },
    { label: 'F2', w: 'flex-1', small: true },
    { label: 'F3', w: 'flex-1', small: true },
    { label: 'F4', w: 'flex-1', small: true },
    { label: 'F5', w: 'flex-1', small: true },
    { label: 'F6', w: 'flex-1', small: true },
    { label: 'F7', w: 'flex-1', small: true },
    { label: 'F8', w: 'flex-1', small: true },
    { label: 'F9', w: 'flex-1', small: true },
    { label: 'F10', w: 'flex-1', small: true },
    { label: 'F11', w: 'flex-1', small: true },
    { label: 'F12', w: 'flex-1', small: true },
    { label: 'pwr', w: 'flex-[1.15]', icon: true }
  ],
  [
    { label: '~', sub: '`', w: 'flex-1' },
    { label: '1', w: 'flex-1' },
    { label: '2', w: 'flex-1' },
    { label: '3', w: 'flex-1' },
    { label: '4', w: 'flex-1' },
    { label: '5', w: 'flex-1' },
    { label: '6', w: 'flex-1' },
    { label: '7', w: 'flex-1' },
    { label: '8', w: 'flex-1' },
    { label: '9', w: 'flex-1' },
    { label: '0', w: 'flex-1' },
    { label: '-', w: 'flex-1' },
    { label: '=', w: 'flex-1' },
    { label: 'delete', w: 'flex-[1.6]', small: true, align: 'right' }
  ],
  [
    { label: 'tab', w: 'flex-[1.55]', small: true, align: 'left' },
    { label: 'Q', w: 'flex-1' },
    { label: 'W', w: 'flex-1' },
    { label: 'E', w: 'flex-1' },
    { label: 'R', w: 'flex-1' },
    { label: 'T', w: 'flex-1' },
    { label: 'Y', w: 'flex-1' },
    { label: 'U', w: 'flex-1' },
    { label: 'I', w: 'flex-1' },
    { label: 'O', w: 'flex-1' },
    { label: 'P', w: 'flex-1' },
    { label: '[', w: 'flex-1' },
    { label: ']', w: 'flex-1' },
    { label: '\\', w: 'flex-1' }
  ],
  [
    { label: 'caps', w: 'flex-[1.8]', small: true, align: 'left' },
    { label: 'A', w: 'flex-1' },
    { label: 'S', w: 'flex-1' },
    { label: 'D', w: 'flex-1' },
    { label: 'F', w: 'flex-1' },
    { label: 'G', w: 'flex-1' },
    { label: 'H', w: 'flex-1' },
    { label: 'J', w: 'flex-1' },
    { label: 'K', w: 'flex-1' },
    { label: 'L', w: 'flex-1' },
    { label: ';', w: 'flex-1' },
    { label: "'", w: 'flex-1' },
    { label: 'return', w: 'flex-[1.8]', small: true, align: 'right', accent: true }
  ],
  [
    { label: 'shift', w: 'flex-[2.25]', small: true, align: 'left' },
    { label: 'Z', w: 'flex-1' },
    { label: 'X', w: 'flex-1' },
    { label: 'C', w: 'flex-1' },
    { label: 'V', w: 'flex-1' },
    { label: 'B', w: 'flex-1' },
    { label: 'N', w: 'flex-1' },
    { label: 'M', w: 'flex-1' },
    { label: ',', w: 'flex-1' },
    { label: '.', w: 'flex-1' },
    { label: '/', w: 'flex-1' },
    { label: 'shift', w: 'flex-[2.25]', small: true, align: 'right' }
  ],
  [
    { label: 'fn', w: 'flex-1', small: true },
    { label: 'ctrl', w: 'flex-1', small: true },
    { label: 'opt', w: 'flex-1', small: true },
    { label: '⌘', w: 'flex-[1.25]' },
    { label: 'AM MARKETING', w: 'flex-[5.2]', spacebar: true },
    { label: '⌘', w: 'flex-[1.25]' },
    { label: 'opt', w: 'flex-1', small: true },
    { label: '←', w: 'flex-[0.85]', arrow: true },
    { label: '↕', w: 'flex-[0.85]', arrow: true },
    { label: '→', w: 'flex-[0.85]', arrow: true }
  ]
];

export default function Cinematic3DHero({ onExploreProjects }) {
  const containerRef = useRef(null);
  const glContainerRef = useRef(null);
  const spacerRef = useRef(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMarqueeHovered, setIsMarqueeHovered] = useState(false);
  const [activeKeyPulse, setActiveKeyPulse] = useState(0);

  // Subtle keyboard backlit ripple animation
  useEffect(() => {
    const id = setInterval(() => {
      setActiveKeyPulse((k) => (k + 1) % 14);
    }, 380);
    return () => clearInterval(id);
  }, []);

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
    scene.fog = new THREE.FogExp2(0x05060f, 0.025);

    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0.5, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    glContainer.innerHTML = '';
    glContainer.appendChild(renderer.domElement);

    // Ambient & accent lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const goldLight = new THREE.DirectionalLight(0xffbd59, 1.8);
    goldLight.position.set(5, 8, 6);
    scene.add(goldLight);

    const cyanLight = new THREE.PointLight(0x00f3ff, 2.8, 30);
    cyanLight.position.set(-4, 2, -6);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 2.4, 30);
    purpleLight.position.set(4, 2, -16);
    scene.add(purpleLight);

    // 1. GLOWING 3D PORTAL CUBE (NO empty Three.js laptop box peeking behind!)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0.4, -3);

    const portalEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(5.6, 3.8, 5.6)),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
    );
    portalGroup.add(portalEdges);

    const innerEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(4.3, 2.8, 4.3)),
      new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.6 })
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

    // 2. PURE FLOATING SYNTAX-HIGHLIGHTED PROGRAMMING CODE LINES (NO BOXES!)
    const codeParticles = [];
    for (let i = 0; i < 28; i++) {
      const tokens = FLOATING_CODE_LINES[i % FLOATING_CODE_LINES.length];
      const tex = createCodeLineTexture(tokens);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.54), mat);
      plane.position.set(
        (Math.random() - 0.5) * 12,
        -3.8 + Math.random() * 8.5,
        4 - Math.random() * 24
      );
      plane.userData = {
        speedY: 0.012 + Math.random() * 0.02,
        baseX: plane.position.x,
        phase: Math.random() * Math.PI * 2
      };
      codeParticles.push(plane);
      scene.add(plane);
    }

    // Subtle deep horizon perspective grid
    const grid = new THREE.GridHelper(60, 40, 0x0284c7, 0x1e293b);
    grid.position.y = -4.2;
    grid.material.opacity = 0.25;
    grid.material.transparent = true;
    scene.add(grid);

    // Animation loop
    const clock = new THREE.Clock();
    let animId;

    function animate() {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      portalGroup.rotation.y = Math.sin(t * 0.4) * 0.12;
      innerEdges.rotation.y = -t * 0.28;
      innerEdges.rotation.z = Math.sin(t * 0.3) * 0.08;

      codeParticles.forEach((p) => {
        p.position.y += p.userData.speedY;
        p.position.x = p.userData.baseX + Math.sin(t * 1.1 + p.userData.phase) * 0.24;
        if (p.position.y > 5.5) {
          p.position.y = -4.2;
          p.position.x = (Math.random() - 0.5) * 12;
          p.userData.baseX = p.position.x;
        }
      });

      renderer.render(scene, camera);
    }
    animate();

    // GSAP ScrollTrigger — Fly straight INTO the 3D Portal Cube!
    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 901px)',
        isMobile: '(max-width: 900px)'
      },
      (context) => {
        const { isMobile } = context.conditions;
        camera.position.set(0, 0.5, isMobile ? 12 : 9.5);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: spacer,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.75,
            onUpdate: (self) => {
              setScrollProgress(self.progress);
            }
          }
        });

        // Fly straight THROUGH the center of the glowing 3D cube
        tl.to(camera.position, {
          z: -12,
          y: 0.4,
          duration: 5,
          ease: 'power1.inOut'
        })
          .to(
            portalGroup.scale,
            {
              x: 2.3,
              y: 2.3,
              z: 2.3,
              duration: 5,
              ease: 'power1.inOut'
            },
            '<'
          )
          .to(
            portalEdges.material,
            {
              opacity: 0.12,
              duration: 2.5
            },
            '-=2.0'
          )
          .to(camera.position, {
            z: -16,
            duration: 5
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

  // Smooth stage timing
  const stage1Opacity = Math.max(0, 1 - scrollProgress * 5.0);
  const stage2Opacity = scrollProgress > 0.15 && scrollProgress < 0.42
    ? Math.sin(((scrollProgress - 0.15) / 0.27) * Math.PI)
    : 0;

  // Complete Realistic 3D Laptop enters at 0.36, lid hinges open smoothly from -86deg to 0deg between 0.40 and 0.68!
  const laptopEnterRatio = Math.max(0, Math.min(1, (scrollProgress - 0.36) / 0.12));
  const lidOpenRatio = Math.max(0, Math.min(1, (scrollProgress - 0.42) / 0.24));
  const screenGlowRatio = Math.max(0, Math.min(1, (scrollProgress - 0.48) / 0.18));
  const showLaptop = scrollProgress > 0.36;
  const heroFadeOut = scrollProgress > 0.94 ? Math.max(0, 1 - (scrollProgress - 0.94) / 0.06) : 1;

  // Hinge angle: starts almost closed flat over the keyboard (-86deg), smoothly swings open to upright (-2deg)
  const lidAngleDeg = -86 + lidOpenRatio * 84;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* FIXED 3D VIEWPORT */}
      <div className="wfs-fixed-background" style={{ opacity: heroFadeOut }}>
        <div id="canvas-container" ref={glContainerRef} />

        {/* STAGE 1: ENTRANCE */}
        <div className="wfs-ui-layer pointer-events-none" style={{ opacity: stage1Opacity }}>
          <div className="text-center px-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/85 border border-cyan-500/50 text-amber-400 text-xs font-black tracking-widest uppercase mb-4 shadow-[0_0_25px_rgba(6,182,212,0.25)]">
              <Terminal size={14} className="text-cyan-400" />
              <span>AM MARKETING • FULL STACK &amp; SYSTEMS</span>
            </div>
            <h1 className="wfs-h1 mb-3">
              CODE • WEBSITES • SYSTEMS
            </h1>
            <p className="text-cyan-300 text-xs sm:text-base font-cairo font-bold">
              انزل بالسكرول للدخول داخل البوابة وفتح اللابتوب واستعراض البداية والمشاريع ↓
            </p>
          </div>
        </div>

        {/* STAGE 2: FLYING INSIDE THE 3D CODE PORTAL */}
        <div className="wfs-ui-layer pointer-events-none" style={{ opacity: stage2Opacity }}>
          <div className="text-center px-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/50 text-amber-300 text-xs font-black tracking-widest uppercase mb-3">
              <Sparkles size={14} className="animate-spin" />
              <span>ENTERING THE 3D WORKSPACE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              جاري الدخول وفتح اللابتوب...
            </h2>
          </div>
        </div>

        {/* STAGE 3: ONE UNIFIED HYPER-REALISTIC 3D MACBOOK PRO LAPTOP (HINGED LID + REAL 74-KEY BACKLIT KEYBOARD + TRACKPAD) */}
        {showLaptop && (
          <div
            className="fixed inset-0 z-20 flex flex-col items-center justify-center px-2 sm:px-6 pt-14 pb-4 pointer-events-none"
            style={{
              opacity: laptopEnterRatio,
              background: `radial-gradient(ellipse at center, rgba(14,165,233,${0.12 * lidOpenRatio}) 0%, rgba(5,6,15,${0.72 * laptopEnterRatio}) 72%)`
            }}
          >
            {/* Unified 3D Laptop Wrapper */}
            <div
              className="w-full max-w-[920px] flex flex-col items-center pointer-events-auto"
              style={{
                transform: `scale(${0.72 + laptopEnterRatio * 0.28})`,
                transition: 'transform 0.08s linear'
              }}
            >
              {/* ── 1. LAPTOP UPPER LID (HINGED SCREEN WITH BEZEL + WEBCAM NOTCH) ── */}
              <div
                className="w-[92%] sm:w-[86%] relative z-20"
                style={{
                  perspective: '1800px'
                }}
              >
                <div
                  className="relative rounded-t-[18px] sm:rounded-t-[22px] rounded-b-[4px] p-[6px] sm:p-[10px] pb-[14px] sm:pb-[18px]"
                  style={{
                    transformOrigin: 'bottom center',
                    transform: `rotateX(${lidAngleDeg}deg)`,
                    background: 'linear-gradient(160deg, #334155 0%, #111827 18%, #020617 100%)',
                    boxShadow: `0 -6px 40px rgba(6,182,212,${0.25 * lidOpenRatio}), inset 0 1px 1px rgba(255,255,255,0.28), 0 0 0 1.5px rgba(148,163,184,0.35)`
                  }}
                >
                  {/* Top Webcam Notch */}
                  <div className="absolute top-[6px] sm:top-[10px] left-1/2 -translate-x-1/2 z-30 flex items-center justify-center gap-1.5 w-20 sm:w-24 h-3.5 sm:h-4 rounded-b-lg bg-[#020617] border-b border-x border-slate-800/80">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-slate-800 ring-1 ring-slate-600/80" />
                    <span
                      className="w-1 h-1 rounded-full bg-emerald-400 transition-opacity duration-300"
                      style={{ opacity: screenGlowRatio > 0.3 ? 1 : 0.2, boxShadow: '0 0 6px #34d399' }}
                    />
                  </div>

                  {/* Actual Glossy Laptop LCD Screen */}
                  <div
                    dir="ltr"
                    className="relative w-full rounded-[8px] sm:rounded-[11px] overflow-hidden bg-[#060812] border border-slate-800/90"
                    style={{
                      opacity: Math.max(0.08, screenGlowRatio),
                      boxShadow: `inset 0 0 30px rgba(14,165,233,${0.18 * screenGlowRatio})`
                    }}
                  >
                    {/* Subtle OS Top Menu Bar */}
                    <div className="flex items-center justify-between px-3 sm:px-4 py-1.5 bg-slate-950/95 border-b border-slate-800/90 text-[10px] sm:text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <span className="ml-2 font-mono text-cyan-300 font-bold hidden sm:inline">
                          abdel-salam://am-marketing-os
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-300 font-cairo font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Studio • 100%</span>
                      </div>
                    </div>

                    {/* Screen Main Content */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 p-3 sm:p-5 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.12),transparent_55%)]">
                      {/* Profile & Skills Column (7 cols) */}
                      <div dir="rtl" className="md:col-span-7 flex flex-col justify-center space-y-2.5 sm:space-y-3">
                        <div className="flex items-center gap-3">
                          {/* Crisp 3D AM Marketing Logo */}
                          <div className="relative w-14 h-14 sm:w-20 sm:h-20 shrink-0">
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-amber-400 via-cyan-400 to-purple-500 opacity-75 blur-[3px]" />
                            <img
                              src={getAssetUrl('/assets/images/am_marketing_3d_logo.jpg')}
                              alt="AM Marketing"
                              className="relative w-full h-full rounded-xl object-cover border-2 border-amber-400/80 shadow-xl"
                            />
                            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 p-0.5 rounded-full border-2 border-slate-950">
                              <CheckCircle2 size={12} />
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-[9px] sm:text-[11px] font-mono font-black text-amber-400 uppercase tracking-wider">
                              FULL STACK DEVELOPER • WORDPRESS • SHOPIFY • SALLA
                            </div>
                            <h2 className="text-base sm:text-xl font-black text-white leading-tight mt-0.5">
                              عبد السلام | AM Marketing
                            </h2>
                            <p className="text-slate-300 text-[11px] sm:text-xs font-cairo mt-0.5 leading-snug">
                              تصميم وبرمجة المواقع المتكاملة، المتاجر الإلكترونية، أنظمة الشركات، وإدارة الحملات الإعلانية.
                            </p>
                          </div>
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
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
                              className="px-1.5 py-1 rounded-md bg-slate-900/90 border border-slate-700/70 hover:border-amber-400/70 text-center text-[9px] sm:text-[10px] font-bold text-slate-200 transition"
                            >
                              {skill}
                            </div>
                          ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={handleScrollToProjects}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 text-slate-950 font-black text-[11px] sm:text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/25 cursor-pointer transition"
                          >
                            <span>MY PROJECTS • تصفح المشاريع</span>
                            <ArrowDown size={13} />
                          </button>
                          <a
                            href="https://wa.me/201098174992"
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-white font-bold text-[11px] sm:text-xs flex items-center gap-1.5 transition"
                          >
                            <MessageSquare size={13} className="text-emerald-400" />
                            <span>CONTACT • 01098174992</span>
                          </a>
                        </div>
                      </div>

                      {/* Live Real Projects Preview Inside Laptop Screen (5 cols) */}
                      <div
                        className="md:col-span-5 hidden sm:block h-[185px] md:h-[225px] overflow-hidden rounded-xl bg-[#04050c] border border-slate-800 p-1.5 relative"
                        onMouseEnter={() => setIsMarqueeHovered(true)}
                        onMouseLeave={() => setIsMarqueeHovered(false)}
                      >
                        <div className="absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-[#04050c] to-transparent z-10 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 right-0 h-5 bg-gradient-to-t from-[#04050c] to-transparent z-10 pointer-events-none" />
                        <div className="grid grid-cols-2 gap-1.5 h-full">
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

                  {/* Subtle Bottom Screen Chin Label */}
                  <div className="absolute bottom-[3px] sm:bottom-[4px] left-1/2 -translate-x-1/2 text-[8px] sm:text-[9px] font-mono tracking-[0.28em] text-slate-400/70 uppercase select-none">
                    AM STUDIO PRO
                  </div>
                </div>
              </div>

              {/* ── 2. METALLIC CYLINDRICAL HINGE ── */}
              <div
                className="w-[82%] sm:w-[78%] h-[7px] sm:h-[9px] rounded-full relative z-30 -mt-[2px]"
                style={{
                  background: 'linear-gradient(180deg, #020617 0%, #475569 35%, #94a3b8 55%, #1e293b 100%)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.85)'
                }}
              />

              {/* ── 3. LOWER 3D ALUMINUM KEYBOARD DECK (FULL 74-KEY BACKLIT QWERTY + SPEAKERS + TRACKPAD) ── */}
              <div
                className="w-[92%] sm:w-[86%] relative z-10"
                style={{
                  perspective: '1050px'
                }}
              >
                <div
                  dir="ltr"
                  className="relative w-full rounded-t-[4px] rounded-b-[16px] sm:rounded-b-[20px] px-2.5 sm:px-5 pt-2.5 sm:pt-3.5 pb-3 sm:pb-4 border border-slate-500/40"
                  style={{
                    transformOrigin: 'top center',
                    transform: 'rotateX(48deg)',
                    transformStyle: 'preserve-3d',
                    background: 'linear-gradient(180deg, #334155 0%, #1e293b 32%, #0f172a 100%)',
                    boxShadow: '0 28px 60px rgba(0,0,0,0.9), inset 0 2px 2px rgba(255,255,255,0.22), inset 0 -3px 6px rgba(0,0,0,0.65)'
                  }}
                >
                  {/* Keyboard Row Area Flanked by Stereo Speaker Grilles */}
                  <div className="flex items-stretch gap-1.5 sm:gap-3">
                    {/* Left Stereo Speaker Grille */}
                    <div
                      className="hidden sm:block w-8 md:w-11 rounded-md opacity-60 shrink-0"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(2,6,23,0.95) 1.2px, transparent 1.2px)',
                        backgroundSize: '4.5px 4.5px'
                      }}
                    />

                    {/* Recessed Black Keyboard Well with All 6 Realistic Key Rows */}
                    <div className="flex-1 rounded-lg bg-[#05070e] p-1 sm:p-1.5 border border-slate-900 shadow-[inset_0_3px_10px_rgba(0,0,0,0.95)] flex flex-col gap-[3px] sm:gap-[4px]">
                      {KB_ROWS.map((row, rIdx) => (
                        <div key={rIdx} className="flex items-center gap-[3px] sm:gap-[4px] w-full">
                          {row.map((key, kIdx) => {
                            const isLit = (kIdx + rIdx) % 14 === activeKeyPulse;
                            return (
                              <div
                                key={`${rIdx}-${kIdx}`}
                                className={`${key.w} h-[15px] sm:h-[21px] md:h-[24px] rounded-[3px] sm:rounded-[4px] flex items-center ${
                                  key.align === 'left'
                                    ? 'justify-start pl-1 sm:pl-1.5'
                                    : key.align === 'right'
                                    ? 'justify-end pr-1 sm:pr-1.5'
                                    : 'justify-center'
                                } select-none transition-all duration-200 hover:translate-y-[1px] hover:border-cyan-400 cursor-pointer`}
                                style={{
                                  background: key.accent
                                    ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)'
                                    : 'linear-gradient(180deg, #1f2937 0%, #0b0f19 100%)',
                                  border: isLit
                                    ? '1px solid rgba(56,189,248,0.85)'
                                    : '1px solid rgba(71,85,105,0.55)',
                                  boxShadow: isLit
                                    ? '0 0 8px rgba(56,189,248,0.55), 0 2px 0 #020617, inset 0 1px 0 rgba(255,255,255,0.2)'
                                    : '0 2px 0 #020617, inset 0 1px 0 rgba(255,255,255,0.14)'
                                }}
                              >
                                {key.icon ? (
                                  <Power size={8} className="text-slate-300" />
                                ) : (
                                  <span
                                    className={`font-mono font-bold leading-none ${
                                      key.spacebar
                                        ? 'text-[6px] sm:text-[8px] tracking-[0.22em] text-amber-400/80'
                                        : key.small
                                        ? 'text-[5.5px] sm:text-[7px] text-slate-300'
                                        : key.arrow
                                        ? 'text-[6.5px] sm:text-[9px] text-cyan-300'
                                        : 'text-[6.5px] sm:text-[9px] text-slate-100'
                                    }`}
                                    style={{
                                      textShadow: isLit ? '0 0 6px rgba(56,189,248,0.9)' : 'none'
                                    }}
                                  >
                                    {key.label}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    {/* Right Stereo Speaker Grille */}
                    <div
                      className="hidden sm:block w-8 md:w-11 rounded-md opacity-60 shrink-0"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(2,6,23,0.95) 1.2px, transparent 1.2px)',
                        backgroundSize: '4.5px 4.5px'
                      }}
                    />
                  </div>

                  {/* Large Centered Force Touch Glass Trackpad */}
                  <div className="mt-2 sm:mt-3 flex justify-center">
                    <div
                      className="w-[34%] h-[34px] sm:h-[52px] md:h-[60px] rounded-lg border border-slate-500/45"
                      style={{
                        background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 60%, #1e293b 100%)',
                        boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.65), 0 1px 0 rgba(255,255,255,0.12)'
                      }}
                    />
                  </div>

                  {/* Flush Front Aluminum Chassis Edge & Thumb Notch attached directly to 3D deck */}
                  <div
                    className="absolute left-0 right-0 top-full h-[12px] sm:h-[15px] rounded-b-[10px]"
                    style={{
                      transformOrigin: 'top center',
                      transform: 'rotateX(-48deg)',
                      background: 'linear-gradient(180deg, #94a3b8 0%, #334155 45%, #0f172a 100%)',
                      boxShadow: '0 14px 30px rgba(0,0,0,0.9)'
                    }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 sm:w-24 h-[4px] sm:h-[5px] rounded-b-md bg-slate-950/90 border-x border-b border-slate-600/40" />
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
    <div className="bg-[#101020] border border-slate-800 rounded-lg overflow-hidden mb-1.5 shadow-md">
      <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        <span className="absolute top-1 left-1 px-1 py-0.5 rounded text-[7px] font-black bg-slate-950/85 text-amber-300 border border-slate-800">
          {project.badge}
        </span>
      </div>
      <div className="p-1 text-center bg-[#0d0d1a]">
        <div className="text-[9px] font-bold text-white truncate">{project.title}</div>
      </div>
    </div>
  );
}
