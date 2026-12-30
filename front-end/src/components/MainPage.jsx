import Sidebar from "./sidebar/Sidebar";
import ChatPage from "./chat/ChatPage";
import useCurrentUser from "../hooks/useCurrentUser";
import { useState } from "react";
function MainPage() {
  const { user, error, loading } = useCurrentUser();
  const [selectedUser, setSelectedUser] = useState(null);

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
      <Sidebar
        user={user}
        onSelectUser={setSelectedUser}
        selectedUser={selectedUser}
      />
      <ChatPage user={selectedUser} />
    </main>
  );
}

export default MainPage;
