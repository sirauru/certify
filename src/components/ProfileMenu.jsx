import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ChevronDown, User } from "lucide-react";
import useAuth from "../hooks/useAuth";
import "./ProfileMenu.css";

/*  
 * DOCU: Returns the name shown in the profile menu.  
 * @param {object} user - Signed-in Supabase user  
 * @returns {string} - Name from signup or Google, or the part of the email before the @
 *  
 */
function getDisplayName(user) {
    const metadata = user.user_metadata || {};

    return metadata.display_name || metadata.full_name || metadata.name || user.email.split("@")[0];
}

function ProfileMenu() {
    const { user, isLoading, signOut } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    const buttonRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const handlePointerDown = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                buttonRef.current.focus();
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    const handleLogout = async () => {
        await signOut();
        setIsOpen(false);
        navigate("/");
    };

    if (isLoading) {
        return null;
    }

    if (!user) {
        return (
            <nav className="auth-links" aria-label="Account">
                <Link className="auth-link" to="/login">Log in</Link>
                <Link className="auth-link auth-link--primary" to="/signup">Sign up</Link>
            </nav>
        );
    }

    return (
        <div className="profile-menu" ref={menuRef}>
            <button
                ref={buttonRef}
                type="button"
                className="profile-button"
                aria-expanded={isOpen}
                aria-controls="profile-dropdown"
                onClick={() => setIsOpen((previous) => !previous)}
            >
                <span className="profile-avatar">
                    <User size={12} aria-hidden="true" />
                </span>
                <span className="profile-name">{getDisplayName(user)}</span>
                <ChevronDown size={14} aria-hidden="true" />
            </button>
            {isOpen && (
                <div id="profile-dropdown" className="profile-dropdown">
                    <p className="profile-email">{user.email}</p>
                    <Link className="profile-item" to="/certificates" onClick={() => setIsOpen(false)}>
                        My Certificates
                    </Link>
                    <button type="button" className="profile-item" onClick={handleLogout}>
                        Log out
                    </button>
                </div>
            )}
        </div>
    );
}

export default ProfileMenu;