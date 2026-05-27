import React from 'react'
import { SectionContainer } from '@/shared/components/wrappers/SectionContainer'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { Settings, HelpCircle, Activity, CheckCircle2, ArrowRight } from 'lucide-react'

const STEPS = [
  {
    id: 'select-machine',
    stepNumber: '01',
    title: 'Select Machine',
    description: 'Filter by model series (Forza, Xenon) and clamping type to match your specific PLC circuit design.',
    icon: Settings,
  },
  {
    id: 'select-problem',
    stepNumber: '02',
    title: 'Select Problem',
    description: 'Identify the structural, thermal, or mechanical fault classification reported on the shop floor.',
    icon: HelpCircle,
  },
  {
    id: 'check-diagnostics',
    stepNumber: '03',
    title: 'Run Checks',
    description: 'Verify live sensor readings and execute physical diagnostic steps prompted by the engine.',
    icon: Activity,
  },
  {
    id: 'get-resolution',
    stepNumber: '04',
    title: 'Get Resolution',
    description: 'Obtain step-by-step calibration offsets, valve cleaning steps, or structural replacement instructions.',
    icon: CheckCircle2,
  },
]

export default function WorkflowSection() {
  return (
    <SectionContainer bg="transparent" padding="md" id="workflow">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <SlideIn direction="up">
          <div className="text-xs font-mono font-bold text-blue-650 uppercase tracking-wider">
            Operational Blueprint
          </div>
        </SlideIn>
        <SlideIn direction="up" delay={0.1}>
          <Heading level={2} className="text-center">How the Diagnostic Engine Works</Heading>
        </SlideIn>
        <SlideIn direction="up" delay={0.15}>
          <Paragraph size="base" className="text-center text-slate-600">
            A fast, deterministic path from initial defect logging to complete mechanical resolution. Keep machines running with minimal steps.
          </Paragraph>
        </SlideIn>
      </div>

      {/* Horizontal / Vertical workflow timeline */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <SlideIn key={step.id} direction="up" delay={index * 0.1} className="relative flex flex-col items-center text-center group">
                
                {/* Connector line (desktop only) */}
                {index < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-0.5 border-t-2 border-dashed border-slate-200 dark:border-slate-800" />
                )}

                {/* Circle Icon Badge */}
                <div className="w-14 h-14 rounded-full border-2 border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 text-slate-850 dark:text-slate-200 flex items-center justify-center relative mb-6 group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-industrial-sm">
                  <Icon className="h-6 w-6" />
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono font-bold text-[10px] flex items-center justify-center border border-slate-200 dark:border-slate-800 group-hover:bg-slate-950 group-hover:text-white">
                    {step.stepNumber}
                  </span>
                </div>

                {/* Step Content */}
                <div className="space-y-2">
                  <Heading level={4} weight="bold" className="text-slate-900 dark:text-white">
                    {step.title}
                  </Heading>
                  <Paragraph size="sm" className="text-slate-550 leading-relaxed px-2">
                    {step.description}
                  </Paragraph>
                </div>
              </SlideIn>
            )
          })}
        </div>
      </div>
    </SectionContainer>
  )
}
