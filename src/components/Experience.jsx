import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  CheckCircle2,
  Building2,
  Sparkles,
  Trophy,
  Code2,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { personalData } from '../data';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'dev', 'education'

  // Animate cards on initial scroll and when filter changes
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Reveal
      gsap.fromTo(
        '.exp-header-elem',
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

      // 2. Animate experience and education cards
      gsap.fromTo(
        '.exp-card-item',
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: cardsContainerRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  // Handle Tab Switch Animation
  const handleTabChange = (filter) => {
    if (filter === activeFilter) return;

    if (cardsContainerRef.current) {
      gsap.to('.exp-card-item', {
        opacity: 0,
        y: -15,
        duration: 0.25,
        stagger: 0.04,
        ease: 'power2.in',
        onComplete: () => {
          setActiveFilter(filter);
        },
      });
    } else {
      setActiveFilter(filter);
    }
  };

  // Filter experiences based on active tab
  const getFilteredItems = () => {
    if (activeFilter === 'dev') {
      return personalData.experience.filter(
        (exp) => exp.id === 'vedtrust' || exp.id === 'buzzwork' || exp.id === 'uptoskill'
      );
    }
    return personalData.experience;
  };

  const filteredExperiences = getFilteredItems();
  const showExperience = activeFilter === 'all' || activeFilter === 'dev';
  const showEducation = activeFilter === 'all' || activeFilter === 'education';

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-gray-50/70 border-t border-b border-gray-100 relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center opacity-40">
        <div className="w-[800px] h-[800px] rounded-full bg-indigo-50/80 blur-3xl" />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-violet-50/60 blur-2xl -translate-y-20 translate-x-28" />
      </div>

      <div className="w-full max-w-5xl 2xl:max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="exp-header-elem inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Briefcase className="w-4 h-4 text-indigo-600" />
            <span>Career Milestones & Foundation</span>
          </div>

          <h2 className="exp-header-elem text-4xl sm:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-tight">
            Work Experience & <span className="text-indigo-600">Education</span>
          </h2>

          <p className="exp-header-elem text-gray-600 mt-4 text-lg sm:text-xl md:text-2xl leading-relaxed">
            Hands-on software development, systems architecture, sales leadership, and academic qualification.
          </p>

          <div className="exp-header-elem w-20 h-1.5 bg-indigo-600 rounded-full mx-auto mt-6 mb-8" />

          {/* Interactive Filter Pill Tabs */}
          <div className="exp-header-elem inline-flex p-1.5 sm:p-2 rounded-2xl bg-white border border-gray-200/90 shadow-sm gap-2">
            {[
              { id: 'all', label: 'All Journey', count: 9 },
              { id: 'dev', label: 'Full-Stack & Web Dev', count: 3 },
              { id: 'education', label: 'Education & Certifications', count: 4 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-base font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  activeFilter === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-102'
                    : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    activeFilter === tab.id
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Master Cards Container */}
        <div ref={cardsContainerRef} className="space-y-8 sm:space-y-10">
          {/* Work Experience Section */}
          {showExperience && (
            <div className="space-y-6 sm:space-y-8">
              {activeFilter === 'all' && (
                <div className="flex items-center gap-3 pt-2 pb-1">
                  <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-xs">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950">
                      Work Experience
                    </h3>
                    <p className="text-sm sm:text-base text-gray-500 font-medium">
                      Production software engineering, team collaboration, and client engagement
                    </p>
                  </div>
                </div>
              )}

              {filteredExperiences.map((exp, index) => (
                <div
                  key={exp.id || index}
                  className="exp-card-item group p-7 sm:p-9 lg:p-10 rounded-3xl bg-white border-2 border-gray-200/90 hover:border-indigo-400 shadow-md hover:shadow-2xl hover:shadow-indigo-100/70 transition-all duration-400"
                >
                  {/* Top Bar: Title, Company, Location, Date */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-2xl sm:text-3xl font-black text-gray-950 group-hover:text-indigo-600 transition-colors">
                          {exp.role}
                        </h4>
                        <span className="px-3 py-1 text-xs sm:text-sm font-extrabold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base text-gray-700 mt-2 font-medium">
                        <span className="flex items-center gap-1.5 font-bold text-gray-900">
                          <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" />
                          {exp.company}
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="flex items-center gap-1.5 text-gray-600">
                          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Period Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/80 border border-indigo-100 text-indigo-700 font-bold text-sm sm:text-base shrink-0 self-start md:self-auto">
                      <Calendar className="w-4 h-4 text-indigo-600" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Highlights with Large Readable Text */}
                  <div className="mt-5 sm:mt-6 space-y-3">
                    {exp.highlights.map((highlight, hIndex) => (
                      <div key={hIndex} className="flex items-start gap-3.5">
                        <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Chips */}
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-2.5 mt-6 pt-5 border-t border-gray-100 items-center">
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-400 mr-1">
                        Stack & Skills:
                      </span>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xl bg-gray-100 text-gray-800 border border-gray-200/80 group-hover:border-indigo-200 group-hover:bg-indigo-50/50 group-hover:text-indigo-800 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Education & Credentials Section */}
          {showEducation && (
            <div className="space-y-6 sm:space-y-8 pt-4">
              <div className="flex items-center gap-3 pt-2 pb-1">
                <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-xs">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950">
                    Education & Certifications
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 font-medium">
                    Formal university degree & government certified cloud qualification
                  </p>
                </div>
              </div>

              {/* MCA Degree Card */}
              <div className="exp-card-item p-7 sm:p-9 lg:p-10 rounded-3xl bg-white border-2 border-gray-200/90 hover:border-indigo-400 shadow-md hover:shadow-2xl hover:shadow-indigo-100/70 transition-all duration-400">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-indigo-50 text-indigo-600">
                      <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                    <div>
                      <h4 className="text-2xl sm:text-3xl font-black text-gray-950">
                        Master of Computer Applications (MCA)
                      </h4>
                      <p className="text-base sm:text-lg font-bold text-indigo-600 mt-0.5">
                        Swami Rama Himalayan University, Dehradun
                      </p>
                    </div>
                  </div>

                  <span className="px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 border-2 border-emerald-200 text-sm sm:text-base font-extrabold w-fit">
                    Currently Pursuing
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
                    Advanced university curriculum covering Object-Oriented Analysis & Design, Distributed Systems, Software Engineering Methodologies, and Database Architecture.
                  </p>
                </div>
              </div>

              {/* Cloud Computing Analyst Certification Card */}
              <div className="exp-card-item p-7 sm:p-9 lg:p-10 rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 text-amber-400 backdrop-blur-md">
                      <Award className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-indigo-300">
                        Industry Qualification
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                        Cloud Computing – Jr. Analyst
                      </h4>
                      <p className="text-sm sm:text-base text-indigo-200 mt-1 font-semibold">
                        Telecom Sector Skill Council (TSSC) | NCVET, NSQF Level 4
                      </p>
                    </div>
                  </div>

                  <span className="px-4 py-2 rounded-full bg-emerald-400/20 text-emerald-300 border-2 border-emerald-400/40 text-sm sm:text-base font-extrabold w-fit shadow-xs">
                    Score: 92% (Feb 2026)
                  </span>
                </div>

                <p className="text-base sm:text-lg text-indigo-100 font-medium leading-relaxed">
                  Rigorous certified qualification covering Cloud Virtualization, Cloud Security & Compliance, RESTful API Integration, and Distributed Production Deployments.
                </p>

                <a
                  href={personalData.education.find((item) => item.id === 'cloud-cert')?.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold active:scale-95 transition-all shadow-md w-fit"
                >
                  <span>View Certificate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Additional Certifications Grid (React JS & UptoSkills) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {personalData.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="exp-card-item group p-6 sm:p-8 rounded-3xl bg-white border-2 border-gray-200/90 hover:border-indigo-400 shadow-md hover:shadow-xl hover:shadow-indigo-100/70 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-gray-100">
                        <div className="flex items-center gap-3.5">
                          <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
                            <Award className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xl sm:text-2xl font-black text-gray-950 group-hover:text-indigo-600 transition-colors">
                              {cert.title}
                            </h4>
                            <p className="text-sm sm:text-base font-bold text-indigo-600">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>

                        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold shrink-0">
                          {cert.period}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed mb-6">
                        {cert.description}
                      </p>
                    </div>

                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-xs w-fit"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>

              {/* Milestones & Leadership Banner */}
              <div className="exp-card-item p-6 sm:p-8 rounded-3xl bg-amber-50/70 border-2 border-amber-200/80">
                <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-amber-800 mb-4">
                  <Trophy className="w-5 h-5 text-amber-600" />
                  <span>Key Professional Milestones</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm sm:text-base text-gray-800 font-bold">
                  <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60 flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-amber-500 shrink-0" />
                    <span>Top Best Seller (2 Months) at Egram</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60 flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-indigo-600 shrink-0" />
                    <span>Mentored 50+ Developers in C, C++ & Web</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60 flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-emerald-600 shrink-0" />
                    <span>Live Production Trust App at VedTrust</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
