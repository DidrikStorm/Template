import { motion } from "framer-motion";
import { MapPin, Hotel, Train, Car, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function TravelAccommodation() {
    return (
        <section id="resa" className="py-24 md:py-32 bg-[var(--color-cream)]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="text-[var(--color-terracotta)] tracking-[0.25em] uppercase text-sm mb-4 font-medium">Praktisk information</p>
                    <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-4">Lokaler</h2>
                    <div className="w-20 h-px bg-[var(--color-champagne)] mx-auto" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Venue Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="bg-[var(--color-rose-tint)] rounded-2xl p-8 md:p-10 h-full border border-[var(--color-border)] shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-terracotta)]/10 flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-[var(--color-terracotta)]" />
                                </div>
                                <h3 className="font-serif text-2xl text-[var(--color-espresso)]">Vigsel</h3>
                            </div>

                            <div className="space-y-4 mb-8">
                                <p className="text-[var(--color-espresso)] font-medium text-lg">Askims kyrka</p>
                                <p className="text-[var(--color-warm-body)]">
                                    Skalldalsvägen 1 <br />
                                    436 52 Hovås<br />
                                    Göteborg
                                </p>
                                <p className="text-[var(--color-warm-body)] leading-relaxed">
                                    Info.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-medium text-[var(--color-espresso)]">Hur tar man sig dit?</h4>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <Car className="w-5 h-5 text-[var(--color-terracotta)] mt-0.5" />
                                        <p className="text-[var(--color-warm-body)] text-sm">
                                            <span className="font-medium">Med bil:</span> Parkering finns vid lokalen.
                                        </p>
                                    </div>
                                    <div className="mt-8 flex justify-center">
                                    <Button
                                        variant="outline"
                                        className="border-[var(--color-champagne)] text-[var(--color-espresso)] hover:bg-[var(--color-champagne)]/15"
                                        onClick={() =>{
                                            window.open(
  "https://www.google.com/maps/place/Askims+kyrka/@57.6162704,11.9386906,17z/data=!3m1!4b1!4m6!3m5!1s0x464fed7a48bb7e33:0x54222b06c9885c8b!8m2!3d57.6162704!4d11.9412655!16s%2Fg%2F122nc772?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  "_blank"
);

                                        }}
                                    >
                                        <ExternalLink></ExternalLink>
                                        Visa på karta

                                    </Button>
                                    </div>
                                    <div className="location">
                                        <img
                                            className="wedding-image"
                                            src="test"
                                            alt="Bröllops lokal"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="bg-[var(--color-rose-tint)] rounded-2xl p-8 md:p-10 h-full border border-[var(--color-border)] shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-terracotta)]/10 flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-[var(--color-terracotta)]" />
                                </div>
                                <h3 className="font-serif text-2xl text-[var(--color-espresso)]">Middag & Fest</h3>
                            </div>

                            <div className="space-y-4 mb-8">
                                <p className="text-[var(--color-espresso)] font-medium text-lg">Reveljen</p>
                                <p className="text-[var(--color-warm-body)]">
                                    Skeppet Ärans Väg 11 <br />
                                     426 71 Västra Frölunda<br />
                                    Göteborg
                                </p>
                                <p className="text-[var(--color-warm-body)] leading-relaxed">
                                    Info.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-medium text-[var(--color-espresso)]">Hur tar man sig dit?</h4>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <Car className="w-5 h-5 text-[var(--color-terracotta)] mt-0.5" />
                                        <p className="text-[var(--color-warm-body)] text-sm">
                                            <span className="font-medium">Med bil:</span> Parkering finns vid lokalen.
                                        </p>
                                    </div>
                                    <div className="mt-8 flex justify-center">
                                    <Button
                                        variant="outline"
                                        className="border-[var(--color-champagne)] text-[var(--color-espresso)] hover:bg-[var(--color-champagne)]/15"
                                        onClick={() =>{
                                            window.open(
  "https://www.google.com/maps/place/Reveljen/@57.6852139,11.8899132,17z/data=!3m1!4b1!4m6!3m5!1s0x464f8cda91fcf3cd:0x367c141478adb792!8m2!3d57.6852139!4d11.8924881!16s%2Fg%2F1hcb0grwk?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  "_blank"
);
                                        }}
                                    >
                                        <ExternalLink></ExternalLink>
                                        Visa på karta

                                    </Button>
                                    </div>
                                    <div className="location">
                                        <img
                                            className="wedding-image"
                                            src="test"
                                            alt="Bröllops lokal"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}