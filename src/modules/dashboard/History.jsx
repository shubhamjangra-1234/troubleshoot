import React from 'react'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/cards/Card'

export default function DashboardHistoryPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Heading level={2}>Diagnostic Session History</Heading>
        <Paragraph size="base">Track logs of completed diagnostic checklists and operator annotations.</Paragraph>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Historical Log Database</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-slate-400 font-mono italic">
            No diagnostic sessions found for the current active shift.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
