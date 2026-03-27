import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LeopardAnimation = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const pumaTextRef = useRef(null);
  
  // Transition and Reveal Refs
  const speedLinesRef = useRef(null);
  const shoeContainerRef = useRef(null);
  const shoeRef = useRef(null);
  const glowRef = useRef(null);
  const shadowRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    const frameCount = 240;
    
    const currentFrame = (index) => 
      `/images/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`;

    const images = [];
    const state = { frame: 0 };

    // Preload all images
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }

    const render = () => {
       if (images[state.frame] && images[state.frame].complete) {
           const img = images[state.frame];
           
           canvas.width = window.innerWidth;
           canvas.height = window.innerHeight;
           
           const r1 = canvas.width / img.width;
           const r2 = canvas.height / img.height;
           const ratio = Math.max(r1, r2);
           
           const dw = img.width * ratio;
           const dh = img.height * ratio;
           const dx = (canvas.width - dw) / 2;
           const dy = (canvas.height - dh) / 2;
           
           context.clearRect(0, 0, canvas.width, canvas.height);
           context.drawImage(img, dx, dy, dw, dh);
       }
    };

    images[0].onload = render;

    const handleResize = () => {
      render();
    };

    window.addEventListener('resize', handleResize);

    const tl = gsap.timeline({
        scrollTrigger: {
            scrub: 1, 
            trigger: containerRef.current,
            start: "top top",
            end: "+=6000", // extended scroll region for transition
            pin: true,
        }
    });

    // Phase 1: Frame Scrub (Cheetah Animation)
    tl.to(state, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        onUpdate: () => render(),
        duration: 2 // Relative duration
    }, "start");

    // Phase 2: Dolly Zoom & Blur into grass path
    tl.to(canvasRef.current, {
        scale: 15,
        transformOrigin: "50% 80%", // Aim between legs
        filter: "blur(12px) brightness(0.6)",
        duration: 0.8,
        ease: "power2.in"
    }, "start+=1.4");

    // Fade out puma text right before zoom reaches peak
    tl.to(pumaTextRef.current, {
        opacity: 0,
        scale: 1.2,
        duration: 0.4
    }, "start+=1.5");

    // Phase 3: Texture morph into dark metallic & energetic speed lines
    tl.to(speedLinesRef.current, {
        opacity: 1,
        duration: 0.6,
        ease: "power1.inOut"
    }, "start+=1.6");

    tl.fromTo(speedLinesRef.current, 
        { scale: 1 }, 
        { scale: 2, duration: 1.5, ease: "none" }, 
        "start+=1.6"
    );

    // Phase 4: Product Reveal (soft grey crossfade & shoe emerging)
    tl.to(shoeContainerRef.current, {
        opacity: 1,
        duration: 1.2,
        ease: "power2.inOut"
    }, "start+=2.2");

    // Shoe comes from motion blur, rotates slightly in slow motion
    tl.fromTo(shoeRef.current,
        { scale: 0.3, y: 300, rotation: -25, filter: "blur(20px)" },
        { scale: 1, y: 0, rotation: 0, filter: "blur(0px)", duration: 1.5, ease: "power3.out" },
        "start+=2.2"
    );

    // Nitro sole glowing energy
    tl.to(glowRef.current, {
        opacity: 0.8,
        scale: 1.2,
        duration: 1.2,
        ease: "power2.out"
    }, "start+=2.5");

    // Speed residue shadow coming into place
    tl.fromTo(shadowRef.current, 
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, duration: 1.2 }, 
        "start+=2.5"
    );

    // "Floating" animation effect using scroll scrub
    tl.to(shoeRef.current, {
        y: -20,
        duration: 1.5,
        ease: "sine.inOut"
    }, "start+=3.5");

    // Text "ZERO GRAVITY. INFINITE SPEEDS."
    tl.fromTo(textRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
        "start+=3.2"
    );

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      
      {/* Existing Puma Overlay */}
      <div ref={pumaTextRef} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <h1 className="text-white text-7xl md:text-[200px] font-black tracking-tighter mix-blend-difference lowercase">puma.</h1>
      </div>
      
      {/* Canvas */}
      <canvas ref={canvasRef} className="block w-full h-full z-0 transition-transform origin-bottom" />
      
      {/* Transition Layer: Dark Metallic / Speed Lines */}
      <div ref={speedLinesRef} className="absolute inset-0 z-20 opacity-0 pointer-events-none flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-[#202020] to-[#0a0a0a] opacity-90 mix-blend-normal"></div>
         <div className="absolute w-[200vw] h-[200vh]"
              style={{
                  background: 'repeating-linear-gradient(transparent, transparent 5px, rgba(255, 69, 0, 0.4) 8px, transparent 15px)',
                  transform: 'perspective(1000px) rotateX(75deg) translateY(-20vh)',
                  filter: 'blur(1px)'
              }}>
         </div>
         {/* Center energy burst */}
         <div className="absolute w-[600px] h-[600px] bg-[#d80000] blur-[100px] opacity-40 rounded-full mix-blend-screen"></div>
      </div>

      {/* Product Reveal Layer: Minimalist Light Grey background */}
      <div ref={shoeContainerRef} className="absolute inset-0 z-30 opacity-0 pointer-events-none flex flex-col items-center justify-center">
        {/* Soft radial studio lighting gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#f5f5f7_50%,#eaeaea_100%)]"></div>
        
        <div className="relative z-40 flex flex-col items-center justify-center mt-[-5%]">
            
            {/* Soft speed residue shadow beneath the shoe */}
            <div ref={shadowRef} className="absolute top-[60%] left-1/2 transform -translate-x-1/2 w-full h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.12)_0%,transparent_70%)] blur-[15px] opacity-0 mix-blend-multiply rounded-[100%] scale-150 z-[-1]"></div>

            {/* Glowing Nitro Sole focus */}
            <div ref={glowRef} className="absolute bottom-[10%] left-1/2 transform -translate-x-1/2 w-[80%] h-24 bg-gradient-to-t from-[#ff4500] to-orange-400 rounded-[100%] blur-[50px] opacity-0 mix-blend-screen z-[-1]"></div>

            {/* Floating Shoe */}
            <img ref={shoeRef} src="/nitro-sneaker.png" alt="Puma Nitro Showcase" className="relative w-[320px] md:w-[600px] lg:w-[800px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.4)]" />
        </div>

        {/* Grand Text Below */}
        <div ref={textRef} className="absolute bottom-[10%] md:bottom-[15%] w-full text-center z-50 px-4">
            <h2 className="text-4xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500 uppercase tracking-tighter leading-[1.1] drop-shadow-sm">
                Zero Gravity.<br/>
                <span className="bg-clip-text bg-gradient-to-r from-[#d80000] to-[#ff4500] text-transparent tracking-tight block mt-1">Infinite Speeds.</span>
            </h2>
        </div>
      </div>

    </div>
  );
};

export default LeopardAnimation;
