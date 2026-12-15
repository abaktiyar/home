import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import useMediaQuery from '../hooks/useMediaQuery';
import Navbar from './Navbar';
import DotGroup from './DotGroup';
import Landing from './Landing';
import LineGradient from './LineGradient';
import Skills from './Skills';
import Contact from './Contact';
import Footer from './Footer';
import Res from './Res';
import AboutMe from './AboutMe';
import BackToTop from './BackToTop';

// A section becomes "active" when it crosses a thin band around the middle of
// the viewport. Requiring the whole section to be visible never fires for
// sections taller than the screen.
const SECTION_VIEWPORT = { margin: "-45% 0px -50% 0px", amount: "some" as const };

const Home = () => {
    const [selectedPage, setSelectedPage] = useState('home');
    const [isTopOfPage, setIsTopOfPage] = useState(true);
    const isDesktop = useMediaQuery('(min-width: 1060px)');

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY === 0) {
                setIsTopOfPage(true);
                setSelectedPage('home');
            }
            if (window.scrollY !== 0) setIsTopOfPage(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div>
            <Navbar
                isTopOfPage={isTopOfPage}
                selectedPage={selectedPage}
                setSelectedPage={setSelectedPage}
            />

            <div className="w-5/6 mx-auto md:h-full">
                {isDesktop && (
                    <DotGroup
                        selectedPage={selectedPage}
                        setSelectedPage={setSelectedPage}
                    />
                )}
            </div>

            <motion.div
                viewport={SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage("home")}
            >
                <div className="md:h-[100vh]">
                    <Landing setSelectedPage={setSelectedPage} />
                </div>
            </motion.div>

            <LineGradient />
            <div className='w-5/6 mx-auto md:h-full'></div>

            <div className="mx-auto h-full">
                <motion.div
                    viewport={SECTION_VIEWPORT}
                    onViewportEnter={() => setSelectedPage("about")}
                >
                    <AboutMe setSelectedPage={setSelectedPage} />
                </motion.div>
            </div>

            <LineGradient />

            <motion.div
                viewport={SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage("skills")}
            >
                <Skills />
            </motion.div>

            <LineGradient />

            <motion.div
                viewport={SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage("projects")}
            >
                <Res />
            </motion.div>

            <div className="w-full mx-auto md:h-full bg-black">
                <motion.div
                    viewport={SECTION_VIEWPORT}
                    onViewportEnter={() => setSelectedPage("contact")}
                >
                    <Contact />
                </motion.div>
            </div>

            <Footer />
            <BackToTop />
        </div>
    );
};

export default Home;
