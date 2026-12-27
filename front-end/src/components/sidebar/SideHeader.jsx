import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMessage,
  faGear,
  faUsers,
  faCircleUser,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
function SideHeader() {
  const [activeTap, setActiveTap] = useState("chats");

  const navItems = [
    { id: "chats", label: "Chats", icon: faMessage },
    { id: "online", label: "Online", icon: faUsers },
    { id: "profile", label: "User", icon: faCircleUser },
    { id: "settings", label: "Settings", icon: faGear },
  ];

  return (
    <div className="sideHeader felx felx-col items-center h-full py-4 ">
      <div className="mb-10">
        <img src="/logo.png" alt="Logo" className="logo w-10" />
      </div>
      <ul className="flex flex-col items-center gap-4 w-full">
        {navItems.map((el) => {
          return (
            <li key={el.id} className="w-full">
              <button
                onClick={() => setActiveTap(el.id)}
                className={`flex flex-col content-center items-center w-full p-3 duration-300 ease-in hover:bg-sky-700 cursor-pointer rounded-xl
            ${activeTap === el.id ? "bg-sky-700 text-white" : "text-gray-400 hover:bg-sky-700 hover:text-white"}
          `}
              >
                <FontAwesomeIcon icon={el.icon} className="text-2xl mb-2" />
                <p className="text-xs">{el.label}</p>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto">
        <button className="text-xs cursor-pointer">Log Out</button>
      </div>
    </div>
  );
}

export default SideHeader;
