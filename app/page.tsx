"use client"

import { useState } from 'react'
import { Menu, X, ArrowRight, Sparkles, Layers, Zap, Target, Mail, MapPin, ChevronUp } from 'lucide-react'

export default function HomePage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileNavOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#FAFAFA' }}>
      {/* Navigation - Sticky */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#A1A1AA20' }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button 
              onClick={scrollToTop}
              className="text-xl font-semibold tracking-tight"
              style={{ color: '#09090B' }}
            >
              Studio
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: '#18181B' }}
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: '#18181B' }}
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: '#18181B' }}
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="md:hidden p-2"
              style={{ color: '#18181B' }}
              aria-label="Toggle menu"
            >
              {mobileNavOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileNavOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <div className="px-6 py-6 space-y-4 border-t" style={{ borderColor: '#A1A1AA20' }}>
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-base font-medium py-2"
              style={{ color: '#18181B' }}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="block w-full text-left text-base font-medium py-2"
              style={{ color: '#18181B' }}
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-base font-medium py-2"
              style={{ color: '#18181B' }}
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Hero - Centered */}
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20">
        <div className="max-w-3xl mx-auto text-center">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8"
            style={{ backgroundColor: '#18181B08', color: '#A1A1AA' }}
          >
            <Sparkles size={14} />
            Minimal by design
          </div>
          
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6"
            style={{ color: '#09090B' }}
          >
            Digital presence,
            <br />
            beautifully simple
          </h1>
          
          <p 
            className="text-lg lg:text-xl leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ color: '#A1A1AA' }}
          >
            We craft clean, purposeful digital experiences that communicate with clarity and confidence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2 px-8 py-4 text-sm font-medium rounded-full transition-all hover:opacity-90"
              style={{ backgroundColor: '#09090B', color: '#FFFFFF' }}
            >
              Start a project
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium rounded-full border transition-all hover:opacity-70"
              style={{ borderColor: '#A1A1AA40', color: '#18181B' }}
            >
              Learn more
            </button>
          </div>
        </div>
      </section>

      {/* About - Centered */}
      <section id="about" className="py-24 lg:py-32 px-6 lg:px-8" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p 
            className="text-xs font-medium tracking-widest uppercase mb-6"
            style={{ color: '#A1A1AA' }}
          >
            About
          </p>
          
          <h2 
            className="text-3xl lg:text-4xl font-semibold tracking-tight leading-tight mb-8"
            style={{ color: '#09090B' }}
          >
            Restraint is our greatest tool
          </h2>
          
          <p 
            className="text-lg leading-relaxed mb-8"
            style={{ color: '#A1A1AA' }}
          >
            In a world of visual noise, we believe in the power of empty space. Every element we include serves a purpose. Every decision is intentional. We design experiences that breathe, allowing your message to resonate without distraction.
          </p>
          
          <p 
            className="text-lg leading-relaxed"
            style={{ color: '#A1A1AA' }}
          >
            Our approach combines Scandinavian minimalism with modern digital craft. The result: websites and digital products that feel calm, confident, and unmistakably refined.
          </p>

          {/* Minimal geometric accent */}
          <div className="mt-16 flex items-center justify-center gap-3">
            <div className="w-12 h-px" style={{ backgroundColor: '#A1A1AA40' }} />
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#A1A1AA40' }} />
            <div className="w-12 h-px" style={{ backgroundColor: '#A1A1AA40' }} />
          </div>
        </div>
      </section>

      {/* Features - List */}
      <section id="features" className="py-24 lg:py-32 px-6 lg:px-8" style={{ backgroundColor: '#FAFAFA' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 lg:mb-20">
            <p 
              className="text-xs font-medium tracking-widest uppercase mb-6"
              style={{ color: '#A1A1AA' }}
            >
              Services
            </p>
            
            <h2 
              className="text-3xl lg:text-4xl font-semibold tracking-tight"
              style={{ color: '#09090B' }}
            >
              What we do
            </h2>
          </div>

          <div className="space-y-0">
            {/* Feature 1 */}
            <div 
              className="group py-8 lg:py-10 border-t flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8"
              style={{ borderColor: '#A1A1AA20' }}
            >
              <div className="flex items-center gap-4 lg:w-1/3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#18181B08' }}
                >
                  <Layers size={18} style={{ color: '#18181B' }} />
                </div>
                <h3 
                  className="text-lg font-medium"
                  style={{ color: '#09090B' }}
                >
                  Web Design
                </h3>
              </div>
              <p 
                className="lg:w-2/3 text-base leading-relaxed"
                style={{ color: '#A1A1AA' }}
              >
                Clean, responsive websites that prioritize user experience and visual clarity. Built with modern frameworks for optimal performance.
              </p>
            </div>

            {/* Feature 2 */}
            <div 
              className="group py-8 lg:py-10 border-t flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8"
              style={{ borderColor: '#A1A1AA20' }}
            >
              <div className="flex items-center gap-4 lg:w-1/3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#18181B08' }}
                >
                  <Target size={18} style={{ color: '#18181B' }} />
                </div>
                <h3 
                  className="text-lg font-medium"
                  style={{ color: '#09090B' }}
                >
                  Brand Identity
                </h3>
              </div>
              <p 
                className="lg:w-2/3 text-base leading-relaxed"
                style={{ color: '#A1A1AA' }}
              >
                Minimal visual identities that communicate essence over excess. Logos, typography systems, and color palettes with lasting appeal.
              </p>
            </div>

            {/* Feature 3 */}
            <div 
              className="group py-8 lg:py-10 border-t flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8"
              style={{ borderColor: '#A1A1AA20' }}
            >
              <div className="flex items-center gap-4 lg:w-1/3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#18181B08' }}
                >
                  <Zap size={18} style={{ color: '#18181B' }} />
                </div>
                <h3 
                  className="text-lg font-medium"
                  style={{ color: '#09090B' }}
                >
                  Digital Strategy
                </h3>
              </div>
              <p 
                className="lg:w-2/3 text-base leading-relaxed"
                style={{ color: '#A1A1AA' }}
              >
                Thoughtful approaches to digital presence. We help you identify what matters and remove everything that does not.
              </p>
            </div>

            {/* Feature 4 */}
            <div 
              className="group py-8 lg:py-10 border-t border-b flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8"
              style={{ borderColor: '#A1A1AA20' }}
            >
              <div className="flex items-center gap-4 lg:w-1/3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#18181B08' }}
                >
                  <Sparkles size={18} style={{ color: '#18181B' }} />
                </div>
                <h3 
                  className="text-lg font-medium"
                  style={{ color: '#09090B' }}
                >
                  Product Design
                </h3>
              </div>
              <p 
                className="lg:w-2/3 text-base leading-relaxed"
                style={{ color: '#A1A1AA' }}
              >
                User interfaces for web and mobile applications. Intuitive, accessible, and designed for humans first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Full Width */}
      <section className="py-24 lg:py-32 px-6 lg:px-8" style={{ backgroundColor: '#09090B' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="text-3xl lg:text-4xl font-semibold tracking-tight leading-tight mb-6"
            style={{ color: '#FFFFFF' }}
          >
            Ready to simplify?
          </h2>
          
          <p 
            className="text-lg leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ color: '#A1A1AA' }}
          >
            Every great project starts with a conversation. Tell us about your vision and we will explore how minimal design can amplify your message.
          </p>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="group inline-flex items-center gap-2 px-8 py-4 text-sm font-medium rounded-full transition-all hover:opacity-90"
            style={{ backgroundColor: '#FFFFFF', color: '#09090B' }}
          >
            Get in touch
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32 px-6 lg:px-8" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p 
            className="text-xs font-medium tracking-widest uppercase mb-6"
            style={{ color: '#A1A1AA' }}
          >
            Contact
          </p>
          
          <h2 
            className="text-3xl lg:text-4xl font-semibold tracking-tight leading-tight mb-6"
            style={{ color: '#09090B' }}
          >
            Start a conversation
          </h2>
          
          <p 
            className="text-lg leading-relaxed mb-12"
            style={{ color: '#A1A1AA' }}
          >
            We would love to hear about your project. Reach out and let us create something beautifully simple together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
            <a 
              href="mailto:hello@studio.com"
              className="flex items-center gap-3 text-base font-medium transition-opacity hover:opacity-70"
              style={{ color: '#18181B' }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#18181B08' }}
              >
                <Mail size={18} />
              </div>
              hello@studio.com
            </a>
            
            <div 
              className="flex items-center gap-3 text-base"
              style={{ color: '#A1A1AA' }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#18181B08' }}
              >
                <MapPin size={18} style={{ color: '#18181B' }} />
              </div>
              Available worldwide
            </div>
          </div>

          {/* Simple contact prompt */}
          <div 
            className="inline-block px-6 py-4 rounded-2xl"
            style={{ backgroundColor: '#FAFAFA' }}
          >
            <p 
              className="text-sm"
              style={{ color: '#A1A1AA' }}
            >
              Prefer email? Send us your brief and we will respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Footer - Full */}
      <footer className="py-16 lg:py-20 px-6 lg:px-8 border-t" style={{ backgroundColor: '#FAFAFA', borderColor: '#A1A1AA20' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">
            {/* Logo */}
            <button 
              onClick={scrollToTop}
              className="text-xl font-semibold tracking-tight"
              style={{ color: '#09090B' }}
            >
              Studio
            </button>

            {/* Navigation */}
            <div className="flex flex-wrap items-center gap-8">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: '#18181B' }}
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: '#18181B' }}
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: '#18181B' }}
              >
                Contact
              </button>
            </div>

            {/* Back to top */}
            <button 
              onClick={scrollToTop}
              className="hidden lg:flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: '#A1A1AA' }}
            >
              Back to top
              <ChevronUp size={16} />
            </button>
          </div>

          {/* Bottom bar */}
          <div 
            className="pt-8 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            style={{ borderColor: '#A1A1AA20' }}
          >
            <p 
              className="text-sm"
              style={{ color: '#A1A1AA' }}
            >
              © {new Date().getFullYear()} Studio. All rights reserved.
            </p>
            
            <p 
              className="text-sm"
              style={{ color: '#A1A1AA' }}
            >
              Designed with restraint.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}