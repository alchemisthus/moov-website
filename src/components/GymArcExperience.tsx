import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const activities = [
  {
    title: "Strength Training",
    subtitle: "Build power, muscle, and complete body control.",
    label: "Power",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cardio",
    subtitle: "Boost endurance, burn energy, and improve stamina.",
    label: "Endurance",
    image:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Pilates",
    subtitle: "Strengthen your core, balance, and mobility.",
    label: "Control",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Boxing",
    subtitle: "Train speed, footwork, power, and explosiveness.",
    label: "Combat",
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Dance",
    subtitle: "Move with rhythm, confidence, and athletic flow.",
    label: "Flow",
    image:
      "https://images.unsplash.com/photo-1619107372089-9b05ed524774?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Recovery",
    subtitle: "Stretch, reset, breathe, and restore your body.",
    label: "Restore",
    image:
      "https://images.unsplash.com/photo-1620050382792-434b5828873d?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function GymArcExperience() {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useTransform(
    scrollYProgress,
    [0, 1],
    [0, activities.length - 1]
  );

  return (
    <section ref={sectionRef} className="relative h-[650vh] bg-black">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-black text-white">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black" />

          <div className="absolute -top-40 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-[#7fffd4]/20 blur-[150px]" />

          <div className="absolute bottom-[-20%] right-[-10%] h-[480px] w-[480px] rounded-full bg-[#7fffd4]/10 blur-[140px]" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(127,255,212,0.08),transparent_42%)]" />

          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.045),transparent)]" />

          <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
        </div>

        {/* Header */}
        <div className="absolute top-6 z-20 w-full px-6 text-center md:top-10">
          <h2 className="text-4xl font-black leading-none tracking-tight md:text-7xl">
            TRAINING
            <span className="block text-[#7fffd4] drop-shadow-[0_0_20px_rgba(127,255,212,0.45)]">
              EXPERIENCES
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="relative flex h-full w-full items-center justify-center [perspective:1400px]">
          {activities.map((activity, index) => {
            const offset = useTransform(progress, (v) => index - v);

            const arcWidth = isMobile ? 220 : 540;
            const depth = isMobile ? 90 : 260;
            const verticalDrop = isMobile ? 28 : 44;
            const rotateAmount = isMobile ? 17 : 30;

            const x = useTransform(
              offset,
              (o) => Math.sin(o * 0.72) * arcWidth
            );

            const y = useTransform(
              offset,
              (o) => Math.abs(o) * verticalDrop
            );

            const z = useTransform(
              offset,
              (o) => -Math.abs(o) * depth
            );

            const rotateY = useTransform(
              offset,
              (o) => o * -rotateAmount
            );

            const rotateZ = useTransform(offset, (o) => o * -2.5);

            const scale = useTransform(offset, (o) =>
              Math.max(isMobile ? 0.78 : 0.66, 1 - Math.abs(o) * 0.15)
            );

            const opacity = useTransform(offset, (o) =>
              Math.max(0, 1 - Math.abs(o) * 0.3)
            );

            const cardBlur = useTransform(offset, (o) =>
              `blur(${Math.min(Math.abs(o) * 3.5, isMobile ? 7 : 11)}px)`
            );

            const imageScale = useTransform(
              offset,
              [-2, 0, 2],
              [1, 1.08, 1]
            );

            const imageFilter = useTransform(offset, (o) => {
              const distance = Math.min(Math.abs(o), 2);

              const grayscale = distance * 55;
              const brightness = 1 - distance * 0.18;
              const saturate = 1 - distance * 0.28;
              const blur = distance * 1.4;

              return `
                grayscale(${grayscale}%)
                brightness(${brightness})
                saturate(${saturate})
                blur(${blur}px)
              `;
            });

            return (
              <motion.article
                key={activity.title}
                style={{
                  x,
                  y,
                  z,
                  rotateY,
                  rotateZ,
                  scale,
                  opacity,
                  filter: cardBlur,
                }}
                className="
                  absolute
                  h-[520px] w-[84vw] max-w-[360px]
                  overflow-hidden rounded-[2rem]
                  border border-[#7fffd4]/25
                  bg-white/[0.055]
                  p-4
                  shadow-[0_0_70px_rgba(127,255,212,0.12)]
                  backdrop-blur-2xl
                  [transform-style:preserve-3d]
                  will-change-transform
                  md:h-[590px] md:max-w-[450px]
                  md:p-5
                "
              >
                {/* Chrome / Metal Layers */}
                <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.025)_38%,rgba(127,255,212,0.08)_70%,rgba(255,255,255,0.11))]" />

                <div className="absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(127,255,212,0.18)]" />

                <div className="absolute -left-1/2 top-0 h-full w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[chromeSweep_5.5s_linear_infinite]" />

                <div className="absolute -bottom-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7fffd4]/25 blur-3xl" />

                {/* Content */}
                <div className="relative z-10 flex h-full flex-col">
                  {/* Image */}
                  <div className="relative h-[220px] overflow-hidden rounded-[1.5rem] border border-white/10 md:h-[260px]">
                    <motion.img
                      src={activity.image}
                      alt={activity.title}
                      style={{
                        scale: imageScale,
                        filter: imageFilter,
                      }}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.22),transparent)] opacity-50" />

                    <div className="absolute bottom-4 left-4 rounded-full border border-[#7fffd4]/25 bg-black/50 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-[#7fffd4] backdrop-blur-md">
                      {activity.label}
                    </div>
                  </div>

                  {/* Main */}
                  <div className="flex flex-1 flex-col px-2 pb-3 pt-7 md:px-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.4em] text-[#7fffd4]/70">
                        Gym Activity
                      </p>

                      <h3 className="mt-4 text-4xl font-black leading-none tracking-tight md:text-5xl">
                        {activity.title}
                      </h3>

                      <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/58 md:text-base">
                        {activity.subtitle}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-white/35">
                          Level
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white">
                          Beginner to Pro
                        </p>
                      </div>

                      <button className="rounded-full bg-[#7fffd4] px-5 py-3 text-sm font-bold text-black transition hover:scale-105 hover:bg-white">
                        Explore
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center">
          <div className="mx-auto h-10 w-[1px] overflow-hidden bg-white/15">
            <div className="h-1/2 w-full animate-[scrollLine_1.6s_ease-in-out_infinite] bg-[#7fffd4]" />
          </div>

          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-white/35">
            Scroll
          </p>
        </div>

        <style>{`
          @keyframes chromeSweep {
            0% {
              transform: translateX(-180%) skewX(-18deg);
            }

            100% {
              transform: translateX(520%) skewX(-18deg);
            }
          }

          @keyframes scrollLine {
            0% {
              transform: translateY(-100%);
            }

            100% {
              transform: translateY(220%);
            }
          }
        `}</style>
      </div>
    </section>
  );
}