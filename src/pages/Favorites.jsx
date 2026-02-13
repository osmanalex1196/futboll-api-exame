import { useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import TeamCard from "../components/TeamCard";

export default function Favorites() {
  const [fav, setFav] = useLocalStorage("favTeams", []);
  const favIds = useMemo(() => new Set(fav.map((t) => t.id)), [fav]);

  function toggleFav(team) {
    setFav(fav.filter((t) => t.id !== team.id));
  }

  return (
    <div style={{ padding: 12, display: "grid", gap: 12 }}>
      <div style={{ fontWeight: 900, fontSize: 18 }}>Favoritos</div>

      {fav.length === 0 ? (
        <p style={{ opacity: 0.7 }}>Aún no tienes favoritos.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
          {fav.map((t) => (
            <TeamCard key={t.id} team={t} isFav={favIds.has(t.id)} onFavToggle={toggleFav} />
          ))}
        </div>
      )}
    </div>
  );
}
