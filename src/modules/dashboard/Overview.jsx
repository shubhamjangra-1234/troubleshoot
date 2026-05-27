import React from 'react'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/cards/Card'
import { SlideIn } from '@/shared/components/animations/SlideIn'
import { ShieldCheck, Flame, Hammer } from 'lucide-react'

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Heading level={2}>Dashboard Console</Heading>
        <Paragraph size="base">Real-time status overview of machine calibration runs and defect reporting logs.</Paragraph>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SlideIn direction="up" delay={0.05}>
          <Card>
            <CardHeader className="flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Runs</CardTitle>
              <ShieldCheck className="h-4.5 w-4.5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">142</div>
              <p className="text-xs text-slate-400 font-mono">+12.3% from last week</p>
            </CardContent>
          </Card>
        </SlideIn>

        <SlideIn direction="up" delay={0.1}>
          <Card>
            <CardHeader className="flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Short Shot Rates</CardTitle>
              <Flame className="h-4.5 w-4.5 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0.82%</div>
              <p className="text-xs text-slate-400 font-mono">-0.15% optimization</p>
            </CardContent>
          </Card>
        </SlideIn>

        <SlideIn direction="up" delay={0.15}>
          <Card>
            <CardHeader className="flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Active Moulds</CardTitle>
              <Hammer className="h-4.5 w-4.5 text-slate-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">14 Active</div>
              <p className="text-xs text-slate-400 font-mono">1 Scheduled changeover</p>
            </CardContent>
          </Card>
        </SlideIn>
      </div>
    </div>
  )
}
