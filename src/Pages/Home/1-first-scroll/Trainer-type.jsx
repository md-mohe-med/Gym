import "./Trainer-type.css";
import img1 from "./img1.jpg";


function TrainerType() {
    return (
        <>
        <div className="trainer-type" id="">
            <div className="card1">
                <img src={img1} alt="Personal training" />
                <h1>Personal traning</h1>
                <p>You 'll look at graphs and charts in Task One, how to approach the task and
                the language needed for a successful answer.</p>
                <button>VIEW COURSES</button>
            </div>
            
            <div className="card2">
                <img src={img1} alt="Personal training" />
                <h1>Group traning</h1>
                <p>You'll look at graphs and charts in Task One, how to approach the task and
                the language needed for a successful answer.</p>
                <button>VIEW COURSES</button>
            </div>

            
        </div>
            <div className="Offers">
            <h1>WHAT I OFFER</h1>
            <div className="offer-cards-container">
                <div className="offer-card">
                    <img src={img1} alt="Body Building" />
                    <h2>BODY BUILDING</h2>
                    <p>You'll look at graphs and charts in Task One, how to approach the task</p>
                </div>
                <div className="offer-card">
                    <img src={img1} alt="Muscle Gain" />
                    <h2>MUSCLE GAIN</h2>
                    <p>You'll look at graphs and charts in Task One, how to approach the task</p>
                </div>
                <div className="offer-card">
                    <img src={img1} alt="Weight Loss" />
                    <h2>WEIGHT LOSS</h2>
                    <p>You'll look at graphs and charts in Task One, how to approach the task</p>
                </div>
            </div>
        </div>

    
        </>
    );
}

export default TrainerType;