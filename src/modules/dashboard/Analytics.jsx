import React from 'react'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/cards/Card'

export default function DashboardAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Heading level={2}>Diagnostics Analytics</Heading>
        <Paragraph size="base">Statistical analysis of defect occurrences, machine wear, and downtime duration.</Paragraph>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Scrap Rate & Defect Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-slate-400 font-mono italic">
            Connecting to telemetry analytics pipeline...
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
