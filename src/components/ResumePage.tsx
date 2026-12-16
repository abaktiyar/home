import { ReactNode, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import { RESUME_NAV_ITEMS } from '../navigation';
import {
    educationList,
    experienceList,
    honorsList,
    EducationItem,
    ExperienceItem,
    HonorItem,
} from '../assets/resumeData';

const Timeline = ({ title, children }: { title: string; children: ReactNode }) => (
    <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">{title}</h2>
        <ol className="border-l-2 border-gray-200 ml-1.5 space-y-5">{children}</ol>
    </section>
);

const TimelineEntry = ({ children }: { children: ReactNode }) => (
    <li className="relative pl-6">
        <span className="absolute -left-[7px] top-6 w-3 h-3 rounded-full bg-white border-2 border-red-500" />
        <div className="rounded-xl bg-white border border-gray-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] p-5">
            {children}
        </div>
    </li>
);

const BulletList = ({ items }: { items: string[] }) => (
    <ul className="mt-3 list-disc pl-5 space-y-1 text-sm leading-relaxed text-gray-700">
        {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
);

const EducationEntry = ({ name, period, location, specifics }: EducationItem) => (
    <TimelineEntry>
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500">{location} · <span className="text-red-500 whitespace-nowrap">{period}</span></p>
        <BulletList items={specifics} />
    </TimelineEntry>
);

const ExperienceEntry = ({ position, company, link, period, location, specifics }: ExperienceItem) => (
    <TimelineEntry>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
            <h3 className="text-lg font-semibold text-gray-900">{position}</h3>
            <p className="text-sm text-gray-500 shrink-0">{period}</p>
        </div>
        <p className="text-sm text-gray-500">
            {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-500 hover:text-red-600">
                    {company}
                </a>
            ) : (
                <span className="font-semibold text-gray-800">{company}</span>
            )}
            {' · '}{location}
        </p>
        <BulletList items={specifics} />
    </TimelineEntry>
);

const HonorEntry = ({ name, period, what }: HonorItem) => (
    <TimelineEntry>
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500"><span className="text-red-500 whitespace-nowrap">{period}</span> · {what}</p>
    </TimelineEntry>
);

const ResumePage = () => {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = 'Resume · Baktiyar Assylzhan';
        return () => {
            document.title = previousTitle;
        };
    }, []);

    return (
        <>
            <Navbar items={RESUME_NAV_ITEMS} />

            <main className="bg-gray-50 pt-28 pb-24 md:pt-36">
                <div className="section-container">
                    <h1 className="sr-only">Resume</h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="order-2 md:order-1 space-y-12">
                            <Timeline title="Education">
                                {educationList.map((item) => <EducationEntry key={item.name} {...item} />)}
                            </Timeline>
                            <Timeline title="Honors">
                                {honorsList.map((item) => <HonorEntry key={`${item.period}-${item.what}`} {...item} />)}
                            </Timeline>
                        </div>
                        <div className="order-1 md:order-2">
                            <Timeline title="Experience">
                                {experienceList.map((item) => <ExperienceEntry key={`${item.company}-${item.period}`} {...item} />)}
                            </Timeline>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
            <BackToTop />
        </>
    );
};

export default ResumePage;
