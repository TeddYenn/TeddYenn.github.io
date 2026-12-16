import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Lightbulb, FileText, Image as ImageIcon, Maximize2, Github, Clock } from 'lucide-react';
import ItalicizeShiNyP from '../components/shared/ItalicizeShiNyP';
import ImageZoomOverlay from '../components/shared/ImageZoomOverlay';
import researchItems from '../data/research';

const RenderAuthors = ({ authors }) => {
    if (!authors) return null;

    const parts = authors.split(/(<u>.*?<\/u>)/g);

    return (
        <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-gray-500 dark:text-gray-400 italic">
            <span className="not-italic font-semibold text-gray-400 dark:text-gray-500 uppercase text-[10px] tracking-wider shrink-0">Authors:</span>
            <span>
                {parts.map((part, i) => {
                    if (part.startsWith('<u>') && part.endsWith('</u>')) {
                        return (
                            <u key={i} className="decoration-primary/40 underline-offset-2 font-medium text-gray-700 dark:text-gray-200">
                                {part.slice(3, -4)}
                            </u>
                        );
                    }
                    return part;
                })}
            </span>
        </div>
    );
};

const getTimelineIcon = (label) => {
    const l = label.toLowerCase();
    if (l.includes('start')) return <circle cx="12" cy="12" r="6" fill="currentColor" />;
    if (l.includes('submit')) return <path d="M12 19V5M5 12l7-7 7 7" />;
    if (l.includes('publish') || l.includes('finish')) return (
        <>
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
        </>
    );
    if (l.includes('retract')) return (
        <>
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
        </>
    );
    if (l.includes('progress')) return <path d="M12 6v6l4 2" />;
    return <circle cx="12" cy="12" r="10" />;
};

const TIMELINE_STYLES = {
    start: { bg: 'bg-blue-400', border: 'border-blue-400', from: 'from-blue-400' },
    submit: { bg: 'bg-orange-400', border: 'border-orange-400', from: 'from-orange-400' },
    publish: { bg: 'bg-emerald-400', border: 'border-emerald-400', from: 'from-emerald-400' },
    retract: { bg: 'bg-rose-400', border: 'border-rose-400', from: 'from-rose-400' },
    default: { bg: 'bg-primary', border: 'border-primary', from: 'from-primary' },
};

const getTimelineStyle = (label) => {
    const l = label.toLowerCase();
    if (l.includes('start')) return TIMELINE_STYLES.start;
    if (l.includes('submit')) return TIMELINE_STYLES.submit;
    if (l.includes('publish') || l.includes('finish')) return TIMELINE_STYLES.publish;
    if (l.includes('retract')) return TIMELINE_STYLES.retract;
    return TIMELINE_STYLES.default;
};

const TimelineContent = ({ event, isLast, idx }) => {
    const timelineStyle = getTimelineStyle(event.label);

    return (
        <div className="flex-1 relative group flex flex-col items-center min-w-[100px] md:min-w-0">
            {/* Connection Track (Desktop) */}
            {!isLast && (
                <div className="absolute top-[14px] left-1/2 w-full h-[1px] bg-gray-200 dark:bg-gray-700 hidden md:block" />
            )}

            {/* Animated Connector (Desktop) */}
            {!isLast && (
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeInOut" }}
                    className={`absolute top-[14px] left-1/2 w-full h-[1.5px] origin-left bg-gradient-to-r ${timelineStyle.from} to-transparent opacity-60 dark:opacity-80 hidden md:block`}
                />
            )}

            {/* The Node Marker */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: idx * 0.1 }}
                className="relative z-10 mb-4"
            >
                {/* Subtle outer glow */}
                <div className={`absolute inset-[-4px] rounded-full blur-[8px] opacity-0 group-hover:opacity-40 transition-opacity duration-300 ${timelineStyle.bg}`} />

                {/* Icon Container */}
                <div className={`w-8 h-8 rounded-full bg-white dark:bg-gray-800 border-2 ${timelineStyle.border} flex items-center justify-center shadow-sm relative transition-all duration-300 group-hover:scale-110 group-hover:shadow-md`}>
                    <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-gray-600 dark:text-gray-300"
                    >
                        {getTimelineIcon(event.label)}
                    </svg>
                </div>
            </motion.div>

            {/* Label & Date */}
            <div className="text-center">
                <span className="block text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.15em] mb-1.5 transition-colors group-hover:text-gray-600 dark:group-hover:text-gray-300">
                    {event.label}
                </span>
                <div className="inline-flex px-2 py-0.5 rounded-md bg-gray-50/50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700 transition-colors group-hover:border-gray-200 dark:group-hover:border-gray-600">
                    <span className="text-[10px] font-mono font-semibold text-gray-600 dark:text-gray-400">
                        {event.date}
                    </span>
                </div>
            </div>
        </div>
    );
};

