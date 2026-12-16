import { KeyboardEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ScrollLink from './ScrollLink';
import useMediaQuery from '../hooks/useMediaQuery';
import { NavItem } from '../navigation';
import menuIcon from '../assets/menu-icon.svg';
import closeIcon from '../assets/close-icon.svg';

interface NavLinkProps {
    item: NavItem;
    isSelected: boolean;
    inMobileMenu: boolean;
    onClick: () => void;
}

const NavLink = ({ item, isSelected, inMobileMenu, onClick }: NavLinkProps) => {
    const className = `relative inline-block transition duration-500 group ${isSelected ? 'text-red-500' : ''}
        ${inMobileMenu ? 'text-2xl hover:text-yellow-400' : 'text-base'}`;

    const content = (
        <>
            {item.label}
            {!inMobileMenu && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            )}
        </>
    );

    if (item.href) {
        return <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>{content}</a>;
    }
    return item.route ? (
        <Link to={item.route} className={className} onClick={onClick}>{content}</Link>
    ) : (
        <ScrollLink href={`#${item.id}`} className={className} onClick={onClick}>{content}</ScrollLink>
    );
};

interface NavbarProps {
    items: NavItem[];
    selectedPage?: string;
    onNavigate?: (id: string) => void;
}

const Navbar = ({ items, selectedPage, onNavigate }: NavbarProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isTopOfPage, setIsTopOfPage] = useState(window.scrollY === 0);
    const isAboveSmallScreen = useMediaQuery('(min-width: 768px)');
    const navbarBackground = isTopOfPage ? 'shadow-none' : 'bg-white shadow-sm border-b border-gray-100';

    useEffect(() => {
        const handleScroll = () => setIsTopOfPage(window.scrollY === 0);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
        if (e.key === 'Escape') setIsMenuOpen(false);
    };

    const navLinks = items.map((item) => (
        <NavLink
            key={item.id}
            item={item}
            isSelected={selectedPage === item.id}
            inMobileMenu={!isAboveSmallScreen}
            onClick={() => {
                onNavigate?.(item.id);
                setIsMenuOpen(false);
            }}
        />
    ));

    return (
        <nav className={`${navbarBackground} transition-[background-color,box-shadow,border-color] duration-200 z-40 w-full fixed top-0 py-3 md:py-6`} onKeyDown={handleKeyDown}>
            <div className="flex items-center justify-between mx-auto px-6 sm:px-10 md:px-16">
                <Link
                    to="/home"
                    className="font-playfair text-lg md:text-3xl font-bold flex-1 min-w-0 truncate mr-4"
                    onClick={() => onNavigate?.('home')}
                >
                    Baktiyar Assylzhan
                </Link>
                {isAboveSmallScreen ? (
                    <div className="flex justify-between gap-16 font-opensans text-sm font-semibold">
                        {navLinks}
                    </div>
                ) : (
                    <div className="shrink-0">
                        <button
                            className='rounded-full bg-red-500 p-2'
                            onClick={() => setIsMenuOpen(true)}
                            aria-label="Open navigation menu"
                            aria-expanded={isMenuOpen}
                        >
                            <img alt="" className="brightness-0" src={menuIcon} />
                        </button>

                        {isMenuOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -1000 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                className="fixed top-0 left-0 w-full h-full bg-black text-white p-4 overflow-y-auto z-50"
                            >
                                <div className='flex flex-col items-center justify-center gap-6 h-full'>
                                    {navLinks}
                                </div>
                                <button
                                    className='absolute right-6 sm:right-10 top-3 rounded-full bg-red-500 p-2'
                                    onClick={() => setIsMenuOpen(false)}
                                    aria-label="Close navigation menu"
                                >
                                    <img alt="" className="brightness-0" src={closeIcon} />
                                </button>
                            </motion.div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
