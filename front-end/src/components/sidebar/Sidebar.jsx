import SideHeader from "./SideHeader";
import SideUsers from "./SideUsers";
import "./sidebar.css";

function Sidebar({ user }) {
  return (
    <div className="sidebar w-auto shrink-0">
      <SideHeader user={user} />
      <SideUsers />
    </div>
  );
}

export default Sidebar;
