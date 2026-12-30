import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

function UserConv({ conversation, onClick }) {
  const { user } = conversation;
  return (
    <div
      onClick={onClick}
      className="mt-3 flex justify-between items-center gap-2 p-3 rounded-lg hover:bg-slate-700 cursor-pointer transition-colors"
    >
      <div className="flex items-center min-w-0">
        <div className="relative shrink-0">
          <img
            src={user?.photo || "/default.jpg"}
            alt={user?.name || "user photo"}
            className="user-img "
          />
          <FontAwesomeIcon
            icon={faCircle}
            className="absolute bottom-1/4 left-0 text-xs text-green-500"
          />
        </div>
        <div className="min-w-0 truncate">
          <h3 className="text-white">{user?.name}</h3>
          <p className="text-gray-400 text-xs">hello, my friend 😁</p>
        </div>
      </div>
      <div className="shrink-0 text-center">
        <h3 className="text-white">12:30 pm</h3>
        <p className="text-white text-xs rounded-full bg-blue-500 flex justify-center items-center p-0.5 h-5 w-5 mt-1">
          2
        </p>
      </div>
    </div>
  );
}

export default UserConv;
