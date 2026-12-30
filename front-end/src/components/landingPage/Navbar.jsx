import { SignInButton, SignUpButton } from "@clerk/react";
import { useState } from "react";

function Navbar() {
  const [activeTap, setActiveTap] = useState("home");
  const taps = [
    {
      id: "home",
      label: "Home",
    },
    {
      id: "features",
      label: "Features",
    },
    {
      id: "about",
      label: "About",
    },
  ];
  return (
    <header
      className="flex flex-col justify-between  items-center bg-slate-800 p-5  rounded-2xl md:flex-row"
      style={{ margin: "25px" }}
    >
      <div className="header-land flex items-center gap-5 w-1/3 md:justify-start md:w-auto">
        <img src="/logo.png" alt="logo" className="w-10 h-10 rounded-full" />
        <h2 className="text-white text-xl font-bold">
          <span className="text-green-500">I</span> Message
        </h2>
      </div>
      <nav className="text-white flex flex-col sm:flex-row flex-wrap items-center justify-between gap-6  md:w-1/2">
        <div className="flex items-center gap-6">
          {taps.map((el) => {
            return (
              <button
                key={el.id}
                className={`${el.id === activeTap ? "text-blue-400 underline  underline-offset-8" : "text-white"} transition cursor-pointer`}
                onClick={() => setActiveTap(el.id)}
              >
                {el.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3  sm:gap-4">
          <SignInButton mode="modal">
            <button
              type="button"
              className="bg-blue-500 py-2.5 px-4 sm:px-5 rounded-2xl  hover:bg-blue-600 transition sm:text-base"
            >
              Sign In
            </button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button
              type="button"
              className="bg-green-500 py-2.5 px-4 sm:px-5 rounded-2xl  hover:bg-green-600 transition sm:text-base"
            >
              Sign Up
            </button>
          </SignUpButton>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
