import {Outlet, Link} from 'react-router-dom';
import './navbarCss.css';

const Navbar = () => {
    return(
        <nav className="modern-navbar">
            <div className="navbar-content">
                <div className="navbar-logo">MyLMS</div>
                <ul className="navbar-links">
                    <li><Link to="/home">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/courses">Courses</Link></li>
                    <li><Link to="/register">Register</Link></li>
                    <li><Link to="/login">Login</Link></li>
                </ul>
            </div>
            <Outlet></Outlet>
        </nav>
    )
}

export default Navbar;