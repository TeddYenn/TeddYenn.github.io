import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Fullscreen lightbox for a single image; pass null as `image` to keep it unmounted.
const ImageZoomOverlay = ({ image, onClose, alt = 'Zoomed Figure' }) => {
    useEffect(() => {
        if (!image) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [image, onClose]);

    return (
        <AnimatePresence>
            {image && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label={alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 md:p-10 cursor-zoom-out"
                    onClick={onClose}
                >
                    <motion.button
                        type="button"
                        aria-label="Close zoomed image"
                        className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                        onClick={onClose}
                    >
                        <X size={24} />
                    </motion.button>
                    <motion.img
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.9 }}
                        src={image}
                        alt={alt}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ImageZoomOverlay;
