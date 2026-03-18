import "./footer.css";
import { useEffect, useRef } from 'react';

function FooterComponent() {
    const footerRef = useRef(null);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Animate individual elements with delays
                    const elements = entry.target.querySelectorAll('.footer-left, .footer-center, .footer-right, .footer-bottom');
                    elements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('animate-in');
                        }, index * 200);
                    });
                }
            });
        }, observerOptions);

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => {
            if (footerRef.current) {
                observer.unobserve(footerRef.current);
            }
        };
    }, []);

    return (
        <>
            <div className="Footer" ref={footerRef}>
                <div className="footer-content">
                    <div className="footer-left">
                        <h3>JOHN GYM</h3>
                        <p>Your personal fitness trainer</p>
                        <p>Transform your body, transform your life</p>
                    </div>
                    <div className="footer-center">
                        <h4>QUICK LINKS</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#pricing">Pricing</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-right">
                        <h4>CONTACT</h4>
                        <p><span>📍</span> 123 Fitness Street, Gym City</p>
                        <p><span>📞</span> +1 234 567 8900</p>
                        <p><span>✉️</span> john@johngym.com</p>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook">📘</a>
                            <a href="#" aria-label="Instagram">📷</a>
                            <a href="#" aria-label="Twitter">🐦</a>
                            <a href="#" aria-label="YouTube">📺</a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 John Gym. All rights reserved.</p>
                </div>
            </div>
        </>
    );
}

export default FooterComponent;
