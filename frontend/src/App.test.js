import { render, screen } from '@testing-library/react';
import App from './App';

// Mock framer-motion to avoid ESM issues in Jest
jest.mock('framer-motion', () => ({
    motion: {
        div: ({ children, ...props }) => <div {...props}>{children}</div>,
        h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
        p: ({ children, ...props }) => <p {...props}>{children}</p>,
        span: ({ children, ...props }) => <span {...props}>{children}</span>,
        section: ({ children, ...props }) => <section {...props}>{children}</section>,
        button: ({ children, ...props }) => <button {...props}>{children}</button>,
        i: ({ children, ...props }) => <i {...props}>{children}</i>,
    },
    useScroll: () => ({ scrollY: { on: jest.fn() } }),
    useTransform: () => jest.fn(),
    AnimatePresence: ({ children }) => <>{children}</>,
}));

// Mock axios
jest.mock('axios', () => ({
    get: jest.fn(() => Promise.resolve({ data: {} })),
    post: jest.fn(() => Promise.resolve({ data: {} })),
    create: jest.fn(() => ({
        get: jest.fn(() => Promise.resolve({ data: {} })),
        post: jest.fn(() => Promise.resolve({ data: {} })),
        interceptors: {
            request: { use: jest.fn(), eject: jest.fn() },
            response: { use: jest.fn(), eject: jest.fn() }
        }
    })),
}));

test('renders hero text', () => {
    render(<App />);
    const linkElement = screen.getByText(/Transform Your/i);
    expect(linkElement).toBeInTheDocument();
    const bodyElement = screen.getByText(/Body/i);
    expect(bodyElement).toBeInTheDocument();
});

test('renders join button', () => {
    render(<App />);
    const buttonElement = screen.getByText(/Start Your Journey/i);
    expect(buttonElement).toBeInTheDocument();
});
