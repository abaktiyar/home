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
import Projects from './Projects';
import AboutMe from './AboutMe';
import BackToTop from './BackToTop';

// A section counts as active while it crosses this band in the middle of the viewport.
const ACTIVE_SECTION_VIEWPORT = { margin: '-45% 0px -50% 0px', amount: 'some' as const };

const Home = () => {
    const [selectedPage, setSelectedPage] = useState('home');
    const [isTopOfPage, setIsTopOfPage] = useState(true);
    const isDesktop = useMediaQuery('(min-width: 1060px)');

    useEffect(() => {
        const handleScroll = () => {
            const isAtTop = window.scrollY === 0;
            setIsTopOfPage(isAtTop);
            if (isAtTop) setSelectedPage('home');
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div>
            <Navbar
                isTopOfPage={isTopOfPage}
                selectedPage={selectedPage}
                setSelectedPage={setSelectedPage}
            />

            {isDesktop && (
                <DotGroup
                    selectedPage={selectedPage}
                    setSelectedPage={setSelectedPage}
                />
            )}

            <motion.div
                viewport={ACTIVE_SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage('home')}
                className="md:h-[100vh]"
            >
                <Landing setSelectedPage={setSelectedPage} />
            </motion.div>

            <LineGradient />

            <motion.div
                viewport={ACTIVE_SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage('about')}
            >
                <AboutMe />
            </motion.div>

            <LineGradient />

            <motion.div
                viewport={ACTIVE_SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage('skills')}
            >
                <Skills />
            </motion.div>

            <LineGradient />

            <motion.div
                viewport={ACTIVE_SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage('projects')}
            >
                <Projects />
            </motion.div>

            <motion.div
                viewport={ACTIVE_SECTION_VIEWPORT}
                onViewportEnter={() => setSelectedPage('contact')}
                className="bg-black"
            >
                <Contact />
            </motion.div>

            <Footer />
            <BackToTop />
        </div>
    );
};

export default Home;
