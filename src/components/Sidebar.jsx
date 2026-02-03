import { useNavigate } from "react-router-dom";

function Sidebar({ menuItems, onSelect }) {
  const navigate = useNavigate();

  const handleClick = (item) => {
    if (item === "Logout") {
      navigate("/");
    } else if (onSelect) {
      onSelect(item);
    }
  };

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        backgroundColor: "#229b8b",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      {menuItems.map((item) => (
        <button
          key={item}
          onClick={() => handleClick(item)}
          style={{
            background: "none",
            border: "none",
            color: "white",
            textAlign: "left",
            padding: "12px 10px",
            marginBottom: "10px",
            cursor: "pointer",
            fontSize: "16px",
            borderRadius: "6px",
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default Sidebar;
