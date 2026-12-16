import SocialMediaIcons from './SocialMediaIcons';

const Footer = () => {
    return (
        <footer className="bg-gray-900 pt-6 pb-24 md:pb-10">
            <div className="section-container">
                <div className="text-white">
                    <SocialMediaIcons includePersonal />
                </div>
                <div className="md:flex md:justify-between md:items-baseline text-center md:text-left">
                    <p className='font-playfair font-semibold text-2xl text-white'>Baktiyar Assylzhan</p>
                    <p className="font-playfair text-gray-400 mt-2 md:mt-0">Software Engineer · Open to opportunities</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
