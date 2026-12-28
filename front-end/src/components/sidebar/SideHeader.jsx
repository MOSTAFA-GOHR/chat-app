import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMessage,
  faGear,
  faUsers,
  faCircleUser,
  faArrowRightFromBracket,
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
    <div className="sideHeader  overflow-hidden flex flex-col items-center   py-4 ">
      <div className="mb-10">
        <img src="/logo.png" alt="Logo" className="logo w-10" />
      </div>
      <div className="flex flex-col justify-between items-center h-full">
        <ul className="flex flex-col items-center gap-4 w-full">
          {navItems.map((el) => {
            return (
              <li key={el.id} className="w-full">
                <button
                  onClick={() => setActiveTap(el.id)}
                  className={`flex flex-col justify-center items-center w-full p-3 duration-300 ease-in hover:bg-sky-700 cursor-pointer rounded-xl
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

        <div className="mt-auto flex flex-col justify-around items-center gap-2">
          <FontAwesomeIcon
            icon={faArrowRightFromBracket}
            className="text-2xl"
          />
          <button className="text-xs cursor-pointer">Log Out</button>
        </div>
      </div>
    </div>
  );
}

export default SideHeader;
