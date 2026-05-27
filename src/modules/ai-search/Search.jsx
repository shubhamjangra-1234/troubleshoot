import React from 'react'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/cards/Card'
import { Input } from '@/shared/components/inputs/Input'
import { Button } from '@/shared/components/buttons/Button'
import { Search, Sparkles } from 'lucide-react'

/**
 * AI Diagnostic Search Module placeholder component.
 * Features a mock natural-language query container using shared component blocks.
 */
export default function AISearchPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-mono font-semibold uppercase tracking-wider">
          <Sparkles className="h-3 w-3" />
          Neural Diagnostic Model
        </div>
        <Heading level={1} className="text-center">AI Diagnostic Search</Heading>
        <Paragraph size="base" className="text-center max-w-2xl mx-auto">
          Describe the moulding defect, hydraulic symptom, or mechanical noise in plain language. The model will retrieve matching validation criteria and corrective checklists.
        </Paragraph>
      </div>

      <div className="flex gap-3">
        <Input 
          placeholder="e.g. Barrel heating zone 2 is overshooting during nozzle decompression..." 
          iconLeft={Search}
          className="flex-1"
        />
        <Button variant="primary" iconLeft={Sparkles}>Search AI</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-mono text-slate-450 uppercase">Suggested Queries</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2.5">
          {['Short shots at mold ends', 'Dieseling on deep ribs', 'Proportional clamp valve failure codes', 'Nozzle freeze-off remedy'].map((q) => (
            <button key={q} className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs text-slate-655 font-medium transition-colors cursor-pointer">
              {q}
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
