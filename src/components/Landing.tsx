import SocialMediaIcons from "./SocialMediaIcons";
import { motion } from "framer-motion";
import { TypeAnimation } from 'react-type-animation';
import ScrollLink from './ScrollLink';
import ResumeButton from "./ResumeButton";
import profileImage from "../assets/profile-image.webp";

interface LandingProps {
    setSelectedPage: (page: string) => void;
}

const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
};

const Landing = ({ setSelectedPage }: LandingProps) => {
    return (
        <section
            id="home"
            className="flex justify-center items-center md:h-full pt-24 pb-12 md:py-0 bg-gradient-to-br from-gray-50 to-white"
        >
            <div className="section-container flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16">

                <div className="flex justify-center md:order-2 md:basis-2/5">
                    <img
                        alt="Baktiyar Assylzhan"
                        src={profileImage}
                        width={600}
                        height={800}
                        className="w-36 h-36 sm:w-48 sm:h-48 rounded-full object-cover object-[50%_20%] shadow-md
                            md:w-full md:h-auto md:max-w-[300px] md:rounded-xl md:object-center
                            md:hover:saturate-150 md:hover:scale-105 md:hover:shadow-xl transition duration-500"
                    />
                </div>

                <div className="md:basis-3/5 text-center md:text-left">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5 }}
                        variants={fadeInLeft}
                    >
                        <h1 className="font-playfair font-bold text-4xl sm:text-5xl text-gray-900">
                            Baktiyar Assylzhan
                        </h1>

                        <div className="mt-3 h-8 text-xl sm:text-2xl font-semibold text-red-500">
                            <TypeAnimation
                                sequence={['Software Engineer', 1500, 'Full-Stack Developer', 1500]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                            />
                        </div>

                        <p className="mt-5 text-gray-600 max-w-md mx-auto md:mx-0">
                            Software engineer with a Bachelor's degree in Computer Science
                            from <a className="font-bold underline" href="https://unist.ac.kr" target="_blank" rel="noopener noreferrer">UNIST</a> in South Korea.
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex flex-wrap mt-8 justify-center md:justify-start gap-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        variants={fadeInLeft}
                    >
                        <ResumeButton />
                        <ScrollLink
                            className="inline-block whitespace-nowrap rounded-lg border-2 border-gray-800 px-7 py-3 font-semibold
                                hover:bg-gray-800 hover:text-white transition duration-300"
                            onClick={() => setSelectedPage("contact")}
                            href="#contact"
                        >
                            Contact Me
                        </ScrollLink>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        variants={fadeInLeft}
                    >
                        <SocialMediaIcons />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Landing;
