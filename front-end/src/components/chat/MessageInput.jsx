import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationArrow,
  faImage,
  faFaceSmile,
  faPaperclip,
} from "@fortawesome/free-solid-svg-icons";

function MessageInput() {
  return (
    <form className="message-container">
      <button type="button" aria-label="Add emoji">
        <FontAwesomeIcon
          icon={faFaceSmile}
          className="text-2xl text-white cursor-pointer"
        />
      </button>

      <input
        type="text"
        placeholder="Type a message"
        className="message-input"
      />

      <button type="button" aria-label="Attach file">
        <FontAwesomeIcon
          icon={faPaperclip}
          className="text-2xl text-white cursor-pointer"
        />
      </button>

      <button type="button" aria-label="Attach image">
        <FontAwesomeIcon
          icon={faImage}
          className="text-2xl text-white cursor-pointer"
        />
      </button>

      <button type="submit" aria-label="Send message">
        <FontAwesomeIcon
          icon={faLocationArrow}
          className="text-white p-3 bg-blue-500 rounded-2xl cursor-pointer"
        />
      </button>
    </form>
  );
}

export default MessageInput;
