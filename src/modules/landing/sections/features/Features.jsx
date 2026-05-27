import React from 'react'
import { SectionContainer } from '@/shared/components/wrappers/SectionContainer'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardDescription } from '@/shared/components/cards/Card'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { GitBranch, Timer, Filter, Wrench, Search, Sparkles } from 'lucide-react'

const FEATURES = [
  {
    id: 'structured',
    title: 'Structured Diagnostics',
    description: 'Walk through logical, deterministic decision trees that systematically isolate electrical, mechanical, and hydraulic causes.',
    icon: GitBranch,
  },
  {
    id: 'speed',
    title: 'Faster Troubleshooting',
    description: 'Drastically reduce Mean Time to Repair (MTTR) with diagnostic checklists formulated specifically for shop floor constraints.',
    icon: Timer,
  },
  {
    id: 'filter',
    title: 'Machine-wise Filtering',
    description: 'Select clamping style, tonnage, and series configurations to isolate irrelevant troubleshooting nodes instantly.',
    icon: Filter,
  },
  {
    id: 'steps',
    title: 'Technical Resolution Steps',
    description: 'Access complete circuit schematics, pressure adjustment specifications, and physical valve testing parameters.',
    icon: Wrench,
  },
  {
    id: 'search',
    title: 'Searchable Defect Registry',
    description: 'Query standard failure codes, aesthetic defect symptoms, or warning alerts directly via the indexed registry.',
    icon: Search,
  },
  {
    id: 'ai-ready',
    title: 'Future AI Assistant Ready',
    description: 'Prepared for neural search integration to retrieve solutions through plain conversational input from shop operators.',
    icon: Sparkles,
  },
]

export default function FeaturesSection() {
  return (
    <SectionContainer bg="muted" padding="md">
      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <SlideIn direction="up">
          <div className="text-xs font-mono font-bold text-blue-650 uppercase tracking-wider">
            Diagnostics Protocol
          </div>
        </SlideIn>
        <SlideIn direction="up" delay={0.1}>
          <Heading level={2} className="text-center">Engineered for Operational Efficiency</Heading>
        </SlideIn>
        <SlideIn direction="up" delay={0.15}>
          <Paragraph size="base" className="text-center text-slate-650">
            A reliable utility stack created to help machine operators and maintenance personnel diagnose moulding defects systematically.
          </Paragraph>
        </SlideIn>
      </div>

      {/* Grid of features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feat, index) => {
          const Icon = feat.icon
          return (
            <SlideIn key={feat.id} direction="up" delay={index * 0.08}>
              <div className="flex gap-4 p-2">
                {/* Clean industrial icon wrapper */}
                <div className="flex-shrink-0 w-11 h-11 rounded border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 text-slate-800 dark:text-slate-200 flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <Heading level={4} weight="semibold" className="text-slate-900 dark:text-white">
                    {feat.title}
                  </Heading>
                  <Paragraph size="sm" className="leading-relaxed text-slate-550">
                    {feat.description}
                  </Paragraph>
                </div>
              </div>
            </SlideIn>
          )
        })}
      </div>
    </SectionContainer>
  )
}
