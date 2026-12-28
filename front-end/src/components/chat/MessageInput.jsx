import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationArrow,
  faImage,
  faFaceSmile,
} from "@fortawesome/free-solid-svg-icons";

function MessageInput() {
  return (
    <div className="message-container bg-slate-800 ">
      <FontAwesomeIcon icon={faFaceSmile} className="text-3xl text-white" />
      <input
        type="text"
        placeholder="Type a message"
        className="message-input"
      />

      <FontAwesomeIcon icon={faImage} className="text-3xl text-white" />
      <FontAwesomeIcon
        icon={faLocationArrow}
        className="  text-white p-3 bg-blue-500 rounded-2xl"
      />
    </div>
  );
}

export default MessageInput;
