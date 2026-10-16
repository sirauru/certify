import { ChevronDown, User } from "lucide-react";
import Logo from "./Logo";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <Logo variant="light" />
            <button type="button" className="profile-button">
                <span className="profile-avatar">
                    <User size={12} aria-hidden="true" />
                </span>
                <span>Profile</span>
                <ChevronDown size={14} aria-hidden="true" />
            </button>
        </header>
    );
}

export default Header;