import { normalizeEvent } from "../utils/normalize";

export default function EventList({ title, events = [] }) {
  return (
    <div style={{ border: "1px solid #eee", borderRadius: 16, padding: 12 }}>
      <div style={{ fontWeight: 800, marginBottom: 10 }}>{title}</div>
      {events.length === 0 ? (
        <div style={{ opacity: 0.7 }}>No hay eventos.</div>
      ) : (
        <div style={{ display: "grid", gap: 8 }}>
          {events.map((e) => {
            const ev = normalizeEvent(e);
            const score =
              ev.homeScore != null && ev.awayScore != null
                ? `${ev.homeScore} - ${ev.awayScore}`
                : "vs";
            return (
              <div
                key={ev.id}
                style={{ padding: 10, border: "1px solid #f0f0f0", borderRadius: 12 }}
              >
                <div style={{ fontWeight: 700 }}>{ev.name}</div>
                <div style={{ fontSize: 12, opacity: 0.7 }}>
                  {ev.date} {ev.time ? `• ${ev.time}` : ""} • {score}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
