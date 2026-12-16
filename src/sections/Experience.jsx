import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, Award, MapPin, GraduationCap, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import ItalicizeShiNyP from '../components/shared/ItalicizeShiNyP';
import ImageZoomOverlay from '../components/shared/ImageZoomOverlay';
import { getActivityTagStyle } from '../utils/activityTagStyle';
import experiences from '../data/experience';

const ActivityModal = ({ activity, onClose }) => {
    const [zoomedImage, setZoomedImage] = useState(null);

    const handleClose = useCallback(() => {
        setZoomedImage(null);
        onClose();
    }, [onClose]);

    useEffect(() => {
        if (!activity || zoomedImage) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                handleClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activity, zoomedImage, handleClose]);

    return (
        <>
            <AnimatePresence>
                {activity && (
                    <motion.div
                        key="activity-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label={activity.title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                        onClick={handleClose}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="sticky top-0 right-0 z-10 flex justify-end p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                                <button
                                    type="button"
                                    aria-label="Close activity details"
                                    onClick={handleClose}
                                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-500 dark:text-gray-400"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                    <div className="px-8 pb-8">
                        <div className="mb-6">
                            <div className="flex flex-wrap gap-2 mb-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getActivityTagStyle(activity.type)}`}>
                                    {activity.type}
                                </span>
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center gap-1">
                                    <Calendar size={12} /> {activity.year}
                                </span>
                                {activity.location && (
                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center gap-1">
                                        <MapPin size={12} /> {activity.location}
                                    </span>
                                )}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight mb-2">
                                <ItalicizeShiNyP text={activity.title} />
                            </h3>
                            {activity.category && (
                                <p className="text-primary dark:text-primary-bright font-medium">{activity.category}</p>
                            )}
                        </div>

                        <div className="prose prose-sm max-w-none text-gray-600 dark:text-gray-300 mb-6">
                            <p>
                                <ItalicizeShiNyP text={activity.details?.description || "No detailed description available."} />
                            </p>
                        </div>

                        {/* Links Section */}
                        {activity.details?.links && activity.details.links.length > 0 && (
                            <div className="flex flex-wrap gap-4 mb-8">
                                {activity.details.links.map((link, idx) => (
                                    <a
                                        key={idx}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary dark:text-primary-bright hover:underline bg-primary/5 dark:bg-primary-bright/10 px-3 py-1.5 rounded-lg transition-colors"
                                    >
                                        <ExternalLink size={14} />
                                        <ItalicizeShiNyP text={link.label} />
                                    </a>
                                ))}
                            </div>
                        )}

                        {/* Images Section */}
                        {activity.details?.images && activity.details.images.length > 0 ? (
                            <div className="space-y-4">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wide">Highlights</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {activity.details.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            aria-label={`Zoom highlight figure ${idx + 1}`}
                                            className="w-full text-left bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-100 dark:border-gray-600 p-2 overflow-hidden cursor-zoom-in"
                                            onClick={() => setZoomedImage(img)}
                                        >
                                            <span className="aspect-video bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center text-gray-400 dark:text-gray-500 overflow-hidden">
                                                {img ? (
                                                    <img src={img} alt={`Figure ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                                ) : (
                                                    <ImageIcon size={32} />
                                                )}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-200 dark:border-gray-600 text-center">
                                <ImageIcon size={24} className="mx-auto text-gray-300 mb-2" />
                                <p className="text-sm text-gray-400">No figures or images available for this activity.</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
                )}
            </AnimatePresence>

            <ImageZoomOverlay image={zoomedImage} onClose={() => setZoomedImage(null)} />
        </>
    );
};

const ActivityItem = ({ activity, onClick }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className="w-full text-left bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer group"
        >
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                        <h5 className="font-bold text-gray-800 dark:text-gray-100 text-sm md:text-base group-hover:text-primary dark:group-hover:text-primary-bright transition-colors">
                            <ItalicizeShiNyP text={activity.title} />
                        </h5>
                        <div className="flex flex-wrap gap-2">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded border-2 ${getActivityTagStyle(activity.type)}`}>
                                {activity.type}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center bg-gray-50 dark:bg-gray-700 px-2 py-0.5 rounded border border-gray-100 dark:border-gray-600">
                                <Calendar size={10} className="mr-1" /> {activity.year}
                            </span>
                        </div>
                    </div>
                </div>
                <ExternalLink size={16} className="text-gray-300 dark:text-gray-600 group-hover:text-primary dark:group-hover:text-primary-bright transition-colors" />
            </div>
        </button>
    );
};

const ExperienceCard = ({ item, idx, expandedId, toggleExpand, onActivityClick }) => {
    const isExpanded = expandedId === item.id;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative"
        >
            {/* Timeline Dot */}
            <span className={`absolute -left-[41px] md:-left-[49px] top-6 w-5 h-5 rounded-full border-4 border-white dark:border-gray-900 ${item.type === 'work' ? 'bg-primary' : 'bg-secondary'} dark:bg-primary-bright`}></span>

            {/* Card */}
            <div
                className={`bg-white dark:bg-gray-800 rounded-xl border transition-all duration-300 overflow-hidden relative ${isExpanded ? 'border-primary dark:border-primary-bright shadow-md' : 'border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm'}`}
            >

                {/* Header (Always Visible) */}
                <button
                    onClick={() => toggleExpand(item.id)}
                    className="w-full px-6 py-6 flex flex-col md:flex-row gap-4 text-left relative z-0"
                >
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary/80 dark:text-primary-bright tracking-wide uppercase bg-primary/5 dark:bg-transparent border border-transparent dark:border-primary-bright/50 px-3 py-1 rounded-full">
                                <Calendar size={14} />
                                {item.period}
                            </span>
                            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                {item.type === 'education' ? <GraduationCap size={14} /> : <Briefcase size={14} />}
                                {item.type}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                            <ItalicizeShiNyP text={item.role} />
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-secondary dark:text-gray-400 font-medium mb-2">
                            <span>{item.institution}</span>
                            <span className="text-gray-500 dark:text-gray-500 text-sm flex items-center gap-1">
                                <MapPin size={12} /> {item.location}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center justify-center md:justify-end">
                        <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="p-2 rounded-full bg-gray-50 dark:bg-gray-700 text-gray-400 group-hover:text-primary dark:group-hover:text-primary-bright"
                        >
                            <ChevronDown size={20} />
                        </motion.div>
                    </div>
                </button>

                {/* Expanded Content */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="px-6 pb-8 border-t border-gray-50 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                                <div className="pt-6 space-y-8">

                                    {/* Overview & Achievements */}
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wide mb-3 border-b border-gray-200 dark:border-gray-700 pb-2">Overview</h4>
                                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                                            <ItalicizeShiNyP text={item.details.longDescription} />
                                        </p>
                                        {item.details.achievements.length > 0 && (
                                            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                                                {item.details.achievements.map((achievement, i) => (
                                                    <li key={i} className="pl-2">
                                                        <ItalicizeShiNyP text={achievement} />
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    {/* Activities (Awards & Conferences) */}
                                    {item.details.activities && item.details.activities.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wide mb-4 flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
                                                <Award size={18} className="text-secondary dark:text-gray-400" />
                                                Activities
                                            </h4>
                                            <div className="grid gap-4">
                                                {item.details.activities.map((activity) => (
                                                    <ActivityItem
                                                        key={activity.id}
                                                        activity={activity}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            onActivityClick(activity);
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const Experience = () => {
    const [expandedId, setExpandedId] = useState(null);
    const [selectedActivity, setSelectedActivity] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-primary dark:text-white mb-4">Academic Timeline</h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        A timeline of my academic journey, education, and key achievements.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative border-l-2 border-gray-200 dark:border-gray-700 ml-3 md:ml-6 space-y-8 pl-8 md:pl-10 py-2">
                        {experiences.map((item, idx) => (
                            <ExperienceCard
                                key={item.id}
                                item={item}
                                idx={idx}
                                expandedId={expandedId}
                                toggleExpand={toggleExpand}
                                onActivityClick={setSelectedActivity}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            <ActivityModal
                activity={selectedActivity}
                onClose={() => setSelectedActivity(null)}
            />
        </section>
    );
};

export default Experience;
