import { useEffect, useState } from "react";
import { apiRequest } from "../services/Api";
import { useAuth } from "@clerk/react";
function useCurrentUser() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getToken, isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    const getResponse = async () => {
      try {
        setLoading(true);
        setError(null);
        if (!isSignedIn) {
          setUser(null);
          return;
        }
        const token = await getToken();
        const response = await apiRequest("/api/v1/users/me", token);
        setUser(response.data.user);
      } catch (err) {
        setError(err.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    if (!isLoaded) return;

    getResponse();
  }, [getToken, isLoaded, isSignedIn]);

  return { user, error, loading };
}

export default useCurrentUser;
