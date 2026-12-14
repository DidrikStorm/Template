import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function EnvelopeIntro({ onOpen }) {
    const [isOpening, setIsOpening] = useState(false);

    const handleOpen = () => {
        setIsOpening(true);
        setTimeout(() => {
            onOpen();
        }, 1500);
    };

    // Heart particles
    const hearts = Array.from({ length: 45 });

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[var(--color-cream)]"
            >
                {/* ❤️ Heart burst animation */}
                {isOpening && (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[60]">
                        {hearts.map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{
                                    opacity: 0,
                                    scale: 0.5,
                                    x: 0,
                                    y: 0
                                }}
                                animate={{
                                    opacity: [1, 1, 0],
                                    scale: [1, 1.4, 1],
                                    x: (Math.random() - 0.5) * 1000,
                                    y: -300 - Math.random() * 400
                                }}
                                transition={{
                                    duration: 3,
                                    ease: "easeOut",
                                    delay: Math.random() * 0.2
                                }}
                                className="absolute left-1/2 top-1/2 text-rose-500"
                            >
                                <Heart fill="currentColor" className="w-8 h-8 text-rose-400" />
                            </motion.div>
                        ))}
                    </div>
                )}

                <div className="relative flex flex-col items-center px-6">
                    {/* Text above envelope */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="text-center mb-10 md:mb-14"
                    >
                        <p className="text-[var(--color-warm-muted)] text-xs md:text-sm mb-4 font-medium">
                            Varmt välkomna till
                        </p>
                        <h1 className="font-serif text-3xl md:text-5xl text-[var(--color-espresso)]">
                            Lydia och Vincents bröllop
                        </h1>
                    </motion.div>

                    {/* Envelope */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                        className="relative cursor-pointer"
                        onClick={handleOpen}
                    >
                        {/* Envelope body */}
                        <motion.div
                            animate={isOpening ? { y: 50, opacity: 0 } : { y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative z-10"
                        >
                            <div
                                className="w-72 h-48 md:w-96 md:h-64 rounded-lg shadow-xl relative border border-[var(--color-champagne-light)]"
                                style={{
                                    background: "linear-gradient(145deg, var(--color-champagne) 0%, var(--color-warm-muted) 50%, var(--color-champagne-light) 100%)"
                                }}
                            >
                                {/* Envelope flap */}
                                <motion.div
                                    initial={{ rotateX: 0 }}
                                    animate={isOpening ? { rotateX: -180 } : { rotateX: 0 }}
                                    transition={{ duration: 0.6, ease: "easeInOut" }}
                                    style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
                                    className="absolute top-0 left-0 right-0 z-20"
                                >
                                    <div
                                        className="w-72 md:w-96 h-28 md:h-36"
                                        style={{
                                            background: "linear-gradient(145deg, var(--color-warm-muted) 0%, var(--color-champagne-light) 100%)",
                                            clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                                            backfaceVisibility: "hidden"
                                        }}
                                    />
                                </motion.div>

                                {/* Wax seal */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg flex items-center justify-center bg-[var(--color-terracotta)]">
                                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/40 flex items-center justify-center text-white font-serif text-xs">
                                            L & V
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Click to open text */}
                    {!isOpening && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 0.5 }}
                            className="mt-10 md:mt-14 text-[var(--color-warm-muted)] text-xs font-medium"
                        >
                            Tryck för att öppna
                        </motion.p>
                    )}

                    {/* White fade */}
                    {isOpening && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.7 }}
                            className="fixed inset-0 bg-white z-50"
                        />
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
