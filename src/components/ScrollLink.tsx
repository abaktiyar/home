import { AnchorHTMLAttributes, MouseEvent } from 'react';

interface ScrollLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
}

const ScrollLink = ({ href, onClick, children, ...rest }: ScrollLinkProps) => {
    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        // HashRouter would treat "#section" as a route, so scroll manually instead.
        e.preventDefault();
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        onClick?.(e);
    };

    return (
        <a href={href} onClick={handleClick} {...rest}>
            {children}
        </a>
    );
};

export default ScrollLink;
