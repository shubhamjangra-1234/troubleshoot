import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import { SectionContainer } from '@/shared/components/wrappers/SectionContainer'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Button } from '@/shared/components/buttons/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/shared/components/cards/Card'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { ArrowRight, Wrench, ShieldAlert, Cpu, Activity, Play } from 'lucide-react'

export default function HeroSection() {
  return (
    <SectionContainer bg="transparent" padding="lg" id="hero" className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Visual background grid - technical grid styling */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-200 dark:text-slate-800" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative radial glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-0 dark:bg-blue-500/5" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Column - Content */}
        <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
          <div className="space-y-4">
            {/* Status indicator tag */}
            <SlideIn direction="up" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                FUTech Diagnostics Gateway v1.0
              </div>
            </SlideIn>

            {/* Title */}
            <SlideIn direction="up" delay={0.2}>
              <Heading level={1} weight="extrabold" className="text-slate-950 dark:text-white leading-[1.1] tracking-tight">
                Injection Moulding <br className="hidden sm:inline" />
                <span className="text-blue-600">Machine Troubleshooting</span> Platform
              </Heading>
            </SlideIn>

            {/* Subtitle */}
            <SlideIn direction="up" delay={0.3}>
              <Paragraph size="lg" className="text-slate-600 dark:text-slate-350 max-w-xl">
                Step-by-step industrial diagnostics for faster machine servicing and reduced downtime. Standardize calibration runs and diagnostic check lists.
              </Paragraph>
            </SlideIn>
          </div>

          {/* Action Buttons */}
          <SlideIn direction="up" delay={0.4}>
            <div className="flex flex-wrap items-center gap-4">
              <Link to={ROUTES.TROUBLESHOOT}>
                <Button size="lg" iconLeft={Play}>
                  Start Troubleshooting
                </Button>
              </Link>
              <a href="#problems">
                <Button variant="outline" size="lg" iconRight={ArrowRight}>
                  Explore Problems
                </Button>
              </a>
            </div>
          </SlideIn>
        </div>

        {/* Right Column - Visual Blueprint / Mockup Cards */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          {/* Main Blueprint Grid mockup */}
          <SlideIn direction="left" delay={0.3} className="w-full">
            <div className="relative w-full aspect-[4/3] rounded-xl border border-slate-200 bg-white dark:border-slate-850 dark:bg-slate-900 shadow-industrial-lg overflow-hidden flex flex-col p-6">
              
              {/* Header bar */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-4.5 w-4.5 text-blue-600" />
                  <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">SYSTEM SCHEMATIC</span>
                </div>
                <div className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-500">
                  NODE: CLAMP_ALIGN_08
                </div>
              </div>

              {/* Blueprint representation inside */}
              <div className="flex-1 grid grid-cols-3 gap-3 relative">
                {/* Simulated Machine Blueprint SVG drawing */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 dark:opacity-10">
                  <svg width="200" height="120" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="10" y="20" width="40" height="80" rx="4" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
                    <rect x="70" y="35" width="60" height="50" rx="2" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
                    <rect x="150" y="20" width="40" height="80" rx="4" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
                    <line x1="50" y1="60" x2="70" y2="60" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-slate-400" />
                    <line x1="130" y1="60" x2="150" y2="60" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-slate-400" />
                  </svg>
                </div>

                {/* Left Telemetry Gauge */}
                <div className="border border-slate-100 dark:border-slate-800 rounded bg-slate-50/50 dark:bg-slate-950/40 p-3 space-y-2 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase leading-none">PRESSURE</span>
                  <div className="text-lg font-mono font-bold text-slate-800 dark:text-slate-100">182.4 Bar</div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-1 rounded-full w-2/3" />
                  </div>
                </div>

                {/* Middle Telemetry Gauge */}
                <div className="border border-slate-100 dark:border-slate-800 rounded bg-slate-50/50 dark:bg-slate-950/40 p-3 space-y-2 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase leading-none">CLAMP FORCE</span>
                  <div className="text-lg font-mono font-bold text-slate-800 dark:text-slate-100">1420 kN</div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-1 rounded-full w-4/5" />
                  </div>
                </div>

                {/* Right Telemetry Gauge */}
                <div className="border border-slate-100 dark:border-slate-800 rounded bg-slate-50/50 dark:bg-slate-950/40 p-3 space-y-2 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase leading-none">NOZZLE TEMP</span>
                  <div className="text-lg font-mono font-bold text-slate-800 dark:text-slate-100">238 °C</div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-1 rounded-full w-1/2" />
                  </div>
                </div>

                {/* Lower log display */}
                <div className="col-span-3 border border-slate-100 dark:border-slate-800 rounded bg-slate-950 p-3 text-[10px] font-mono text-slate-350 overflow-hidden space-y-1">
                  <div className="flex justify-between border-b border-slate-800 pb-1.5 mb-1 text-slate-500">
                    <span>EVENT STATUS LOG</span>
                    <span>GATEWAY READY</span>
                  </div>
                  <div className="text-emerald-555 flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    [OK] PLC connection established.
                  </div>
                  <div className="text-slate-400 flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                    [INFO] Monitoring active clamping circuit cycles.
                  </div>
                </div>
              </div>
            </div>
          </SlideIn>

          {/* Floating technical card - upper left */}
          <motion.div
            className="absolute -top-6 -left-6 hidden sm:block pointer-events-none"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200 dark:border-slate-800 rounded-lg p-3.5 shadow-industrial-md flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-blue-50 dark:bg-blue-950 text-blue-650 flex items-center justify-center">
                <Wrench className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">DIAGNOSTIC PATHS</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">140+ Machine Faults</span>
              </div>
            </div>
          </motion.div>

          {/* Floating technical card - bottom right */}
          <motion.div
            className="absolute -bottom-6 -right-6 hidden sm:block pointer-events-none"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200 dark:border-slate-800 rounded-lg p-3.5 shadow-industrial-md flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 flex items-center justify-center">
                <ShieldAlert className="h-4.5 w-4.5 text-amber-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">DOWNTIME METRIC</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">-32% Average Mean Time</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  )
}
