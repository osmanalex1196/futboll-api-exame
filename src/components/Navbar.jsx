import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "14px 20px",
        marginBottom: 20,
        background: "rgba(0,0,0,0.6)",
        borderRadius: 16,
        backdropFilter: "blur(8px)",
      }}
    >
      <Link
        to="/"
        style={{
          fontWeight: 900,
          fontSize: 22,
          color: "#00ff87",
          textDecoration: "none",
        }}
      >
        ⚽ Marcador por Osman Ochoa
      </Link>

      <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
        <MenuLink to="/">Home</MenuLink>
        <MenuLink to="/compare">Compare</MenuLink>
        <MenuLink to="/favorites">Favorites</MenuLink>
      </div>
    </div>
  );
}

function MenuLink({ to, children }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        padding: "6px 14px",
        borderRadius: 12,
        color: isActive ? "#000" : "#fff",
        background: isActive ? "#00ff87" : "transparent",
        fontWeight: 600,
        textDecoration: "none",
      })}
    >
      {children}
    </NavLink>
  );
}
