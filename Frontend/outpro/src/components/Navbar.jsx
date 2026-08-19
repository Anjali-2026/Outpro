import {Link} from "react-router-dom";
import logo from "../assets/outpro.png";

function Navbar(){
    return(
        <nav className="navbar">
            <img src={logo} className="logo"></img>
            <h2 className="outpro_head">OUTPRO.INDIA</h2>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/features">Features</Link>
                <Link to="/about">About</Link>
                <Link to="/login">Login</Link>
                <Link to="/register" className="get-started">Get started</Link>
            </div>
        </nav>
    );

}

export default Navbar;