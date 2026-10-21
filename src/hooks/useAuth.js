import { useContext } from "react";
import { AuthContext } from "../context/authContext";

/*  
 * DOCU: Returns the signed-in user, loading state, and sign up, sign in, and sign out actions.  
 * @returns {{user: object|null, isLoading: boolean, signUp: function, signIn: function, signOut: function}} - Auth state and actions  
 * @throws {Error} - When used outside AuthProvider  
 *  
 */
function useAuth() {
    const value = useContext(AuthContext);

    if (!value) {
        throw new Error("useAuth must be used inside AuthProvider.");
    }

    return value;
}

export default useAuth;