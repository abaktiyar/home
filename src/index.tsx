import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { HashRouter } from 'react-router-dom';

let titleBeforeBlur = document.title;
window.addEventListener('blur', () => {
    titleBeforeBlur = document.title;
    document.title = 'Come back here';
});
window.addEventListener('focus', () => {
    document.title = titleBeforeBlur;
});

const root = ReactDOM.createRoot(document.getElementById('root')!);

root.render(
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
    </HashRouter>
);
