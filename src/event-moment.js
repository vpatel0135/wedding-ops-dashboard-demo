/* ==========================================================================
   WEDDING MOMENT · shared by Guest and Ops (2026-12-17)
   Keep this file byte-for-byte identical in
     azure-wedding-guest-demo/src/event-moment.js
     wedding-ops-dashboard-demo/src/event-moment.js
   so both apps always dress for the same celebration at the same minute.

   Input: the guest-facing window of each celebration ({key, start, end};
   key is the event id without "event_") and the time to judge.
   Output: {theme, mode, key}
     before   until midnight before the first celebration  theme "invite"
     live     inside a celebration's window                 theme = that event
     between  a daytime gap: already dressed for what's next theme = next event
     night    10 PM to 6 AM with nothing on                  theme = next event
     after    once the last celebration has ended            theme "keepsake"
   ========================================================================== */
const WEDDING_NIGHT_FROM = 22, WEDDING_NIGHT_UNTIL = 6;
function weddingMoment(windows, at){
  const t = at.getTime();
  const list = (windows || []).map(w=>({key:w.key, start:new Date(w.start).getTime(), end:new Date(w.end).getTime()}))
    .filter(w=>!Number.isNaN(w.start) && !Number.isNaN(w.end)).sort((a,b)=>a.start-b.start);
  if(!list.length) return {theme:"invite", mode:"before", key:null};
  const firstDay = new Date(list[0].start); firstDay.setHours(0,0,0,0);
  if(t < firstDay.getTime()) return {theme:"invite", mode:"before", key:null};
  if(t >= list[list.length-1].end) return {theme:"keepsake", mode:"after", key:null};
  const live = list.find(w=>t >= w.start && t < w.end);
  if(live) return {theme:live.key, mode:"live", key:live.key};
  const next = list.find(w=>w.start > t);
  const h = at.getHours();
  return {theme:next.key, mode:(h >= WEDDING_NIGHT_FROM || h < WEDDING_NIGHT_UNTIL) ? "night" : "between", key:next.key};
}
/* Evening celebrations wear depth; daytime ones wear warmth. */
const WEDDING_EVENING_THEMES = ["mehndi", "sangeet", "reception"];
function weddingTone(m){
  if(m.mode === "night") return "dark";
  if(m.mode === "live" && WEDDING_EVENING_THEMES.includes(m.theme)) return "dark";
  return "light";
}
/* Put the moment on <html> so the page, sheets and overlays all inherit it. */
function applyWeddingMoment(m){
  const root = document.documentElement;
  const tone = weddingTone(m);
  if(root.dataset.theme !== m.theme) root.dataset.theme = m.theme;
  if(root.dataset.mode !== m.mode) root.dataset.mode = m.mode;
  if(root.dataset.tone !== tone) root.dataset.tone = tone;
  const meta = document.querySelector('meta[name="theme-color"]');
  /* Each app's stylesheet names the browser-chrome color for the moment. */
  if(meta){ const c = getComputedStyle(root).getPropertyValue("--chrome").trim(); if(c) meta.setAttribute("content", c); }
}
