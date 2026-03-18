import Header from "./Header"
import "./index.css"
import Gym from "../../back-gropund-image/Gym.png"


function Home (){
return(
    <>
     <img src={Gym} className="back-ground" />

        <Header/>
    <section className="section">
        <div className="Description">
            <h2>
                Hi This IS JOHN
            </h2>
            <h1>
                GYM TRAINER 
            </h1>
            <button>My Courses</button>
        </div>
    </section>
    </>


)

}

export default Home; 