import "./Header.css"

function Header (){
    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

return(
    <header className="Header">
        <h1>JOHN</h1>
        <div className="Links">
            <nav className="Nav-links">
                <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')}>Home</a>
                <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')}>About</a>
                <a href="#courses" onClick={(e) => handleSmoothScroll(e, 'courses')}>Courses</a>
                <a href="#pricing" onClick={(e) => handleSmoothScroll(e, 'pricing')}>Pricing</a>
            </nav>
            <nav className="Contact">
                <button className="contact-btn">CONTACT ME</button>
                <a href="/register" className="register-btn">REGISTER</a>
            </nav>
        </div>
    </header>
);
}

export default Header; 