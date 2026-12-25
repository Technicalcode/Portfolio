import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FolderGit2,
  ArrowUpRight,
  Sparkles,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Images
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalData } from '../data';

function ProjectImageScroller({ project, syncTick, onPauseChange, onOpenLightbox }) {
  const images = project.images || [];
  const [manualOffset, setManualOffset] = useState(0);

  const total = images.length;
  if (total === 0) return null;

  const currentIndex = (((syncTick + manualOffset) % total) + total) % total;

  const handlePrev = (e) => {
    e.stopPropagation();
    setManualOffset((prev) => prev - 1);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setManualOffset((prev) => prev + 1);
  };

  const handleSelectDot = (e, targetIdx) => {
    e.stopPropagation();
    setManualOffset(targetIdx - (syncTick % total));
  };

  const displayHost = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div
      className="relative bg-slate-900 border-b border-gray-200/80 select-none"
      onMouseEnter={() => onPauseChange(true)}
      onMouseLeave={() => onPauseChange(false)}
    >
      {/* Browser Mockup Top Bar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-950/90 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
        </div>

        <span className="text-[10px] font-mono text-slate-300 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10 truncate max-w-[170px]">
          {displayHost}
        </span>

        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-300">
          <Images className="w-3 h-3" />
          {currentIndex + 1}/{total}
        </span>
      </div>

      {/* Sliding Image Viewport */}
      <div
        onClick={() => onOpenLightbox(project, currentIndex)}
        className="relative aspect-video w-full overflow-hidden cursor-pointer group/img bg-slate-950"
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, idx) => (
            <div key={idx} className="w-full h-full shrink-0 flex items-center justify-center p-1 bg-slate-950">
              <img
                src={img.src}
                alt={`${project.title} - ${img.label}`}
                loading="lazy"
                className="w-full h-full object-contain object-center rounded-sm transition-transform duration-500 group-hover/img:scale-[1.02]"
              />
            </div>
          ))}
        </div>

        {/* Zoom Hover Pill (top-right, non-intrusive) */}
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 text-[10px] font-bold text-white bg-indigo-600/90 backdrop-blur-md px-2.5 py-1 rounded-lg opacity-0 group-hover/img:opacity-100 transition-opacity shadow-sm pointer-events-none">
          <Maximize2 className="w-3 h-3" />
          Zoom
        </span>

        {/* Prev / Next Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/75 hover:bg-indigo-600 text-white border border-white/15 backdrop-blur-md opacity-0 group-hover/img:opacity-100 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/75 hover:bg-indigo-600 text-white border border-white/15 backdrop-blur-md opacity-0 group-hover/img:opacity-100 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Caption & Dot Indicators Bar (never overlaps image text) */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-950/95 border-t border-white/10">
        <span className="text-[11px] font-medium text-slate-200 truncate">
          {images[currentIndex].label}
        </span>

        {total > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View ${img.label}`}
                onClick={(e) => handleSelectDot(e, idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? 'w-4 bg-indigo-400'
                    : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [lightbox, setLightbox] = useState(null); // { project, index }
  const [syncTick, setSyncTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || lightbox) return;
    const interval = setInterval(() => {
      setSyncTick((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, lightbox]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepLightbox = useCallback((dir) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.project.images.length;
      return { ...prev, index: (prev.index + dir + total) % total };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, closeLightbox, stepLightbox]);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-gray-50/70 border-t border-b border-gray-100">
      <div className="w-full max-w-7xl 2xl:max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "150px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-4 h-4" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-950 tracking-tight">
            Selected Projects
          </h2>
          <p className="text-gray-500 mt-3 text-base sm:text-lg">
            Showcase of production-grade systems, e-commerce, and AI-powered platforms. Click any preview to explore all screens.
          </p>
          <div className="w-16 h-1.5 bg-indigo-600 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 2xl:gap-10 items-stretch">
          {personalData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "150px" }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              className="group flex flex-col justify-between bg-white rounded-2xl border border-gray-200/90 hover:border-indigo-300 shadow-xs hover:shadow-xl hover:shadow-indigo-50/80 transition-all duration-300 overflow-hidden"
            >
              <div>
                {/* Interactive Project Image Scroller */}
                <ProjectImageScroller
                  project={project}
                  syncTick={syncTick}
                  onPauseChange={setIsPaused}
                  onOpenLightbox={(proj, idx) => setLightbox({ project: proj, index: idx })}
                />

                {/* Card Header & Content */}
                <div className="p-6 sm:p-7">
                  {/* Top Badge & Number */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                      0{index + 1}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/60">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-gray-400 mt-1 mb-3">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-4 mb-5">
                    {project.description}
                  </p>

                  {/* Metric/Highlight Note */}
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50 border border-gray-100 text-xs text-gray-700 mb-5 font-medium">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="truncate">{project.metrics}</span>
                  </div>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-gray-100 text-gray-700 group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  Source Code
                </a>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 active:scale-95 transition-all shadow-xs"
                >
                  Live Demo
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Gallery Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto text-white"
            >
              <div>
                <h4 className="text-lg sm:text-xl font-bold">{lightbox.project.title}</h4>
                <p className="text-xs sm:text-sm text-indigo-300 font-medium">
                  {lightbox.project.images[lightbox.index].label} ({lightbox.index + 1} of {lightbox.project.images.length})
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={lightbox.project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Image Viewer */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
            >
              <motion.img
                key={lightbox.index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={lightbox.project.images[lightbox.index].src}
                alt={lightbox.project.images[lightbox.index].label}
                className="max-h-full max-w-full rounded-2xl shadow-2xl border border-white/15 object-contain"
              />

              {lightbox.project.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 sm:left-4 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next image"
                    className="absolute right-2 sm:right-4 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-indigo-600 text-white border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {lightbox.project.images.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2.5 overflow-x-auto py-1 max-w-5xl w-full mx-auto"
              >
                {lightbox.project.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightbox({ ...lightbox, index: idx })}
                    className={`relative shrink-0 w-20 h-12 sm:w-24 sm:h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === lightbox.index
                        ? 'border-indigo-400 scale-105 shadow-lg shadow-indigo-500/30'
                        : 'border-white/15 opacity-55 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
