import { useEffect, useState } from "react";
import supabase from "../lib/supabase";
import { AuthContext } from "./authContext";

function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setIsLoading(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            setSession(nextSession);
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    const value = {
        user: session ? session.user : null,
        isLoading,
        signUp: (email, password, displayName) => supabase.auth.signUp({
            email,
            password,
            options: { data: { display_name: displayName } }
        }),
        signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
        signOut: () => supabase.auth.signOut()
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;