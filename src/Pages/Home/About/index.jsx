import "./index.css";
import trainerImage from "./About.png";

function About() {
    return (
        <>
            <div id="about" className="About">
                <div className="about-container">
                    <div className="about-content">
                        <h1>ABOUT ME</h1>
                        <h2>PERSONAL TRAINER</h2>
                        <p>
                            I'm a certified personal trainer with over 10 years of experience in fitness training and nutrition. 
                            My passion is helping people achieve their fitness goals through personalized workout plans and 
                            expert guidance. I specialize in strength training, weight loss, and muscle building.
                        </p>
                        <div className="stats">
                            <div className="stat">
                                <h3>500+</h3>
                                <p>Happy Clients</p>
                            </div>
                            <div className="stat">
                                <h3>10+</h3>
                                <p>Years Experience</p>
                            </div>
                            <div className="stat">
                                <h3>1000+</h3>
                                <p>Training Sessions</p>
                            </div>
                        </div>
                        <button>CONTACT ME</button>
                    </div>
                    <div className="about-image">
                        <img src={trainerImage} alt="Personal Trainer" />
                    </div>
                </div>
            </div>
        </>
    );
}

export default About;