import LandingPage from "./components/landingPage/LandingPage";
import { useAuth } from "@clerk/react";
import MainPage from "./components/MainPage";

function App() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded)
    return (
      <div
        className="w-full h-screen text-4xl flex justify-center items-center text-white"
        style={{ backgroundColor: "oklch(20.8% 0.042 265.755)" }}
      >
        Loading...
      </div>
    );

  return (
    <div style={{ backgroundColor: "oklch(20.8% 0.042 265.755)" }}>
      {isSignedIn ? <MainPage /> : <LandingPage />}
    </div>
  );
}

export default App;
