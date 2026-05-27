import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'
import { SectionContainer } from '@/shared/components/wrappers/SectionContainer'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Button } from '@/shared/components/buttons/Button'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { Play, ClipboardList } from 'lucide-react'

export default function CTASection() {
  return (
    <SectionContainer bg="dark" padding="md" className="relative overflow-hidden border-t border-slate-900">
      {/* Decorative subtle linear glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        <SlideIn direction="up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-slate-800 bg-slate-900 text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
            Production Line Optimization
          </div>
        </SlideIn>

        <SlideIn direction="up" delay={0.1}>
          <Heading level={2} color="white" className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Reduce downtime with structured troubleshooting.
          </Heading>
        </SlideIn>

        <SlideIn direction="up" delay={0.15}>
          <Paragraph size="base" color="white" className="opacity-80 max-w-2xl mx-auto">
            Equip your operators with an offline-capable, deterministic diagnostic guide. Run physical valve checklists and record parameters instantly.
          </Paragraph>
        </SlideIn>

        <SlideIn direction="up" delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <Link to={ROUTES.TROUBLESHOOT}>
              <Button size="lg" iconLeft={Play} className="bg-white text-slate-950 hover:bg-slate-100 border border-transparent">
                Start Diagnosis
              </Button>
            </Link>
            <a href="#problems">
              <Button variant="outline" size="lg" iconLeft={ClipboardList} className="border-slate-800 bg-transparent text-slate-300 hover:bg-slate-900 hover:text-white">
                Explore Problems
              </Button>
            </a>
          </div>
        </SlideIn>
      </div>
    </SectionContainer>
  )
}
