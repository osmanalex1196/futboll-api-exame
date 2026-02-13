import { useMemo, useState } from "react";
import { tsdb } from "../api/thesportsdb";
import { useDebounce } from "../hooks/useDebounce";
import { normalizeTeam } from "../utils/normalize";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import EventList from "../components/EventList";

function TeamPicker({ label, q, setQ, results, onPick }) {
  return (
    <div style={{ border: "1px solid #eee", borderRadius: 16, padding: 12 }}>
      <div style={{ fontWeight: 800 }}>{label}</div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar equipo..."
        style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #ddd", marginTop: 8 }}
      />
      <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
        {results.slice(0, 5).map((t) => (
          <button
            key={t.id}
            onClick={() => onPick(t)}
            style={{ textAlign: "left", padding: 10, borderRadius: 12, border: "1px solid #f0f0f0" }}
          >
            <b>{t.name}</b> <span style={{ opacity: 0.7 }}>• {t.country}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Compare() {
  const [qa, setQa] = useState("");
  const [qb, setQb] = useState("");
  const dqa = useDebounce(qa, 450);
  const dqb = useDebounce(qb, 450);

  const [listA, setListA] = useState([]);
  const [listB, setListB] = useState([]);

  const [teamA, setTeamA] = useState(null);
  const [teamB, setTeamB] = useState(null);

  const [dataA, setDataA] = useState({ last: [], next: [] });
  const [dataB, setDataB] = useState({ last: [], next: [] });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useMemo(() => {
    async function run() {
      if (!dqa || dqa.trim().length < 2) return setListA([]);
      try {
        const r = await tsdb.searchTeams(dqa.trim());
        setListA((r?.teams || []).map(normalizeTeam).filter(Boolean));
      } catch {
        setListA([]);
      }
    }
    run();
  }, [dqa]); // eslint-disable-line

  useMemo(() => {
    async function run() {
      if (!dqb || dqb.trim().length < 2) return setListB([]);
      try {
        const r = await tsdb.searchTeams(dqb.trim());
        setListB((r?.teams || []).map(normalizeTeam).filter(Boolean));
      } catch {
        setListB([]);
      }
    }
    run();
  }, [dqb]); // eslint-disable-line

  async function pickTeam(which, t) {
    setError("");
    setLoading(true);
    try {
      const [last, next] = await Promise.all([tsdb.eventsLast(t.id), tsdb.eventsNext(t.id)]);
      if (which === "A") {
        setTeamA(t);
        setDataA({ last: last?.results || [], next: next?.events || [] });
      } else {
        setTeamB(t);
        setDataB({ last: last?.results || [], next: next?.events || [] });
      }
    } catch (e) {
      setError(e.message || "Error comparando equipos");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 12, display: "grid", gap: 12 }}>
      <div style={{ fontWeight: 900, fontSize: 18 }}>Comparador de equipos</div>
      <p style={{ marginTop: -6, opacity: 0.7 }}>
        Esto hace que tu app no parezca copia: feature nuevo + layout nuevo.
      </p>

      <ErrorState message={error} />
      {loading && <Loading label="Cargando comparación..." />}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 12 }}>
        <TeamPicker label="Equipo A" q={qa} setQ={setQa} results={listA} onPick={(t) => pickTeam("A", t)} />
        <TeamPicker label="Equipo B" q={qb} setQ={setQb} results={listB} onPick={(t) => pickTeam("B", t)} />
      </div>

      {(teamA || teamB) && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 12 }}>
          <div>
            <div style={{ fontWeight: 800, marginBottom: 8 }}>{teamA ? teamA.name : "Equipo A"}</div>
            <EventList title="Próximos" events={dataA.next} />
            <div style={{ height: 10 }} />
            <EventList title="Últimos" events={dataA.last} />
          </div>

          <div>
            <div style={{ fontWeight: 800, marginBottom: 8 }}>{teamB ? teamB.name : "Equipo B"}</div>
            <EventList title="Próximos" events={dataB.next} />
            <div style={{ height: 10 }} />
            <EventList title="Últimos" events={dataB.last} />
          </div>
        </div>
      )}
    </div>
  );
}
