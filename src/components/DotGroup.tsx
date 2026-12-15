import ScrollLink from './ScrollLink';
import { HOME_SECTIONS } from '../navigation';

interface DotGroupProps {
    selectedPage: string;
    setSelectedPage: (page: string) => void;
}

const activeDotClasses = `relative bg-red-500 before:absolute before:w-6 before:h-6 before:rounded-full
    before:border-2 before:border-red-500 before:left-[-50%] before:top-[-50%]`;

const DotGroup = ({ selectedPage, setSelectedPage }: DotGroupProps) => (
    <div className="flex flex-col gap-6 fixed top-[60%] right-7" role="navigation" aria-label="Page sections">
        {HOME_SECTIONS.map(({ id, label }) => (
            <ScrollLink
                key={id}
                href={`#${id}`}
                aria-label={`${label} section`}
                className={`${selectedPage === id ? activeDotClasses : 'bg-dark-grey'} w-3 h-3 rounded-full`}
                onClick={() => setSelectedPage(id)}
            />
        ))}
    </div>
);

export default DotGroup;
