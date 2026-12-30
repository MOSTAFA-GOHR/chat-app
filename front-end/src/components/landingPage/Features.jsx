import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faImage,
  faShieldHalved,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

function Features() {
  return (
    <footer className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
      <div className="flex items-center gap-3 p-5 bg-slate-800 rounded-2xl">
        <FontAwesomeIcon icon={faBolt} className="text-3xl text-green-400" />
        <div className="text-white">
          <h3 className="font-bold">Real-Time Messaging</h3>
          <p className="text-gray-400 text-xs">Instant delivery, always</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-5 bg-slate-800 rounded-2xl">
        <FontAwesomeIcon icon={faUsers} className="text-3xl text-blue-400" />
        <div className="text-white">
          <h3 className="font-bold">Online Users</h3>
          <p className="text-gray-400 text-xs">See who is online</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-5 bg-slate-800 rounded-2xl">
        <FontAwesomeIcon icon={faImage} className="text-3xl text-purple-500" />
        <div className="text-white">
          <h3 className="font-bold">Share Media</h3>
          <p className="text-gray-400 text-xs">
            Share images and videos easily
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-5 bg-slate-800 rounded-2xl">
        <FontAwesomeIcon
          icon={faShieldHalved}
          className="text-3xl text-green-400"
        />
        <div className="text-white">
          <h3 className="font-bold">Secure & Private</h3>
          <p className="text-gray-400 text-xs">Your conversations are safe</p>
        </div>
      </div>
    </footer>
  );
}

export default Features;
