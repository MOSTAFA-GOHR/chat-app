// import {
//   Show,
//   SignInButton,
//   SignUpButton,
//   UserButton,
//   useAuth,
// } from "@clerk/react";
import Sidebar from "./components/sidebar/Sidebar";

function App() {
  // const { isLoaded } = useAuth();

  // if (!isLoaded) return <p>Loading...</p>;

  return (
    <div>
      <Sidebar />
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
