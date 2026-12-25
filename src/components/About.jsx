import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Award,
  Terminal,
  Building2,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { personalData } from '../data';
import profileImg from '../assets/profile.jpg';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function About({ onNavigate }) {
  const shouldReduceMotion = useReducedMotion();

  const handleBackToHome = () => {
    if (onNavigate) {
      onNavigate('home', 'home');
    }
  };

  const handleNavigateTo = (section) => {
    if (onNavigate) {
      onNavigate('home', section);
    }
  };

  return (
    <section id="about-page" className="min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-white">
      <div className="w-full max-w-7xl 2xl:max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Navigation Bar / Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-gray-100"
        >
          <button
            onClick={handleBackToHome}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gray-100 hover:bg-indigo-50 text-gray-700 hover:text-indigo-600 text-xs sm:text-sm font-bold transition-all cursor-pointer group shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/80 text-indigo-700 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>About {personalData.name}</span>
          </div>
        </motion.div>

        {/* Side-by-Side Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Side Image & Profile Snapshot */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-start w-full"
          >
            {/* Portrait Image Frame */}
            <div className="relative w-full max-w-md mx-auto group">
              <div className="relative rounded-3xl overflow-hidden p-2.5 bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-400 shadow-2xl shadow-indigo-100">
                <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-4/5">
                  <img
                    src={profileImg}
                    alt={personalData.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Badge: MCA */}
              <div className="absolute -bottom-3 left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-2.5">
                <span className="p-1.5 rounded-xl bg-indigo-50 text-indigo-600">
                  <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <div className="text-xs leading-tight">
                  <div className="font-bold text-gray-900">MCA Student</div>
                  <div className="text-gray-500 text-[11px]">SRHU Dehradun</div>
                </div>
              </div>

              {/* Floating Badge: Cloud Score */}
              <div className="absolute top-4 -right-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-2.5">
                <span className="p-1.5 rounded-xl bg-emerald-50 text-emerald-600">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <div className="text-xs leading-tight">
                  <div className="font-bold text-gray-900">92% Score</div>
                  <div className="text-gray-500 text-[11px]">Cloud Certified</div>
                </div>
              </div>
            </div>

            {/* Quick Profile Snapshot Card */}
            <div className="w-full max-w-md mx-auto mt-8 bg-gray-50/80 rounded-3xl p-6 border border-gray-200/80 space-y-4">
              <div className="pb-3 border-b border-gray-200/70">
                <h3 className="text-xl font-bold text-gray-950">{personalData.name}</h3>
                <p className="text-sm font-semibold text-indigo-600">{personalData.title}</p>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{personalData.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>{personalData.location}</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                  <a href={`mailto:${personalData.email}`} className="hover:text-indigo-600 truncate">
                    {personalData.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                  <a href={`tel:${personalData.phone}`} className="hover:text-indigo-600">
                    {personalData.phone}
                  </a>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-3 border-t border-gray-200/70 flex items-center gap-2">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-800 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-gray-200 text-xs font-semibold text-gray-800 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full About Story & Details */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Story & Philosophy Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-xs space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Engineering Perspective</span>
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight">
                  Crafting Software with Purpose & Scale
                </h1>
                <p className="text-sm sm:text-base font-semibold text-indigo-600">
                  {personalData.about.heading}
                </p>
              </div>

              <div className="space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                <p>{personalData.about.paragraph1}</p>
                <p>{personalData.about.paragraph2}</p>
              </div>

              {/* Core Strengths */}
              <div className="pt-3 border-t border-gray-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3.5">
                  Core Engineering Strengths
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'End-to-End MERN Stack Development',
                    'RESTful API Architecture & Integration',
                    'Responsive & Accessible UI (HTML5/CSS3)',
                    'Clean, Scalable & Maintainable Code'
                  ].map((strength, index) => (
                    <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {personalData.about.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/80 shadow-2xs hover:border-indigo-200 hover:shadow-xs transition-all text-center"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-indigo-600">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-gray-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Education & Credential Summary */}
            <div className="bg-gradient-to-br from-indigo-600 via-indigo-600 to-indigo-700 text-white p-6 sm:p-7 rounded-3xl shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">
                    Academic & Technical Foundation
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mt-1">
                    MCA Candidate & Certified Cloud Analyst
                  </h3>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-xs">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-indigo-500/50 text-xs text-indigo-100">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white text-sm">Swami Rama Himalayan University</div>
                  <div className="text-indigo-200 mt-0.5">Master of Computer Applications (MCA)</div>
                  <div className="text-emerald-300 font-semibold mt-1">Currently Pursuing</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white text-sm">Cloud Computing – Jr. Analyst</div>
                  <div className="text-indigo-200 mt-0.5">TSSC | NCVET, NSQF Level 4</div>
                  <div className="text-emerald-300 font-semibold mt-1">Score: 92% (Feb 2026)</div>
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => handleNavigateTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 text-white font-medium text-xs sm:text-sm hover:bg-indigo-700 active:scale-95 transition-all shadow-md shadow-indigo-100 cursor-pointer"
              >
                <span>View Selected Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleNavigateTo('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-800 font-medium text-xs sm:text-sm border border-gray-200 hover:border-indigo-300 hover:bg-gray-50 active:scale-95 transition-all shadow-2xs cursor-pointer"
              >
                <Mail className="w-4 h-4 text-indigo-600" />
                <span>Get In Touch</span>
              </button>

              <button
                onClick={handleBackToHome}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full text-gray-600 hover:text-indigo-600 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ml-auto"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
