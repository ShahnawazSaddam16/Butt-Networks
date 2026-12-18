'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Inter } from 'next/font/google'
import Image from 'next/image'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap' })

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className={`${inter.className} min-h-screen bg-slate-900 text-white py-20 overflow-hidden`}>
      <div className="max-w-6xl mx-auto px-6 mt-10">
        <Reveal className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">
            About <span className="text-cyan-400">Butt Networks</span>
          </h1>
          <p className="mt-4 text-gray-300 max-w-3xl mx-auto">
            We design and build scalable web and mobile products that empower businesses and users. Our team focuses on performance, accessibility, and clear UX.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal delay={100} className="lg:col-span-2">
            <div className="h-full bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-colors duration-300">
              <h2 className="text-2xl font-semibold text-cyan-400">Mission & Values</h2>
              <p className="mt-4 text-gray-300 leading-relaxed">
                We aim to deliver production-ready software that solves real problems. Our values are quality, transparency, and continuous learning. We partner closely with customers to accelerate product-market fit and ship reliable systems.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="text-center group">
                  <div className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">2+</div>
                  <div className="text-sm text-gray-400">Projects Deliverd</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">2+</div>
                  <div className="text-sm text-gray-400">Clients</div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">1.5+ yrs</div>
                  <div className="text-sm text-gray-400">Combined Experience</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="h-full bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl"></div>
                <Image
                  src="/shahnawaz.jpeg"
                  alt="CEO Shahnawaz Saddam Butt"
                  width={180}
                  height={180}
                  className="relative rounded-full object-cover ring-2 ring-cyan-400/40"
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold">Shahnawaz Saddam Butt</h3>
              <p className="text-sm text-cyan-400">Founder & Chief Executive Officer</p>
              <p className="mt-3 text-gray-300 text-sm">Leads strategy and product vision, focusing on growth and technical excellence.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
                <a
                  href="https://shahnawaz.buttnetworks.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  Portfolio
                </a>
                <a
                  href="https://github.com/ShahnawazSaddam16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="h-full bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
              <div className="relative h-[180px] w-[180px]">
                <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl"></div>
                <Image
                  src="/wahb-amir.png"
                  alt="Wahb Amir, co-founder of Butt Networks"
                  width={180}
                  height={180}
                  className="relative rounded-full object-cover ring-2 ring-cyan-400/40"
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold">Wahb Amir</h3>
              <p className="text-sm text-cyan-400">Co-Founder</p>
              <p className="mt-3 text-gray-300 text-sm">
                Full-stack and AI engineer building production-ready web applications and intelligent systems. His work spans Next.js, TypeScript, Python, PostgreSQL, and PyTorch. His projects earned 3rd place at Hack for Humanity 2026 and the Technical Award at Hackonomics 2026.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
                <a
                  href="https://wahb.buttnetworks.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  Portfolio
                </a>
                <a
                  href="https://github.com/wahb-amir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30"
          >
            Get in Touch
          </a>
        </Reveal>
      </div>
    </section>
  )
}