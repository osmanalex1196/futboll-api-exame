import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { tsdb } from "../api/thesportsdb";
import { normalizeTeam, formFromLastEvents } from "../utils/normalize";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EventList from "../components/EventList";

export default function Team() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);
  const [last, setLast] = useState([]);
  const [next, setNext] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const [t, l, n] = await Promise.all([
          tsdb.lookupTeam(id),
          tsdb.eventsLast(id),
          tsdb.eventsNext(id),
        ]);

        if (!alive) return;

        setTeam(normalizeTeam(t?.teams?.[0]));
        setLast(l?.results || []);
        setNext(n?.events || []);
      } catch (e) {
        if (!alive) return;
        setError(e.message || "Error cargando el equipo");
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => (alive = false);
  }, [id]);

  const form = useMemo(() => formFromLastEvents(last), [last]);

  if (loading) return <Loading label="Cargando detalles..." />;

  return (
    <div style={{ padding: 12, display: "grid", gap: 12 }}>
      <ErrorState message={error} />
      {team && (
        <div style={{ border: "1px solid #eee", borderRadius: 16, padding: 12 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {team.badge && <img src={team.badge} alt="" style={{ width: 60, height: 60 }} />}
            <div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>{team.name}</div>
              <div style={{ opacity: 0.7 }}>
                {team.league} • {team.country} • {team.stadium}
              </div>
              <div style={{ marginTop: 6 }}>
                Forma (básica): <b>W {form.w}</b> / <b>D {form.d}</b> / <b>L {form.l}</b>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 12 }}>
        <EventList title="Próximos partidos" events={next} />
        <EventList title="Últimos resultados" events={last} />
      </div>
    </div>
  );
}
