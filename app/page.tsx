'use client'

import { useState, useEffect } from 'react'

const greetings = ['hey', 'hola', 'namaste', 'bonjour', 'nǐ hǎo', 'konnichiwa', 'merhaba']

export default function Home() {
  const [greeting, setGreeting] = useState('hey')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setGreeting(greetings[Math.floor(Math.random() * greetings.length)])
    
    const interval = setInterval(() => {
      setGreeting(greetings[Math.floor(Math.random() * greetings.length)])
    }, 4000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="bg-white text-black">
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center max-w-3xl">
          <p className="text-sm md:text-lg tracking-widest text-gray-600 font-light mb-16">
            {mounted ? greeting : 'hey'}, i'm
          </p>
          <h1 className="text-8xl md:text-[180px] font-bold tracking-tighter leading-none mb-12 text-black">
            Tathagat
          </h1>
          <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed">
            Founder & Active Investor. I identify and support high-potential early-stage startups. Through FoundrFlow, I connect founders with strategic investors, capital, and ecosystem resources.
          </p>
        </div>
      </section>

      {/* Work */}
      <section className="px-6 md:px-16 py-40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold mb-32 tracking-tight">Focus</h2>
          
          <div className="space-y-32">
            {/* FoundrFlow */}
            <div>
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold">FoundrFlow</h3>
                <p className="text-sm text-gray-600 text-right">2025 — Present</p>
              </div>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed max-w-2xl">
                Institutional network connecting 200+ vetted founders with 50+ academic institutions. Facilitates mentorship, investor introductions, and operational guidance.
              </p>
            </div>

            {/* Investment Activity */}
            <div>
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold">Investment Activity</h3>
                <p className="text-sm text-gray-600 text-right">2020 — Present</p>
              </div>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed max-w-2xl">
                Active angel investor in B2B SaaS and deep tech. Strategic advisor at CGC Jhanjeri Investment Council. Portfolio: Cacheon AI, select early-stage ventures.
              </p>
            </div>

            {/* Prior Experience */}
            <div>
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold">Bragfit</h3>
                <p className="text-sm text-gray-600 text-right">Prior</p>
              </div>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed max-w-2xl">
                Led operational scaling and team building. Contributed to product-market fit and revenue scaling phases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="px-6 md:px-16 py-40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold mb-20 tracking-tight">About</h2>
          
          <div className="space-y-10 text-base md:text-lg text-gray-800 leading-relaxed font-light max-w-2xl">
            <p>
              I identify and support promising early-stage ventures through operational leadership, strategic advisory, and direct capital deployment.
            </p>
            <p>
              FoundrFlow bridges a structural gap: exceptional founders remain disconnected from institutional support. We now facilitate connections across 200+ founders and 50+ educational institutions.
            </p>
            <p>
              Current focus: identifying founders with strong execution in B2B SaaS and deep tech. Supporting institutional investors with sourcing and syndication opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="px-6 md:px-16 py-40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold mb-32 tracking-tight">Investment</h2>
          
          <div className="space-y-20 max-w-2xl">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-black">Criteria</h3>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed">Early-stage ventures (pre-seed through seed) in B2B SaaS and deep tech. Focus: founder quality, execution track record, clear problem validation.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-black">Value Addition</h3>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed">Strategic guidance on go-to-market, operations, and investor relations. Network access to VCs, corporate strategists, and operating partners.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-black">Deal Sourcing & Syndication</h3>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed">Facilitate sourcing within FoundrFlow ecosystem and broader network. Co-investment opportunities for institutional and angel investors.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-black">Founder Support</h3>
              <p className="text-base md:text-lg font-light text-gray-800 leading-relaxed">Institutional introductions, pitch guidance, strategic positioning, and technical support on term sheets and cap tables.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="px-6 md:px-16 py-40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold mb-20 tracking-tight">Expertise</h2>
          
          <div className="flex flex-wrap gap-3">
            {[
              "Startup Mentorship",
              "GTM Strategy",
              "Positioning",
              "Growth & Scale",
              "Community Building",
              "Investor Relations"
            ].map((skill) => (
              <span key={skill} className="text-sm font-light text-gray-800 px-4 py-2 border border-gray-400">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="px-6 md:px-16 py-40">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-12 md:gap-20">
            <div>
              <p className="text-5xl md:text-6xl font-bold text-black mb-4">200+</p>
              <p className="text-sm text-gray-700 font-light">Founders mentored</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold text-black mb-4">50+</p>
              <p className="text-sm text-gray-700 font-light">Institutions</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold text-black mb-4">8+</p>
              <p className="text-sm text-gray-700 font-light">Years experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-16 py-40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold mb-16 tracking-tight">Connect</h2>
          
          <p className="text-base md:text-lg text-gray-800 mb-12 leading-relaxed font-light max-w-2xl">
            I engage with founders seeking capital and investors interested in deal sourcing. Respond to substantive inquiries.
          </p>

          <div className="flex gap-12">
            <a
              href="mailto:mail@heytathagat.in"
              className="text-base font-light text-black hover:text-gray-600 transition"
            >
              mail@heytathagat.in
            </a>
            <a
              href="https://linkedin.com/in/heytathagat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-light text-black hover:text-gray-600 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-4xl mx-auto text-sm text-gray-600 font-light">
          <p>© 2025. Building & backing exceptional founders.</p>
        </div>
      </section>
    </main>
  )
}
