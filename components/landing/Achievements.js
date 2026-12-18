"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Award, TrendingUp, Users, BadgeCheck, Sparkles, Download } from 'lucide-react';
import { Sora, Inter } from 'next/font/google';
import Image from 'next/image';

const sora = Sora({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const stats = [
  { icon: Award, value: 2, suffix: '+', label: 'Projects Delivered' },
  { icon: Users, value: 98, suffix: '%', label: 'Client Satisfaction' },
  { icon: TrendingUp, value: 100, suffix: '%', label: 'On-Time Delivery' },
  { icon: BadgeCheck, value: 5, suffix: '+', label: 'Service Lines Mastered' },
];

const certificates = [
  {
    name: 'Shahnawaz Saddam Butt',
    src: '/certificate.png',
    alt: 'USAII Global AI Hackathon 2026 High School finalist certificate for Shahnawaz Saddam Butt',
  },
  {
    name: 'Wahb Amir',
    src: '/wahb-usaii-certificate.png',
    alt: 'USAII Global AI Hackathon 2026 High School finalist certificate for Wahb Amir',
  },
];

const useCountUp = (end, inView, duration = 1600) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime = null;
    let frame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * end));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, end, duration]);

  return value;
};

const StatCard = ({ stat, inView, delay }) => {
  const Icon = stat.icon;
  const count = useCountUp(stat.value, inView);

  return (
    <div
      className={`group bg-slate-800/40 border border-slate-800 hover:border-cyan-600/50 rounded-xl p-6 flex items-center gap-5 transition-all duration-700 ease-out hover:-translate-y-1 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className='w-12 h-12 shrink-0 rounded-lg bg-cyan-600/10 border border-cyan-600/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-600/20 transition-colors duration-300'>
        <Icon size={22} />
      </div>
      <div className='flex flex-col'>
        <span className={`${sora.className} text-3xl font-extrabold text-white`}>
          {count}
          {stat.suffix}
        </span>
        <span className='text-slate-400 text-sm'>{stat.label}</span>
      </div>
    </div>
  );
};

const Achievements = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id='achievements'
      ref={sectionRef}
      className={`${inter.className} relative bg-slate-900 text-white overflow-hidden py-24`}
    >
      <div className='pointer-events-none absolute -top-32 -right-32 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl' />
      <div className='pointer-events-none absolute bottom-0 -left-32 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl' />

      <div className='relative z-10 max-w-7xl mx-auto px-6 lg:px-10'>
        <div
          className={`flex flex-col items-center text-center gap-4 mb-16 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className='inline-flex items-center gap-2 border border-cyan-600/40 bg-cyan-600/10 text-cyan-400 rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase'>
            <Sparkles size={14} />
            Achievements
          </span>

          <h2 className={`${sora.className} font-extrabold tracking-tight text-3xl sm:text-4xl md:text-5xl leading-tight max-w-2xl`}>
            Numbers that <span className='text-cyan-400'>back the work.</span>
          </h2>

          <p className='text-slate-400 text-base max-w-xl leading-relaxed'>
            Our work is delivered end-to-end and backed by real client outcomes
            and recognition from the USAII Global AI Hackathon.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-14'>
          <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5'>
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} inView={inView} delay={i * 120} />
            ))}
          </div>

          <div className='grid gap-6'>
            <div className='text-center'>
              <h3 className={`${sora.className} text-xl font-bold text-white sm:text-2xl`}>
                USAII Global AI Hackathon Finalists
              </h3>
              <p className='mt-2 text-sm text-slate-400'>
                Both co-founders advanced to the High School finalist round in 2026.
              </p>
            </div>

            <div className='grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6'>
              {certificates.map((certificate, index) => (
                <article
                  key={certificate.name}
                  className={`group rounded-2xl border border-slate-800 bg-slate-800/40 p-3 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-cyan-600/50 sm:p-5 ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: `${200 + index * 120}ms` }}
                >
                  <div className='mb-3 flex flex-col items-start gap-2 sm:mb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between'>
                    <div>
                      <h3 className={`${sora.className} text-base font-bold text-white sm:text-lg`}>
                        {certificate.name}
                      </h3>
                      <p className='mt-1 text-sm text-slate-400'>
                        USAII Global AI Hackathon 2026
                      </p>
                    </div>
                    <span className='rounded-full border border-cyan-600/30 bg-cyan-600/10 px-3 py-1 text-xs font-medium text-cyan-300'>
                      High School Finalist
                    </span>
                  </div>
                  <a
                    href={certificate.src}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`View full-size certificate for ${certificate.name}`}
                    className='block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400'
                  >
                    <Image
                      src={certificate.src}
                      alt={certificate.alt}
                      width={848}
                      height={600}
                      sizes='(max-width: 767px) calc(100vw - 4.5rem), 50vw'
                      className='h-auto w-full rounded-lg border border-slate-700'
                    />
                  </a>
                  <a
                    href={certificate.src}
                    download
                    aria-label={`Download certificate for ${certificate.name}`}
                    className='mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-600 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:mt-4 sm:w-auto'
                  >
                    <Download size={16} aria-hidden='true' />
                    Download certificate
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;