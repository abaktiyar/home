import { IconType } from 'react-icons';
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

interface SocialLink {
    label: string;
    href: string;
    icon: IconType;
    isPersonal?: boolean;
}

const socialLinks: SocialLink[] = [
    { label: 'LinkedIn profile', href: 'https://www.linkedin.com/in/abaktiyar/', icon: FaLinkedin },
    { label: 'GitHub profile', href: 'https://www.github.com/abaktiyar', icon: FaGithub },
    { label: 'LeetCode profile', href: 'https://leetcode.com/u/frleren/', icon: SiLeetcode },
    { label: 'Instagram profile', href: 'https://www.instagram.com/abaktiyar_', icon: FaInstagram, isPersonal: true },
    { label: 'Facebook profile', href: 'https://www.facebook.com/asylzhan.bakhtiyar/', icon: FaFacebook, isPersonal: true },
    { label: 'YouTube channel', href: 'https://www.youtube.com/@angis27', icon: FaYoutube, isPersonal: true },
];

const SocialMediaIcons = ({ includePersonal = false }: { includePersonal?: boolean }) => {
    return (
        <div className="flex justify-center md:justify-start gap-6 my-8">
            {socialLinks
                .filter((link) => includePersonal || !link.isPersonal)
                .map(({ label, href, icon: Icon }) => (
                    <a
                        key={href}
                        aria-label={label}
                        className="hover:opacity-60 hover:scale-110 transition duration-200"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Icon size={26} aria-hidden />
                    </a>
                ))}
        </div>
    );
}

export default SocialMediaIcons;
