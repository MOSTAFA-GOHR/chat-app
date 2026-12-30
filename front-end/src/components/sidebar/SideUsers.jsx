import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faGear,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import OnlineUser from "./OnlineUser";
import UserConv from "./UserConv";

function SideUsers({ user, conversations, loading, error, onSelectUser }) {
  return (
    <div className="side-users flex-1 min-w-0 w-full h-screen flex flex-col overflow-hidden">
      <h1 className="text-white text-3xl mb-5 p-5 header-title">
        <span className="text-green-500 ">I</span>Message
      </h1>
      <div className="my-info flex justify-between items-center w-full p-5 gap-4">
        <div className="details flex">
          <img
            src={user?.photo || "/default.jpg"}
            alt={user?.name || "User"}
            className="user-img "
          />

          <div className="relative  ">
            <p className="text-white">{user?.name}</p>
            <div className="relative flex justify-center items-center">
              <span className="text-green-500">Online</span>
              <FontAwesomeIcon
                icon={faCircle}
                className="absolute bottom-1/4 right-0 text-xs text-green-500"
              />
            </div>
          </div>
        </div>
        <FontAwesomeIcon icon={faGear} className="text-gray-500" />
      </div>

      <div className="input-container">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
        <input type="text" placeholder="Search Users..." />
      </div>

      <div className="online-user p-5 w-full">
        <div className=" flex justify-between w-full">
          <div className="relative flex justify-center items-center ">
            <span className="text-white pl-5">Online Users</span>
            <FontAwesomeIcon
              icon={faCircle}
              className="absolute bottom-1/4 left-0 text-xs text-green-500"
            />
          </div>
          <button className="text-blue-500 cursor-pointer">See all</button>
        </div>

        <div className="pt-3 flex justify-center items-center overflow-x-auto mt-5">
          <OnlineUser />
          <OnlineUser />
          <OnlineUser />
          <OnlineUser />
          <OnlineUser />
        </div>
      </div>
      <div className="p-5 w-full flex flex-col flex-1 min-h-0">
        <div className=" flex justify-between w-full">
          <p className="text-white ">Conversations</p>
          <button className="text-blue-500 cursor-pointer">See all</button>
        </div>

        <div className="flex flex-col flex-1 mt-5 min-h-0 overflow-y-auto">
          {loading ? (
            <p className="text-gray-400">Loading conversations...</p>
          ) : error ? (
            <p className="text-red-400">{error}</p>
          ) : conversations.length === 0 ? (
            <p className="text-gray-400">No conversations yet.</p>
          ) : (
            conversations.map((el) => (
              <UserConv
                key={el._id}
                conversation={el}
                onClick={() => onSelectUser(el.user)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default SideUsers;
