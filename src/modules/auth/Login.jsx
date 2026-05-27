import React from 'react'
import { Heading, Paragraph } from '@/shared/components/typography/Typography'
import { Input } from '@/shared/components/inputs/Input'
import { Button } from '@/shared/components/buttons/Button'
import { Form } from '@/shared/components/forms/Form'
import { LogIn } from 'lucide-react'

/**
 * Login Module placeholder component.
 * Demonstrates reuse of typography, forms, inputs, and buttons abstractions.
 */
export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-1.5">
        <Heading level={3} className="text-center">Operator Log In</Heading>
        <Paragraph size="sm" className="text-center">Enter details to access the diagnostics database.</Paragraph>
      </div>
      <Form className="space-y-4">
        <Input 
          label="Badge / Operator ID" 
          placeholder="e.g. OP-90482" 
          required 
          helperText="Your standardized shop floor ID card code."
        />
        <Input 
          label="Station PIN / Key" 
          type="password" 
          placeholder="••••••••" 
          required 
        />
        <Button variant="primary" className="w-full mt-4" iconLeft={LogIn}>
          Access System
        </Button>
      </Form>
    </div>
  )
}
