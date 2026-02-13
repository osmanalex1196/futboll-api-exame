import { useMemo, useState } from "react";
import { tsdb } from "../api/thesportsdb";
import { useDebounce } from "../hooks/useDebounce";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { normalizeTeam } from "../utils/normalize";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import TeamCard from "../components/TeamCard";

export default function Home() {
  const [q, setQ] = useState("");
  const dq = useDebounce(q, 450);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [teams, setTeams] = useState([]);
  const [fav, setFav] = useLocalStorage("favTeams", []);

  const favIds = useMemo(() => new Set(fav.map((t) => t.id)), [fav]);

  async function runSearch(value) {
    setError("");
    setLoading(true);
    try {
      const data = await tsdb.searchTeams(value);
      const list = (data?.teams || []).map(normalizeTeam).filter(Boolean);
      setTeams(list);
    } catch (e) {
      setError(e.message || "Error buscando equipos");
      setTeams([]);
    } finally {
      setLoading(false);
    }
  }

  useMemo(() => {
    if (!dq || dq.trim().length < 2) {
      setTeams([]);
      return;
    }
    runSearch(dq.trim());
  }, [dq]); // eslint-disable-line

  function toggleFav(team) {
    if (favIds.has(team.id)) setFav(fav.filter((t) => t.id !== team.id));
    else setFav([team, ...fav].slice(0, 20));
  }

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className="card">
        <div style={{ fontWeight: 900, fontSize: 18 }}>Busca equipos</div>
        <p style={{ marginTop: 6, opacity: 0.85 }}>
          Es un Hub de partidos + favoritos + comparador (no solo “buscar y ver detalles”).
        </p>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ej: Arsenal, Barcelona, Emelec..."
          style={{ width: "100%", padding: 12, borderRadius: 12, marginTop: 10 }}
        />
      </div>

      <ErrorState message={error} />
      {loading && <Loading label="Buscando..." />}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 12,
        }}
      >
        {teams.map((t) => (
          <TeamCard
            key={t.id}
            team={t}
            isFav={favIds.has(t.id)}
            onFavToggle={toggleFav}
          />
        ))}
      </div>
    </div>
  );
}
