import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import ResumeButton from "./ResumeButton";

const highlights = [
    { icon: <FaGraduationCap size={22} />, title: "B.S. Computer Science", detail: "UNIST · 2019–2024 · full scholarship" },
    { icon: <FaLaptopCode size={22} />, title: "Software Engineer", detail: "OnSquare, Seoul · since 2024" },
];

const AboutMe = () => {
    return (
        <section id="about" className="relative bg-black text-gray-300 overflow-hidden">
            <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                }}
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.06] blur-3xl bg-red-500 pointer-events-none" />

            <div className="relative section-container py-24 md:py-32">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <p className="text-4xl font-bold inline border-b-4 border-red-500 text-white">About</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-3"
                    >
                        <div className="rounded-xl border border-gray-800 bg-white/[0.02] overflow-hidden">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-white/[0.02]">
                                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                                <span className="text-gray-600 text-xs font-mono ml-2 select-none">about_me.txt</span>
                            </div>

                            <div className="p-6 md:p-8 space-y-4 text-base md:text-lg leading-relaxed font-opensans">
                                <p>
                                    I'm a software engineer at OnSquare in Seoul. Our app has over 30 million users, so a lot of my
                                    time goes into keeping the server fast, mostly by working on how we store and cache data. I've done
                                    frontend work too, but backend is what I want to focus on.
                                </p>
                                <p>
                                    I studied Computer Science at UNIST and worked in a few research labs while I was there.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="md:col-span-2 flex flex-col gap-3">
                        {highlights.map((highlight, i) => (
                            <motion.div
                                key={highlight.title}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.5, delay: 0.15 + i * 0.15 }}
                                className="flex items-center gap-4 px-4 py-3 rounded-lg border border-gray-800 hover:border-red-500/40 hover:bg-white/[0.02] transition-all duration-300 group cursor-default"
                            >
                                <span className="text-red-500 group-hover:scale-110 transition-transform duration-300 shrink-0">
                                    {highlight.icon}
                                </span>
                                <div>
                                    <p className="text-white font-semibold text-sm leading-tight">{highlight.title}</p>
                                    <p className="text-gray-500 text-xs mt-0.5">{highlight.detail}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="mt-10">
                    <ResumeButton />
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
