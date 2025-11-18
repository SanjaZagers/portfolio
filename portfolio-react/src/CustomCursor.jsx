import React, { useState, useEffect } from 'react';
import "../src/styles/stylesheet.css";

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [delayedPosition, setDelayedPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const updateCursorPosition = (e) => {
            const { clientX, clientY } = e;
            setPosition({ x: clientX, y: clientY });

            setTimeout(() => {
                setDelayedPosition({
                    x: clientX,
                    y: clientY,
                });
            }, 100);
        };
        document.addEventListener('mousemove', updateCursorPosition);

        return () => {
            document.removeEventListener('mousemove', updateCursorPosition);
        };
    }, [])

    return (
        <>
            <div className="custom-cursor" style={{ left: `${position.x}px`, top: `${position.y}px` }} />
            <div className="delayed-cursor" style={{ left: `${delayedPosition.x}px`, top: `${delayedPosition.y}px` }} />
        </>
    );
};

export default CustomCursor;
