export function normalizeTeam(t) {
  if (!t) return null;
  return {
    id: t.idTeam,
    name: t.strTeam,
    badge: t.strTeamBadge,
    country: t.strCountry,
    league: t.strLeague,
    stadium: t.strStadium,
    desc: t.strDescriptionEN,
  };
}

export function normalizeEvent(e) {
  if (!e) return null;
  return {
    id: e.idEvent,
    name: e.strEvent,
    date: e.dateEvent,
    time: e.strTime,
    home: e.strHomeTeam,
    away: e.strAwayTeam,
    homeScore: e.intHomeScore,
    awayScore: e.intAwayScore,
    status: e.strStatus,
  };
}

export function formFromLastEvents(events = []) {
  // W/D/L desde perspectiva "home/away" no siempre es trivial con TheSportsDB,
  // así que usamos resultado simple (si hay marcador).
  // Esto sirve como “forma” básica y lo mejora la app luego si quieres.
  let w = 0, d = 0, l = 0;
  for (const ev of events) {
    const hs = Number(ev.intHomeScore);
    const as = Number(ev.intAwayScore);
    if (Number.isNaN(hs) || Number.isNaN(as)) continue;
    if (hs === as) d++;
    else if (hs > as) w++;
    else l++;
  }
  return { w, d, l };
}
