import { Link } from "react-router-dom";

const Home =()=>{
    return(
        <div className="home">
            <p>Hello, I am</p>
            <h1>Nutan Shinde</h1>
            <h3>Java Full Stack Developer Student</h3>
            <p>I am a Computer Science student Who enjoys building websites.</p>
            <Link to="/projects" className="btn">View My Projects</Link>

        </div>
    );
};
export default Home;
