"use client";
import React, { useState, useEffect, useRef } from 'react';
import { CountdownTimer } from './CountdownTimer';
import { HERO_SLIDES } from '../data/heroSlides';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Video,
  Image as ImageIcon,
  Sparkles,
  MapPin,
  Calendar,
  Globe2,
  Compass,
  Volume2,
  VolumeX,
  Grid,
  Info,
} from 'lucide-react';
import { igboAudio } from '../utils/audioSynth';

interface HeroProps {
  onOpenRegister: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegister, onExploreClick }) => {
  const [bgMode, setBgMode] = useState<'video' | 'slideshow'>('slideshow');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto advance slideshow every 5 seconds
  useEffect(() => {
    if (bgMode !== 'slideshow' || !isPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [bgMode, isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleSoundSample = () => {
    igboAudio.playOjaCall();
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-black text-white pt-20 pb-12"
    >
      {/* BACKGROUND MEDIA CONTAINER */}
      <div className="absolute inset-0 z-0">
        {bgMode === 'video' ? (
          /* VIDEO MODE */
          <div className="relative h-full w-full">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              onLoadedData={() => setVideoLoaded(true)}
              className="h-full w-full object-cover filter brightness-[0.65] contrast-[1.1] scale-105 transition-all duration-1000"
              poster={HERO_SLIDES[0].imageUrl}
            >
              {/* High Quality Festival & Cultural Heritage Video Stream */}
              <source
                src=""
                type="video/mp4"
              />
              <source
                src=""
                type="video/mp4"
              />
            </video>
            {!videoLoaded && (
              <img
                src={HERO_SLIDES[0].imageUrl}
                alt="Igbo Carnival Backdrop"
                className="absolute inset-0 h-full w-full object-cover filter brightness-[0.6]"
              />
            )}
          </div>
        ) : (
          /* 20-IMAGE SLIDESHOW MODE WITH KEN BURNS EFFECT */
          <div className="relative h-full w-full overflow-hidden">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                      isActive ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  {/* Subtle Vignette per slide */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
                </div>
              );
            })}
          </div>
        )}

        {/* Global Dark Gradient & Fog Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-black/90 z-10" />
      </div>

      {/* TOP FLOATING CONTROLS (Mode Switcher & Media Toggles) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 flex flex-wrap items-center justify-between gap-3">
        {/* Mode Switcher Pill */}
        <div className="inline-flex items-center p-1 rounded-full bg-black/70 backdrop-blur-md border border-amber-500/30 shadow-xl">
          <button
            onClick={() => setBgMode('video')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
              bgMode === 'video'
                ? 'bg-gradient-to-r from-[#E8B923] to-amber-500 text-black shadow-md'
                : 'text-amber-200/80 hover:text-white'
            }`}
          >
            <Video className="h-3.5 w-3.5" />
            <span></span>
          </button>
          <button
            onClick={() => setBgMode('slideshow')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all ${
              bgMode === 'slideshow'
                ? 'bg-gradient-to-r from-[#E8B923] to-amber-500 text-black shadow-md'
                : 'text-amber-200/80 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>NDI IGBO</span>
          </button>
        </div>

        {/* Quick Audio & Slide Scrubber Controls */}
        <div className="flex items-center space-x-2">
          {bgMode === 'video' && (
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/60 border border-amber-500/30 text-amber-200 hover:text-amber-400 backdrop-blur-md text-xs font-medium"
              title={isMuted ? 'Unmute Video' : 'Mute Video'}
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#E8B923]" />}
              <span>{isMuted ? 'Muted' : 'Sound On'}</span>
            </button>
          )}

          {bgMode === 'slideshow' && (
            <button
              onClick={() => setShowThumbnails(!showThumbnails)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs font-medium transition-colors ${
                showThumbnails
                  ? 'bg-[#E8B923] text-black border-[#E8B923]'
                  : 'bg-black/60 border-amber-500/30 text-amber-200 hover:border-amber-400'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>{showThumbnails ? 'Hide Grid' : 'Browse All 20 Slides'}</span>
            </button>
          )}
        </div>
      </div>

      {/* HERO CENTRAL CONTENT */}
      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center my-auto pt-4">
        {/* Badge Header */}
        <div className="inline-flex items-center space-x-2 rounded-full border border-[#E8B923]/40 bg-black/70 px-4 py-1.5 backdrop-blur-md mb-4 shadow-xl shadow-black">
          <Sparkles className="h-4 w-4 text-[#E8B923] animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-xs font-semibold tracking-widest uppercase text-amber-200">
            Official Global Igbo Gathering • 2026 Maiden Edition
          </span>
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-amber-100 drop-shadow-[0_4px_25px_rgba(0,0,0,0.95)] leading-[1.06]">
          NDI IGBO WORLDWIDE <br />
          <span className="bg-gradient-to-r from-[#E8B923] via-amber-300 to-amber-600 bg-clip-text text-transparent">
            CULTURAL CARNIVAL
          </span>
        </h1>

        {/* Subtitle / Venue */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-base font-medium text-amber-200/90">
          <span className="flex items-center space-x-1.5">
            <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#E8B923]" />
            <span>Enugu (Coal City), Nigeria</span>
          </span>
          <span className="hidden sm:inline text-amber-500">•</span>
          <span className="flex items-center space-x-1.5">
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-[#E8B923]" />
            <span>December 28–30, 2026</span>
          </span>
          <span className="hidden sm:inline text-amber-500">•</span>
          <span className="flex items-center space-x-1.5">
            <Globe2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#E8B923]" />
            <span>50+ Countries Invited</span>
          </span>
        </div>

        {/* Inspirational Statement */}
        <p className="mx-auto mt-4 max-w-3xl text-xs sm:text-base md:text-lg text-amber-100/90 font-light leading-relaxed drop-shadow">
          Step into a living cultural realm celebrating the royalty, arts, rhythm, wisdom, and global unity of the Igbo nation. Ten days of grand masquerades, highlife music, culinary feasts, and economic summits in Coal City.
        </p>

        {/* Countdown Timer */}
        <div className="mt-6">
          <CountdownTimer />
        </div>

        {/* CTA Button Group */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={onOpenRegister}
            className="w-full sm:w-auto min-w-[200px] group relative overflow-hidden rounded-full bg-gradient-to-r from-[#E8B923] via-amber-500 to-amber-700 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-black shadow-2xl shadow-[#E8B923]/30 transition-all duration-300 hover:scale-105 hover:shadow-[#E8B923]/50 active:scale-95"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>Register Now</span>
              <span className="text-lg">→</span>
            </span>
            <div className="absolute inset-0 bg-white/30 translate-y-full transition-transform group-hover:translate-y-0" />
          </button>

          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto min-w-[200px] flex items-center justify-center space-x-2 rounded-full border border-amber-400/30 bg-black/60 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-amber-100 backdrop-blur-md transition-all duration-300 hover:border-[#E8B923] hover:bg-black/90 hover:text-[#E8B923]"
          >
            <Compass className="h-4 w-4 text-[#E8B923]" />
            <span>Explore The Festival</span>
          </button>

          <button
            onClick={handleSoundSample}
            className="p-3 rounded-full border border-amber-500/40 bg-amber-950/60 text-amber-300 hover:bg-amber-900 hover:border-amber-400 transition-colors shadow-lg"
            title="Hear Oja Flute Call"
          >
            <Play className="h-4 w-4 text-[#E8B923]" />
          </button>
        </div>
      </div>

      {/* SLIDESHOW BOTTOM CONTROLS & THUMBNAIL DRAWER */}
      {bgMode === 'slideshow' && (
        <div className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-4">
          {/* Active Slide Caption Card */}
          <div className="bg-black/75 backdrop-blur-md rounded-2xl border border-amber-500/30 p-4 shadow-2xl transition-all duration-500 mb-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-[#E8B923] shrink-0">
                  <Info className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/30">
                      Slide {currentIndex + 1} of {HERO_SLIDES.length} • {currentSlide.category}
                    </span>
                    <span className="text-xs text-amber-300/80 flex items-center space-x-1">
                      <MapPin className="h-3 w-3 text-[#E8B923]" />
                      <span>{currentSlide.location}</span>
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-amber-100 mt-1">
                    {currentSlide.title}{' '}
                    <span className="text-amber-400/90 text-sm font-sans font-normal italic">
                      ({currentSlide.igboTitle})
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-200/80 line-clamp-1 mt-0.5">
                    {currentSlide.subtitle}
                  </p>
                </div>
              </div>

              {/* Slide Controls */}
              <div className="flex items-center justify-between md:justify-end space-x-3 pt-2 md:pt-0 border-t md:border-t-0 border-amber-500/20">
                <div className="flex items-center space-x-1">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-full border border-amber-500/30 bg-black/60 text-amber-200 hover:bg-amber-500 hover:text-black transition-colors"
                    title="Previous Slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-full border border-amber-500/30 bg-black/60 text-amber-200 hover:bg-amber-500 hover:text-black transition-colors"
                    title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-full border border-amber-500/30 bg-black/60 text-amber-200 hover:bg-amber-500 hover:text-black transition-colors"
                    title="Next Slide"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="text-xs font-mono font-bold text-amber-400 bg-black/80 px-3 py-1.5 rounded-full border border-amber-500/30">
                  {String(currentIndex + 1).padStart(2, '0')} / {HERO_SLIDES.length}
                </div>
              </div>
            </div>

            {/* Slideshow Auto Progress Bar */}
            {isPlaying && (
              <div className="w-full bg-amber-950/40 h-1 rounded-full mt-3 overflow-hidden">
                <div
                  key={currentIndex}
                  className="bg-gradient-to-r from-[#E8B923] to-amber-500 h-full rounded-full animate-[progress_5s_linear]"
                  style={{ animationDuration: '5000ms' }}
                />
              </div>
            )}
          </div>

          {/* 20-THUMBNAIL GRID SCRUBBER DRAWER */}
          {showThumbnails && (
            <div className="bg-black/90 backdrop-blur-xl border border-amber-500/40 rounded-2xl p-4 shadow-2xl max-h-60 overflow-y-auto custom-scrollbar animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-amber-500/20">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Select From All 20 Cultural Slides
                </span>
                <span className="text-[10px] text-amber-400/80">Click any image to jump</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsPlaying(false);
                    }}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      idx === currentIndex
                        ? 'border-[#E8B923] ring-2 ring-[#E8B923]/50 scale-105'
                        : 'border-amber-900/40 opacity-60 hover:opacity-100 hover:border-amber-400'
                    }`}
                    title={`${slide.title} (${slide.igboTitle})`}
                  >
                    <img
                      src={slide.imageUrl}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 hover:bg-transparent" />
                    <span className="absolute bottom-1 right-1 text-[9px] font-mono font-bold bg-black/80 px-1 text-amber-300 rounded">
                      {idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* BOTTOM SCROLL INDICATOR */}
      <div className="relative z-20 text-center mt-2">
        <a
          href="#heritage"
          className="inline-flex flex-col items-center text-xs font-semibold uppercase tracking-widest text-amber-300/70 hover:text-[#E8B923] transition-colors"
        >
          <span>Scroll to Discover Heritage</span>
          <div className="mt-1 h-5 w-3 rounded-full border border-amber-400/40 p-0.5 flex justify-center">
            <div className="h-1 w-1 rounded-full bg-[#E8B923] animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};
