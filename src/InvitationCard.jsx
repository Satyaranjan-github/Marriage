import { Calendar, Clock, Heart, MapPin, Music, Sparkles, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Inject custom styles for fonts, color system, and premium bright/maroon animations
const CustomStyles = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');

    .font-calligraphy { font-family: 'Great Vibes', cursive; }
    .font-serif-luxury { font-family: 'Playfair Display', serif; }
    .font-sans-modern { font-family: 'Montserrat', sans-serif; }

    /* Luxury Metallic Gold Gradient Text */
    .text-gold-gradient {
      background: linear-gradient(90deg, #9A7432 0%, #CBA358 25%, #B38728 50%, #E7C986 75%, #AA771C 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* Floating Petals / Particles Animation */
    @keyframes floatParticle {
      0% { transform: translateY(105vh) translateX(0) rotate(0deg); opacity: 0; }
      10% { opacity: 0.6; }
      90% { opacity: 0.6; }
      100% { transform: translateY(-5vh) translateX(100px) rotate(360deg); opacity: 0; }
    }

    .particle {
      position: absolute;
      pointer-events: none;
      animation: floatParticle 12s linear infinite;
    }

    /* Subtle Elegant Glow */
    .maroon-glow {
      box-shadow: 0 10px 30px rgba(107, 29, 47, 0.05);
    }
    
    html { scroll-behavior: smooth; }
  `}</style>
);

// Custom Hook for Scroll Animations
const useIntersectionObserver = () => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsIntersecting(true);
                }
            },
            { threshold: 0.05 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };
    }, []);

    return [ref, isIntersecting];
};

// Animated Section Wrapper
const ScrollAnimate = ({ children, className = "" }) => {
    const [ref, isVisible] = useIntersectionObserver();
    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'
                } ${className}`}
        >
            {children}
        </div>
    );
};

