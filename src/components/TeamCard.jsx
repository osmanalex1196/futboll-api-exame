import { Link } from "react-router-dom";

export default function TeamCard({ team, onFavToggle, isFav }) {
  return (
    <div style={{ border: "1px solid #eee", borderRadius: 16, padding: 12 }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {team.badge && <img src={team.badge} alt="" style={{ width: 44, height: 44 }} />}
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700 }}>{team.name}</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>
            {team.league} • {team.country}
          </div>
        </div>

        <button onClick={() => onFavToggle(team)} style={{ padding: "8px 10px" }}>
          {isFav ? "★" : "☆"}
        </button>
      </div>

      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <Link to={`/team/${team.id}`}>Details</Link>
      </div>
    </div>
  );
}
