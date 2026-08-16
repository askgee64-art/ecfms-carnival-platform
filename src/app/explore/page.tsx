"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRef } from "react";

const timelineData = [
  {
    period: "Antiquity",
    era: "9th Century",
    title: "Origins & Early Civilization",
    desc: "The deep roots of Igbo civilization are anchored by archaeological marvels like Igbo-Ukwu. These discoveries reveal a highly sophisticated bronze-casting society dating back to the 9th century, showcasing unmatched metallurgical skill and a complex understanding of art and spirituality.",
    img: "/images/explore-hero.jpg",
    alignment: "left"
  },
  {
    period: "Pre-Colonial",
    era: "14th - 18th Century",
    title: "Traditional Communities",
    desc: "Igbo society was historically organized into autonomous, democratic communities bound by shared language, kinship, and the sacred Ofo staff. Governance was decentralized, egalitarian, and deeply rooted in collective consensus—a stark contrast to the absolute monarchies of neighboring regions.",
    img: "/images/explore-village.jpg",
    alignment: "right"
  },
  {
    period: "Evolution",
    era: "Ancient & Continuous",
    title: "Governance & Spiritual Beliefs",
    desc: "At the heart of the culture is Odinala—the traditional religious system. It emphasizes a supreme creator (Chukwu), profound ancestral veneration, and a strict adherence to Ani, the earth goddess, maintaining cosmic and moral balance in all daily affairs.",
    img: "/images/tower.jpg",
    alignment: "left"
  },
  {
    period: "Innovation",
    era: "Pre-15th Century",
    title: "Nsibidi & Communication",
    desc: "The development of Nsibidi, an ancient system of symbols indigenous to southeastern Nigeria, served as a highly sophisticated visual language. It was used extensively by the Ekpe leopard society for sacred communication, legal proceedings, and historical recording.",
    img: "/images/explore-nsibidi.jpg",
    alignment: "right"
  },
  {
    period: "Expansion",
    era: "18th - 19th Century",
    title: "Craftsmanship & Commerce",
    desc: "Igbo communities became globally renowned for their enterprise. From the legendary iron smiths of Awka to the master weavers of Akwete, vast trade networks expanded across the Niger River, establishing a rich, enduring legacy of commerce and innovation.",
    img: "/images/dancers.jpg",
    alignment: "left"
  },
  {
    period: "20th Century",
    era: "1967 - 1970",
    title: "The Nigerian Civil War & Rebuilding",
    desc: "A defining era of immense sacrifice and unimaginable resilience. Following the war, the Igbo people engaged in rapid, self-driven post-war rebuilding with almost zero external capital, demonstrating an unbreakable entrepreneurial and communal spirit.",
    img: "/images/hills.jpg",
    alignment: "right"
  },
  {
    period: "Present Day",
    era: "21st Century",
    title: "Modern Identity & Global Diaspora",
    desc: "Today, Ndi Igbo form one of the most vibrant and successful global diasporas. From international commerce to global academia, they continue to shape the modern world while fiercely preserving their language, festivals, and cultural heritage.",
    img: "/images/masquerade.jpg",
    alignment: "left"
  }
];

