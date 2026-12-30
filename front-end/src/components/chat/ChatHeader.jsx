import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faEllipsisVertical,
} from "@fortawesome/free-solid-svg-icons";

function ChatHeader({ user }) {
  return (
    <div className="flex items-center justify-between w-full p-4 bg-slate-800 border-b border-slate-700">
      <div className="flex items-center gap-3">
        <img src="/default.jpg" alt="Ahmed Ali" className="user-img" />

        <div>
          <p className="text-white font-semibold">{user?.name}</p>
          <span className="text-green-500 text-xs">Online</span>
        </div>
      </div>

      <div className="flex items-center gap-6 text-gray-400">
        <button aria-label="Search messages">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>

        <button aria-label="More options">
          <FontAwesomeIcon icon={faEllipsisVertical} />
        </button>
      </div>
    </div>
  );
}

export default ChatHeader;
