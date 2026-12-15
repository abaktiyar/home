export interface NavItem {
    id: string;
    label: string;
    route?: string;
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
