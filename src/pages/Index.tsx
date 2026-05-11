import { useEffect, useRef } from "react";
import { motion, useSpring, useMotionValue, useScroll, useTransform } from "framer-motion";
import { Instagram, Facebook, ExternalLink } from "lucide-react";

// Components
import About from "./About";
import SelectedWorks from "./SelectedWorks";
import Footer from "./Footer";
import Contact from "./Contact";
import Testimonial from "./Testimonial";
import Navigation from "@/components/Navigation";
import PlasmaRise from "@/components/PlasmaRise";
import PlasmaText from "@/components/PlasmaText";
import { SocialStrip } from "@/components/SocialStrip";
import { MobileSocialStrip } from "@/components/MobileSocialStrip";
import { SpinningCTA } from "@/components/SpinningCTA";
import Navbar from "@/components/Navbar";
import GymArcExperience from "@/components/GymArcExperience";
import GymParallax from "@/components/GymParallax";

// --- Cursor Follower ---
const CursorFollower = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 100, mass: 0.8 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 bg-gray-400/50 rounded-full pointer-events-none z-[9999] hidden lg:block backdrop-blur-[1px]"
      style={{ x, y }}
    />
  );
};

const BrandLogo = () => (
  <div className="fixed top-6 left-6 md:top-8 md:left-10 z-50">
    <a href="/" className="block">
      <img 
        src="/MOOV.png" 
        alt="MOOV" 
        className="h-8 md:h-12 w-auto" 
      />
    </a>
  </div>
);



const SocialStrip = () => {
  const socials = [
    { label: "Instagram", href: "https://www.instagram.com/mahesh_3.14_/" },
    { label: "Facebook", href: "#" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="absolute z-20 hidden md:flex flex-col items-center"
      style={{ right: "64px", top: "112px", bottom: "194px", justifyContent: "center", gap: "1rem" }}
    >
      <span className="w-[1px] h-8 bg-foreground/30 flex-shrink-0" />
      {socials.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto") ? "_self" : "_blank"}
          rel="noopener noreferrer"
          title={label}
          className="group flex-shrink-0"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          <span className="font-sans font-black text-[10px] tracking-[0.22em] uppercase text-foreground group-hover:opacity-100 transition-opacity duration-300">
            {label}
          </span>
        </a>
      ))}
      <span className="w-[1px] h-8 bg-foreground/30 flex-shrink-0" />
    </motion.div>
  );
};

const SpinningCTA = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="absolute md:z-30 lg:z-10 hidden md:flex items-center justify-center"
    style={{ bottom: "5rem", right: "2rem" }}
  >
    <style>{`
      @keyframes ctaSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .cta-ring { animation: ctaSpin var(--cta-spin-duration, 10s) linear infinite; transform-origin: center; }
      .cta-wrap:hover .cta-ring { --cta-spin-duration: 3s; }
      .cta-wrap { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      .cta-wrap:hover { transform: scale(1.08); }
    `}</style>
    <a href="#contact" className="cta-wrap group relative flex items-center justify-center w-[130px] h-[130px]" aria-label="Get in touch">
      <svg viewBox="0 0 130 130" className="absolute inset-0 w-full h-full pointer-events-none">
        <circle cx="65" cy="65" r="62" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />
      </svg>
      <svg viewBox="0 0 130 130" className="cta-ring absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <path id="cta-circle-path" d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
        </defs>
        <text fill="currentColor" fontSize="8.5" fontFamily="'Inter', sans-serif" fontWeight="900" letterSpacing="4">
          <textPath href="#cta-circle-path">GET IN TOUCH · GET IN TOUCH · GET IN TOUCH ·&nbsp;</textPath>
        </text>
      </svg>
      <span className="absolute inset-4 rounded-full bg-foreground scale-0 group-hover:scale-100 transition-transform duration-500 ease-in-out" style={{ transformOrigin: "center" }} />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10 w-6 h-6 text-foreground group-hover:text-background" style={{ transition: "color 0.3s ease" }}>
        <path d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
    </a>
  </motion.div>
);

