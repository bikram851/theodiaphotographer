const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isGlobalSyncEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function getHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

/**
 * Creates a new global visit record in Supabase `site_visits` table.
 */
export async function recordGlobalVisitStart(visit) {
  if (!isGlobalSyncEnabled) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_visits`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'return=minimal' }),
      body: JSON.stringify({
        visit_id: visit.id,
        started_at: visit.startedAt,
        duration_seconds: visit.durationSeconds || 0,
        max_scroll: visit.maxScroll || 0,
        sections: visit.sections || ['hero'],
        device: visit.device,
        source: visit.source,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Updates an existing global visit record with latest duration, scroll depth, and sections.
 * Uses keepalive: true so updates succeed even when a visitor closes the tab.
 */
export async function updateGlobalVisit(visitId, patch) {
  if (!isGlobalSyncEnabled || !visitId) return false;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_visits?visit_id=eq.${encodeURIComponent(visitId)}`,
      {
        method: 'PATCH',
        keepalive: true,
        headers: getHeaders({ Prefer: 'return=minimal' }),
        body: JSON.stringify(patch),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Fetches the latest global visits across all devices and users.
 */
export async function fetchGlobalVisits(limit = 100) {
  if (!isGlobalSyncEnabled) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_visits?select=visit_id,started_at,duration_seconds,max_scroll,sections,device,source&order=started_at.desc&limit=${limit}`,
      {
        headers: getHeaders(),
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;

    return rows.map((r, idx) => ({
      id: r.visit_id,
      visitNumber: rows.length - idx,
      startedAt: r.started_at,
      durationSeconds: r.duration_seconds || 0,
      maxScroll: r.max_scroll || 0,
      sections: Array.isArray(r.sections) ? r.sections : [],
      device: r.device || 'Unknown',
      source: r.source || 'Direct',
    }));
  } catch {
    return null;
  }
}
