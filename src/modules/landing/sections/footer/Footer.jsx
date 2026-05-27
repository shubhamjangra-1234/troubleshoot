import React from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/routes/route-paths'

export default function FooterSection() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="w-full bg-slate-950 text-slate-400 border-t border-slate-900 py-12 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-900">
          
          {/* Logo & Branding column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-white flex items-center justify-center text-slate-950 font-mono font-bold text-sm">
                FT
              </div>
              <span className="font-bold text-sm tracking-tight text-white">
                FUTech Systems
              </span>
            </div>
            <p className="max-w-xs leading-relaxed text-slate-500">
              Next-generation diagnostic platform for injection moulding shop floors. Optimizing cycle performance, reducing scrap rates.
            </p>
          </div>

          {/* Quick links column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono font-bold uppercase tracking-wider text-slate-500">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleScrollTo('hero')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('categories')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Machine Categories
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('problems')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Common Problems
                </button>
              </li>
              <li>
                <Link to={ROUTES.TROUBLESHOOT} className="hover:text-white transition-colors text-left block">
                  Diagnosis Client
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Contacts Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono font-bold uppercase tracking-wider text-slate-500">Technical Support</h4>
            <p className="text-slate-500 leading-relaxed">
              Standard operating procedures calibrated per machine specifications.<br />
              System Operator Portal Code: <span className="font-mono text-slate-300">OP-SYS-GATEWAY-1</span>
            </p>
            <div className="text-[11px] font-mono text-slate-400 mt-2">
              Email: support@futechsystems.local<br />
              Floor Line: +1 (800) 555-MOLD
            </div>
          </div>
        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600">
          <p>
            &copy; {new Date().getFullYear()} FUTech Systems Diagnostics. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400 transition-colors">Emergency Protocols</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Calibration Parameters</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
