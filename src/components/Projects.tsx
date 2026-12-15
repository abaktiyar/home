import { CSSProperties, Children, ReactNode, useState } from "react";
import { motion } from "framer-motion";
import { TiChevronLeftOutline, TiChevronRightOutline } from "react-icons/ti";
import "../Carousel.css";

interface Project {
    title: string;
    description: string;
    link: string;
}

const projects: Project[] = [
    {
        title: "Multi-Ticker Exchange Simulator",
        description: "A C++17 TCP order-book server/client (Boost.Asio, CMake) with a price-time priority matching engine that matches incoming orders against the resting book.",
        link: "https://github.com/abaktiyar/market"
    },
    {
        title: "Leety",
        description: "A mobile application that reminds users of solving leetcode problems built with Flutter.",
        link: "https://github.com/abaktiyar/leety"
    },
    {
        title: "Elastic Network Models",
        description: "A python module for evaluating the performance of Elastic Network Models",
        link: "https://github.com/almacho04/ENM"
    },
    {
        title: "Course Reviewer",
        description: "A web application that allows students to review courses and professors in UNIST",
        link: "https://github.com/abaktiyar/course-reviewer"
    },
    {
        title: "Image Generator",
        description: "A full-stack web application that generates images based on OpenAI's DALL-E model",
        link: "https://github.com/abaktiyar/dalle-copy"
    },
    {
        title: 'Portfolio',
        description: 'This webpage based on React.js and Tailwind for styling',
        link: 'https://github.com/abaktiyar/home'
    },
    {
        title: 'To-do List App',
        description: 'To-do list application using React.js and Bootstrap',
        link: 'https://github.com/abaktiyar/React_todolist'
    },
    {
        title: 'APIAI Telegram-bot',
        description: 'Telegram bot with AI extension',
        link: 'https://github.com/abaktiyar/APIAI-Telegram-Bot-NLP'
    },
];

const cardColors = ['#2c7be5', '#38b2ac', '#d6336c', '#4c9f70', '#7048e8', '#9c36b5', '#f76707', '#1098ad'];

const VISIBLE_CARDS = 3;

interface CarouselItemStyle extends CSSProperties {
    '--offset': number;
    '--direction': number;
    '--abs-offset': number;
}

const Carousel = ({ children }: { children: ReactNode }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const cardCount = Children.count(children);

    return (
        <div className="carousel">
            {activeIndex > 0 && (
                <button
                    className="carousel-nav prev"
                    aria-label="Previous project"
                    onClick={() => setActiveIndex((i) => i - 1)}
                >
                    <TiChevronLeftOutline />
                </button>
            )}
            {Children.map(children, (card, i) => {
                const distance = activeIndex - i;
                const style: CarouselItemStyle = {
                    '--offset': distance / 3,
                    '--direction': Math.sign(distance),
                    '--abs-offset': Math.abs(distance) / 3,
                    opacity: Math.abs(distance) >= VISIBLE_CARDS ? 0 : 1,
                    display: Math.abs(distance) > VISIBLE_CARDS ? 'none' : 'block',
                };
                return (
                    // React 18 has no `inert` prop, so set the DOM property directly.
                    <div className="carousel-item" style={style} ref={(el) => { if (el) el.inert = distance !== 0; }}>
                        {card}
                    </div>
                );
            })}
            {activeIndex < cardCount - 1 && (
                <button
                    className="carousel-nav next"
                    aria-label="Next project"
                    onClick={() => setActiveIndex((i) => i + 1)}
                >
                    <TiChevronRightOutline />
                </button>
            )}
        </div>
    );
};

const ProjectCard = ({ title, description, link, color }: Project & { color: string }) => (
    <a
        className="project-card border-gray-200 border-2 flex flex-col justify-between"
        style={{ backgroundColor: color }}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${title} on GitHub`}
    >
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
        <span className="mt-6 text-sm font-semibold opacity-[0.85]">View on GitHub →</span>
    </a>
);

const Projects = () => (
    <section id="projects" className="md:min-h-screen bg-white flex flex-col items-center justify-center py-24 overflow-hidden">
        <div className="section-container mb-12">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } }}
            >
                <p className="text-4xl font-bold inline border-b-4 border-red-500">Projects</p>
            </motion.div>
        </div>
        <Carousel>
            {projects.map((project, i) => (
                <ProjectCard key={project.link} {...project} color={cardColors[i % cardColors.length]} />
            ))}
        </Carousel>
    </section>
);

export default Projects;
