import React from 'react';
import { motion } from 'framer-motion';

interface PlasmaTextProps {
  text: string;
  className?: string;
}

const PlasmaText: React.FC<PlasmaTextProps> = ({ text, className }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* SVG for the Stroke and Liquid Fill Effect */}
      <svg
        viewBox="0 0 1200 200"
        className="w-full h-auto overflow-visible select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Glow Filter */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Liquid Wave Pattern */}
          <pattern
            id="liquidPattern"
            patternUnits="userSpaceOnUse"
            width="1200"
            height="400"
            viewBox="0 0 1200 400"
          >
            <motion.path
              d="M 0 200 Q 150 150 300 200 T 600 200 T 900 200 T 1200 200 V 400 H 0 Z"
              fill="currentColor"
              animate={{
                d: [
                  "M 0 200 Q 150 170 300 200 T 600 200 T 900 200 T 1200 200 V 400 H 0 Z",
                  "M 0 200 Q 150 230 300 200 T 600 200 T 900 200 T 1200 200 V 400 H 0 Z",
                  "M 0 200 Q 150 170 300 200 T 600 200 T 900 200 T 1200 200 V 400 H 0 Z",
                ],
                x: [0, -600, -1200],
              }}
              transition={{
                x: { duration: 3, repeat: Infinity, ease: "linear" },
                d: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          </pattern>

          {/* Mask for the text */}
          <mask id="textMask">
            <text
              x="0"
              y="50%"
              textAnchor="start"
              dominantBaseline="middle"
              className="font-black italic uppercase"
              style={{ fontSize: '180px', fill: 'white' }}
            >
              {text}
            </text>
          </mask>
        </defs>

        {/* Background Layer: Animated Liquid Fill */}
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="url(#liquidPattern)"
          mask="url(#textMask)"
          initial={{ y: 200 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-foreground"
        />

        {/* Foreground Layer: Animated Stroke with Glow */}
        <motion.text
          x="0"
          y="50%"
          textAnchor="start"
          dominantBaseline="middle"
          className="font-black italic uppercase"
          filter="url(#glow)"
          style={{ 
            fontSize: '180px', 
            fill: 'none', 
            stroke: 'currentColor', 
            strokeWidth: '2.5px',
            strokeDasharray: 2000,
          }}
          initial={{ strokeDashoffset: 2000, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ 
            strokeDashoffset: { duration: 2, ease: "easeInOut" },
            opacity: { duration: 0.5 }
          }}
        >
          {text}
        </motion.text>
      </svg>
    </div>
  );
};

export default PlasmaText;