const MobileSocialStrip = () => {
  const socials = [
    { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/mahesh_3.14_/" },
    { label: "Facebook", icon: Facebook, href: "#" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center gap-6"
    >
      {socials.map(({ label, icon: Icon, href }) => (
        <a key={label} href={href} target={href.startsWith("mailto") ? "_self" : "_blank"} rel="noopener noreferrer"
          className="text-foreground hover:opacity-75 transition-opacity duration-300 block">
          <Icon size={18} strokeWidth={2.5} />
        </a>
      ))}
    </motion.div>
  );
};

const Index = () => {
  const footerContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: footerScrollYProgress } = useScroll({
    target: footerContainerRef,
    offset: ["start end", "end end"]
  });

  // Create parallax effect: Footer starts higher up and moves to normal position as we scroll into it
  const footerY = useTransform(footerScrollYProgress, [0, 1], ["-50%", "0%"]);

  // Global scroll for marquee
  const { scrollYProgress } = useScroll();
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-200%"]);

  return (
    <div className="dark min-h-screen relative bg-background selection:bg-foreground selection:text-background text-foreground">
      <BrandLogo />
      <CursorFollower />
      <Navigation />

      {/* Fixed background About section */}
      <div className="fixed inset-0 z-0 bg-background text-foreground">
        <About />
      </div>

      {/* Hero */}
      <section className="relative h-screen bg-black flex flex-col px-6 py-12 md:px-16 md:py-16 z-20 overflow-hidden items-center justify-center">
        {/* Background Layer - Left Side (Mint Animated) */}
        <div className="absolute inset-0 z-0">
          <PlasmaRise
            color1="#000000" // Pure Black
            color2="#A8FFD9" // Mint Green Plasma
            speed={0.5}
            intensity={0.7}
          />
        </div>

        {/* Diagonal Black Background Overlay (Right Side) */}
        <div 
          className="absolute inset-0 z-0 bg-black hidden md:block"
          style={{ 
            clipPath: 'polygon(65% 0, 100% 0, 100% 100%, 45% 100%)' 
          }} 
        />
        
        
        <SocialStrip />
        <SpinningCTA />

        {/* Mobile Midpoint Buffer */}
        <div className="h-[32px] w-full md:hidden" />

        {/* Dynamic Centering Container for Mobile Socials */}
        <div className="flex-1 flex flex-col items-end justify-center md:hidden pr-0 z-10 pointer-events-none">
          <div className="pointer-events-auto">
            <MobileSocialStrip />
          </div>
        </div>

        {/* Hero Grid Container */}
        <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center md:text-left"
          >
            <PlasmaText text="MOOV Gym" className="w-full" />
            <p className="text-white/80 uppercase tracking-[0.4em] text-xs md:text-lg mt-10 font-medium max-w-2xl leading-relaxed">
              power, rhythm and elegance all in one place
            </p>
            <p className="text-white/60 italic text-xl md:text-4xl mt-6 font-serif tracking-tight">
              Balance begins here.
            </p>

          </motion.div>

          {/* Right Column: Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative flex justify-center md:justify-start -translate-y-10 md:-translate-y-32 md:-translate-x-48"
          >
            <div className="relative group">
              {/* Subtle background glow for the image */}
              <div className="absolute -inset-10 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <img 
                src="/Hero.png" 
                alt="Elite Fitness Training" 
                className="relative w-full max-w-[550px] h-auto object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              />
            </div>
          </motion.div>

        </div>

        {/* Sliding Marquee Band */}
        <div
          className="
            absolute bottom-0 left-0 z-30
            w-full overflow-hidden
            border-y border-[#A8FFD9]/15
            bg-white/[0.04]
            py-4
            backdrop-blur-xl
          "
        >
          <motion.div
            style={{ x: marqueeX }}
            className="flex whitespace-nowrap"
          >
            {[...Array(16)].map((_, i) => (
              <span
                key={i}
                className="
                  mr-10
                  text-2xl font-black uppercase
                  text-white/45
                  md:text-4xl
                "
              >
                ✦Strength ✦ Wellness ✦ Recovery ✦ Performance ✦
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <GymArcExperience />

      {/* Content stack */}
      <div className="relative z-20 w-full bg-transparent">
        <div id="about" className="h-screen w-full pointer-events-none" />

        <div className="relative z-20 bg-background">
          <GymParallax />
        </div>

        <div id="work" className="bg-background text-foreground relative z-20">
          <SelectedWorks />
        </div>

        <div className="bg-background text-foreground relative z-20">
          <Testimonial />
        </div>

        {/* Change contact layer to z-20 and relative so it scrolls normally OVER the footer */}
        <div id="contact" className="relative z-20 bg-background text-foreground">
          <Contact />
        </div>
      </div>

      {/* Parallax Footer Reveal Stack */}
      <div ref={footerContainerRef} className="relative z-0 h-screen w-full overflow-hidden bg-background text-foreground">
        <motion.div style={{ y: footerY }} className="h-full w-full">
          <Footer />
        </motion.div>
      </div>
    </div>
  );
};

export default Index;