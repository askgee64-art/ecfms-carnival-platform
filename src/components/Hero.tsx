"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

// A simulated particle background using standard HTML Canvas
// To mimic "Floating dust particles, Soft atmospheric fog"
function CanvasParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particlesArray: any[] = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas!.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.speedY *= -1;
      }
      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(232, 185, 35, ${this.opacity})`; // royal gold
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function init() {
      particlesArray = [];
      const numParticles = Math.floor((canvas!.width * canvas!.height) / 15000);
      for (let i = 0; i < numParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      requestAnimationFrame(animate);
    }

    init();
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none opacity-60 mix-blend-screen"
    />
  );
}

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-dark-void">
      {/* Background Image / Environment Setup */}
      {/* Simulated "Rolling green hills inspired by Enugu, morning golden sunlight" */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] scale-105"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1542400787-8ea312301c34?q=80&w=2000&auto=format&fit=crop")',
          filter: "brightness(0.6) contrast(1.1) saturate(1.2)",
        }}
      />

      {/* Atmospheric Fog and Gradient Overlays */}
      <div className="absolute inset-0 z-0 bg-hero-gradient mix-blend-multiply" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-dark-void via-transparent to-dark-void/80" />

      {/* Volumetric light simulation */}
      <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] rounded-full bg-royal-gold/10 blur-[120px] pointer-events-none z-0 mix-blend-screen" />

      {/* Floating Dust Particles Canvas */}
      <CanvasParticles />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center justify-center text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4"
        >
          <span className="font-sans text-xs md:text-sm tracking-[0.4em] text-royal-gold uppercase font-bold">
            December 2026 • Enugu, Nigeria
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-earth-ivory leading-tight drop-shadow-2xl mb-6 max-w-6xl"
        >
          Ndi Igbo <br />
          <span className="text-gradient-gold italic font-light pr-4">
            Cultural
          </span>{" "}
          Carnival
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-sans text-lg md:text-xl text-earth-ivory/80 max-w-2xl mb-12 font-light tracking-wide"
        >
          An international celebration of Igbo heritage, history, identity, and
          unity. Step into a living cultural world.
        </motion.p>

        {/* Dynamic Countdown Component imported from page layout or dynamically here */}
        <div className="mb-12">
          {/* Will render Countdown in the Page component to pass props cleanly, or just here: */}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <a
            href="#register"
            className="group relative px-8 py-4 bg-royal-gold text-dark-charcoal rounded-full font-bold uppercase tracking-wider text-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(232,185,35,0.6)]"
          >
            <span className="relative z-10">Register Now</span>
            <div className="absolute inset-0 h-full w-full bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          </a>

          <a
            href="#explore"
            className="group px-8 py-4 bg-transparent border border-earth-ivory/30 text-earth-ivory rounded-full font-bold uppercase tracking-wider text-sm transition-all hover:bg-earth-ivory/10 hover:border-earth-ivory"
          >
            Explore the Festival
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[0.6rem] uppercase tracking-widest text-earth-ivory/50">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-royal-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
