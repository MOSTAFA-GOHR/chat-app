import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

function OnlineUser() {
  return (
    <div className="relative shrink-0 cursor-pointer">
      <img src="/default.jpg" alt="user" className="user-img " />
      <FontAwesomeIcon
        icon={faCircle}
        className="absolute bottom-1/4 left-0 text-xs text-green-500"
      />
    </div>
  );
}

export default OnlineUser;
