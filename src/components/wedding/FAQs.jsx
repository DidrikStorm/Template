import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";


const faqs = [
    {
        question: "Vad är klädkoden?",
        answer: `Klädkod:  Något du känner dig bekväm i, men gärna lite uppklätt. Vi vill att ni ska känna er fina och festliga!`,
    },
    {
        question: "Får man hålla tal?",
        answer: `Text här.`,
        link: { text: "Hör av er till toastmaster", href: "#extra" }
    },
    {
        question: "Finns det vegetariska, veganska eller allergianpassade alternativ?",
        answer: "Text här."
    },
    /*{
        question: "Vad ska jag göra om jag har allergier?",
        answer: "Meddela oss om eventuella allergier så säkerställer vi att maten passar dig."
    },*/
    {
        question: "Kan jag ta bilder under ceremonin?",
        answer: `Självklart!
            Text här`
    }
];

function FAQItem({ faq, isOpen, onClick }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-b border-[var(--color-border)] last:border-b-0"
        >
            <button
                onClick={onClick}
                className="w-full py-6 flex items-center justify-between text-left group"
            >
                <span className="font-serif text-lg md:text-xl text-[var(--color-espresso)] group-hover:text-[var(--color-terracotta)] transition-colors pr-4">
                    {faq.question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                >
                    <ChevronDown className="w-5 h-5 text-[var(--color-terracotta)]" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-[var(--color-warm-body)] leading-relaxed whitespace-pre-line">
                            {faq.answer}
                        </p>
                        {faq.link && (
                            <a
                                href={faq.link.href}
                                className="inline-block pb-6 text-[var(--color-terracotta)] hover:underline underline-offset-2 transition-colors"
                            >
                                {faq.link.text} →
                            </a>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function FAQs() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section id="faqs" className="py-24 md:py-32 bg-[var(--color-cream-soft)]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="text-[var(--color-terracotta)] tracking-[0.25em] uppercase text-sm mb-4 font-medium">Frågor & Svar</p>
                    <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-4">FAQs</h2>
                    <div className="w-20 h-px bg-[var(--color-champagne)] mx-auto" />
                </motion.div>

                <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-10 shadow-sm border border-[var(--color-border)]">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}