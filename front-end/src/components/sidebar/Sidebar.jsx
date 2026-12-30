import useConversations from "../../hooks/useConversations";
import SideHeader from "./SideHeader";
import SideUsers from "./SideUsers";
import "./sidebar.css";

function Sidebar({ user, onSelectUser }) {
  const { conversations, error, loading } = useConversations();

  return (
    <div className="sidebar w-auto shrink-0">
      <SideHeader />
      <SideUsers
        user={user}
        conversations={conversations}
        error={error}
        loading={loading}
        onSelectUser={onSelectUser}
      />
    </div>
  );
}

export default Sidebar;
