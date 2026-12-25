import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data';
import profileImg from '../assets/profile.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onOpenAbout }) {
  const heroRef = useRef(null);
  const photoContainerRef = useRef(null);
  const photoCardRef = useRef(null);
  const sparkleBadgeRef = useRef(null);
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const aboutCardRef = useRef(null);

  // Typewriter effect state
  const roles = personalData.roles;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentText.length < fullText.length) {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(fullText.slice(0, currentText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, roles]);

  const nameLetters = Array.from(personalData.name);

  // Master GSAP Animation System
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Master Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Ambient Orbs entrance
      tl.fromTo(
        [orb1Ref.current, orb2Ref.current],
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 0.5, duration: 1.5, stagger: 0.2, ease: 'power2.out' },
        0
      );

      // Status Pill: Drop-down with spring overshoot
      tl.fromTo(
        '.gsap-status-pill',
        { y: -50, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(2.2)' },
        0.15
      );

      // Photo Avatar: Elastic zoom-in with slight initial tilt
      tl.fromTo(
        photoCardRef.current,
        { scale: 0.25, rotation: -12, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 1.4, ease: 'elastic.out(1, 0.75)' },
        0.3
      );

      // Sparkles badge pop & spin
      tl.fromTo(
        sparkleBadgeRef.current,
        { scale: 0, rotation: -270 },
        { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(2.5)' },
        0.75
      );

      // Name letters staggered 3D perspective flip
      tl.fromTo(
        '.gsap-name-letter',
        { opacity: 0, y: 60, rotateX: -80, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.9,
          stagger: 0.05,
          ease: 'back.out(2.2)',
        },
        0.55
      );

      // Purple dot pulse
      tl.fromTo(
        '.gsap-dot',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(3)' },
        '-=0.2'
      );

      // Typewriter line slide-up
      tl.fromTo(
        '.gsap-typewriter-line',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        0.8
      );

      // Action buttons stagger
      tl.fromTo(
        '.gsap-action-btn',
        { y: 35, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'back.out(1.8)',
        },
        0.95
      );

      // Core stack pills stagger ripple
      tl.fromTo(
        '.gsap-tech-chip',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.04,
          ease: 'back.out(2)',
        },
        1.1
      );

      // Bottom "About Aditya" teaser card reveal
      tl.fromTo(
        aboutCardRef.current,
        { y: 50, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power4.out' },
        1.2
      );

      // 2. Continuous Idle Loops
      // Continuous Photo Float
      gsap.to(photoCardRef.current, {
        y: -14,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.4,
      });

      // Continuous Sparkle Badge Rotation & Glow
      gsap.to(sparkleBadgeRef.current, {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'linear',
      });

      // Continuous Dot Glow Pulse
      gsap.to('.gsap-dot', {
        scale: 1.35,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 3. ScrollTrigger Parallax Scrub when scrolling down
      gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
        .to(photoContainerRef.current, { y: 100, scale: 0.9, opacity: 0.7, ease: 'none' }, 0)
        .to([orb1Ref.current, orb2Ref.current], { y: 140, scale: 1.25, ease: 'none' }, 0)
        .to('.gsap-name-letter', { y: 40, opacity: 0.4, stagger: 0.02, ease: 'none' }, 0)
        .to(aboutCardRef.current, { y: 30, opacity: 0.8, ease: 'none' }, 0);
    }, heroRef);

    // 4. Interactive 3D Mouse Parallax & Tilt Effect
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPct = (mouseX / rect.width - 0.5) * 2; // -1 to 1
      const yPct = (mouseY / rect.height - 0.5) * 2; // -1 to 1

      // Tilt photo avatar with smooth spring interpolation
      if (photoContainerRef.current) {
        gsap.to(photoContainerRef.current, {
          x: xPct * 20,
          y: yPct * 20,
          rotationY: xPct * 14,
          rotationX: -yPct * 14,
          duration: 0.7,
          ease: 'power2.out',
        });
      }

      // Parallax float for background ambient orbs
      if (orb1Ref.current && orb2Ref.current) {
        gsap.to(orb1Ref.current, {
          x: -xPct * 45,
          y: -yPct * 45,
          duration: 1,
          ease: 'power2.out',
        });
        gsap.to(orb2Ref.current, {
          x: xPct * 35,
          y: yPct * 35,
          duration: 1.2,
          ease: 'power2.out',
        });
      }
    };

    const handleMouseLeave = () => {
      if (photoContainerRef.current) {
        gsap.to(photoContainerRef.current, {
          x: 0,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
        });
      }
      if (orb1Ref.current && orb2Ref.current) {
        gsap.to([orb1Ref.current, orb2Ref.current], {
          x: 0,
          y: 0,
          duration: 1,
          ease: 'power2.out',
        });
      }
    };

    const heroEl = heroRef.current;
    if (heroEl) {
      heroEl.addEventListener('mousemove', handleMouseMove);
      heroEl.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      ctx.revert();
      if (heroEl) {
        heroEl.removeEventListener('mousemove', handleMouseMove);
        heroEl.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 px-4 sm:px-8 lg:px-12 xl:px-16 overflow-hidden bg-white select-none"
      style={{ perspective: 1200 }}
    >
      {/* Subtle background decoration with GSAP Parallax */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none opacity-45 overflow-hidden">
        <div
          ref={orb1Ref}
          className="w-[800px] h-[800px] rounded-full bg-indigo-50/70 blur-3xl will-change-transform"
        />
        <div
          ref={orb2Ref}
          className="absolute w-[600px] h-[600px] rounded-full bg-violet-50/60 blur-2xl -translate-y-24 translate-x-24 will-change-transform"
        />
      </div>

      <div className="w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto text-center flex flex-col items-center justify-center">
        {/* Company & Status Pill */}
        <div className="gsap-status-pill inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/80 text-indigo-700 text-xs sm:text-sm font-semibold mb-6 sm:mb-8 shadow-xs hover:scale-105 transition-transform duration-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-600"></span>
          </span>
          <span>{personalData.company}</span>
          <span className="text-indigo-300">•</span>
          <span className="text-gray-600">{personalData.title}</span>
        </div>

        {/* Circular Photo with GSAP Elastic Entrance, Float & 3D Tilt */}
        <div
          ref={photoContainerRef}
          className="relative mb-6 sm:mb-8 cursor-pointer group will-change-transform"
          onClick={onOpenAbout}
          title="Click to view About Aditya"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            ref={photoCardRef}
            className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-64 lg:h-64 rounded-full p-2 bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-400 shadow-2xl shadow-indigo-200/60 transition-shadow duration-500 group-hover:shadow-indigo-300/80"
          >
            <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 ring-4 sm:ring-6 ring-white">
              <img
                src={profileImg}
                alt={personalData.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
                loading="eager"
              />
            </div>
          </div>

          {/* Accent Sparkle Badge */}
          <div
            ref={sparkleBadgeRef}
            className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-white text-indigo-600 p-2 sm:p-2.5 rounded-full shadow-lg border border-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>

        {/* Name Letter-by-Letter 3D GSAP Reveal */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-gray-950 flex items-center justify-center mb-3 sm:mb-4"
          aria-label={personalData.name}
          style={{ perspective: 1000 }}
        >
          {nameLetters.map((char, index) => (
            <span
              key={index}
              className="gsap-name-letter inline-block will-change-transform"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
          <span className="gsap-dot text-indigo-600 ml-1 inline-block will-change-transform">
            .
          </span>
        </h1>

        {/* Typewriter Role Text with Blinking Cursor */}
        <div
          className="gsap-typewriter-line h-10 sm:h-12 md:h-14 flex items-center justify-center mb-6 sm:mb-8"
          aria-live="polite"
        >
          <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-700">
            I am a{' '}
            <span className="text-indigo-600 font-bold border-b-2 sm:border-b-3 border-indigo-200 pb-0.5">
              {currentText}
            </span>
          </span>
          <span
            className="inline-block w-0.5 sm:w-1 h-7 sm:h-9 md:h-10 bg-indigo-600 ml-1.5 animate-pulse"
            aria-hidden="true"
          />
        </div>

        {/* Action Buttons & Links with GSAP Stagger & Magnetic Hover */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mb-8 sm:mb-10">
          <a
            href="#projects"
            className="gsap-action-btn inline-flex items-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-indigo-600 text-white font-semibold text-sm sm:text-base hover:bg-indigo-700 active:scale-95 transition-all duration-300 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5"
          >
            Explore Projects
            <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>

          <a
            href="#contact"
            className="gsap-action-btn inline-flex items-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-white text-gray-800 font-semibold text-sm sm:text-base border border-gray-200 hover:border-indigo-300 hover:bg-gray-50 active:scale-95 transition-all duration-300 shadow-xs hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" />
            Get in Touch
          </a>

          <div className="flex items-center gap-2.5 pl-1 sm:pl-2">
            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              className="gsap-action-btn p-3 sm:p-3.5 rounded-full border border-gray-200 text-gray-700 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all duration-300 shadow-2xs hover:scale-110"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="gsap-action-btn p-3 sm:p-3.5 rounded-full border border-gray-200 text-gray-700 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all duration-300 shadow-2xs hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>

        {/* Core Stack Chips with GSAP Ripple Scale-in */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-gray-500 mb-8 sm:mb-10">
          <span className="font-bold text-gray-400 uppercase tracking-wider text-[11px] sm:text-xs mr-1 sm:mr-2">
            Core Stack:
          </span>
          {['JavaScript (ES6+)', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'SQL'].map((tech) => (
            <span
              key={tech}
              className="gsap-tech-chip px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-lg bg-gray-50 border border-gray-200/80 text-gray-800 font-mono text-xs sm:text-sm shadow-2xs font-medium hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/40 transition-all duration-200 cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Eye-Catching Interactive "About Aditya" Button / Teaser Card */}
        <div
          ref={aboutCardRef}
          className="w-full max-w-2xl sm:max-w-3xl lg:max-w-4xl px-2 sm:px-4 will-change-transform"
        >
          <button
            type="button"
            onClick={onOpenAbout}
            className="group w-full p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-indigo-50/90 via-white to-violet-50/90 border border-indigo-200 hover:border-indigo-400 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 flex items-center justify-between text-left cursor-pointer hover:-translate-y-1"
          >
            <div className="flex items-center gap-3.5 sm:gap-5">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden ring-2 ring-indigo-500/20 shadow-xs shrink-0">
                <img
                  src={profileImg}
                  alt={personalData.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100/90 px-2.5 py-0.5 rounded-md">
                    About Aditya
                  </span>
                  <span className="text-xs sm:text-sm text-gray-400 hidden sm:inline">• MCA Pursuing & Full Stack Dev</span>
                </div>
                <div className="text-base sm:text-lg md:text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mt-1">
                  Know More About Me, Education & Principles
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-gray-200 group-hover:bg-indigo-600 group-hover:border-indigo-600 text-gray-500 group-hover:text-white transition-all shadow-xs group-hover:translate-x-1.5 shrink-0 ml-3 duration-300">
              <ArrowRight className="w-5 h-5" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
