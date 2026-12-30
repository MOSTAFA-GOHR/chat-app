import Sidebar from "./sidebar/Sidebar";
import ChatPage from "./chat/ChatPage";
import useCurrentUser from "../hooks/useCurrentUser";
function MainPage() {
  const { user, error, loading } = useCurrentUser();

  if (loading || error)
    return (
      <div
        className="w-full h-screen text-4xl flex justify-center items-center text-white"
        style={{ backgroundColor: "oklch(20.8% 0.042 265.755)" }}
      >
        {error ? error : " Loading..."}
      </div>
    );

  return (
    <main className="flex w-full h-screen overflow-hidden">
      <Sidebar user={user} />
      <ChatPage />
    </main>
  );
}

export default MainPage;
