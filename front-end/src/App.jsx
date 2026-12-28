// import {
//   Show,
//   SignInButton,
//   SignUpButton,
//   UserButton,
//   useAuth,
// } from "@clerk/react";
import ChatPage from "./components/chat/ChatPage";
import Sidebar from "./components/sidebar/Sidebar";

function App() {
  // const { isLoaded } = useAuth();

  // if (!isLoaded) return <p>Loading...</p>;

  return (
    <div
      className="flex"
      style={{ backgroundColor: "oklch(20.8% 0.042 265.755)" }}
    >
      <Sidebar />
      <ChatPage />
      {/* <header>
        <Show when="signed-out">
          <SignInButton mode="modal" />
          <SignUpButton mode="modal" />
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header> */}
    </div>
  );
}

export default App;
