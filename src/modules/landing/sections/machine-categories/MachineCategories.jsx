import React from 'react'
import { SectionContainer } from '@/shared/components/wrappers/SectionContainer'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/shared/components/cards/Card'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { ArrowRight, Cpu, ShieldAlert, Zap, Layers } from 'lucide-react'

const CATEGORIES = [
  {
    id: 'forza',
    title: 'Forza Series',
    description: 'Two-platen heavy clamping force systems. Optimized for automotive and large packaging component diagnostic checklists.',
    icon: Layers,
    stats: 'Tonnage Range: 450T - 3200T',
  },
  {
    id: 'xenon',
    title: 'Xenon Series',
    description: 'High-speed hybrid packaging machines. Focuses on accumulator discharge rates, fast response valves, and high cycle efficiency.',
    icon: Cpu,
    stats: 'Tonnage Range: 100T - 420T',
  },
  {
    id: 'hydraulic',
    title: 'Hydraulic Machines',
    description: 'Direct clamp lock systems. Specialized decision trees for proportional pressure valves, hydraulic pumps, and directional manifolds.',
    icon: ShieldAlert,
    stats: 'Tonnage Range: 50T - 650T',
  },
  {
    id: 'servo',
    title: 'Servo Electric Machines',
    description: 'All-electric precision drive systems. Special checklists for high-precision motor drives, toggle joints, and ball screw lubrication.',
    icon: Zap,
    stats: 'Tonnage Range: 30T - 350T',
  },
]

export default function MachineCategoriesSection() {
  return (
    <SectionContainer bg="muted" padding="md" id="categories">
      {/* Section headers */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div className="space-y-2 max-w-xl">
          <div className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">
            Machine Classifications
          </div>
          <Heading level={2}>Supported Moulding Systems</Heading>
          <Paragraph size="base">
            Select your machine line to begin step-by-step troubleshooting. Specialized circuits are calibrated per system design.
          </Paragraph>
        </div>
      </div>

      {/* Grid of category cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((cat, index) => {
          const Icon = cat.icon
          return (
            <SlideIn key={cat.id} direction="up" delay={index * 0.08}>
              <Card variant="interactive" className="h-full flex flex-col justify-between group">
                <CardHeader>
                  {/* Icon wrapper */}
                  <div className="w-10 h-10 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-205 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base group-hover:text-blue-600 transition-colors duration-300">
                    {cat.title}
                  </CardTitle>
                  <CardDescription className="pt-2 leading-relaxed text-slate-550">
                    {cat.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="mt-auto pt-0">
                  <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-semibold">
                      {cat.stats}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1.5 transition-all duration-300" />
                  </div>
                </CardContent>
              </Card>
            </SlideIn>
          )
        })}
      </div>
    </SectionContainer>
  )
}
