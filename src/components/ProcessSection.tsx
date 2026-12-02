import React from 'react';
import { Search, Compass, Cpu, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem } from './AnimatedSection';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'We understand your business, goals, challenges and requirements through detailed consultation.',
      icon: <Search className="w-5 h-5 text-[#273C8B]" />
    },
    {
      number: '02',
      title: 'Design',
      description: 'We transform your ideas into a clear design wireframe, visual identity and practical engineering roadmap.',
      icon: <Compass className="w-5 h-5 text-[#273C8B]" />
    },
    {
      number: '03',
      title: 'Develop',
      description: 'Our team builds, tests and refines your digital solution using modern clean code practices.',
      icon: <Cpu className="w-5 h-5 text-[#273C8B]" />
    },
    {
      number: '04',
      title: 'Launch & Support',
      description: 'We launch your project smoothly and provide ongoing maintenance, security updates and continuous improvements.',
      icon: <Rocket className="w-5 h-5 text-[#273C8B]" />
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-16">
            <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
              03 — OUR PROCESS
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight mb-4">
              From idea to <span className="font-serif-display italic text-[#273C8B]">reality.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#77736B] max-w-2xl">
              A transparent, structured engineering process that turns complex project visions into seamless digital outcomes.
            </p>
          </div>
        </FadeIn>

        {/* Process Cards Grid with Animated Connecting Line */}
        <div className="relative">
          {/* Subtle animated horizontal connecting line for desktop */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#273C8B]/20 via-[#E3DED6] to-[#273C8B]/20 -z-0 transform -translate-y-6 origin-left"
          />

          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, index) => (
              <StaggerItem key={index} className="h-full">
                <motion.div
                  whileHover={{
                    y: -6,
                    boxShadow: '0 20px 30px -10px rgba(39, 60, 139, 0.12)',
                    borderColor: '#273C8B',
                  }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-6 relative z-10 flex flex-col justify-between h-full transition-colors duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif-display text-3xl font-bold text-[#273C8B]">
                        {step.number}
                      </span>
                      <motion.div
                        whileHover={{ rotate: 8, scale: 1.12 }}
                        className="w-10 h-10 rounded-lg bg-[#273C8B]/10 flex items-center justify-center transition-transform"
                      >
                        {step.icon}
                      </motion.div>
                    </div>

                    <h3 className="font-serif-display text-xl font-bold text-[#201F1B] mb-2 group-hover:text-[#273C8B] transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#77736B] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#E3DED6]/60 text-[11px] font-mono text-[#273C8B] font-semibold">
                    STEP {step.number} OF 04
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

      </div>
    </section>
  );
};
