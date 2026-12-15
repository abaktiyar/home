import { Link } from 'react-router-dom';

const ResumeButton = () => (
    <Link
        className="inline-block whitespace-nowrap bg-red-500 border-2 border-red-500 text-white rounded-lg py-3 px-7 font-semibold
            hover:bg-red-600 hover:border-red-600 transition duration-500"
        to="/resume"
    >
        Resume
    </Link>
);

export default ResumeButton;
