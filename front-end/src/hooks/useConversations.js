import { useEffect, useState } from "react";
import { apiRequest } from "../services/Api";
import { useAuth } from "@clerk/react";
function useConversations() {
  const [conversations, setConversations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const { getToken, isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    const getResponse = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!isSignedIn) {
          setConversations([]);
          return;
        }
        const token = await getToken();
        const response = await apiRequest(
          "/api/v1/messages/conversations",
          token,
        );
        setConversations(response.data.conversations);
      } catch (err) {
        setError(err.message);
        setConversations([]);
      } finally {
        setLoading(false);
      }
    };

    if (!isLoaded) return;
    getResponse();
  }, [getToken, isLoaded, isSignedIn]);

  return { conversations, error, loading };
}

export default useConversations;
