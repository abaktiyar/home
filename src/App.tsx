import { useLayoutEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom';
import Home from './components/Home';
import ResumePage from './components/ResumePage';

// The browser would restore scroll before the previous page re-renders, clamping it to the current page's height.
history.scrollRestoration = 'manual';
const scrollPositions = new Map<string, number>();

const App = () => {
    const { key } = useLocation();
    const navigationType = useNavigationType();

    useLayoutEffect(() => {
        window.scrollTo(0, navigationType === 'POP' ? scrollPositions.get(key) ?? 0 : 0);

        const savePosition = () => scrollPositions.set(key, window.scrollY);
        window.addEventListener('scroll', savePosition);
        return () => window.removeEventListener('scroll', savePosition);
    }, [key, navigationType]);

    return (
        <div className="app">
            <Routes>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Home />} />
                <Route path="/resume" element={<ResumePage />} />
            </Routes>
        </div>
    );
};

export default App;
