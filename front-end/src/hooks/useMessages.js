import { useEffect, useState } from "react";
import { apiRequest } from "../services/Api";
import { useAuth } from "@clerk/react";
function useMessages(userId) {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const { getToken, isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    let ignore = false;

    const getResponse = async () => {
      try {
        setError(null);
        setLoading(true);
        if (!userId || !isSignedIn) {
          setMessages([]);
          setLoading(false);
          return;
        }
        const token = await getToken();
        if (ignore) return;
        const response = await apiRequest(`/api/v1/messages/${userId}`, token);
        if (ignore) return;
        setMessages(response.data.messages);
      } catch (err) {
        setError(err.message);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    if (!isLoaded) return;

    getResponse();

    return () => {
      ignore = true;
    };
  }, [getToken, isLoaded, isSignedIn, userId]);

  return { messages, error, loading };
}
export default useMessages;
