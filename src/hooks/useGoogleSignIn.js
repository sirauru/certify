import { useEffect, useState } from "react";
import useAuth from "./useAuth";
import { rememberDestination } from "../lib/authRedirect";

/*  
 * DOCU: Starts Google sign-in and tracks its loading and error state.  
 * @param {string} destination - In-app path to open after sign-in  
 * @returns {{start: function, isLoading: boolean, error: string}} - Start action, loading flag, and error message  
 *  
 */
function useGoogleSignIn(destination) {
    const { signInWithGoogle } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const handlePageShow = (event) => {
            if (event.persisted) {
                setIsLoading(false);
            }
        };

        window.addEventListener("pageshow", handlePageShow);

        return () => window.removeEventListener("pageshow", handlePageShow);
    }, []);

    const start = async () => {
        setError("");
        setIsLoading(true);
        rememberDestination(destination);

        const { error: signInError } = await signInWithGoogle();

        if (signInError) {
            setError("Couldn't start Google sign-in. Please try again.");
            setIsLoading(false);
        }
    };

    return { start, isLoading, error };
}

export default useGoogleSignIn;