export default function WeddingInvitation() {
    const [loading, setLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [lightboxImg, setLightboxImg] = useState(null);
    const [activeCountdown, setActiveCountdown] = useState('ring'); // 'ring' or 'wedding'

    // Countdown targets
    const [ringTime, setRingTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [weddingTime, setWeddingTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2500);

        // Updated Targets: June 1, 2026 & June 26, 2026
        const ringTarget = new Date('Jun 01, 2026 18:00:00').getTime();
        const weddingTarget = new Date('Jun 26, 2026 16:00:00').getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();

            // Calculate Ring Ceremony
            const diffRing = ringTarget - now;
            setRingTime({
                days: Math.max(0, Math.floor(diffRing / (1000 * 60 * 60 * 24))),
                hours: Math.max(0, Math.floor((diffRing % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))),
                minutes: Math.max(0, Math.floor((diffRing % (1000 * 60 * 60)) / (1000 * 60))),
                seconds: Math.max(0, Math.floor((diffRing % (1000 * 60)) / 1000))
            });

            // Calculate Wedding
            const diffWedding = weddingTarget - now;
            setWeddingTime({
                days: Math.max(0, Math.floor(diffWedding / (1000 * 60 * 60 * 24))),
                hours: Math.max(0, Math.floor((diffWedding % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))),
                minutes: Math.max(0, Math.floor((diffWedding % (1000 * 60 * 60)) / (1000 * 60))),
                seconds: Math.max(0, Math.floor((diffWedding % (1000 * 60)) / 1000))
            });
        }, 1000);

        return () => {
            clearTimeout(timer);
            clearInterval(interval);
        };
    }, []);

    const particles = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        size: `${Math.random() * 5 + 3}px`,
        duration: `${Math.random() * 10 + 7}s`
    }));

    const currentTimer = activeCountdown === 'ring' ? ringTime : weddingTime;

    if (loading) {
        return (
            <div className="fixed inset-0 bg-[#FFFDF9] flex flex-col justify-center items-center z-50 font-serif-luxury">
                <CustomStyles />
                <div className="relative w-32 h-32 flex items-center justify-center">
                    <div className="absolute inset-0 border-2 border-dashed border-[#6B1D2F] rounded-full animate-spin [animation-duration:10s]"></div>
                    <div className="absolute inset-2 border border-double border-[#6B1D2F]/40 rounded-full animate-ping [animation-duration:3s]"></div>
                    <Heart className="text-[#6B1D2F] animate-pulse" size={36} fill="#6B1D2F" />
                </div>
                <h2 className="text-gold-gradient font-calligraphy text-4xl mt-6 tracking-wider">Rajesh & Samikshya</h2>
                <p className="text-[#6B1D2F]/60 text-xs tracking-widest uppercase mt-3 font-sans-modern font-semibold">Shubh Vivah</p>
            </div>
        );
    }

    return (
        <div className="bg-[#FFFDF9] text-[#332225] font-sans-modern relative overflow-hidden min-h-screen selection:bg-[#6B1D2F] selection:text-white">
            <CustomStyles />

            {/* Floating Audio Controls */}
            <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="fixed bottom-6 right-6 z-40 bg-[#6B1D2F] hover:bg-[#541422] text-[#FFFDF9] p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center transform hover:scale-110"
            >
                {isPlaying ? <Music className="animate-spin [animation-duration:5s]" size={20} /> : <VolumeX size={20} />}
            </button>

            {/* Floating Animated Golden Particles Container */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                {particles.map((p) => (
                    <div
                        key={p.id}
                        className="particle bg-gradient-to-b from-[#E7C986] to-[#B38728] rounded-full"
                        style={{
                            left: p.left,
                            animationDelay: p.delay,
                            width: p.size,
                            height: p.size,
                            animationDuration: p.duration
                        }}
                    />
                ))}
            </div>

            {/* ================= HERO SECTION ================= */}
            <section className="relative h-screen flex items-center justify-center text-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FFFFFF] via-[#FFFDF9] to-[#F7F2E8] px-4">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>

                {/* Royal Borders */}
                <div className="absolute inset-6 md:inset-10 border border-[#6B1D2F]/10 pointer-events-none max-w-7xl mx-auto left-0 right-0"></div>
                <div className="absolute inset-8 md:inset-12 border-2 border-double border-[#6B1D2F]/20 pointer-events-none max-w-7xl mx-auto left-0 right-0"></div>

                <div className="z-20 max-w-3xl transform transition-all duration-1000">
                    <div className="flex justify-center mb-4 text-[#6B1D2F]">
                        <Sparkles size={28} className="animate-pulse" />
                    </div>
                    <p className="text-[#6B1D2F] tracking-[0.25em] text-xs uppercase mb-4 font-bold">The Celebration of Love</p>

                    <h1 className="text-7xl md:text-[98px] text-gold-gradient font-calligraphy my-2 py-4 drop-shadow-sm transform hover:scale-105 transition-transform duration-500">
                        Rajesh & Samikshya
                    </h1>

                    <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-[#6B1D2F] to-transparent mx-auto my-6" />

                    <p className="text-[#332225]/90 text-lg md:text-xl font-serif-luxury italic tracking-wide max-w-xl mx-auto leading-relaxed">
                        Together with their families, invite you to celebrate their wedding
                    </p>

                    <p className="mt-8 text-xs text-[#6B1D2F] font-bold tracking-[0.3em] uppercase bg-[#6B1D2F]/5 px-4 py-2 rounded-full inline-block">Save The Date — 26.06.2026</p>

                    <div className="mt-14 animate-bounce">
                        <a href="#countdown" className="text-[#6B1D2F]/60 hover:text-[#6B1D2F] text-xs uppercase tracking-widest font-bold">Scroll to Explore</a>
                    </div>
                </div>
            </section>

            {/* ================= DUAL COUNTDOWN SECTION ================= */}
            <section id="countdown" className="py-24 bg-[#FAF5EB] px-4 border-y border-[#6B1D2F]/10 relative">
                <ScrollAnimate className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-serif-luxury text-[#6B1D2F] mb-6 tracking-wide">Counting Down to Forever</h2>

                    {/* Countdown Switcher Tabs */}
                    <div className="flex justify-center gap-4 mb-12">
                        <button
                            onClick={() => setActiveCountdown('ring')}
                            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm ${activeCountdown === 'ring' ? 'bg-[#6B1D2F] text-white' : 'bg-white text-[#6B1D2F] border border-[#6B1D2F]/20 hover:bg-[#6B1D2F]/5'}`}
                        >
                            💍 Ring Ceremony (June 1)
                        </button>
                        <button
                            onClick={() => setActiveCountdown('wedding')}
                            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm ${activeCountdown === 'wedding' ? 'bg-[#6B1D2F] text-white' : 'bg-white text-[#6B1D2F] border border-[#6B1D2F]/20 hover:bg-[#6B1D2F]/5'}`}
                        >
                            🪔 Shubh Vivah (June 26)
                        </button>
                    </div>

                    {/* Timer Grid Component */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { label: 'Days', value: currentTimer.days },
                            { label: 'Hours', value: currentTimer.hours },
                            { label: 'Minutes', value: currentTimer.minutes },
                            { label: 'Seconds', value: currentTimer.seconds },
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl border border-[#6B1D2F]/10 maroon-glow transform hover:-translate-y-2 transition-all duration-300">
                                <span className="block text-4xl md:text-5xl font-serif-luxury text-[#6B1D2F] tracking-wider font-semibold">
                                    {String(item.value).padStart(2, '0')}
                                </span>
                                <span className="text-xs tracking-widest text-[#332225]/60 uppercase mt-2 block font-sans-modern font-semibold">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </ScrollAnimate>
            </section>

            {/* ================= EVENT DETAILS SECTION ================= */}
            <section className="py-24 px-4 bg-[#FFFDF9] relative">
                <div className="max-w-6xl mx-auto">
                    <ScrollAnimate className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif-luxury text-gold-gradient tracking-wide mb-4">The Wedding Itinerary</h2>
                        <div className="h-[1px] w-24 bg-[#6B1D2F]/30 mx-auto"></div>
                    </ScrollAnimate>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "The Ring Ceremony",
                                date: "Monday, June 1, 2026",
                                time: "11:00 AM onwards",
                                venue: "Baba Akhandalamani Temple, Kusunpur, Kendrapara, 754213",
                                mapUrl: "#"
                            },
                            {
                                title: "Shubh Vivah",
                                date: "Friday, June 26, 2026",
                                time: "04:00 PM Hastamilap",
                                venue: "Baba Akhandalamani Temple, Kusunpur, Kendrapara, 754213",
                                mapUrl: "#"
                            },
                            {
                                title: "The Grand Reception",
                                date: "Saturday, June 27, 2026",
                                time: "07:30 PM Reception Dinner",
                                venue: "Imperial Pavilion, Marriott Luxury Suites, New Delhi",
                                mapUrl: "#"
                            }
                        ].map((event, idx) => (
                            <ScrollAnimate key={idx} className="bg-white p-8 rounded-xl border border-[#6B1D2F]/10 flex flex-col justify-between hover:shadow-2xl hover:border-[#6B1D2F]/40 transition-all duration-500 transform hover:-translate-y-2 group maroon-glow">
                                <div>
                                    <div className="w-12 h-12 bg-[#6B1D2F]/5 border border-[#6B1D2F]/20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-[#6B1D2F] transition-all duration-300">
                                        <Calendar className="text-[#6B1D2F] group-hover:text-white transition-colors" size={20} />
                                    </div>
                                    <h3 className="text-2xl font-serif-luxury text-[#6B1D2F] mb-4 text-center">{event.title}</h3>
                                    <div className="space-y-3 text-sm text-[#332225]/80">
                                        <div className="flex items-center gap-3">
                                            <Calendar size={16} className="text-[#B38728] shrink-0" />
                                            <span className="font-medium">{event.date}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Clock size={16} className="text-[#B38728] shrink-0" />
                                            <span className="font-medium">{event.time}</span>
                                        </div>
                                        <div className="flex items-top gap-3">
                                            <MapPin size={16} className="text-[#B38728] mt-1 shrink-0" />
                                            <span className="font-medium">{event.venue}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <a
                                        href={event.mapUrl}
                                        className="block w-full text-center py-2.5 rounded border border-[#6B1D2F] text-xs uppercase tracking-widest font-bold hover:bg-[#6B1D2F] hover:text-white transition-all duration-300 bg-transparent text-[#6B1D2F]"
                                    >
                                        View Venue Map
                                    </a>
                                </div>
                            </ScrollAnimate>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= FAMILY MEMBERS SECTION ================= */}
            <section className="py-24 px-4 bg-[#FAF5EB]">
                <div className="max-w-6xl mx-auto">
                    <ScrollAnimate className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif-luxury text-gold-gradient tracking-wide mb-4">With Blessings From</h2>
                        <p className="text-xs tracking-widest text-[#332225]/60 uppercase font-semibold">The Pillars & Pillars of Our Families</p>
                    </ScrollAnimate>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* ================= GROOM'S SIDE FAMILY CARD ================= */}
                        <ScrollAnimate className="bg-white p-8 rounded-xl border border-[#6B1D2F]/10 maroon-glow transform hover:scale-[1.01] transition-all duration-300">
                            <h3 className="text-2xl font-serif-luxury text-[#6B1D2F] mb-6 text-center border-b border-[#6B1D2F]/10 pb-3 font-semibold">
                                🤵 Groom's Family
                            </h3>

                            <div className="space-y-6 text-center md:text-left">
                                {/* Core Elders Group */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                                    <div className="p-3 bg-[#FAF5EB]/40 rounded-lg">
                                        <p className="text-xs uppercase tracking-widest text-[#B38728] font-bold">Parents</p>
                                        <p className="text-base font-semibold text-[#332225] mt-1">Smt. & Shri Rakesh Sharma</p>
                                    </div>
                                    <div className="p-3 bg-[#FAF5EB]/40 rounded-lg">
                                        <p className="text-xs uppercase tracking-widest text-[#B38728] font-bold">Grandparents</p>
                                        <p className="text-base text-[#332225]/80 font-medium font-serif-luxury italic mt-1">Late Smt. & Late Shri Om Prakash Sharma</p>
                                    </div>
                                </div>

                                {/* Extended Family Relations */}
                                <div className="space-y-4 pt-4 border-t border-[#6B1D2F]/5 text-left">
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-[#B38728] font-bold">Uncles & Aunts</p>
                                        <p className="text-base text-[#332225]/90 font-medium font-serif-luxury italic leading-relaxed">
                                            Smt. & Shri Rajesh Sharma <br />
                                            Smt. & Shri Sunil Sharma
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#B38728] font-bold">Brothers & Sisters</p>
                                            <p className="text-base text-[#332225]/90 font-medium font-serif-luxury italic leading-relaxed">
                                                Vikram Sharma <br />
                                                Neha Sharma
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#B38728] font-bold">Brother-in-law</p>
                                            <p className="text-base text-[#332225]/90 font-medium font-serif-luxury italic leading-relaxed">
                                                Rahul Verma
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-[#6B1D2F]/10">
                                        <p className="text-[11px] uppercase tracking-wider text-[#6B1D2F] font-bold">With Best Compliments From</p>
                                        <p className="text-base text-[#332225]/90 font-semibold font-serif-luxury italic">
                                            Shri Surendra Sharma & Family
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </ScrollAnimate>

                        {/* ================= BRIDE'S SIDE FAMILY CARD ================= */}
                        <ScrollAnimate className="bg-white p-8 rounded-xl border border-[#6B1D2F]/10 maroon-glow transform hover:scale-[1.01] transition-all duration-300">
                            <h3 className="text-2xl font-serif-luxury text-[#6B1D2F] mb-6 text-center border-b border-[#6B1D2F]/10 pb-3 font-semibold">
                                👰 Bride's Family
                            </h3>

                            <div className="space-y-6 text-center md:text-left">
                                {/* Core Elders Group */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                                    <div className="p-3 bg-[#FAF5EB]/40 rounded-lg">
                                        <p className="text-xs uppercase tracking-widest text-[#B38728] font-bold">Parents</p>
                                        <p className="text-base font-semibold text-[#332225] mt-1">Smt. & Shri Anand Chatterjee</p>
                                    </div>
                                    <div className="p-3 bg-[#FAF5EB]/40 rounded-lg">
                                        <p className="text-xs uppercase tracking-widest text-[#B38728] font-bold">Grandparents</p>
                                        <p className="text-base text-[#332225]/80 font-medium font-serif-luxury italic mt-1">Smt. & Shri Bimalendu Chatterjee</p>
                                    </div>
                                </div>

                                {/* Extended Family Relations */}
                                <div className="space-y-4 pt-4 border-t border-[#6B1D2F]/5 text-left">
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-[#B38728] font-bold">Uncles & Aunts</p>
                                        <p className="text-base text-[#332225]/90 font-medium font-serif-luxury italic leading-relaxed">
                                            Smt. & Shri Deepankar Chatterjee <br />
                                            Smt. & Shri Subrata Mukherjee
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#B38728] font-bold">Brothers & Sisters</p>
                                            <p className="text-base text-[#332225]/90 font-medium font-serif-luxury italic leading-relaxed">
                                                Ayan Chatterjee <br />
                                                Riya Chatterjee
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wider text-[#B38728] font-bold">Brother-in-law</p>
                                            <p className="text-base text-[#332225]/90 font-medium font-serif-luxury italic leading-relaxed">
                                                Amit Sen
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-[#6B1D2F]/10">
                                        <p className="text-[11px] uppercase tracking-wider text-[#6B1D2F] font-bold">Swagat Atur (Welcomed By)</p>
                                        <p className="text-base text-[#332225]/90 font-semibold font-serif-luxury italic">
                                            Shri Alok Chatterjee & Family
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </ScrollAnimate>

                    </div>
                </div>
            </section>

            {/* ================= PHOTO GALLERY ================= */}
            <section className="py-24 px-4 bg-[#FFFDF9]">
                <div className="max-w-6xl mx-auto">
                    <ScrollAnimate className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif-luxury text-gold-gradient tracking-wide mb-4">Capturing Moments</h2>
                        <p className="text-xs tracking-widest text-[#332225]/60 uppercase font-semibold">Our Pre-Wedding Memories</p>
                    </ScrollAnimate>

                    <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
                        {["/image1.jpeg",
                            "/image2.jpeg",
                            "/image3.jpeg",
                        ].map((src, index) => (
                            <ScrollAnimate key={index} className="break-inside-avoid overflow-hidden rounded-xl border border-[#6B1D2F]/10 group cursor-pointer shadow-sm">
                                <img
                                    src={src}
                                    alt={`Pre-wedding frame ${index + 1}`}
                                    onClick={() => setLightboxImg(src)}
                                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                            </ScrollAnimate>
                        ))}
                    </div>
                </div>
            </section>

            {/* LIGHTBOX MODAL */}
            {lightboxImg && (
                <div
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
                    onClick={() => setLightboxImg(null)}
                >
                    <div className="relative max-w-4xl max-h-[90vh]">
                        <img src={lightboxImg} alt="Enlarged gallery frame" className="max-w-full max-h-[85vh] rounded-lg object-contain border border-[#B38728]" />
                        <p className="text-center text-xs tracking-widest uppercase text-[#B38728] mt-4 font-bold">Click anywhere to dismiss</p>
                    </div>
                </div>
            )}

            {/* ================= FOOTER ================= */}
            <footer className="bg-[#F5EFF0] py-14 text-center border-t border-[#6B1D2F]/10 relative px-4">
                <div className="max-w-md mx-auto">
                    <h2 className="font-calligraphy text-4xl text-gold-gradient py-2">Thank You</h2>
                    <p className="text-sm font-serif-luxury italic text-[#332225]/80 mt-2">
                        Looking forward to creating unforgettable memories together.
                    </p>
                    <div className="flex justify-center gap-4 mt-6 text-[#6B1D2F]/60">
                        <Heart size={16} fill="currentColor" className="animate-pulse" />
                        <Sparkles size={16} />
                        <Heart size={16} fill="currentColor" className="animate-pulse" />
                    </div>
                    <p className="text-[10px] text-[#332225]/50 tracking-widest uppercase mt-8 font-sans-modern font-bold">
                        &copy; 2026 Rajesh & Samikshya Wedding Invitation. Crafted elegantly.
                    </p>
                </div>
            </footer>
        </div>
    );
}