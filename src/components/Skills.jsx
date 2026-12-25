import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Layers,
  Server,
  Cloud,
  Sparkles,
  Cpu,
  CheckCircle2,
  Terminal,
  Database
} from 'lucide-react';
import { personalData } from '../data';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Domains', icon: Cpu },
    { id: 'Languages', label: 'Languages', icon: Code2 },
    { id: 'Frontend Development', label: 'Frontend', icon: Layers },
    { id: 'Backend & Database', label: 'Backend & DB', icon: Server },
    { id: 'Tools & Cloud', label: 'Tools & Cloud', icon: Cloud },
    { id: 'Soft Skills', label: 'Soft Skills', icon: Sparkles },
  ];

  const getCategoryMeta = (category) => {
    switch (category) {
      case 'Languages':
        return {
          icon: Code2,
          color: 'text-blue-600',
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          accent: 'bg-blue-600',
          desc: 'Core programming & scripting foundations',
        };
      case 'Frontend Development':
        return {
          icon: Layers,
          color: 'text-violet-600',
          bg: 'bg-violet-50',
          border: 'border-violet-200',
          accent: 'bg-violet-600',
          desc: 'Modern responsive & stateful UI systems',
        };
      case 'Backend & Database':
        return {
          icon: Server,
          color: 'text-indigo-600',
          bg: 'bg-indigo-50',
          border: 'border-indigo-200',
          accent: 'bg-indigo-600',
          desc: 'Scalable REST APIs & database modeling',
        };
      case 'Tools & Cloud':
        return {
          icon: Cloud,
          color: 'text-emerald-600',
          bg: 'bg-emerald-50',
          border: 'border-emerald-200',
          accent: 'bg-emerald-600',
          desc: 'Git versioning & cloud infrastructure',
        };
      case 'Soft Skills':
        return {
          icon: Sparkles,
          color: 'text-amber-600',
          bg: 'bg-amber-50',
          border: 'border-amber-200',
          accent: 'bg-amber-600',
          desc: 'Team mentoring & problem solving',
        };
      default:
        return {
          icon: Cpu,
          color: 'text-indigo-600',
          bg: 'bg-indigo-50',
          border: 'border-indigo-200',
          accent: 'bg-indigo-600',
          desc: 'Technical capabilities & engineering stack',
        };
    }
  };

  // GSAP ScrollTrigger Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Reveal
      gsap.fromTo(
        '.skills-header-anim',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      // 2. Animate Cards Stagger
      gsap.fromTo(
        '.skill-domain-card',
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleFilterChange = (id) => {
    if (id === activeCategory) return;
    if (gridRef.current) {
      gsap.to('.skill-domain-card', {
        opacity: 0,
        scale: 0.97,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          setActiveCategory(id);
        },
      });
    } else {
      setActiveCategory(id);
    }
  };

  const filteredCategories =
    activeCategory === 'all'
      ? personalData.skills
      : personalData.skills.filter((cat) => cat.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-white relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center opacity-40">
        <div className="w-[700px] h-[700px] rounded-full bg-indigo-50/70 blur-3xl" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-50/60 blur-2xl -translate-y-24 translate-x-24" />
      </div>

      <div className="w-full max-w-7xl 2xl:max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="skills-header-anim inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Cpu className="w-4 h-4 text-indigo-600" />
            <span>Technical Capabilities</span>
          </div>

          <h2 className="skills-header-anim text-4xl sm:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-tight">
            Technical & Soft <span className="text-indigo-600">Skills</span>
          </h2>

          <p className="skills-header-anim text-gray-600 mt-4 text-lg sm:text-xl leading-relaxed">
            Core programming languages, MERN stack technologies, database systems, and cloud competency.
          </p>

          <div className="skills-header-anim w-20 h-1.5 bg-indigo-600 rounded-full mx-auto mt-6 mb-8" />

          {/* Interactive Category Filter Pills */}
          <div className="skills-header-anim flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-gray-50 border border-gray-200/80 max-w-fit mx-auto">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleFilterChange(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-102'
                      : 'text-gray-600 hover:text-gray-950 hover:bg-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured High-Impact Skills Grid (No Duplicate Clutter) */}
        <div
          ref={gridRef}
          className={`grid gap-6 sm:gap-7 items-stretch ${
            filteredCategories.length === 1
              ? 'max-w-2xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredCategories.map((group) => {
            const meta = getCategoryMeta(group.category);
            const Icon = meta.icon;

            return (
              <div
                key={group.category}
                className="skill-domain-card group p-6 sm:p-7 rounded-3xl bg-white border-2 border-gray-200/90 hover:border-indigo-400 shadow-sm hover:shadow-xl hover:shadow-indigo-50/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-gray-100">
                    <div className="flex items-center gap-3.5">
                      <div className={`p-3 rounded-2xl ${meta.bg} ${meta.color} group-hover:scale-108 transition-transform duration-300`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-gray-950 group-hover:text-indigo-600 transition-colors">
                          {group.category}
                        </h3>
                        <p className="text-xs text-gray-500 font-medium">
                          {meta.desc}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                      {group.items.length} Skills
                    </span>
                  </div>

                  {/* Skills List with Large Readable Badges */}
                  <div className="space-y-2.5">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between p-3 rounded-xl bg-gray-50/80 hover:bg-indigo-50/60 border border-gray-200/70 hover:border-indigo-300 transition-all duration-200"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-2 h-2 rounded-full ${meta.accent}`} />
                          <span className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-gray-950">
                            {skill.name}
                          </span>
                        </div>

                        <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-indigo-700 shadow-2xs">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
