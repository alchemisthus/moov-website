import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const services = [
  "Strength Training",
  "Cardio Conditioning",
  "Pilates Flow",
  "Boxing Training",
];

const portfolio = [
  { name: "Strength", url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80" },
  { name: "Cardio", url: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80" },
  { name: "Pilates", url: "https://images.unsplash.com/photo-1518611012118-296072bb58c4?auto=format&fit=crop&w=1200&q=80" },
  { name: "Boxing", url: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80" },
];

export default function GymParallax() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(heroScroll, [0, 1], ["0%", "-130%"]);
  const strokeX = useTransform(heroScroll, [0, 1], ["0%", "45%"]);
  const heroImageX = useTransform(heroScroll, [0, 1], ["0%", "-55%"]);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.28]);
  const marqueeX = useTransform(heroScroll, [0, 1], ["0%", "-50%"]);

  const aboutImageY = useTransform(aboutScroll, [0, 1], ["25%", "-10%"]);
  const aboutTextY = useTransform(aboutScroll, [0, 1], ["-5%", "35%"]);

  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden w-full">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative flex h-screen items-center justify-center overflow-hidden px-6 md:px-20"
      >
        <motion.h1
          style={{ y: titleY }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 text-center text-6xl font-black uppercase leading-[0.85] mix-blend-difference md:text-[8vw]"
        >
          Elite
          <motion.span
            style={{ x: strokeX }}
            className="block text-[#A8FFD9]"
          >
            Fitness
          </motion.span>
          Club
        </motion.h1>

        <motion.div
          style={{ x: heroImageX }}
          initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
          animate={{
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          }}
          transition={{ duration: 1.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-0 top-0 h-full w-[60%] overflow-hidden md:right-10"
        >
          <motion.img
            style={{ scale: heroImageScale }}
            src="/MOOV SPACE.jpeg"
            alt="Gym training"
            className="h-full w-full object-contain"
          />
        </motion.div>

        <div className="absolute bottom-0 left-0 z-30 w-full overflow-hidden bg-[#A8FFD9] py-3">
          <motion.div style={{ x: marqueeX }} className="flex whitespace-nowrap">
            {[...Array(8)].map((_, i) => (
              <span
                key={i}
                className="mr-10 text-2xl font-black uppercase text-black md:text-4xl"
              >
                Train with purpose ✴︎ Move with power ✴︎
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section ref={aboutRef} className="px-6 py-32 md:px-20">
        <div className="relative mb-20">
          <h2 className="text-5xl font-black uppercase leading-[0.85] md:text-7xl">
            About
            <span className="block text-transparent [-webkit-text-stroke:1px_white]">
              Training
            </span>
          </h2>
          <motion.svg
            viewBox="0 0 45 45"
            fill="none"
            style={{ rotate: useTransform(aboutScroll, [0, 1], [0, 360]) }}
            className="absolute left-1/2 top-1/2 -z-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 opacity-30 text-[#A8FFD9]"
          >
            <path d="M33 16.5H35C35.552 16.5 36 16.948 36 17.5V27.5C36 28.052 35.552 28.5 35 28.5H33C32.448 28.5 32 28.052 32 27.5V17.5C32 16.948 32.448 16.5 33 16.5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M29 12.5H31C31.552 12.5 32 12.948 32 13.5V31.5C32 32.052 31.552 32.5 31 32.5H29C28.448 32.5 28 32.052 28 31.5V13.5C28 12.948 28.448 12.5 29 12.5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M15 12.5H17C17.552 12.5 18 12.948 18 13.5V31.5C18 32.052 17.552 32.5 17 32.5H15C14.448 32.5 14 32.052 14 31.5V13.5C14 12.948 14.448 12.5 15 12.5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M11 16.5H13C13.552 16.5 14 16.948 14 17.5V27.5C14 28.052 13.552 28.5 13 28.5H11C10.448 28.5 10 28.052 10 27.5V17.5C10 16.948 10.448 16.5 11 16.5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M36 22.5H39" stroke="currentColor" strokeWidth="2" />
            <path d="M18 22.5H28" stroke="currentColor" strokeWidth="2" />
            <path d="M7 22.5H10" stroke="currentColor" strokeWidth="2" />
          </motion.svg>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <motion.div style={{ y: aboutImageY }} className="w-full flex justify-center overflow-hidden">
            <img
              src="/Parallax.jpeg"
              alt="Fitness"
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </motion.div>

          <motion.div style={{ y: aboutTextY }} className="flex items-center">
            <p className="text-xl font-bold leading-relaxed text-white/35 md:pr-20">
              A premium fitness experience built around movement, strength,
              rhythm, and recovery. Scroll-based parallax creates cinematic
              depth while every section moves at its own speed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 py-32 md:px-20">
        <h2 className="mb-20 text-center text-5xl font-black uppercase leading-[0.85] md:text-7xl">
          Benefits
          <span className="block text-transparent [-webkit-text-stroke:1px_white]">
            System
          </span>
        </h2>

        <div className="grid gap-10 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div
              key={item}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-6xl font-black text-transparent [-webkit-text-stroke:1px_white]">
                /0{item}
              </span>
              <p className="mt-5 text-lg font-bold text-white/35">
                Build strength, endurance, control, mobility, confidence, and
                long-term performance.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="px-6 py-32 md:px-28">
        <h2 className="mb-24 text-center text-5xl font-black uppercase md:text-7xl">
          Training
          <span className="block text-transparent [-webkit-text-stroke:1px_white]">
            Gallery
          </span>
        </h2>

        <div className="grid gap-y-28 md:grid-cols-2 md:gap-x-24">
          {portfolio.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ y: index % 2 === 0 ? 120 : 220 }}
              whileInView={{ y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 1 }}
              className="relative h-[75vh] overflow-hidden"
            >
              <span className="absolute left-4 top-4 z-10 text-5xl font-black mix-blend-difference">
                /00{index + 1}
              </span>
              <motion.img
                whileInView={{ scale: [1.35, 1] }}
                transition={{ duration: 1.3 }}
                src={item.url}
                alt={item.name}
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-32 md:px-20">
        <h2 className="mb-16 text-5xl font-black uppercase md:text-7xl">
          Services
        </h2>

        <div>
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ x: index % 2 === 0 ? -80 : 80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-between border-b border-white/15 py-10"
            >
              <h3 className="text-3xl font-black uppercase text-white/35 md:text-5xl">
                /{service}
              </h3>
              <span className="text-4xl text-white/40">←</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex h-screen items-center justify-center">
        <h2 className="text-center text-5xl font-black uppercase tracking-[0.3em] md:text-7xl">
          Gym Master
        </h2>
      </footer>
    </div>
  );
}