const Timeline = ({ events }) => {
    if (!events || events.length === 0) return null;

    return (
        <div className="mt-1">
            <h4 className="text-sm border-b border-gray-200 dark:border-gray-700 pb-2 mb-8 font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Clock size={16} className="text-purple-500 dark:text-purple-400" />
                Roadmap
            </h4>

            {/* Center the entire structure */}
            <div className="flex justify-center w-full px-2">
                <div className="flex flex-wrap md:flex-nowrap justify-center items-start gap-y-10 md:gap-x-0 w-full max-w-3xl">
                    {events.map((event, idx) => (
                        <TimelineContent
                            key={idx}
                            event={event}
                            idx={idx}
                            isLast={idx === events.length - 1}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const ResearchCard = ({ item, expandedId, toggleExpand, onImageClick }) => {
    const isExpanded = expandedId === item.id;

    const getLinkIcon = (type) => {
        switch (type) {
            case 'paper': return <FileText size={14} />;
            case 'demo': return <ExternalLink size={14} />;
            case 'github repo': return <Github size={14} />;
            default: return <ExternalLink size={14} />;
        }
    };

    return (
        <motion.div
            className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border transition-all duration-300 relative ${isExpanded ? 'border-primary dark:border-primary-bright ring-1 ring-primary/10 dark:ring-primary-bright/10' : 'border-gray-100 dark:border-primary-bright/20 hover:border-primary/30 dark:hover:border-primary-bright/30'}`}
            initial={false}
        >

            <button
                onClick={() => toggleExpand(item.id)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left relative z-0"
            >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 flex-1">
                    <div className="flex flex-col gap-2">
                        <span className="font-bold text-xl text-gray-800 dark:text-gray-100">
                            <ItalicizeShiNyP text={item.title} />
                        </span>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                            {item.tags.map(tag => (
                                <span key={tag} className="text-xs px-2.5 py-1 bg-primary/5 dark:bg-transparent text-primary dark:text-primary-bright border border-primary/20 dark:border-primary-bright/40 rounded-full font-medium">
                                    <ItalicizeShiNyP text={tag} />
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Figure Thumbnails Preview */}
                    {item.figures && item.figures.length > 0 && (
                        <div className="flex gap-2 shrink-0 md:mr-4">
                            {item.figures.slice(0, 3).map((fig, idx) => (
                                <div key={idx} className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-md overflow-hidden border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700">
                                    <img
                                        src={fig.url}
                                        alt={`Thumbnail ${idx}`}
                                        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                                    />
                                </div>
                            ))}
                            {item.figures.length > 3 && (
                                <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-md border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-xs text-gray-400 font-medium">
                                    +{item.figures.length - 3}
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-4 text-gray-400 dark:text-gray-300 shrink-0"
                >
                    <ChevronDown size={20} />
                </motion.div>
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-6 pb-8 pt-2 border-t border-gray-100 dark:border-gray-700 bg-gray-50/30 dark:bg-gray-800/30">
                            <div className="flex flex-col gap-8">
                                {/* Summary Section */}
                                <div className="prose prose-sm dark:prose-invert max-w-none">
                                    <RenderAuthors authors={item.authors} />

                                    <h4 className="text-sm border-b border-gray-200 dark:border-gray-700 pb-2 mb-3 font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                        <FileText size={16} className="text-primary dark:text-primary-bright" />
                                        Overview
                                    </h4>
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                        <ItalicizeShiNyP text={item.summary || item.description} />
                                    </p>
                                </div>

                                {/* Key Findings Section */}
                                {item.keyFindings && item.keyFindings.length > 0 && (
                                    <div>
                                        <h4 className="text-sm border-b border-gray-200 dark:border-gray-700 pb-2 mb-3 font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                            <Lightbulb size={16} className="text-yellow-500 dark:text-yellow-400" />
                                            Key Messages
                                        </h4>
                                        <ul className="space-y-2">
                                            {item.keyFindings.map((finding, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary dark:bg-primary-bright shrink-0" />
                                                    <span className="leading-relaxed">
                                                        <ItalicizeShiNyP text={finding} />
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Figures Section */}
                                {item.figures && item.figures.length > 0 && (
                                    <div>
                                        <h4 className="text-sm border-b border-gray-200 dark:border-gray-700 pb-2 mb-4 font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                            <ImageIcon size={16} className="text-blue-500 dark:text-blue-400" />
                                            Figures
                                        </h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {item.figures.map((fig, idx) => (
                                                <div key={idx} className="group">
                                                    <button
                                                        type="button"
                                                        aria-label={`Zoom figure ${idx + 1}`}
                                                        className="block w-full aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600 cursor-zoom-in relative"
                                                        onClick={(e) => { e.stopPropagation(); onImageClick(fig.url); }}
                                                    >
                                                        <img
                                                            src={fig.url}
                                                            alt={fig.caption}
                                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                                            <Maximize2 className="text-white drop-shadow-md" size={24} />
                                                        </span>
                                                    </button>
                                                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-tight">
                                                        <span className="font-semibold text-gray-700 dark:text-gray-300">Fig {idx + 1}. </span>
                                                        <ItalicizeShiNyP text={fig.caption} />
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Resources / Links Section */}
                                {item.links && item.links.length > 0 && (
                                    <div className="pt-2">
                                        <div className="flex flex-wrap gap-3">
                                            {item.links.map((link, idx) => (
                                                <a
                                                    key={idx}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary dark:hover:border-primary-bright hover:text-primary dark:hover:text-primary-bright transition-all shadow-sm hover:shadow-md font-medium"
                                                >
                                                    {getLinkIcon(link.type)}
                                                    <ItalicizeShiNyP text={link.label} />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Timeline Section */}
                                <Timeline events={item.timeline} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Research = () => {
    const [expandedId, setExpandedId] = useState(null);
    const [zoomedImage, setZoomedImage] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <section id="research" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary dark:text-white mb-4">Research</h2>
                    {/* <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Highlights of my academic research and projects, featuring key findings and developed tools.
                    </p> */}
                </div>

                <div className="max-w-4xl mx-auto space-y-6">
                    {researchItems.map((item) => (
                        <ResearchCard
                            key={item.id}
                            item={item}
                            expandedId={expandedId}
                            toggleExpand={toggleExpand}
                            onImageClick={setZoomedImage}
                        />
                    ))}
                </div>
            </div>

            <ImageZoomOverlay
                image={zoomedImage}
                onClose={() => setZoomedImage(null)}
                alt="Zoomed Research Figure"
            />
        </section>
    );
};

export default Research;

