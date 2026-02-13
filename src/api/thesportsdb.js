const BASE = "https://www.thesportsdb.com/api/v1/json/3";

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const tsdb = {
  searchTeams: (q) =>
    getJson(`${BASE}/searchteams.php?t=${encodeURIComponent(q)}`),

  lookupTeam: (id) =>
    getJson(`${BASE}/lookupteam.php?id=${encodeURIComponent(id)}`),

  eventsLast: (id) =>
    getJson(`${BASE}/eventslast.php?id=${encodeURIComponent(id)}`),

  eventsNext: (id) =>
    getJson(`${BASE}/eventsnext.php?id=${encodeURIComponent(id)}`),
};
