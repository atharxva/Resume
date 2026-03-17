import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HireMeSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const steps = [
    "Verifying candidate skills...",
    "Checking availability for internships...",
    "Analyzing culture fit...",
    "Generating offer letter...",
    "READY FOR ONBOARDING!"
  ];

  useEffect(() => {
    if (step < steps.length) {
      const timeout = setTimeout(() => setStep(s => s + 1), 1000);
      return () => clearTimeout(timeout);
    } else {
      setTimeout(onComplete, 1000);
    }
  }, [step]);

  return (
    <div className="mt-4 space-y-2 p-4 border border-tokyo-night-accent rounded-lg bg-black/40">
      {steps.slice(0, step + 1).map((s, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          {i < step ? (
            <span className="text-green-500">✔</span>
          ) : step === i ? (
            <motion.span 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="text-tokyo-night-accent"
            >
              ⠋
            </motion.span>
          ) : null}
          <span className={i === steps.length - 1 ? "text-xl font-bold text-tokyo-night-accent" : "opacity-80"}>
            {s}
          </span>
        </motion.div>
      ))}
      {step === steps.length && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="mt-4 flex gap-4"
        >
          <a href="mailto:atharvajadhavlm10@gmail.com" className="px-4 py-2 bg-tokyo-night-accent text-tokyo-night-bg font-bold rounded">Send Email</a>
          <button onClick={onComplete} className="px-4 py-2 border border-tokyo-night-accent text-tokyo-night-accent rounded">Close</button>
        </motion.div>
      )}
    </div>
  );
};

export default HireMeSequence;
