import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircle,
  faGear,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

function SideUsers() {
  return (
    <div className="side-users w-full">
      <h1 className="text-white text-3xl mb-5 p-5 header-title">
        <span className="text-green-500 ">I</span>Message
      </h1>
      <div className="my-info flex content-between items-center w-full p-5 gap-4">
        <div className="details flex">
          <img src="/default.jpg" alt="user" className="user-img " />

          <div className="relative  ">
            <p className="text-white">Mostafa Gohr</p>
            <div className="relative flex content-center items-center">
              <span className="text-green-500">Online</span>
              <FontAwesomeIcon
                icon={faCircle}
                className="absolute bottom-0 right-0 text-xs text-green-500"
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
    </div>
  );
}

export default SideUsers;
