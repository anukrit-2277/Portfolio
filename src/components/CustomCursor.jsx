import { useEffect, useState } from 'react';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseOver = (e) => {
            if (e.target.closest('a, button, [data-cursor-hover]')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [isVisible]);

    // Hide on mobile
    if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

    return (
        <>
            {/* Main dot */}
            <div
                className="fixed pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    left: position.x - 4,
                    top: position.y - 4,
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#00d4ff',
                    opacity: isVisible ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                }}
            />
            {/* Glow ring */}
            <div
                className="fixed pointer-events-none z-[9998]"
                style={{
                    left: position.x - (isHovering ? 24 : 16),
                    top: position.y - (isHovering ? 24 : 16),
                    width: isHovering ? '48px' : '32px',
                    height: isHovering ? '48px' : '32px',
                    borderRadius: '50%',
                    border: '1.5px solid rgba(0, 212, 255, 0.5)',
                    boxShadow: isHovering
                        ? '0 0 20px rgba(0, 212, 255, 0.4), inset 0 0 20px rgba(0, 212, 255, 0.1)'
                        : '0 0 10px rgba(0, 212, 255, 0.2)',
                    opacity: isVisible ? 1 : 0,
                    transition: 'width 0.3s ease, height 0.3s ease, left 0.15s ease, top 0.15s ease, opacity 0.3s ease, box-shadow 0.3s ease',
                }}
            />
        </>
    );
};

export default CustomCursor;
