import { motion } from "framer-motion";
import {Gift, Heart, Home, LucideToilet, Plane, Gem} from "lucide-react";
import { Button } from "@/components/ui/button";


export default function Gifts() {
    return (
        <section id="presenter" className="py-24 md:py-32 bg-[var(--color-cream-soft)]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="text-[var(--color-terracotta)] tracking-[0.25em] uppercase text-sm mb-4 font-medium">Med kärlek</p>
                    <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-4">Presenter</h2>
                    <div className="w-20 h-px bg-[var(--color-champagne)] mx-auto" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mx-auto text-center"
                >
                    <div className="w-16 h-16 rounded-full bg-[var(--color-terracotta)]/10 flex items-center justify-center mx-auto mb-8">
                        <Gift className="w-7 h-7 text-[var(--color-terracotta)]" />
                    </div>

                    <p className="font-serif text-2xl md:text-3xl text-[var(--color-espresso)] mb-6 leading-relaxed italic">
                        Er närvaro är den finaste gåvan vi kan tänka oss.
                    </p>

                    <p className="text-[var(--color-warm-body)] leading-relaxed text-base mb-10">
                        text here
                    </p>

                    <p className="text-[var(--color-warm-body)] leading-relaxed text-base mb-10">
                        text here
                    </p>

                    <p className="text-[var(--color-warm-body)] leading-relaxed text-base mb-10">
                        text here
                    </p>

                    <div className="w-32 h-px bg-[var(--color-champagne-light)] mx-auto mb-10" />

                    <Heart className="w-6 h-6 text-[var(--color-terracotta)] mx-auto mb-4 fill-[var(--color-terracotta)]/25" />
                    <p className="text-[var(--color-warm-muted)] italic text-base">
                        Tack för att ni firar med oss!
                    </p>
                </motion.div>
            </div>
        </section>
    );
}