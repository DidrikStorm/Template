import { motion } from "framer-motion";
import {Car, Plus, Heart, LucideMartini, LucideUtensils, MicVocal, Plane} from "lucide-react";
import coupleImg from "../Untitled.jpg";

export default function Extra() {
    return (
        <section id="extra" className="py-24 md:py-32 bg-[var(--color-cream)]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="text-[var(--color-terracotta)] tracking-[0.25em] uppercase text-sm mb-4 font-medium">Extra information</p>
                    <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-4">Bra att veta</h2>
                    <div className="w-20 h-px bg-[var(--color-champagne)] mx-auto" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid md:grid-cols-2 gap-6 mb-12"
                >
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-[var(--color-rose-tint)] rounded-2xl p-8 text-center border border-[var(--color-border)] shadow-sm"
                    >
                        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm border border-[var(--color-border)]">
                            <MicVocal className="w-6 h-6 text-[var(--color-terracotta)]" />
                        </div>
                        <h3 className="font-serif text-xl text-[var(--color-espresso)] mb-3">Toastmasters</h3>
                        <p className="text-[var(--color-warm-body)] text-sm leading-relaxed mb-4">text here</p>
                        <p className="text-[var(--color-warm-muted)] text-xs">text here</p>
                        <img
                            src={coupleImg}
                            alt="Lydia och Vincent"
                            className="w-full rounded-lg mt-8 mb-4 object-cover"
                        />
                    </motion.div>

                    {/* Gift options */}
                    <div className="grid sm:grid-cols-2 gap-6 mb-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-[var(--color-rose-tint)] rounded-2xl p-8 text-center border border-[var(--color-border)] shadow-sm"
                        >
                            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm border border-[var(--color-border)]">
                                <LucideMartini className="w-6 h-6 text-[var(--color-terracotta)]" />
                            </div>
                            <h3 className="font-serif text-xl text-[var(--color-espresso)] mb-3">Alkohol</h3>
                            <p className="text-[var(--color-warm-body)] text-sm leading-relaxed mb-4">text here</p>
                            <p className="text-[var(--color-warm-muted)] text-xs">text here</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="bg-[var(--color-rose-tint)] rounded-2xl p-8 text-center border border-[var(--color-border)] shadow-sm"
                        >
                            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm border border-[var(--color-border)]">
                                <Car className="w-6 h-6 text-[var(--color-terracotta)]" />
                            </div>
                            <h3 className="font-serif text-xl text-[var(--color-espresso)] mb-3">Parkering</h3>
                            <p className="text-[var(--color-warm-body)] text-sm leading-relaxed mb-4">text here</p>
                            <p className="text-[var(--color-warm-muted)] text-xs">text here</p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="bg-[var(--color-rose-tint)] rounded-2xl p-8 text-center border border-[var(--color-border)] shadow-sm col-span-full"
                        >
                            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-4 shadow-sm border border-[var(--color-border)]">
                                <Plus className="w-6 h-6 text-[var(--color-terracotta)]" />
                            </div>
                            <h3 className="font-serif text-xl text-[var(--color-espresso)] mb-3">Extra Information</h3>
                            <p className="text-[var(--color-warm-body)] text-sm leading-relaxed mb-4">text here</p>
                            <p className="text-[var(--color-warm-muted)] text-xs">text here</p>
                        </motion.div>
                    </div>

                </motion.div>
                {/* Thank you note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center mt-12"
                >
                    <Heart className="w-6 h-6 text-[var(--color-terracotta)] mx-auto mb-4 fill-[var(--color-terracotta)]/25" />
                    <p className="text-[var(--color-warm-muted)] italic">text here</p>
                </motion.div>
            </div>
        </section>
    );
}