export default function ExploreCulturePage() {
  const containerRef = useRef(null);
  
  // Progress bar animation linked to scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans selection:bg-[#8B5A2B] selection:text-white">
      
      {/* Light Navbar Override */}
      <nav className="absolute top-0 left-0 right-0 z-50 py-6">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-[#1A1A1A] hover:text-[#8B5A2B] transition-colors font-display font-bold uppercase tracking-widest text-xs">
            <ArrowLeft size={16} /> Back to Hub
          </Link>
          <div className="font-serif font-black text-xl tracking-widest text-[#1A1A1A]">
            NDI IGBO
          </div>
        </div>
      </nav>

      {/* Cinematic Hero */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="/images/explore-hero.jpg" 
          alt="Igbo Cultural Artifact" 
          className="absolute inset-0 object-cover w-full h-full object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-[#FDFBF7]"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="relative z-10 text-center mt-32 px-6"
        >
          <span className="font-display text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-[#FDFBF7] mb-6 block drop-shadow-md">
            The Digital Exhibition
          </span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-black text-[#1A1A1A] leading-[0.9] max-w-6xl mx-auto mix-blend-overlay opacity-90">
            EXPLORE <br/> IGBO CULTURE
          </h1>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#1A1A1A] to-transparent overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-full h-1/2 bg-[#1A1A1A]"
            />
          </div>
        </motion.div>
      </section>

      {/* Advanced Museum Timeline */}
      <section className="py-32 relative overflow-hidden" ref={containerRef}>
        <div className="container mx-auto px-6 max-w-7xl relative">
          
          <div className="text-center mb-32 max-w-4xl mx-auto">
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-8 text-[#1A1A1A]">Our Story</h2>
            <p className="font-sans text-xl md:text-2xl text-[#4A4A4A] font-light leading-relaxed">
              Journey through millennia. From the ancient bronze casters of Igbo-Ukwu to the vibrant global diaspora of today, follow the path of an unbreakable civilization.
            </p>
          </div>

          {/* Center Progress Line (Desktop Only) */}
          <div className="absolute left-1/2 top-64 bottom-0 w-[1px] bg-[#1A1A1A]/10 -translate-x-1/2 hidden lg:block">
            <motion.div 
              style={{ scaleY, originY: 0 }} 
              className="w-full h-full bg-[#8B5A2B]"
            />
          </div>

          <div className="space-y-32 md:space-y-48">
            {timelineData.map((item, index) => {
              const isLeft = item.alignment === "left";
              
              return (
                <div key={index} className={`relative flex flex-col lg:flex-row items-center gap-12 lg:gap-0 ${isLeft ? '' : 'lg:flex-row-reverse'}`}>
                  
                  {/* Timeline Node Dot */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 items-center justify-center z-10">
                    <div className="w-3 h-3 rounded-full bg-[#8B5A2B] ring-4 ring-[#FDFBF7]"></div>
                  </div>

                  {/* Image Column */}
                  <div className="w-full lg:w-1/2 lg:px-16">
                    <motion.div 
                      initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl group"
                    >
                      <img 
                        src={item.img} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter sepia-[10%] contrast-[1.05]"
                      />
                      {/* Museum Plaque Overlay */}
                      <div className="absolute bottom-6 left-6 bg-[#FDFBF7]/90 backdrop-blur-md px-6 py-4 rounded-sm border border-[#1A1A1A]/10 shadow-lg">
                        <span className="block font-display text-[10px] uppercase tracking-widest text-[#8B5A2B] font-bold mb-1">Era</span>
                        <span className="font-serif text-lg font-bold text-[#1A1A1A]">{item.era}</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Text Column */}
                  <div className="w-full lg:w-1/2 lg:px-16">
                    <motion.div 
                      initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="relative"
                    >
                      {/* Decorative Background Number */}
                      <div className="absolute -top-20 -left-10 text-[180px] font-serif font-black text-[#1A1A1A]/5 select-none pointer-events-none z-0">
                        0{index + 1}
                      </div>
                      
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                          <span className="w-12 h-[1px] bg-[#8B5A2B]"></span>
                          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#8B5A2B]">
                            {item.period}
                          </span>
                        </div>
                        
                        <h3 className="font-serif text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-8 leading-[1.1]">
                          {item.title}
                        </h3>
                        
                        {/* Drop Cap Styling for Paragraph */}
                        <p className="font-sans text-[#4A4A4A] text-lg md:text-xl leading-relaxed font-light">
                          <span className="float-left text-7xl font-serif leading-[0.8] mr-3 mt-1 text-[#1A1A1A]">
                            {item.desc.charAt(0)}
                          </span>
                          {item.desc.substring(1)}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Exhibition Closing */}
      <section className="py-32 bg-[#1A1A1A] text-white text-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8">The Legacy Continues</h2>
          <p className="font-sans text-lg text-white/70 mb-12 font-light">
            Our history is not just stored in museums—it lives on through the vibrant energy of the Ndi Igbo Worldwide Cultural Carnival.
          </p>
          <Link href="/" className="inline-block border border-[#D4AF37] text-[#D4AF37] px-10 py-4 rounded-full font-display text-sm font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-all">
            Return to Homepage
          </Link>
        </motion.div>
      </section>
    </main>
  );
}