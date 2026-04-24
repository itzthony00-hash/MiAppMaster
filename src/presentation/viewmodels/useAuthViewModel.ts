import { useState } from "react";

export const useAuthViewModel = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);



    const login = async () => {
        setLoading(true)
        setLoading(false)
    }

    return {
        loading,
        error,
        login
    }

};