import { CVLink } from './assets/resumeData';

export interface NavItem {
    id: string;
    label: string;
    route?: string;
    href?: string;
}

export const NAV_ITEMS: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'resume', label: 'Resume', route: '/resume' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];

export const HOME_SECTIONS = NAV_ITEMS.filter((item) => !item.route);

export const RESUME_NAV_ITEMS: NavItem[] = [
    { id: 'home', label: 'Home', route: '/home' },
    { id: 'cv', label: 'Open CV', href: CVLink },
    { id: 'github', label: 'GitHub', href: 'https://www.github.com/abaktiyar' },
];
