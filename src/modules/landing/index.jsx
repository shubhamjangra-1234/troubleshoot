import React from 'react'
import MainLayout from '@/layouts/main-layout/MainLayout'
import HeroSection from './sections/hero/Hero'
import MachineCategoriesSection from './sections/machine-categories/MachineCategories'
import CommonProblemsSection from './sections/common-problems/CommonProblems'
import FeaturesSection from './sections/features/Features'
import WorkflowSection from './sections/workflow/Workflow'
import CTASection from './sections/cta/CTA'
import FooterSection from './sections/footer/Footer'

/**
 * Landing Page Module Entry Point.
 * Wraps visual sections within the shared MainLayout layout shell.
 */
export default function LandingPage() {
  return (
    <MainLayout>
      <div className="w-full flex flex-col bg-slate-50 dark:bg-slate-950">
        <HeroSection />
        <MachineCategoriesSection />
        <CommonProblemsSection />
        <FeaturesSection />
        <WorkflowSection />
        <CTASection />
        <FooterSection />
      </div>
    </MainLayout>
  )
}
