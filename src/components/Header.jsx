import { Link } from "react-router";
import Logo from "./Logo";
import ProfileMenu from "./ProfileMenu";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <Link to="/" className="header-home" aria-label="Certify home">
                <Logo variant="light" />
            </Link>
            <div className="header-right">
                <div id="header-actions" className="header-actions"></div>
                <ProfileMenu />
            </div>
        </header>
    );
}

export default Header;