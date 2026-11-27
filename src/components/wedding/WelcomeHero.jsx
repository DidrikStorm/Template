import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import coupleImg from "../Untitled.jpg";

export default function WelcomeHero() {
    return (
        <section id="welcome" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[var(--color-cream)]">
            {/* Photo on the right side / background */}
            <div className="absolute inset-0 lg:inset-y-0 lg:right-0 lg:w-1/2 z-0 opacity-25 lg:opacity-100">
                <img
                    src={coupleImg}
                    alt=""
                    className="w-full h-full object-cover"
                    style={{ filter: "sepia(22%) saturate(85%) brightness(1.03)" }}
                />
                {/* Fade left edge to blend with background */}
                <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--color-cream) 0%, rgba(250,247,242,0.8) 40%, rgba(250,247,242,0.2) 100%)" }} />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
                <div className="absolute top-20 left-10 w-40 h-40 bg-[#E8C5B8]/30 rounded-full blur-3xl" />
                <div className="absolute bottom-32 right-20 w-56 h-56 bg-[#D6A87C]/20 rounded-full blur-3xl" />
                <div className="absolute top-1/3 right-10 w-32 h-32 bg-[#8A9A86]/20 rounded-full blur-2xl" />
            </div>

            <div className="container mx-auto px-6 py-20 relative z-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-center"
                >
                    {/* Decorative line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="w-24 h-px bg-gradient-to-r from-transparent via-[var(--color-champagne)] to-transparent mx-auto mb-8"
                    />

                    {/* Pre-heading */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-[var(--color-terracotta)] tracking-[0.25em] uppercase text-sm mb-6 font-medium"
                    >
                        Vi ska gifta oss
                    </motion.p>

                    {/* Main names */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="font-serif text-5xl md:text-7xl lg:text-8xl text-[var(--color-espresso)] mb-4 leading-tight"
                    >
                        Lydia
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                        className="flex items-center justify-center gap-4 my-4"
                    >
                        <div className="w-16 h-px bg-[var(--color-champagne-light)]" />
                        <Heart className="w-5 h-5 text-[var(--color-terracotta)] fill-[var(--color-terracotta)]/25" />
                        <div className="w-16 h-px bg-[var(--color-champagne-light)]" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="font-serif text-5xl md:text-7xl lg:text-8xl text-[var(--color-espresso)] mb-12"
                    >
                        Vincent
                    </motion.h1>

                    {/* Date */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="space-y-2"
                    >
                        <p className="text-[var(--color-terracotta)] tracking-[0.2em] uppercase text-lg font-medium">
                            24 April 2027
                        </p>
                        <p className="text-[var(--color-warm-body)] tracking-wide">
                            Lokal<br />
                            Gata <br/>
                            Göteborg, Sverige <br/>
                            Vart Sverige
                        </p>

                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="mt-20"
                    >
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="w-px h-12 bg-gradient-to-b from-[var(--color-champagne)] to-transparent mx-auto"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}