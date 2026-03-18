import { useState } from 'react';
import "./index.css";
import build from "./build.png";

function Index(){
    const [hoveredImage, setHoveredImage] = useState(null);

    const handleMouseEnter = (index) => {
        setHoveredImage(index);
    };

    const handleMouseLeave = () => {
        setHoveredImage(null);
    };

    return (
    <>
    <div className="Cards">
        <div className="image-grid">
            <div className="image-wrapper" onMouseEnter={() => handleMouseEnter(0)} onMouseLeave={handleMouseLeave}>
                <img src={build} alt="build" />
                {hoveredImage === 0 && (
                    <div className="overlay">
                        <p className="overlay-text">MUSCLE GAINING</p>
                        <div className="overlay-icon">
                            <div className="triangle"></div>
                            <span className="plus">+</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="image-wrapper" onMouseEnter={() => handleMouseEnter(1)} onMouseLeave={handleMouseLeave}>
                <img src={build} alt="build" />
                {hoveredImage === 1 && (
                    <div className="overlay">
                        <p className="overlay-text">STRENGTH TRAINING</p>
                        <div className="overlay-icon">
                            <div className="triangle"></div>
                            <span className="plus">+</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="image-wrapper" onMouseEnter={() => handleMouseEnter(2)} onMouseLeave={handleMouseLeave}>
                <img src={build} alt="build" />
                {hoveredImage === 2 && (
                    <div className="overlay">
                        <p className="overlay-text">CARDIO WORKOUT</p>
                        <div className="overlay-icon">
                            <div className="triangle"></div>
                            <span className="plus">+</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="image-wrapper" onMouseEnter={() => handleMouseEnter(3)} onMouseLeave={handleMouseLeave}>
                <img src={build} alt="build" />
                {hoveredImage === 3 && (
                    <div className="overlay">
                        <p className="overlay-text">WEIGHT LOSS</p>
                        <div className="overlay-icon">
                            <div className="triangle"></div>
                            <span className="plus">+</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="image-wrapper" onMouseEnter={() => handleMouseEnter(4)} onMouseLeave={handleMouseLeave}>
                <img src={build} alt="build" />
                {hoveredImage === 4 && (
                    <div className="overlay">
                        <p className="overlay-text">FLEXIBILITY</p>
                        <div className="overlay-icon">
                            <div className="triangle"></div>
                            <span className="plus">+</span>
                        </div>
                    </div>
                )}
            </div>
            <div className="image-wrapper" onMouseEnter={() => handleMouseEnter(5)} onMouseLeave={handleMouseLeave}>
                <img src={build} alt="build" />
                {hoveredImage === 5 && (
                    <div className="overlay">
                        <p className="overlay-text">ENDURANCE</p>
                        <div className="overlay-icon">
                            <div className="triangle"></div>
                            <span className="plus">+</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
    </>
)
}

export default Index;