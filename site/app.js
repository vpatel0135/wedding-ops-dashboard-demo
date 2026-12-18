const EVENT_GUEST_WINDOWS = {
  "event_mehndi": ["18:00", "21:00"],
  "event_vidhi": ["09:00", "14:00"],
  "event_sangeet": ["18:00", "23:00"],
  "event_wedding": ["09:00", "14:00"],
  "event_reception": ["18:00", "23:00"]
}
;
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

// Fictional portfolio fixtures. No production data or integrations.
const weddingData = {
  "wedding": {
    "id": "wedding_demo",
    "coupleNames": "Anika & Jay",
    "primaryDate": "2027-06-12",
    "city": "Sample City",
    "hashtag": "#AJEver27"
  },
  "events": [
    {
      "id": "event_vidhi",
      "title": "Vidhi & Pithi",
      "subtitle": "Ganesh Pooja, Grah Shanti & Pithi",
      "date": "2027-06-11",
      "startTime": "2027-06-11T09:00:00",
      "endTime": "2027-06-11T14:00:00",
      "venueId": "venue_demo_1",
      "status": "upcoming",
      "ownerTeamIds": [
        "team_ritual_ranis"
      ],
      "vendorIds": [
        "vendor_demo_1",
        "vendor_demo_6",
        "vendor_demo_7"
      ],
      "weatherNote": null,
      "dressCode": "Comfortable, colorful attire — this is a hands-on ritual morning, not formalwear.",
      "lens": null
    },
    {
      "id": "event_mehndi",
      "title": "Mehndi",
      "subtitle": "Bridal mehndi & family mingling",
      "date": "2027-06-10",
      "startTime": "2027-06-10T15:00:00",
      "endTime": "2027-06-10T21:00:00",
      "venueId": "venue_demo_3",
      "status": "upcoming",
      "ownerTeamIds": [
        "team_bride_tribe"
      ],
      "vendorIds": [
        "vendor_demo_1",
        "vendor_demo_4",
        "vendor_demo_6"
      ],
      "weatherNote": null,
      "dressCode": "Bright colors and playful prints. Comfortable enough to sit through mehndi application.",
      "lens": null
    },
    {
      "id": "event_sangeet",
      "title": "Sangeet & Garba",
      "subtitle": "Performances & open dance floor",
      "date": "2027-06-11",
      "startTime": "2027-06-11T16:00:00",
      "endTime": "2027-06-11T23:30:00",
      "venueId": "venue_demo_1",
      "status": "upcoming",
      "ownerTeamIds": [],
      "vendorIds": [
        "vendor_demo_1",
        "vendor_demo_5",
        "vendor_demo_6",
        "vendor_demo_7"
      ],
      "weatherNote": null,
      "dressCode": "Festive Indian formal or fusion wear — tonight is for dancing, so choose something you can move in.",
      "lens": null
    },
    {
      "id": "event_wedding",
      "title": "Wedding Ceremony",
      "subtitle": "Baraat through Mangal Pheras",
      "date": "2027-06-12",
      "startTime": "2027-06-12T07:00:00",
      "endTime": "2027-06-12T14:00:00",
      "venueId": "venue_demo_1",
      "status": "upcoming",
      "ownerTeamIds": [
        "team_schedule_squad"
      ],
      "vendorIds": [
        "vendor_demo_1",
        "vendor_demo_2",
        "vendor_demo_3",
        "vendor_demo_5",
        "vendor_demo_6",
        "vendor_demo_7"
      ],
      "weatherNote": null,
      "dressCode": "Traditional Indian formal attire. Rich colors are welcome — please avoid white and black.",
      "lens": null
    },
    {
      "id": "event_reception",
      "title": "Reception",
      "subtitle": "Entrances, dinner & dance floor",
      "date": "2027-06-12",
      "startTime": "2027-06-12T18:00:00",
      "endTime": "2027-06-12T23:30:00",
      "venueId": "venue_demo_4",
      "status": "upcoming",
      "ownerTeamIds": [
        "team_schedule_squad"
      ],
      "vendorIds": [
        "vendor_demo_1",
        "vendor_demo_2",
        "vendor_demo_3",
        "vendor_demo_5",
        "vendor_demo_6",
        "vendor_demo_7"
      ],
      "weatherNote": null,
      "dressCode": "Indian formal or cocktail attire.",
      "lens": null
    },
    {
      "id": "event_farewell",
      "title": "Farewell Breakfast",
      "subtitle": "Breakfast and goodbyes for hotel guests",
      "date": "2027-06-13",
      "startTime": "2027-06-13T08:00:00",
      "endTime": "2027-06-13T12:30:00",
      "venueId": "venue_demo_2",
      "status": "upcoming",
      "ownerTeamIds": [],
      "vendorIds": [],
      "weatherNote": null,
      "dressCode": null,
      "lens": null
    }
  ],
  "timelineItems": [
    {
      "id": "tl_src_e05501e9b4",
      "sourceId": "tl_src_e05501e9b4",
      "sourceRow": 5,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "2:30 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T14:30:00",
      "title": "Start Getting Ready",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Getting ready at home. Meera keeps the outfit bags together.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_5b2344e009",
      "sourceId": "tl_src_5b2344e009",
      "sourceRow": 6,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "4:00 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T16:00:00",
      "title": "Family ready to leave",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_4e9f537738",
      "sourceId": "tl_src_4e9f537738",
      "sourceRow": 7,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "4:15 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T16:15:00",
      "title": "Leave home for Cultural Hall",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Two cars. Aarav’s car carries the gift trays.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_68cd228f9a",
      "sourceId": "tl_src_68cd228f9a",
      "sourceRow": 8,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "5:15 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T17:15:00",
      "title": "Arrive at Cultural Hall",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_7c21cdaf15",
      "sourceId": "tl_src_7c21cdaf15",
      "sourceRow": 9,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "5:00 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T17:00:00",
      "title": "Henna artists arrive",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Henna by Farah, four artists. Bridal henna starts in the side room once Anika arrives.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_0cf2cf2e88",
      "sourceId": "tl_src_0cf2cf2e88",
      "sourceRow": 10,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "5:30 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T17:30:00",
      "title": "Setup check",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Floor cushions, henna stations, welcome table and string lights.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_2e5c16f83c",
      "sourceId": "tl_src_2e5c16f83c",
      "sourceRow": 11,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "5:30 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T17:30:00",
      "title": "Photographer arrives",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Golden Hour Studio (Sam). Priya has the family photo list.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_2b9c5e8d20",
      "sourceId": "tl_src_2b9c5e8d20",
      "sourceRow": 12,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "6:00 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T18:00:00",
      "title": "Guests arrive",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Guests Arrive",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Isha is at the welcome table with the henna sign-up sheet.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_172b347b4f",
      "sourceId": "tl_src_172b347b4f",
      "sourceRow": 13,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "6:15 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T18:15:00",
      "title": "Mehndi begins, photos and family introductions",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_166767cf47",
      "sourceId": "tl_src_166767cf47",
      "sourceRow": 14,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "6:30 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T18:30:00",
      "title": "Dinner service",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Dinner Service",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Saffron Table opens the chaat counter first, then the dinner buffet at 6:45 PM.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_3008ed1799",
      "sourceId": "tl_src_3008ed1799",
      "sourceRow": 15,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "8:30 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T20:30:00",
      "title": "Henna artists leave",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "Kiran settles the final balance with Farah.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_911fd80111",
      "sourceId": "tl_src_911fd80111",
      "sourceRow": 16,
      "sourceTab": "Mehndi",
      "sourceTimeLabel": "9:00 PM",
      "sourceDateLabel": "Jun 10, 2027",
      "eventId": "event_mehndi",
      "time": "2027-06-10T21:00:00",
      "title": "Mehndi ends",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Mehndi Ends",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_3",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ef535cf655",
      "sourceId": "tl_src_ef535cf655",
      "sourceRow": 5,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "4:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T04:00:00",
      "title": "Ladies start getting ready",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_75cc88a7bc",
      "sourceId": "tl_src_75cc88a7bc",
      "sourceRow": 6,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "4:30 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T04:30:00",
      "title": "Pick up draping auntie",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Kamla auntie drapes the saris for both mothers. Pick her up at the hotel lobby.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_a7ea531fdc",
      "sourceId": "tl_src_a7ea531fdc",
      "sourceRow": 7,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "5:30 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T05:30:00",
      "title": "Gents start getting ready",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_9a6b0cdd3a",
      "sourceId": "tl_src_9a6b0cdd3a",
      "sourceRow": 8,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "6:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T06:00:00",
      "title": "Vendor setup",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Bloom & Mandap sets both pooja areas. Saffron Table sets breakfast.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_676587f992",
      "sourceId": "tl_src_676587f992",
      "sourceRow": 9,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:00:00",
      "title": "Everyone fully ready",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_967f68a083",
      "sourceId": "tl_src_967f68a083",
      "sourceRow": 10,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:30 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:30:00",
      "title": "Leave for Garden Pavilion",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_91b0ef7dd9",
      "sourceId": "tl_src_91b0ef7dd9",
      "sourceRow": 11,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:30 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:30:00",
      "title": "Pandit arrives",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Shri Joshi starts on Jay’s side and moves between both sides.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_2a068310dc",
      "sourceId": "tl_src_2a068310dc",
      "sourceRow": 12,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:45 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:45:00",
      "title": "Arrive at Garden Pavilion",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_0a90fbb65b",
      "sourceId": "tl_src_0a90fbb65b",
      "sourceRow": 13,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:45 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:45:00",
      "title": "Jay’s pooja items in place",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Thali, kumkum, rice and coconut are in the blue tote in Sunita’s car.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_eaa8ff0f97",
      "sourceId": "tl_src_eaa8ff0f97",
      "sourceRow": 14,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:45 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:45:00",
      "title": "Anika’s pooja items in place",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Lata’s checklist is taped inside the red tote.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ee2101f4ea",
      "sourceId": "tl_src_ee2101f4ea",
      "sourceRow": 15,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "7:50 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T07:50:00",
      "title": "Immediate family at Garden Pavilion",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Needed for photos and the opening poojas.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_d077703e00",
      "sourceId": "tl_src_d077703e00",
      "sourceRow": 16,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "8:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T08:00:00",
      "title": "Photographers arrive",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_abea1dfc54",
      "sourceId": "tl_src_abea1dfc54",
      "sourceRow": 17,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "8:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T08:00:00",
      "title": "Immediate family photos",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_cd7e910bcc",
      "sourceId": "tl_src_cd7e910bcc",
      "sourceRow": 18,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "8:45 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T08:45:00",
      "title": "Guests arrive",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ad2c2c6493",
      "sourceId": "tl_src_ad2c2c6493",
      "sourceRow": 19,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "9:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T09:00:00",
      "title": "Breakfast service",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Breakfast Service",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_094df99bf9",
      "sourceId": "tl_src_094df99bf9",
      "sourceRow": 20,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "9:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T09:00:00",
      "title": "Jay’s Side — Ganesh Sthapan / Mandva / Thambli",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Jay’s Side — Ganesh Sthapan / Mandva / Thambli",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_edc173e374",
      "sourceId": "tl_src_edc173e374",
      "sourceRow": 21,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "9:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T09:00:00",
      "title": "Anika’s Side — Ganesh Sthapan / Mandwa Muhurat / Thambli / Guejda",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika’s Side — Ganesh Sthapan / Mandwa Muhurat / Thambli/ Guejda",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_c4c8c8336c",
      "sourceId": "tl_src_c4c8c8336c",
      "sourceRow": 22,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "9:45 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T09:45:00",
      "title": "Jay’s Side — Mameru",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Jay’s Side — Mameru",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_68cae5565a",
      "sourceId": "tl_src_68cae5565a",
      "sourceRow": 23,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "9:45 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T09:45:00",
      "title": "Anika’s Side — Ceremonial Pithi",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika’s Side — Ceremonial Pithi",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_3aecb62188",
      "sourceId": "tl_src_3aecb62188",
      "sourceRow": 24,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "10:05 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T10:05:00",
      "title": "Anika’s Side — Grah Shanti",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika’s Side — Grah Shanti",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_72dc5751de",
      "sourceId": "tl_src_72dc5751de",
      "sourceRow": 25,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "10:15 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T10:15:00",
      "title": "Jay’s Side — Ceremonial Pithi",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Jay’s Side — Ceremonial Pithi",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_23e95cd517",
      "sourceId": "tl_src_23e95cd517",
      "sourceRow": 26,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "10:35 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T10:35:00",
      "title": "Jay’s Side — Grah Shanti",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Jay’s Side — Grah Shanti",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_4b49cfc9e6",
      "sourceId": "tl_src_4b49cfc9e6",
      "sourceRow": 27,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "11:05 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T11:05:00",
      "title": "Anika changes for Jay’s Gotero",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_f38d612189",
      "sourceId": "tl_src_f38d612189",
      "sourceRow": 28,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "11:05 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T11:05:00",
      "title": "Anika’s Side — Mameru",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika’s Side — Mameru",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_6bb2f419cd",
      "sourceId": "tl_src_6bb2f419cd",
      "sourceRow": 29,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "11:35 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T11:35:00",
      "title": "Jay’s Side — Varadh",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Jay’s Side — Varadh",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_7610b61870",
      "sourceId": "tl_src_7610b61870",
      "sourceRow": 30,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "11:55 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T11:55:00",
      "title": "Anika’s Side — Varadh",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika’s Side — Varadh",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_b62353b9dd",
      "sourceId": "tl_src_b62353b9dd",
      "sourceRow": 31,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "12:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T12:00:00",
      "title": "Lunch service",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Lunch Service Starts",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_331a749aa3",
      "sourceId": "tl_src_331a749aa3",
      "sourceRow": 32,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "12:15 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T12:15:00",
      "title": "Haldi outfit change",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_7f96ce2b12",
      "sourceId": "tl_src_7f96ce2b12",
      "sourceRow": 33,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "12:15 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T12:15:00",
      "title": "Lunch to the couple’s suite",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_bec83ea4f5",
      "sourceId": "tl_src_bec83ea4f5",
      "sourceRow": 34,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "12:50 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T12:50:00",
      "title": "Couple enters for Haldi",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_b9bc38d07d",
      "sourceId": "tl_src_b9bc38d07d",
      "sourceRow": 35,
      "sourceTab": "Vidhi-Pithi",
      "sourceTimeLabel": "01:00:00 - 2:00:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_vidhi",
      "time": "2027-06-11T13:00:00",
      "title": "Haldi",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Haldi",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Old clothes for everyone. Towels are by the side door.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_74541f802c",
      "sourceId": "tl_src_74541f802c",
      "sourceRow": 5,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "2:30 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T14:30:00",
      "title": "Getting ready for Sangeet",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_37bb9c5114",
      "sourceId": "tl_src_37bb9c5114",
      "sourceRow": 6,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "3:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T15:00:00",
      "title": "Vendor setup",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Rhythm House sound check at 4:30 PM. Stage marks for each performance.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_e246b6312e",
      "sourceId": "tl_src_e246b6312e",
      "sourceRow": 7,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "5:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T17:00:00",
      "title": "Leave for Garden Pavilion",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_5fe8531407",
      "sourceId": "tl_src_5fe8531407",
      "sourceRow": 8,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "5:15 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T17:15:00",
      "title": "Arrive and couple portraits",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_c180f03167",
      "sourceId": "tl_src_c180f03167",
      "sourceRow": 9,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "5:30 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T17:30:00",
      "title": "Immediate family pictures",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_c188248b7c",
      "sourceId": "tl_src_c188248b7c",
      "sourceRow": 10,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "6:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T18:00:00",
      "title": "Guests arrive",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Guest arrival",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_a6880084a4",
      "sourceId": "tl_src_a6880084a4",
      "sourceRow": 11,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "6:15 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T18:15:00",
      "title": "Dinner stations open",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Dinner Stations Start",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_117f3a5290",
      "sourceId": "tl_src_117f3a5290",
      "sourceRow": 12,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "6:30 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T18:30:00",
      "title": "Anika & Jay’s entrance",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika & Jay Entrance",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Rickshaw entrance along the garden path. Dev cues the song.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_76351a18cd",
      "sourceId": "tl_src_76351a18cd",
      "sourceRow": 13,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "6:40 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T18:40:00",
      "title": "Performance — Anika’s cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_1f04d9e73a",
      "sourceId": "tl_src_1f04d9e73a",
      "sourceRow": 14,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "6:50 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T18:50:00",
      "title": "Mataji aarti",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Mataji Aarti",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_e6e14ee0ed",
      "sourceId": "tl_src_e6e14ee0ed",
      "sourceRow": 15,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:00:00",
      "title": "Sangeet program begins",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Sangeet Program",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_55b2f39101",
      "sourceId": "tl_src_55b2f39101",
      "sourceRow": 16,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:00:00",
      "title": "Singing — Mehra family aunties",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_180346f92f",
      "sourceId": "tl_src_180346f92f",
      "sourceRow": 17,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:10 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:10:00",
      "title": "Performance — Jay’s college friends",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_38aa648f45",
      "sourceId": "tl_src_38aa648f45",
      "sourceRow": 18,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:15 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:15:00",
      "title": "Performance — Anika’s friends",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_59976f07c0",
      "sourceId": "tl_src_59976f07c0",
      "sourceRow": 19,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:20 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:20:00",
      "title": "Performance — Shah cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_df4b506e4d",
      "sourceId": "tl_src_df4b506e4d",
      "sourceRow": 20,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:25 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:25:00",
      "title": "Performance — the kids",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Kids wait with Isha by the side stage.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_4b2971eb60",
      "sourceId": "tl_src_4b2971eb60",
      "sourceRow": 21,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:30 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:30:00",
      "title": "Speech — Kabir (Jay’s brother)",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_d2904fdafd",
      "sourceId": "tl_src_d2904fdafd",
      "sourceRow": 22,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:35 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:35:00",
      "title": "Performance — Mehra cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_b5279980e5",
      "sourceId": "tl_src_b5279980e5",
      "sourceRow": 23,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:40 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:40:00",
      "title": "Performance — Jay’s cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_f3fe93b98c",
      "sourceId": "tl_src_f3fe93b98c",
      "sourceRow": 24,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:45 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:45:00",
      "title": "Performance — bridesmaids",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_8beea14124",
      "sourceId": "tl_src_8beea14124",
      "sourceRow": 25,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:50 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:50:00",
      "title": "Speech — Neel (Anika’s cousin)",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_f976744ef5",
      "sourceId": "tl_src_f976744ef5",
      "sourceRow": 26,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "7:55 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T19:55:00",
      "title": "Performance — groomsmen",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_50a9719db4",
      "sourceId": "tl_src_50a9719db4",
      "sourceRow": 27,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "8:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T20:00:00",
      "title": "Performance — the parents’ surprise dance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_c9b76bd001",
      "sourceId": "tl_src_c9b76bd001",
      "sourceRow": 28,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "8:05 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T20:05:00",
      "title": "Performance — Anika & Jay",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_b4c6077829",
      "sourceId": "tl_src_b4c6077829",
      "sourceRow": 29,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "8:10 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T20:10:00",
      "title": "Skit — how Anika & Jay met",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ae81a725d7",
      "sourceId": "tl_src_ae81a725d7",
      "sourceRow": 30,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "8:35 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T20:35:00",
      "title": "Garba",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Garba (No Raas)",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_0297a0ed82",
      "sourceId": "tl_src_0297a0ed82",
      "sourceRow": 31,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "10:05 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T22:05:00",
      "title": "Open dance floor",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_10dc615b20",
      "sourceId": "tl_src_10dc615b20",
      "sourceRow": 32,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "11:00 PM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-11T23:00:00",
      "title": "Overnight decor changeover begins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Bloom & Mandap turns the pavilion for the ceremony. Kiran stays until setup starts.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_30dad289f6",
      "sourceId": "tl_src_30dad289f6",
      "sourceRow": 33,
      "sourceTab": "Sangeet",
      "sourceTimeLabel": "2:00 AM",
      "sourceDateLabel": "Jun 11, 2027",
      "eventId": "event_sangeet",
      "time": "2027-06-12T02:00:00",
      "title": "Overnight decor changeover ends",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_8ec690af33",
      "sourceId": "tl_src_8ec690af33",
      "sourceRow": 5,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "4:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T04:00:00",
      "title": "Getting ready",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_4fb73f343c",
      "sourceId": "tl_src_4fb73f343c",
      "sourceRow": 6,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "4:30 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T04:30:00",
      "title": "Pick up draping auntie",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_2a5f9659dc",
      "sourceId": "tl_src_2a5f9659dc",
      "sourceRow": 7,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "5:40 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T05:40:00",
      "title": "Jay leaves for Garden Pavilion",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_eb5c494060",
      "sourceId": "tl_src_eb5c494060",
      "sourceRow": 8,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "6:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T06:00:00",
      "title": "Vendor setup",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_1cd1b006b0",
      "sourceId": "tl_src_1cd1b006b0",
      "sourceRow": 9,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "6:00 AM - 6:30 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T06:00:00",
      "title": "Jay getting-ready photos",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_d803b1d20c",
      "sourceId": "tl_src_d803b1d20c",
      "sourceRow": 10,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "6:15 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T06:15:00",
      "title": "Anika leaves for Garden Pavilion",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_fb9a4cd0fd",
      "sourceId": "tl_src_fb9a4cd0fd",
      "sourceRow": 11,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "6:30 AM - 7:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T06:30:00",
      "title": "Anika getting-ready photos",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_e508883443",
      "sourceId": "tl_src_e508883443",
      "sourceRow": 12,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "7:00 AM -7:30 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T07:00:00",
      "title": "First look and couple portraits",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_1139517a7b",
      "sourceId": "tl_src_1139517a7b",
      "sourceRow": 13,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "7:30 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T07:30:00",
      "title": "Family and wedding party arrive",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_9188d6fba5",
      "sourceId": "tl_src_9188d6fba5",
      "sourceRow": 14,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "7:40 AM - 8:30 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T07:40:00",
      "title": "Photos: couple, family and wedding party",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_85e48dd948",
      "sourceId": "tl_src_85e48dd948",
      "sourceRow": 15,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "8:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T08:00:00",
      "title": "Pandit arrives",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ee20722924",
      "sourceId": "tl_src_ee20722924",
      "sourceRow": 16,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "8:30 AM - 10:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T08:30:00",
      "title": "Breakfast service",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Breakfast Service",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_0077ea7496",
      "sourceId": "tl_src_0077ea7496",
      "sourceRow": 17,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "8:30 AM - 8:50 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T08:30:00",
      "title": "Mandap and decor photos",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_deefb0caec",
      "sourceId": "tl_src_deefb0caec",
      "sourceRow": 18,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "8:50 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T08:50:00",
      "title": "Jay’s pre-wedding rituals",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_aec4b30cc9",
      "sourceId": "tl_src_aec4b30cc9",
      "sourceRow": 19,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "9:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T09:00:00",
      "title": "Baraat begins",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Baraat Starts",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Decorated car waits at the hotel driveway. The dhol starts at 9:00 AM.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_e1fe53e7f6",
      "sourceId": "tl_src_e1fe53e7f6",
      "sourceRow": 20,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "9:20 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T09:20:00",
      "title": "Baraat dance and welcome",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_6b6af72620",
      "sourceId": "tl_src_6b6af72620",
      "sourceRow": 21,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "9:45 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T09:45:00",
      "title": "Milni: welcome at the door",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Welcome Rituals at Door",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_25016ebdee",
      "sourceId": "tl_src_25016ebdee",
      "sourceRow": 22,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:00:00",
      "title": "Wedding ceremony",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Wedding Ceremony",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_754624a7ab",
      "sourceId": "tl_src_754624a7ab",
      "sourceRow": 23,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:10 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:10:00",
      "title": "Groom entrance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_3b5eda31a7",
      "sourceId": "tl_src_3b5eda31a7",
      "sourceRow": 24,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:15 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:15:00",
      "title": "Opening pooja",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_33321504e8",
      "sourceId": "tl_src_33321504e8",
      "sourceRow": 25,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:30 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:30:00",
      "title": "Flower girls entrance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_78c96fd616",
      "sourceId": "tl_src_78c96fd616",
      "sourceRow": 26,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:35:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:35:00",
      "title": "Wedding party entrance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_019e7a6ade",
      "sourceId": "tl_src_019e7a6ade",
      "sourceRow": 27,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:45:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:45:00",
      "title": "Candle entrances",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_04c64a6abe",
      "sourceId": "tl_src_04c64a6abe",
      "sourceRow": 28,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:50 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:50:00",
      "title": "Song for the couple — Riya & Diya",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_bbaf952c74",
      "sourceId": "tl_src_bbaf952c74",
      "sourceRow": 29,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "10:55 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T10:55:00",
      "title": "Bride entrance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Anika walks in with her mamas. Maya cues the music.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_83c4c5d525",
      "sourceId": "tl_src_83c4c5d525",
      "sourceRow": 30,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "11:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T11:00:00",
      "title": "Passed drinks",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Only after Anika is seated.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_e766e0c1a3",
      "sourceId": "tl_src_e766e0c1a3",
      "sourceRow": 31,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "11:00:00 AM - 11:55:00 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T11:00:00",
      "title": "Ceremony continues: the pheras",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_e31c05a629",
      "sourceId": "tl_src_e31c05a629",
      "sourceRow": 32,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "11:55 AM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T11:55:00",
      "title": "Couple’s photo exit",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_924f3a912e",
      "sourceId": "tl_src_924f3a912e",
      "sourceRow": 33,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "12:00:00 PM - 2:00:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T12:00:00",
      "title": "Lunch and group photos",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Lunch Service / Group Pictures by Group Number",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "Priya calls the photo groups in order.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_fb14056fac",
      "sourceId": "tl_src_fb14056fac",
      "sourceRow": 34,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "1:30 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T13:30:00",
      "title": "Quick lunch for the couple, then Vidai",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Anika & Jay Quick Lunch / Vidai",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_5297e4ecd8",
      "sourceId": "tl_src_5297e4ecd8",
      "sourceRow": 35,
      "sourceTab": "Wedding Ceremony",
      "sourceTimeLabel": "2:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_wedding",
      "time": "2027-06-12T14:00:00",
      "title": "After-wedding ritual at the Shah home",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_1",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_a82f9c27b5",
      "sourceId": "tl_src_a82f9c27b5",
      "sourceRow": 5,
      "sourceTab": "Reception",
      "sourceTimeLabel": "3:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T15:00:00",
      "title": "Vendor setup",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "Bloom & Mandap, Rhythm House and Saffron Table load in at the side entrance.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_28fb30a00f",
      "sourceId": "tl_src_28fb30a00f",
      "sourceRow": 6,
      "sourceTab": "Reception",
      "sourceTimeLabel": "3:30 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T15:30:00",
      "title": "Getting ready",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_584dd9a9a5",
      "sourceId": "tl_src_584dd9a9a5",
      "sourceRow": 7,
      "sourceTab": "Reception",
      "sourceTimeLabel": "5:30 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T17:30:00",
      "title": "Couple portraits",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_abc26e3be9",
      "sourceId": "tl_src_abc26e3be9",
      "sourceRow": 8,
      "sourceTab": "Reception",
      "sourceTimeLabel": "6:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T18:00:00",
      "title": "Cocktail hour",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Cocktail Hour ",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "Bar and passed appetizers in the foyer. The hall doors stay closed until 7:00 PM.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_456f1f3d5c",
      "sourceId": "tl_src_456f1f3d5c",
      "sourceRow": 9,
      "sourceTab": "Reception",
      "sourceTimeLabel": "6:15 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T18:15:00",
      "title": "Family pictures",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "Groups 1 to 5 on the terrace. Priya calls each group.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_2b239825dc",
      "sourceId": "tl_src_2b239825dc",
      "sourceRow": 10,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:00:00",
      "title": "Guests begin to be seated",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Guest Begin to be Seated",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "Escort cards are on the welcome table. Naina has the seating chart.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_294f3e08d1",
      "sourceId": "tl_src_294f3e08d1",
      "sourceRow": 11,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:20 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:20:00",
      "title": "All guests seated",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_bc6e62035e",
      "sourceId": "tl_src_bc6e62035e",
      "sourceRow": 12,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:35 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:35:00",
      "title": "Grand entrances",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Entrances",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_4038bdafc0",
      "sourceId": "tl_src_4038bdafc0",
      "sourceRow": 13,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:35 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:35:00",
      "title": "Entrance — Jay’s grandparents",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_05c7e7873c",
      "sourceId": "tl_src_05c7e7873c",
      "sourceRow": 14,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:37 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:37:00",
      "title": "Entrance — Anika’s grandparents",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_9aeccb5aa1",
      "sourceId": "tl_src_9aeccb5aa1",
      "sourceRow": 15,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:39 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:39:00",
      "title": "Entrance — Sunita & Vikram Shah",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_afc3e8a406",
      "sourceId": "tl_src_afc3e8a406",
      "sourceRow": 16,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:41 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:41:00",
      "title": "Entrance — Lata & Raj Mehra",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_c2befb6371",
      "sourceId": "tl_src_c2befb6371",
      "sourceRow": 17,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:43 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:43:00",
      "title": "Entrance — Kabir and Jay’s cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_8f64dc4b94",
      "sourceId": "tl_src_8f64dc4b94",
      "sourceRow": 18,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:45 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:45:00",
      "title": "Entrance — Neel and Anika’s cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_dd5a9a1905",
      "sourceId": "tl_src_dd5a9a1905",
      "sourceRow": 19,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:47 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:47:00",
      "title": "Entrance — wedding party",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_9dd11c5029",
      "sourceId": "tl_src_9dd11c5029",
      "sourceRow": 20,
      "sourceTab": "Reception",
      "sourceTimeLabel": "7:49 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T19:49:00",
      "title": "Entrance — Anika & Jay",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_641d966d02",
      "sourceId": "tl_src_641d966d02",
      "sourceRow": 21,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:00:00",
      "title": "First dance",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_a9a836abce",
      "sourceId": "tl_src_a9a836abce",
      "sourceRow": 22,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:05 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:05:00",
      "title": "Cake cutting",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ae0e77fe56",
      "sourceId": "tl_src_ae0e77fe56",
      "sourceRow": 23,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:15 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:15:00",
      "title": "Father-daughter dance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_faeb503638",
      "sourceId": "tl_src_faeb503638",
      "sourceRow": 24,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:20 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:20:00",
      "title": "Toast — Rohan (best man)",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_b4c170a828",
      "sourceId": "tl_src_b4c170a828",
      "sourceRow": 25,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:25 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:25:00",
      "title": "Toast — Meera (maid of honor)",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_700f87ea49",
      "sourceId": "tl_src_700f87ea49",
      "sourceRow": 26,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:30 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:30:00",
      "title": "Toast — Raj Mehra",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_5ed4dc77b3",
      "sourceId": "tl_src_5ed4dc77b3",
      "sourceRow": 27,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:35 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:35:00",
      "title": "Mother-son dance",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_8fb0b6fa3b",
      "sourceId": "tl_src_8fb0b6fa3b",
      "sourceRow": 28,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:40 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:40:00",
      "title": "Toast — Vikram Shah",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_af8a974295",
      "sourceId": "tl_src_af8a974295",
      "sourceRow": 29,
      "sourceTab": "Reception",
      "sourceTimeLabel": "8:50 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T20:50:00",
      "title": "Thank-you from Anika & Jay",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_ded7d6f3a9",
      "sourceId": "tl_src_ded7d6f3a9",
      "sourceRow": 30,
      "sourceTab": "Reception",
      "sourceTimeLabel": "9:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T21:00:00",
      "title": "Surprise performance — the cousins",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_8aeced0d19",
      "sourceId": "tl_src_8aeced0d19",
      "sourceRow": 31,
      "sourceTab": "Reception",
      "sourceTimeLabel": "9:05 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T21:05:00",
      "title": "Dance floor opens",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_8af0f98160",
      "sourceId": "tl_src_8af0f98160",
      "sourceRow": 32,
      "sourceTab": "Reception",
      "sourceTimeLabel": "9:30 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T21:30:00",
      "title": "Dinner service",
      "kind": "agenda",
      "audience": "public",
      "guestTitle": "Dinner Service",
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_4e12943cda",
      "sourceId": "tl_src_4e12943cda",
      "sourceRow": 33,
      "sourceTab": "Reception",
      "sourceTimeLabel": "11:00 PM",
      "sourceDateLabel": "Jun 12, 2027",
      "eventId": "event_reception",
      "time": "2027-06-12T23:00:00",
      "title": "Decor pickup",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_4",
      "notes": "Bloom & Mandap takes the centerpieces. The family keeps the welcome sign.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_d9f4e2daad",
      "sourceId": "tl_src_d9f4e2daad",
      "sourceRow": 5,
      "sourceTab": "Farewell",
      "sourceTimeLabel": "8:00 AM",
      "sourceDateLabel": "Jun 13, 2027",
      "eventId": "event_farewell",
      "time": "2027-06-13T08:00:00",
      "title": "Farewell breakfast",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_2",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_329c84c767",
      "sourceId": "tl_src_329c84c767",
      "sourceRow": 6,
      "sourceTab": "Farewell",
      "sourceTimeLabel": "11:00 AM",
      "sourceDateLabel": "Jun 13, 2027",
      "eventId": "event_farewell",
      "time": "2027-06-13T11:00:00",
      "title": "Guest departures and hotel checkout",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_2",
      "notes": "Airport shuttles at 11:15 AM and 12:30 PM.",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    },
    {
      "id": "tl_src_40488ab258",
      "sourceId": "tl_src_40488ab258",
      "sourceRow": 7,
      "sourceTab": "Farewell",
      "sourceTimeLabel": "12:30 PM",
      "sourceDateLabel": "Jun 13, 2027",
      "eventId": "event_farewell",
      "time": "2027-06-13T12:30:00",
      "title": "Final family wrap-up",
      "kind": "agenda",
      "audience": "internal",
      "guestTitle": null,
      "guestSubMoments": null,
      "audioTracks": null,
      "rollupParentId": null,
      "ownerTeamIds": [],
      "vendorIds": [],
      "venueId": "venue_demo_2",
      "notes": "",
      "status": "upcoming",
      "actualStartTime": null,
      "completedAt": null,
      "requiresAssignment": false
    }
  ],
  "teams": [
    {
      "id": "team_best_men",
      "name": "Best Men",
      "mission": "Groom support & logistics",
      "duties": [
        "Keep the groom on schedule",
        "Hold rings & essentials",
        "Lead toasts"
      ],
      "memberIds": [
        "person_demo_03",
        "person_demo_04"
      ]
    },
    {
      "id": "team_groomsmen",
      "name": "Groomsmen",
      "mission": "Day-of support for the groom",
      "duties": [
        "Baraat formation",
        "Getting-ready logistics",
        "General support"
      ],
      "memberIds": [
        "person_demo_05",
        "person_demo_06",
        "person_demo_07",
        "person_demo_08",
        "person_demo_09",
        "person_demo_10",
        "person_demo_11"
      ]
    },
    {
      "id": "team_bride_tribe",
      "name": "Bride Tribe",
      "mission": "Support bride",
      "duties": [
        "Hair and makeup touch-ups",
        "Outfit changes"
      ],
      "memberIds": [
        "person_demo_12",
        "person_demo_13",
        "person_demo_14",
        "person_demo_15"
      ]
    },
    {
      "id": "team_crisis_queens",
      "name": "Crisis Queens",
      "mission": "Chaos control",
      "duties": [
        "Emergency kit",
        "Vendor questions",
        "Errands"
      ],
      "memberIds": [
        "person_demo_16",
        "person_demo_17",
        "person_demo_18"
      ]
    },
    {
      "id": "team_vibe_managers",
      "name": "Vibe Managers",
      "mission": "Dance and entertainment",
      "duties": [
        "Dance performances",
        "DJ coordination",
        "Dance floor energy",
        "Practices",
        "Playlists"
      ],
      "memberIds": [
        "person_demo_19",
        "person_demo_20",
        "person_demo_21",
        "person_demo_22"
      ]
    },
    {
      "id": "team_paparazzi",
      "name": "The Paparazzi",
      "mission": "Content creation",
      "duties": [
        "Candids",
        "Behind-the-scenes",
        "Instagram stories",
        "Photo albums"
      ],
      "memberIds": [
        "person_demo_23",
        "person_demo_24",
        "person_demo_25",
        "person_demo_16",
        "person_demo_15"
      ]
    },
    {
      "id": "team_schedule_squad",
      "name": "Schedule Squad",
      "mission": "Time and logistics",
      "duties": [
        "Keep ceremonies on schedule",
        "Coordinate entrances",
        "Coordinator liaison"
      ],
      "memberIds": [
        "person_demo_21",
        "person_demo_26",
        "person_demo_18",
        "person_demo_20"
      ]
    },
    {
      "id": "team_ritual_ranis",
      "name": "Ritual Ranis",
      "mission": "Ritual and family coordination",
      "duties": [
        "Help with rituals",
        "Track pooja items",
        "Gather family"
      ],
      "memberIds": [
        "person_demo_27",
        "person_demo_20",
        "person_demo_16"
      ]
    }
  ],
  "people": [
    {
      "id": "person_demo_01",
      "name": "Jay",
      "role": "Groom",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "groom"
    },
    {
      "id": "person_demo_02",
      "name": "Anika",
      "role": "Bride",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_03",
      "name": "Rohan Mehta",
      "role": "Best man · Jay’s college roommate",
      "phone": "",
      "teamIds": [
        "team_best_men"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Reception coordination: entrances, toasts and cake.",
      "side": "groom"
    },
    {
      "id": "person_demo_04",
      "name": "Kabir Shah",
      "role": "Best man · Jay’s brother",
      "phone": "",
      "teamIds": [
        "team_best_men"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Gets Jay ready and keeps him on time.",
      "side": "groom"
    },
    {
      "id": "person_demo_05",
      "name": "Nikhil Rao",
      "role": "Groomsman · close friend",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "groom"
    },
    {
      "id": "person_demo_06",
      "name": "Sameer Joshi",
      "role": "Groomsman · close friend",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "groom"
    },
    {
      "id": "person_demo_07",
      "name": "Varun Iyer",
      "role": "Groomsman · close friend",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "groom"
    },
    {
      "id": "person_demo_08",
      "name": "Aditya Desai",
      "role": "Groomsman · first cousin",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "groom"
    },
    {
      "id": "person_demo_09",
      "name": "Karan Desai",
      "role": "Groomsman · first cousin",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "groom"
    },
    {
      "id": "person_demo_10",
      "name": "Dev Rao",
      "role": "Groomsman · Jay’s cousin",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Music handoffs with Rhythm House.",
      "side": "groom"
    },
    {
      "id": "person_demo_11",
      "name": "Neel Kapoor",
      "role": "Groomsman · Anika’s cousin",
      "phone": "",
      "teamIds": [
        "team_groomsmen"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Gives a Sangeet speech.",
      "side": "groom"
    },
    {
      "id": "person_demo_12",
      "name": "Priya Nair",
      "role": "Bridesmaid · Anika’s friend",
      "phone": "",
      "teamIds": [
        "team_bride_tribe"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Family photos: calls the photo groups and works with Golden Hour Studio.",
      "side": "bride"
    },
    {
      "id": "person_demo_13",
      "name": "Meera Joshi",
      "role": "Maid of honor · Anika’s friend",
      "phone": "",
      "teamIds": [
        "team_bride_tribe"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Gets Anika ready and handles her outfit changes.",
      "side": "bride"
    },
    {
      "id": "person_demo_14",
      "name": "Tara Singh",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_bride_tribe"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_15",
      "name": "Diya Malhotra",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_bride_tribe",
        "team_paparazzi"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_16",
      "name": "Riya Bhatt",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_crisis_queens",
        "team_paparazzi",
        "team_ritual_ranis"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_17",
      "name": "Isha Patel",
      "role": "Bridesmaid · Anika’s friend",
      "phone": "",
      "teamIds": [
        "team_crisis_queens"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Guest help: shuttle questions, elders and lost items.",
      "side": "bride"
    },
    {
      "id": "person_demo_18",
      "name": "Naina Gupta",
      "role": "Bridesmaid · Anika’s cousin",
      "phone": "",
      "teamIds": [
        "team_crisis_queens",
        "team_schedule_squad"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Guest seating: seating chart, place cards and late arrivals.",
      "side": "bride"
    },
    {
      "id": "person_demo_19",
      "name": "Kavya Menon",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_vibe_managers"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_20",
      "name": "Anjali Rao",
      "role": "Bridesmaid · Anika’s cousin",
      "phone": "",
      "teamIds": [
        "team_vibe_managers",
        "team_schedule_squad",
        "team_ritual_ranis"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Sangeet program: performance order and song files.",
      "side": "bride"
    },
    {
      "id": "person_demo_21",
      "name": "Sana Qureshi",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_vibe_managers",
        "team_schedule_squad"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_22",
      "name": "Leela Das",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_vibe_managers"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_23",
      "name": "Zoya Khan",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_paparazzi"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_24",
      "name": "Maya Pillai",
      "role": "Bridesmaid · Anika’s friend",
      "phone": "",
      "teamIds": [
        "team_paparazzi"
      ],
      "hotel": "Harbor Hotel",
      "notes": "Ceremony logistics: mandap items, processional and rings.",
      "side": "bride"
    },
    {
      "id": "person_demo_25",
      "name": "Ritu Verma",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_paparazzi"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_26",
      "name": "Pooja Sethi",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_schedule_squad"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_27",
      "name": "Asha Kulkarni",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [
        "team_ritual_ranis"
      ],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_28",
      "name": "Nisha Arora",
      "role": "Bridesmaid",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "",
      "side": "bride"
    },
    {
      "id": "person_demo_29",
      "name": "Sunita Shah",
      "role": "Jay’s mother",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "Leads Jay’s side of the Vidhi and its pooja items.",
      "side": "groom"
    },
    {
      "id": "person_demo_30",
      "name": "Raj Mehra",
      "role": "Anika’s father",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "Leads the Milni welcome and looks after elders.",
      "side": "bride"
    },
    {
      "id": "person_demo_31",
      "name": "Lata Mehra",
      "role": "Anika’s mother",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "Hosts the Mehndi and leads Anika’s side of the Vidhi.",
      "side": "bride"
    },
    {
      "id": "person_demo_32",
      "name": "Aarav Shah",
      "role": "Jay’s cousin",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "Transportation: shuttles, the Baraat car and early pickups.",
      "side": "groom"
    },
    {
      "id": "person_demo_33",
      "name": "Kiran Bose",
      "role": "Family friend · “Kiran uncle”",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "Vendor coordination: check-ins, setup and final payments.",
      "side": "bride"
    },
    {
      "id": "person_demo_34",
      "name": "Vikram Shah",
      "role": "Jay’s father",
      "phone": "",
      "teamIds": [],
      "hotel": "Harbor Hotel",
      "notes": "Hosts the farewell breakfast.",
      "side": "groom"
    }
  ],
  "vendors": [
    {
      "id": "vendor_demo_1",
      "name": "Golden Hour Studio",
      "type": "Photo & video",
      "contactName": "Sam Ortiz",
      "phone": "",
      "arrival": "2027-06-10T17:30:00",
      "eventIds": [
        "event_mehndi",
        "event_vidhi",
        "event_sangeet",
        "event_wedding",
        "event_reception"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "additionalContacts": [],
      "arrivals": {
        "event_mehndi": "2027-06-10T17:30:00",
        "event_vidhi": "2027-06-11T08:00:00",
        "event_sangeet": "2027-06-11T17:00:00",
        "event_wedding": "2027-06-12T06:00:00",
        "event_reception": "2027-06-12T17:15:00"
      },
      "checkIns": {
        "event_mehndi": "2027-06-10T17:24:00",
        "event_vidhi": "2027-06-11T07:52:00",
        "event_sangeet": "2027-06-11T16:55:00",
        "event_wedding": "2027-06-12T05:58:00",
        "event_reception": "2027-06-12T17:12:00"
      }
    },
    {
      "id": "vendor_demo_2",
      "name": "Glow Bridal",
      "type": "Hair & makeup",
      "contactName": "Lina Cho",
      "phone": "",
      "arrival": "2027-06-12T04:30:00",
      "eventIds": [
        "event_wedding",
        "event_reception"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "additionalContacts": [],
      "arrivals": {
        "event_wedding": "2027-06-12T04:30:00",
        "event_reception": "2027-06-12T15:30:00"
      },
      "checkIns": {
        "event_wedding": "2027-06-12T04:26:00",
        "event_reception": "2027-06-12T15:34:00"
      }
    },
    {
      "id": "vendor_demo_3",
      "name": "Marigold Events",
      "type": "Day-of coordination",
      "contactName": "Carmen Diaz",
      "phone": "",
      "arrival": "2027-06-12T06:00:00",
      "eventIds": [
        "event_wedding",
        "event_reception"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "additionalContacts": [],
      "arrivals": {
        "event_wedding": "2027-06-12T06:00:00",
        "event_reception": "2027-06-12T15:00:00"
      },
      "checkIns": {
        "event_wedding": "2027-06-12T05:50:00",
        "event_reception": "2027-06-12T14:55:00"
      }
    },
    {
      "id": "vendor_demo_4",
      "name": "Henna by Farah",
      "type": "Mehndi artists",
      "contactName": "Farah Ali",
      "phone": "",
      "arrival": "2027-06-10T17:00:00",
      "eventIds": [
        "event_mehndi"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "additionalContacts": [],
      "arrivals": {
        "event_mehndi": "2027-06-10T17:00:00"
      },
      "checkIns": {
        "event_mehndi": "2027-06-10T16:52:00"
      }
    },
    {
      "id": "vendor_demo_5",
      "name": "Rhythm House",
      "type": "DJ, dhol & sound",
      "contactName": "Arnav Sen",
      "phone": "",
      "additionalContacts": [],
      "arrival": "2027-06-11T16:00:00",
      "eventIds": [
        "event_sangeet",
        "event_wedding",
        "event_reception"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "arrivals": {
        "event_sangeet": "2027-06-11T16:00:00",
        "event_wedding": "2027-06-12T08:00:00",
        "event_reception": "2027-06-12T16:00:00"
      },
      "checkIns": {
        "event_sangeet": "2027-06-11T15:55:00",
        "event_wedding": "2027-06-12T07:50:00",
        "event_reception": "2027-06-12T15:48:00"
      }
    },
    {
      "id": "vendor_demo_6",
      "name": "Saffron Table",
      "type": "Catering",
      "contactName": "Raghav Menon",
      "phone": "",
      "arrival": "2027-06-10T16:30:00",
      "eventIds": [
        "event_mehndi",
        "event_vidhi",
        "event_sangeet",
        "event_wedding",
        "event_reception"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "additionalContacts": [],
      "arrivals": {
        "event_mehndi": "2027-06-10T16:30:00",
        "event_vidhi": "2027-06-11T07:00:00",
        "event_sangeet": "2027-06-11T16:00:00",
        "event_wedding": "2027-06-12T06:30:00",
        "event_reception": "2027-06-12T16:00:00"
      },
      "checkIns": {
        "event_mehndi": "2027-06-10T16:20:00",
        "event_vidhi": "2027-06-11T06:50:00",
        "event_sangeet": "2027-06-11T15:45:00",
        "event_wedding": "2027-06-12T06:25:00",
        "event_reception": "2027-06-12T15:52:00"
      }
    },
    {
      "id": "vendor_demo_7",
      "name": "Bloom & Mandap",
      "type": "Decor & mandap",
      "contactName": "Ana Duarte",
      "phone": "",
      "arrival": "2027-06-11T06:00:00",
      "eventIds": [
        "event_vidhi",
        "event_sangeet",
        "event_wedding",
        "event_reception"
      ],
      "status": "confirmed",
      "checkedInAt": null,
      "additionalContacts": [],
      "arrivals": {
        "event_vidhi": "2027-06-11T06:00:00",
        "event_sangeet": "2027-06-11T15:00:00",
        "event_wedding": "2027-06-11T23:00:00",
        "event_reception": "2027-06-12T15:00:00"
      },
      "checkIns": {
        "event_vidhi": "2027-06-11T05:55:00",
        "event_sangeet": "2027-06-11T14:50:00",
        "event_wedding": "2027-06-11T22:55:00",
        "event_reception": "2027-06-12T14:58:00"
      }
    }
  ],
  "venues": [
    {
      "id": "venue_demo_1",
      "name": "Garden Pavilion",
      "address": "100 Example Way, Sample City, NY 10001",
      "contactName": "Lucy Bennett, events manager",
      "phone": "",
      "eventIds": [
        "event_vidhi",
        "event_sangeet",
        "event_wedding"
      ],
      "parkingNotes": "Free lot behind the pavilion. Overflow parking on the lawn by the east gate, with attendants from 8 AM."
    },
    {
      "id": "venue_demo_2",
      "name": "Harbor Hotel",
      "kind": "hotel",
      "address": "300 Example Plaza, Sample City, NY 10001",
      "contactName": "Front desk",
      "phone": "",
      "eventIds": [
        "event_farewell"
      ],
      "parkingNotes": "Guest shuttle leaves the lobby every 15 minutes before each event."
    },
    {
      "id": "venue_demo_3",
      "name": "Cultural Hall",
      "address": "400 Example Road, Sample City, NY 10001",
      "contactName": "Omar Haddad, hall manager",
      "phone": "",
      "eventIds": [
        "event_mehndi"
      ],
      "parkingNotes": "Free parking lot. The side door is step-free."
    },
    {
      "id": "venue_demo_4",
      "name": "Skyline Hall",
      "address": "200 Example Avenue, Sample City, NY 10001",
      "contactName": "Lucy Bennett, events manager",
      "phone": "",
      "eventIds": [
        "event_reception"
      ],
      "parkingNotes": "Valet at the main entrance, or park in the Example Avenue garage (validated at the welcome table)."
    }
  ],
  "transportation": [],
  "contacts": [
    {
      "id": "contact_coordinator",
      "name": "Carmen Diaz",
      "role": "Day-of coordinator · Marigold Events",
      "phone": ""
    },
    {
      "id": "contact_venue_manager",
      "name": "Lucy Bennett",
      "role": "Events manager · Garden Pavilion and Skyline Hall",
      "phone": ""
    }
  ],
  "assignments": [
    {
      "id": "asn_tl_001",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e05501e9b4",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_002",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_5b2344e009",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_003",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_4e9f537738",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_004",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_68cd228f9a",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_005",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_7c21cdaf15",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_006",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_0cf2cf2e88",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_007",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_2e5c16f83c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_008",
      "assigneeType": "person",
      "assigneeId": "person_demo_17",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_2b9c5e8d20",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_009",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_172b347b4f",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_010",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_166767cf47",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_011",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_3008ed1799",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_012",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_911fd80111",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_013",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ef535cf655",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_014",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_75cc88a7bc",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_015",
      "assigneeType": "person",
      "assigneeId": "person_demo_04",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_a7ea531fdc",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_016",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_9a6b0cdd3a",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_017",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_676587f992",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_018",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_967f68a083",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_019",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_91b0ef7dd9",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_020",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_2a068310dc",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_021",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_0a90fbb65b",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_022",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_eaa8ff0f97",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_023",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ee2101f4ea",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_024",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_d077703e00",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_025",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_abea1dfc54",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_026",
      "assigneeType": "person",
      "assigneeId": "person_demo_17",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_cd7e910bcc",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_027",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ad2c2c6493",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_028",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_094df99bf9",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_029",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_edc173e374",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_030",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_c4c8c8336c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_031",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_68cae5565a",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_032",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_3aecb62188",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_033",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_72dc5751de",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_034",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_23e95cd517",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_035",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_4b49cfc9e6",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_036",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_f38d612189",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_037",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_6bb2f419cd",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_038",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_7610b61870",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_039",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_b62353b9dd",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_040",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_331a749aa3",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_041",
      "assigneeType": "person",
      "assigneeId": "person_demo_17",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_7f96ce2b12",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_042",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_bec83ea4f5",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_043",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_b9bc38d07d",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_044",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_74541f802c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_045",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_37bb9c5114",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_046",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e246b6312e",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_047",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_5fe8531407",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_048",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_c180f03167",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_049",
      "assigneeType": "person",
      "assigneeId": "person_demo_17",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_c188248b7c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_050",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_a6880084a4",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_051",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_117f3a5290",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_052",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_76351a18cd",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_053",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_1f04d9e73a",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_054",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e6e14ee0ed",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_055",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_55b2f39101",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_056",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_180346f92f",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_057",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_38aa648f45",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_058",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_59976f07c0",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_059",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_df4b506e4d",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_060",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_4b2971eb60",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_061",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_d2904fdafd",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_062",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_b5279980e5",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_063",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_f3fe93b98c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_064",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_8beea14124",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_065",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_f976744ef5",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_066",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_50a9719db4",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_067",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_c9b76bd001",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_068",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_b4c6077829",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_069",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ae81a725d7",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_070",
      "assigneeType": "person",
      "assigneeId": "person_demo_10",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_0297a0ed82",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_071",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_10dc615b20",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_072",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_30dad289f6",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_073",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_8ec690af33",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_074",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_4fb73f343c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_075",
      "assigneeType": "person",
      "assigneeId": "person_demo_04",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_2a5f9659dc",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_076",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_eb5c494060",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_077",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_1cd1b006b0",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_078",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_d803b1d20c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_079",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_fb9a4cd0fd",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_080",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e508883443",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_081",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_1139517a7b",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_082",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_9188d6fba5",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_083",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_85e48dd948",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_084",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ee20722924",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_085",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_0077ea7496",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_086",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_deefb0caec",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_087",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_aec4b30cc9",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_088",
      "assigneeType": "person",
      "assigneeId": "person_demo_10",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e1fe53e7f6",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_089",
      "assigneeType": "person",
      "assigneeId": "person_demo_30",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_6b6af72620",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_090",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_25016ebdee",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_091",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_754624a7ab",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_092",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_3b5eda31a7",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_093",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_33321504e8",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_094",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_78c96fd616",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_095",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_019e7a6ade",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_096",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_04c64a6abe",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_097",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_bbaf952c74",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_098",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_83c4c5d525",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_099",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e766e0c1a3",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_100",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_e31c05a629",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_101",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_924f3a912e",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_102",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_fb14056fac",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_103",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_5297e4ecd8",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_104",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_a82f9c27b5",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_105",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_28fb30a00f",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_106",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_584dd9a9a5",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_107",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_abc26e3be9",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_108",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_456f1f3d5c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_109",
      "assigneeType": "person",
      "assigneeId": "person_demo_18",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_2b239825dc",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_110",
      "assigneeType": "person",
      "assigneeId": "person_demo_18",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_294f3e08d1",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_111",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_bc6e62035e",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_112",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_4038bdafc0",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_113",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_05c7e7873c",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_114",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_9aeccb5aa1",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_115",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_afc3e8a406",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_116",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_c2befb6371",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_117",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_8f64dc4b94",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_118",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_dd5a9a1905",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_119",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_9dd11c5029",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_120",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_641d966d02",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_121",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_a9a836abce",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_122",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ae0e77fe56",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_123",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_faeb503638",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_124",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_b4c170a828",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_125",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_700f87ea49",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_126",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_5ed4dc77b3",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_127",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_8fb0b6fa3b",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_128",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_af8a974295",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_129",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_ded7d6f3a9",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_130",
      "assigneeType": "person",
      "assigneeId": "person_demo_10",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_8aeced0d19",
      "instruction": null,
      "acknowledgedAt": "2027-06-12T19:30:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_131",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_8af0f98160",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_132",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_4e12943cda",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_133",
      "assigneeType": "person",
      "assigneeId": "person_demo_34",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_d9f4e2daad",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_134",
      "assigneeType": "person",
      "assigneeId": "person_demo_32",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_329c84c767",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_tl_135",
      "assigneeType": "person",
      "assigneeId": "person_demo_34",
      "role": "primary",
      "targetType": "timelineItem",
      "targetId": "tl_src_40488ab258",
      "instruction": null,
      "acknowledgedAt": "2027-06-08T20:00:00",
      "completedAt": null
    },
    {
      "id": "asn_lead_mehndi",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "primary",
      "targetType": "event",
      "targetId": "event_mehndi",
      "instruction": "Event lead. The first call for anything at this event.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_lead_vidhi",
      "assigneeType": "person",
      "assigneeId": "person_demo_29",
      "role": "primary",
      "targetType": "event",
      "targetId": "event_vidhi",
      "instruction": "Event lead. The first call for anything at this event.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_lead_sangeet",
      "assigneeType": "person",
      "assigneeId": "person_demo_20",
      "role": "primary",
      "targetType": "event",
      "targetId": "event_sangeet",
      "instruction": "Event lead. The first call for anything at this event.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_lead_wedding",
      "assigneeType": "person",
      "assigneeId": "person_demo_24",
      "role": "primary",
      "targetType": "event",
      "targetId": "event_wedding",
      "instruction": "Event lead. The first call for anything at this event.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_lead_reception",
      "assigneeType": "person",
      "assigneeId": "person_demo_03",
      "role": "primary",
      "targetType": "event",
      "targetId": "event_reception",
      "instruction": "Event lead. The first call for anything at this event.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_lead_farewell",
      "assigneeType": "person",
      "assigneeId": "person_demo_34",
      "role": "primary",
      "targetType": "event",
      "targetId": "event_farewell",
      "instruction": "Event lead. The first call for anything at this event.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_family_vidhi_anika",
      "assigneeType": "person",
      "assigneeId": "person_demo_31",
      "role": "familyCoordinator",
      "targetType": "event",
      "targetId": "event_vidhi",
      "instruction": "Leads Anika’s side of the Vidhi.",
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_1",
      "assigneeType": "person",
      "assigneeId": "person_demo_12",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_1",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_2",
      "assigneeType": "person",
      "assigneeId": "person_demo_13",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_2",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_3",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_3",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_4",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_4",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_5",
      "assigneeType": "person",
      "assigneeId": "person_demo_10",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_5",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_6",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_6",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    },
    {
      "id": "asn_vendor_7",
      "assigneeType": "person",
      "assigneeId": "person_demo_33",
      "role": "vendorLiaison",
      "targetType": "vendor",
      "targetId": "vendor_demo_7",
      "instruction": null,
      "acknowledgedAt": "2027-06-06T19:00:00",
      "completedAt": null
    }
  ],
  "incidents": [
    {
      "id": "inc_sangeet_song",
      "eventId": "event_sangeet",
      "appearsAt": "2027-06-11T18:40:00",
      "resolvedAt": "2027-06-11T19:28:00",
      "level": "waiting",
      "ownerId": "person_demo_20",
      "vendorId": null,
      "title": "Waiting on the Shah cousins’ final song file",
      "detail": "Their performance is at 7:20 PM. Anjali asked for the final mix and Dev has the earlier version as a backup.",
      "resolution": "Final file received and loaded by Dev."
    },
    {
      "id": "inc_shuttle_baraat",
      "eventId": "event_wedding",
      "appearsAt": "2027-06-12T08:52:00",
      "resolvedAt": "2027-06-12T09:16:00",
      "level": "delay",
      "ownerId": "person_demo_32",
      "vendorId": null,
      "title": "Second guest shuttle running 10 minutes behind",
      "detail": "Traffic on the bridge. Aarav asked the Baraat to hold the dhol for five minutes so hotel guests can join.",
      "resolution": "Shuttle arrived at 9:14 AM. Baraat started at 9:05 AM."
    },
    {
      "id": "inc_reception_photo",
      "eventId": "event_reception",
      "appearsAt": "2027-06-12T17:52:00",
      "resolvedAt": "2027-06-12T18:17:00",
      "level": "delay",
      "ownerId": "person_demo_12",
      "vendorId": "vendor_demo_1",
      "title": "Second photographer arriving about 10 minutes late",
      "detail": "Sam from Golden Hour Studio is covering cocktail hour alone until Leo arrives. Family pictures may start a few minutes late.",
      "resolution": "Leo arrived at 6:16 PM. Family pictures started at 6:18 PM."
    },
    {
      "id": "inc_reception_placecard",
      "eventId": "event_reception",
      "appearsAt": "2027-06-12T17:40:00",
      "resolvedAt": "2027-06-12T18:50:00",
      "level": "fix",
      "ownerId": "person_demo_18",
      "vendorId": null,
      "title": "Head-table place card misspelled",
      "detail": "Lata Mehra’s card reads “Lata Mehta”. Naina is reprinting it at the hotel business center before guests are seated.",
      "resolution": "New card placed at the head table."
    }
  ]
};

const planningSeed = {
  "tasks": [
    {
      "id": "task_demo_0",
      "source": "authored",
      "sourceId": "demo-task-0",
      "title": "Confirm final head count with Saffron Table",
      "detail": "They need the number for every meal by Friday, May 28.",
      "status": "open",
      "priority": "high",
      "group": null,
      "ownerId": "person_demo_33",
      "dueDate": "2027-05-28",
      "scopeEventId": "event_reception",
      "blocksEventId": "event_reception",
      "doneAt": "2027-05-28T15:00:00"
    },
    {
      "id": "task_demo_1",
      "source": "authored",
      "sourceId": "demo-task-1",
      "title": "Send shuttle times to hotel guests",
      "detail": "One message with the pickup times for every event.",
      "status": "open",
      "priority": "normal",
      "group": null,
      "ownerId": "person_demo_32",
      "dueDate": "2027-05-27",
      "scopeEventId": "event_wedding",
      "blocksEventId": "event_wedding",
      "doneAt": "2027-05-27T18:30:00"
    },
    {
      "id": "task_demo_2",
      "source": "authored",
      "sourceId": "demo-task-2",
      "title": "Final seating chart to the venue",
      "detail": "Lucy needs it a week ahead to print escort cards.",
      "status": "in_progress",
      "priority": "high",
      "group": null,
      "ownerId": "person_demo_18",
      "dueDate": "2027-06-04",
      "scopeEventId": "event_reception",
      "blocksEventId": "event_reception",
      "doneAt": "2027-06-03T21:00:00"
    },
    {
      "id": "task_demo_3",
      "source": "authored",
      "sourceId": "demo-task-3",
      "title": "Collect Sangeet song files",
      "detail": "One file per performance, named by order.",
      "status": "in_progress",
      "priority": "normal",
      "group": null,
      "ownerId": "person_demo_20",
      "dueDate": "2027-06-05",
      "scopeEventId": "event_sangeet",
      "blocksEventId": "event_sangeet",
      "doneAt": "2027-06-06T10:00:00"
    },
    {
      "id": "task_demo_4",
      "source": "authored",
      "sourceId": "demo-task-4",
      "title": "Print the photo group lists",
      "detail": "Two copies: one for Priya, one for Sam at Golden Hour Studio.",
      "status": "open",
      "priority": "normal",
      "group": null,
      "ownerId": "person_demo_12",
      "dueDate": "2027-06-09",
      "scopeEventId": "event_wedding",
      "blocksEventId": "event_wedding",
      "doneAt": "2027-06-09T16:00:00"
    },
    {
      "id": "task_demo_5",
      "source": "authored",
      "sourceId": "demo-task-5",
      "title": "Pack pooja items for both sides",
      "detail": "Blue tote for Jay’s side, red tote for Anika’s side.",
      "status": "open",
      "priority": "normal",
      "group": null,
      "ownerId": "person_demo_29",
      "dueDate": "2027-06-10",
      "scopeEventId": "event_vidhi",
      "blocksEventId": "event_vidhi",
      "doneAt": "2027-06-10T11:00:00"
    }
  ],
  "decisions": [],
  "notes": [
    {
      "id": "note_demo_0",
      "entityType": "event",
      "entityId": "event_vidhi",
      "body": "Two sides run at the same time. Each side’s lead calls their own rituals.",
      "createdDate": "2027-06-09",
      "authorPersonId": "person_demo_29"
    },
    {
      "id": "note_demo_1",
      "entityType": "event",
      "entityId": "event_mehndi",
      "body": "Henna sign-up sheet is at the welcome table. Elders get the first slots.",
      "createdDate": "2027-06-09",
      "authorPersonId": "person_demo_31"
    },
    {
      "id": "note_demo_2",
      "entityType": "event",
      "entityId": "event_sangeet",
      "body": "Performers wait by the side stage two acts before their turn.",
      "createdDate": "2027-06-09",
      "authorPersonId": "person_demo_20"
    },
    {
      "id": "note_demo_3",
      "entityType": "event",
      "entityId": "event_wedding",
      "body": "Rings and the marriage license travel with Maya.",
      "createdDate": "2027-06-09",
      "authorPersonId": "person_demo_24"
    },
    {
      "id": "note_demo_4",
      "entityType": "event",
      "entityId": "event_reception",
      "body": "Hall doors stay closed until 7:00 PM. Naina handles any seating changes.",
      "createdDate": "2027-06-09",
      "authorPersonId": "person_demo_03"
    },
    {
      "id": "note_demo_5",
      "entityType": "event",
      "entityId": "event_farewell",
      "body": "Late checkout is arranged for family rooms until 1 PM.",
      "createdDate": "2027-06-09",
      "authorPersonId": "person_demo_34"
    }
  ],
  "dismissals": []
};

const COMBINED_PHOTO_GROUPS = [
  {
    "title": "Group 1 · Couple with both families",
    "names": [
      "Jay",
      "Anika",
      "Sunita Shah",
      "Raj Mehra",
      "Lata Mehra",
      "Vikram Shah"
    ],
    "count": 6
  },
  {
    "title": "Group 2 · Wedding party",
    "names": [
      "Rohan Mehta",
      "Kabir Shah",
      "Nikhil Rao",
      "Sameer Joshi",
      "Priya Nair",
      "Meera Joshi",
      "Tara Singh",
      "Isha Patel"
    ],
    "count": 8
  },
  {
    "title": "Group 3 · Cousins",
    "names": [
      "Aditya Desai",
      "Karan Desai",
      "Dev Rao",
      "Neel Kapoor",
      "Aarav Shah",
      "Anvi Kapoor",
      "Kiara Desai"
    ],
    "count": 7
  },
  {
    "title": "Group 4 · College friends",
    "names": [
      "Jamie Park",
      "Cameron Stone",
      "Morgan Lee",
      "Avery Chen",
      "Jordan Blake"
    ],
    "count": 5
  },
  {
    "title": "Group 5 · Family friends",
    "names": [
      "Robin Hart",
      "Sam Hart",
      "Drew Quinn",
      "Skyler Quinn",
      "Kiran Bose",
      "Lakshmi Bose"
    ],
    "count": 6
  }
];

const RECEPTION_SEATING_LOADED = true;
const RECEPTION_SEATING_TABLES = [
  {
    "number": 1,
    "guests": [
      "Hansa Shah",
      "Mahesh Shah",
      "Pushpa Mehra",
      "Naresh Mehra",
      "Sunita Shah",
      "Raj Mehra",
      "Lata Mehra",
      "Vikram Shah"
    ]
  },
  {
    "number": 2,
    "guests": [
      "Jamie Park",
      "Cameron Stone",
      "Morgan Lee",
      "Avery Chen",
      "Jordan Blake",
      "Quinn Patel",
      "Harper Ellis",
      "Rowan Fox"
    ]
  },
  {
    "number": 3,
    "guests": [
      "Robin Hart",
      "Sam Hart",
      "Drew Quinn",
      "Skyler Quinn",
      "Ananya Iyer",
      "Rahul Iyer",
      "Camila Ortega",
      "Mateo Ortega"
    ]
  },
  {
    "number": 4,
    "guests": [
      "Zara Hussain",
      "Imran Hussain",
      "Grace Kim",
      "Daniel Kim",
      "Hannah Weiss",
      "Leo Weiss",
      "Mira Sen",
      "Arun Sen"
    ]
  },
  {
    "number": 5,
    "guests": [
      "Nora Bell",
      "Felix Bell",
      "Chloe Martin",
      "Ethan Martin",
      "Sofia Rossi",
      "Luca Rossi",
      "Ivy Turner",
      "Noah Turner"
    ]
  },
  {
    "number": 6,
    "guests": [
      "Kiran Bose",
      "Lakshmi Bose",
      "Hari Menon",
      "Gita Menon",
      "Suresh Nair",
      "Uma Nair",
      "Deepak Joshi",
      "Rekha Joshi"
    ]
  },
  {
    "number": 7,
    "guests": [
      "Morgan Hayes",
      "Blake Carter",
      "Jess Romero",
      "Theo Grant",
      "Lena Novak",
      "Max Novak",
      "Ada Lin",
      "Ben Lin"
    ]
  },
  {
    "number": 8,
    "guests": [
      "Aarav Shah",
      "Vihaan Shah",
      "Anvi Kapoor",
      "Reyansh Kapoor",
      "Kiara Desai",
      "Ishaan Desai",
      "Saanvi Rao",
      "Arjun Rao"
    ]
  }
];


(function(){
"use strict";


const LS_KEYS = {
  SIM_DATE: "ops_demo_v1_sim_date",       // ISO string or null (null = real time)
  SIM_DATE_DEFAULT_MIGRATION: "ops_demo_v1_sim_date_default_migration",
  REAL_CLOCK: "ops_demo_v1_real_clock",   // "1" once someone explicitly chooses the real production clock

  DATA_OVERRIDE: "ops_demo_v1_data_override", // JSON snapshot if imported
  ATTENTION_ACK: "ops_demo_v1_attention_ack", // alerts acknowledged or resolved in this browser (demo only)
  DATASET_VERSION: "ops_demo_v1_dataset_version", // fictional dataset generation; a mismatch clears stale local edits
  PLANNING: "ops_demo_v1_planning",       // Planning Store: authored tasks, decisions, notes, dismissals
  PREVIEW_DAYOF: "ops_demo_v1_preview_dayof", // "1" while a manager has deliberately opted in, THIS SESSION


  TASKS_RESET_MIGRATION: "ops_demo_v1_tasks_reset_migration", // RESET TASKS milestone: set to






  VENUE_TIMELINE_RESET_MIGRATION: "ops_demo_v1_venue_timeline_reset_migration", // VENUE AND TIMELINE DATA







  TIMELINE_SHEET_IMPORT_MIGRATION: "ops_demo_v1_timeline_sheet_import_migration", // GOOGLE SHEET TIMELINE







  CHECKLIST_TASK_IMPORT_MIGRATION: "ops_demo_v1_checklist_task_import_migration"
  
};

function isPreviewMode(){ return true; }

const TASKS_RESET_MIGRATION_VERSION = "2026-08-20-v1";

const VENUE_TIMELINE_RESET_MIGRATION_VERSION = "2026-08-21-v1";

const TIMELINE_SHEET_IMPORT_MIGRATION_VERSION = "2027-06-10-ceremony-10am-v2";
const SIM_DATE_DEFAULT_MIGRATION_VERSION = "2027-06-12-cocktail-hour-v1";
const CHECKLIST_TASK_IMPORT_MIGRATION_VERSION = "2026-08-28-v1";
// V2 moved the fictional wedding to June 10–13, 2027 so Guest and Ops describe the same weekend.
// Local edits saved against the older dataset would mix two calendars, so they are cleared once.
const DATASET_VERSION = "2027-unified-v3";

const ALL_AUDIO_DOWNLOAD_URL = "assets/demo-audio-notice.txt";

const ICONS = {
  mission: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/></svg>',
  timeline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  directory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 4v16"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.22a2 2 0 0 1 2.11-.45c.83.31 1.71.53 2.61.65A2 2 0 0 1 22 16.92z"/></svg>',
  message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4z"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c.7-3.4 3.2-5.4 6.2-5.4s5.5 2 6.2 5.4"/><circle cx="17.5" cy="8.5" r="2.5"/><path d="M15.6 14.7c2.4.3 4.2 2.1 4.8 4.9"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20c.9-4 3.5-6.2 7.2-6.2s6.3 2.2 7.2 6.2"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 4.6L3 17.2V21h3.8l6.3-6.3a4 4 0 0 0 4.6-5.4l-2.8 2.8-2.6-.6-.6-2.6z"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.04 1.56v.08h-3v-.08A1.7 1.7 0 0 0 10.66 18.7a1.7 1.7 0 0 0-1.88.34l-.06.06L6.6 16.98l.06-.06A1.7 1.7 0 0 0 7 15.04a1.7 1.7 0 0 0-1.56-1.04h-.08v-3h.08A1.7 1.7 0 0 0 7 9.96a1.7 1.7 0 0 0-.34-1.88L6.6 8.02 8.72 5.9l.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1.04-1.56V4.66h3v.08a1.7 1.7 0 0 0 1.04 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.56 1.04h.08v3h-.08A1.7 1.7 0 0 0 19.4 15z"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/></svg>',
  alertTriangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19z"/><path d="M12 9.5v4.2"/><circle cx="12" cy="17" r=".6" fill="currentColor" stroke="none"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.6 2.6L16.2 9"/></svg>',
  infoCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.3"/><circle cx="12" cy="8" r=".6" fill="currentColor" stroke="none"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r=".7" fill="currentColor" stroke="none"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4.5" width="12" height="17" rx="2"/><path d="M9 4.5V3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 11.5l2 2 4-4.4"/></svg>',
  siren: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15a7 7 0 0 1 14 0v3H5z"/><path d="M12 4v3M5.5 8.5l1.8 1.8M18.5 8.5l-1.8 1.8"/><path d="M3 21h18"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 19a4.5 4.5 0 0 1-.5-8.97A5.5 5.5 0 0 1 16.6 8.1 4 4 0 0 1 17.5 16"/><path d="M6.5 19h11"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.3S3.5 15 3.5 8.9A4.9 4.9 0 0 1 12 5.6a4.9 4.9 0 0 1 8.5 3.3C20.5 15 12 20.3 12 20.3z"/></svg>',
  shirt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 6l2 3 2-1.3V21h8V7.7L18 9l2-3-4-3-2 2h-4z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 5.2-5.2 2.2 2.2-5.2z"/></svg>',
  shuttle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="2.5"/><path d="M3 12h18M8 17v2M16 17v2"/><circle cx="7.5" cy="19.2" r="1"/><circle cx="16.5" cy="19.2" r="1"/></svg>'
};


const state = {
  
  view: "mission",           // mission | timeline | directory
  
  planningMode: true,
  timelineDayFilter: "all",
  timelineAudience: "ops",   // view preview only — which tier's timeline am I looking at
  timelineEventId: null,     // event-first Timeline: null = show the event picker cards
  planningFilter: "blocking",
  missionDrill: null,        // null (Mission overview) | "tasks" | "event" — progressive-disclosure


  missionEventId: null,      // which event's workspace is open, when missionDrill === "event"
  taskScopeId: null,         // event id, or "__wedding_wide", when missionDrill === "tasks" and a

  taskScopeReturnsToHub: false, // RANDOM-PAGE CLARITY: true when the current task-scope detail was


  eventHubSection: null,     // null (hub landing) | "people" | "plans" | "transport" — which

  briefToday: false,  // person/team brief: "today only" toggle
  drawerStack: [],
  searchQuery: "",

  
  manageDirectorySection: null, // which advanced-directory category (inside Manage Wedding) to



  contactsFilter: "",        // plain-text filter typed into the Contacts page's own search box
  anchor: null,              // {eventId,itemId,title,time,offset}: the run-of-show row last opened
  savedStamp: null,          // {type,id,at}: the record just saved, for the quiet "Saved" confirmation
  openPhases: {},            // eventId -> [phaseId]: disclosure state kept across clock ticks and edits
  simDate: null               // temporary admin-only demo clock; null means real time
};


const CANONICAL_SHEET_TIMELINE_ITEMS = (weddingData.timelineItems || []).map(t => JSON.parse(JSON.stringify(t)));

let data = weddingData; // may be replaced by import
/* V3: a pristine copy, because the first-visit timeline reset below rebuilds items and drops their owners. */
const CANONICAL_ASSIGNMENTS = JSON.parse(JSON.stringify(weddingData.assignments || []));


let planning = (typeof planningSeed !== "undefined")
  ? JSON.parse(JSON.stringify(planningSeed))
  : null;
function hasPlanning(){ return !!planning; }



function normalizeDataShape(d){
  if(!d || typeof d !== "object" || Array.isArray(d)) return false;
  ["events","timelineItems","teams","people","vendors","venues","contacts","transportation","assignments"]
    .forEach(key=>{ if(!Array.isArray(d[key])) d[key] = []; });


  weddingData.events.forEach(seed=>{
    let record = d.events.find(e=>e.id===seed.id);
    if(!record){ d.events.push(JSON.parse(JSON.stringify(seed))); return; }
    ["title","date","startTime","endTime","venueId","lens"].forEach(field=>{ record[field] = seed[field] == null ? seed[field] : JSON.parse(JSON.stringify(seed[field])); });
  });




  ["people"].forEach(key=>d[key].forEach(record=>{ record.phone = ""; }));

  ["contacts", "venues"].forEach(key=>weddingData[key].forEach(seed=>{
    if(key === "contacts" && !seed.phone) return;
    let record = d[key].find(r=>r.id===seed.id);
    if(!record){ record = JSON.parse(JSON.stringify(seed)); d[key].push(record); }
    ["name","role","contactName","phone","address"].forEach(field=>{
      if(seed[field] !== undefined) record[field] = seed[field];
    });
  }));
  const verifiedVendorContactIds = new Set([
    "vendor_demo_1", "vendor_demo_3", "vendor_demo_5",
    "vendor_demo_6", "vendor_demo_7"
  ]);
  d.vendors.forEach(vendor=>{
    if(!verifiedVendorContactIds.has(vendor.id)) return;
    const seed = weddingData.vendors.find(v=>v.id===vendor.id);
    if(!seed) return;
    vendor.contactName = seed.contactName || "";
    vendor.phone = seed.phone || "";
    if(seed.additionalContacts) vendor.additionalContacts = JSON.parse(JSON.stringify(seed.additionalContacts));
    else delete vendor.additionalContacts;
  });
  d.transportation.forEach(record=>{ record.driverPhone = null; });


  const parentPlaceholders = {
    person_demo_29: "Groom's Mother",
    person_demo_30: "Bride's Father",
    person_demo_31: "Bride's Mother"
  };
  d.people.forEach(person=>{
    const placeholder = parentPlaceholders[person.id];
    if(!placeholder) return;
    const seed = weddingData.people.find(p=>p.id === person.id);
    if(!seed) return;
    if(!person.name || person.name === placeholder || (person.id === "person_demo_31" && person.name === "Dipikia")) person.name = seed.name;
    if(!person.role || person.role === "Parent of the bride" || person.role === "Parent of the groom") person.role = seed.role;
  });

  d.vendors.forEach(vendor=>{
    if(vendor.id === "vendor_demo_2" && (!vendor.type || vendor.type === "Photography")) vendor.type = "Makeup Artist";
    if(vendor.id === "vendor_demo_1" && (!vendor.type || vendor.type === "Videography")) vendor.type = "Photography & Videography";
  });
  if(!d.wedding || typeof d.wedding !== "object") d.wedding = weddingData.wedding;
  return true;
}
function normalizePlanningShape(p){
  if(!p || typeof p !== "object" || Array.isArray(p)) return false;
  if(!Array.isArray(p.tasks)) p.tasks = [];
  if(!Array.isArray(p.notes)) p.notes = [];
  if(!Array.isArray(p.decisions)) p.decisions = [];
  if(!Array.isArray(p.dismissals)) p.dismissals = [];
  return true;
}

function reconcileChecklistTasks(targetPlanning){
  if(!targetPlanning || typeof planningSeed === "undefined") return false;
  const canonical = (planningSeed.tasks||[]).filter(t=>String(t.sourceId||"").startsWith("wedding-checklist::"));
  const canonicalIds = new Set(canonical.map(t=>t.sourceId));
  const existing = new Map((targetPlanning.tasks||[]).filter(t=>t.sourceId).map(t=>[t.sourceId,t]));
  let changed = false;
  targetPlanning.tasks = (targetPlanning.tasks||[]).filter(t=>{
    if(!String(t.sourceId||"").startsWith("wedding-checklist::")) return true;
    const keep = canonicalIds.has(t.sourceId);
    if(!keep) changed = true;
    return keep;
  });
  const sourceFields = ["title","detail","priority","group","ownerId","dueDate","scope","scopeEventId","blocksEventId"];
  canonical.forEach(seed=>{
    const current = existing.get(seed.sourceId);
    if(!current){ targetPlanning.tasks.push(JSON.parse(JSON.stringify(seed))); changed = true; return; }
    
    if(current.status !== "done" && current.status !== "dismissed" && current.status !== seed.status){
      current.status = seed.status;
      changed = true;
    }
    sourceFields.forEach(field=>{
      const next = seed[field] == null ? null : seed[field];
      const prev = current[field] == null ? null : current[field];
      if(JSON.stringify(prev) !== JSON.stringify(next)){ current[field] = next; changed = true; }
    });
  });
  return changed;
}


const CANONICAL_VENUE_IDS = ["venue_demo_1", "venue_demo_2", "venue_demo_3"];
const LEGACY_VENUE_ID_REMAP = {
  venue_demo_1_garba: "venue_demo_1",
  venue_demo_1_wedding: "venue_demo_1",
  venue_family_home: null,
  venue_hilton_garden_inn: null
};

const CANONICAL_VENUE_FIELDS = ["id","name","kind","address","contactName","phone","eventIds","parkingNotes"];
function venueRecordMatchesCanonical(record, canonical){
  if(!record) return false;
  return CANONICAL_VENUE_FIELDS.every(f=>{
    const a = record[f], b = canonical[f];
    if(Array.isArray(b)) return Array.isArray(a) && a.length===b.length && a.every((v,i)=>v===b[i]);
    return a === b;
  });
}

function isCanonicalVenueSet(venues){
  if(!Array.isArray(venues) || venues.length !== CANONICAL_VENUE_IDS.length) return false;
  return CANONICAL_VENUE_IDS.every(id=>{
    const matches = venues.filter(v=>v && v.id===id);
    return matches.length === 1 && venueRecordMatchesCanonical(matches[0], weddingData.venues.find(v=>v.id===id));
  });
}

const LEGACY_DEMO_TIMELINE_ITEM_IDS = new Set([
  "tl_vidhi_setup","tl_vidhi_family","tl_vidhi_ganesh","tl_vidhi_grahshanti","tl_vidhi_pithi","tl_vidhi_blessings","tl_vidhi_lunch","tl_vidhi_cleanup",
  "tl_mehndi_setup","tl_mehndi_begins","tl_mehndi_guests","tl_mehndi_food","tl_mehndi_mingle","tl_mehndi_wrap",
  "tl_sangeet_setup","tl_sangeet_soundcheck","tl_sangeet_guests","tl_sangeet_entrance","tl_sangeet_family_perf","tl_sangeet_friend_perf","tl_sangeet_dinner","tl_sangeet_garba","tl_sangeet_dj","tl_sangeet_envelope","tl_sangeet_closing",
  "tl_wed_vendor_arrival","tl_wed_decor_ready","tl_wed_groom_ready","tl_wed_baraat_staging","tl_wed_baraat","tl_wed_welcome","tl_wed_jaimala","tl_wed_ceremony_begins","tl_wed_kanyadaan","tl_wed_pheras","tl_wed_sindoor","tl_wed_blessings","tl_wed_exit","tl_wed_envelope","tl_wed_transition",
  "tl_rec_cocktail","tl_rec_doors","tl_rec_family_entrance","tl_rec_wp_entrance","tl_rec_couple_entrance","tl_rec_first_dance","tl_rec_speeches","tl_rec_dinner","tl_rec_cake","tl_rec_dance","tl_rec_envelope","tl_rec_wrap"
]);

function sanitizeVenueTimelineData(d, p, opts){
  if(!d) return false;
  const fullTimelineReset = !!(opts && opts.fullTimelineReset);
  let changed = false;
  if(!isCanonicalVenueSet(d.venues)){
    d.venues = weddingData.venues.map(v=>JSON.parse(JSON.stringify(v)));
    changed = true;
  }
  (d.events||[]).forEach(e=>{
    if(Object.prototype.hasOwnProperty.call(LEGACY_VENUE_ID_REMAP, e.venueId)){
      e.venueId = LEGACY_VENUE_ID_REMAP[e.venueId];
      changed = true;
    }
  });
  const staleItemIds = fullTimelineReset
    ? new Set((d.timelineItems||[]).map(t=>t.id))
    : new Set((d.timelineItems||[]).filter(t=>LEGACY_DEMO_TIMELINE_ITEM_IDS.has(t.id)).map(t=>t.id));
  if(staleItemIds.size){
    d.timelineItems = (d.timelineItems||[]).filter(t=>!staleItemIds.has(t.id));
    d.assignments = (d.assignments||[]).filter(a=>!(a.targetType==="timelineItem" && staleItemIds.has(a.targetId)));
    changed = true;
  }
  if(p){
    const beforeCount = (p.notes||[]).length + (p.decisions||[]).length + (p.tasks||[]).length;
    if(staleItemIds.size){
      p.notes = (p.notes||[]).filter(n=>!(n.entityType==="timelineItem" && staleItemIds.has(n.entityId)));
      p.decisions = (p.decisions||[]).filter(dd=>!(dd.entityType==="timelineItem" && staleItemIds.has(dd.entityId)));
      p.tasks = (p.tasks||[]).filter(t=>!(t.entityType==="timelineItem" && staleItemIds.has(t.entityId)));
    }
    [p.notes||[], p.decisions||[]].forEach(list=>list.forEach(rec=>{
      if(rec.entityType==="venue" && Object.prototype.hasOwnProperty.call(LEGACY_VENUE_ID_REMAP, rec.entityId)){
        rec.entityId = LEGACY_VENUE_ID_REMAP[rec.entityId] || rec.entityId;
        changed = true;
      }
    }));
    if((p.notes||[]).length + (p.decisions||[]).length + (p.tasks||[]).length !== beforeCount) changed = true;
  }
  return changed;
}


function pruneDanglingTimelineRefs(d, p, removedIds){
  if(!removedIds || !removedIds.size) return;
  d.assignments = (d.assignments||[]).filter(a=>!(a.targetType==="timelineItem" && removedIds.has(a.targetId)));
  if(p){
    p.notes = (p.notes||[]).filter(n=>!(n.entityType==="timelineItem" && removedIds.has(n.entityId)));
    p.decisions = (p.decisions||[]).filter(dd=>!(dd.entityType==="timelineItem" && removedIds.has(dd.entityId)));
    p.tasks = (p.tasks||[]).filter(t=>!(t.entityType==="timelineItem" && removedIds.has(t.entityId)));
  }
}


function reconcileSourceTimelineItems(d, p, opts){
  if(!d) return false;
  const isFirstImport = !!(opts && opts.isFirstImport);
  
  const canonical = CANONICAL_SHEET_TIMELINE_ITEMS;
  const existing = d.timelineItems || [];

  if(isFirstImport){
    const oldIds = existing.map(t=>t.id).slice().sort();
    const newIds = canonical.map(c=>c.id).slice().sort();
    if(oldIds.length === newIds.length && oldIds.every((id,i)=>id===newIds[i])) return false; // already exactly canonical
    const removed = new Set(existing.map(t=>t.id).filter(id=>!canonical.some(c=>c.id===id)));
    d.timelineItems = canonical.map(c=>JSON.parse(JSON.stringify(c)));
    pruneDanglingTimelineRefs(d, p, removed);
    return true;
  }

  const canonicalById = new Map(canonical.map(c=>[c.id, c]));


  const renamedSources = {};
  let renamed = false;
  existing.forEach(t=>{
    const replacement = canonical.find(c=>c.sourceId === renamedSources[t.sourceId]);
    if(!replacement || existing.some(other=>other.id === replacement.id)) return;
    const oldId = t.id;
    t.id = replacement.id;
    t.sourceId = replacement.sourceId;
    (d.assignments||[]).forEach(a=>{
      if(a.targetType === "timelineItem" && a.targetId === oldId) a.targetId = t.id;
    });
    if(p) [p.notes||[], p.decisions||[], p.tasks||[]].forEach(list=>list.forEach(rec=>{
      if(rec.entityType === "timelineItem" && rec.entityId === oldId) rec.entityId = t.id;
    }));
    renamed = true;
  });
  const existingSourceManaged = existing.filter(t=>t.sourceId);
  const existingNonSource = existing.filter(t=>!t.sourceId);
  const SOURCE_DERIVED_FIELDS = ["eventId","time","title","notes","sourceRow","sourceTimeLabel","sourceDateLabel","sourceTab","venueId","audience","kind","guestTitle","guestSubMoments","audioTracks"];

  let changed = renamed;
  const keptSourceManaged = [];
  existingSourceManaged.forEach(t=>{
    const c = canonicalById.get(t.id);
    if(!c){ changed = true; return; } // this source row no longer exists in the refreshed sheet — drop it
    const merged = Object.assign({}, t);
    SOURCE_DERIVED_FIELDS.forEach(f=>{ merged[f] = c[f]; });
    if(JSON.stringify(merged) !== JSON.stringify(t)) changed = true;
    keptSourceManaged.push(merged);
  });
  const removedIds = new Set(existingSourceManaged.filter(t=>!canonicalById.has(t.id)).map(t=>t.id));
  const keptIds = new Set(keptSourceManaged.map(t=>t.id));
  const insertedFresh = canonical.filter(c=>!keptIds.has(c.id)).map(c=>JSON.parse(JSON.stringify(c)));
  if(insertedFresh.length) changed = true;
  if(!changed) return false;

  d.timelineItems = [...existingNonSource, ...keptSourceManaged, ...insertedFresh];
  pruneDanglingTimelineRefs(d, p, removedIds);
  return true;
}
function loadPersisted(){
  try{
    if(localStorage.getItem(LS_KEYS.DATASET_VERSION) !== DATASET_VERSION){
      [LS_KEYS.DATA_OVERRIDE, LS_KEYS.PLANNING, LS_KEYS.SIM_DATE, LS_KEYS.SIM_DATE_DEFAULT_MIGRATION, LS_KEYS.ATTENTION_ACK, "ops_demo_v3_attention_state", "ops_demo_v3_cue_done"].forEach(k=>localStorage.removeItem(k));
      localStorage.setItem(LS_KEYS.DATASET_VERSION, DATASET_VERSION);
    }
  }catch(e){}

  if(isPreviewMode()){
    try{
      /* ?at=2027-06-12T18:05 opens a named moment directly; Guest takes the same parameter. */
      const at = new URLSearchParams(location.search).get("at");
      if(at && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at) && !Number.isNaN(new Date(at).getTime())){
        state.simDate = new Date(at).toISOString();
        localStorage.setItem(LS_KEYS.SIM_DATE, state.simDate);
        localStorage.setItem(LS_KEYS.SIM_DATE_DEFAULT_MIGRATION, SIM_DATE_DEFAULT_MIGRATION_VERSION);
        throw "applied";
      }
      const savedDemoDate = localStorage.getItem(LS_KEYS.SIM_DATE);
      const defaultMigration = localStorage.getItem(LS_KEYS.SIM_DATE_DEFAULT_MIGRATION);
      if(defaultMigration !== SIM_DATE_DEFAULT_MIGRATION_VERSION){
        state.simDate = "2027-06-12T18:05:00";
        localStorage.setItem(LS_KEYS.SIM_DATE, state.simDate);
        localStorage.setItem(LS_KEYS.SIM_DATE_DEFAULT_MIGRATION, SIM_DATE_DEFAULT_MIGRATION_VERSION);
      } else {
        state.simDate = savedDemoDate && !Number.isNaN(new Date(savedDemoDate).getTime()) ? savedDemoDate : "2027-06-12T18:05:00";
      }
    }catch(e){ if(e !== "applied") state.simDate = "2027-06-12T18:05:00"; }
  } else {
    state.simDate = null;
  }
  try{
    const override = localStorage.getItem(LS_KEYS.DATA_OVERRIDE);
    if(override){
      const parsed = JSON.parse(override);
      if(normalizeDataShape(parsed)) data = parsed;
      
    }
  }catch(e){  }
  normalizeDataShape(data); // no-op when data is already complete (the common case)
  try{
    const saved = localStorage.getItem(LS_KEYS.PLANNING);
    if(saved && planning){
      const parsed = JSON.parse(saved);
      if(normalizePlanningShape(parsed)) planning = parsed;
      
    }
  }catch(e){  }
  if(planning) normalizePlanningShape(planning);
  
  try{
    if(planning && localStorage.getItem(LS_KEYS.TASKS_RESET_MIGRATION) !== TASKS_RESET_MIGRATION_VERSION){
      planning.tasks = JSON.parse(JSON.stringify(planningSeed.tasks));
      planning.dismissals = [];
      persistPlanning();
      localStorage.setItem(LS_KEYS.TASKS_RESET_MIGRATION, TASKS_RESET_MIGRATION_VERSION);
    }
  }catch(e){  }
  
  try{
    if(planning && localStorage.getItem(LS_KEYS.CHECKLIST_TASK_IMPORT_MIGRATION) !== CHECKLIST_TASK_IMPORT_MIGRATION_VERSION){
      if(reconcileChecklistTasks(planning)) persistPlanning();
      localStorage.setItem(LS_KEYS.CHECKLIST_TASK_IMPORT_MIGRATION, CHECKLIST_TASK_IMPORT_MIGRATION_VERSION);
    }
  }catch(e){  }
  
  try{
    if(localStorage.getItem(LS_KEYS.VENUE_TIMELINE_RESET_MIGRATION) !== VENUE_TIMELINE_RESET_MIGRATION_VERSION){
      if(sanitizeVenueTimelineData(data, planning, {fullTimelineReset:true})){
        persistDataOverride();
        if(planning) persistPlanning();
      }
      localStorage.setItem(LS_KEYS.VENUE_TIMELINE_RESET_MIGRATION, VENUE_TIMELINE_RESET_MIGRATION_VERSION);
    }
  }catch(e){  }
  
  try{
    const prevSheetImportFlag = localStorage.getItem(LS_KEYS.TIMELINE_SHEET_IMPORT_MIGRATION);
    if(prevSheetImportFlag !== TIMELINE_SHEET_IMPORT_MIGRATION_VERSION){
      if(reconcileSourceTimelineItems(data, planning, {isFirstImport: !prevSheetImportFlag})){
        persistDataOverride();
        if(planning) persistPlanning();
      }
      localStorage.setItem(LS_KEYS.TIMELINE_SHEET_IMPORT_MIGRATION, TIMELINE_SHEET_IMPORT_MIGRATION_VERSION);
    }
  }catch(e){  }
  /* V3: put back the named owners once per dataset version (visitor edits made later are kept). */
  try{
    if(localStorage.getItem("ops_demo_v3_owner_seed") !== DATASET_VERSION){
      const have = new Set((data.assignments||[]).map(a=>a.id));
      CANONICAL_ASSIGNMENTS.forEach(a=>{
        if(have.has(a.id)) return;
        if(a.targetType === "timelineItem" && !data.timelineItems.some(t=>t.id === a.targetId)) return;
        if(a.targetType === "timelineItem" && (data.assignments||[]).some(x=>x.targetType === "timelineItem" && x.targetId === a.targetId && x.role === a.role)) return;
        (data.assignments = data.assignments || []).push(JSON.parse(JSON.stringify(a)));
      });
      persistDataOverride();
      localStorage.setItem("ops_demo_v3_owner_seed", DATASET_VERSION);
    }
  }catch(e){  }
}
function persistPlanning(){
  if(!planning) return;
  try{ localStorage.setItem(LS_KEYS.PLANNING, JSON.stringify(planning)); }catch(e){}
}
function persistDataOverride(){
  try{ localStorage.setItem(LS_KEYS.DATA_OVERRIDE, JSON.stringify(data)); }catch(e){}
}


function now(){ return state.simDate ? new Date(state.simDate) : new Date(); }
function localDateTimeValue(value){
  const d = new Date(value);
  const pad = n=>String(n).padStart(2,"0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function operationalControlsActive(){
  return getPhase() === "week";
}

function byId(arr, id){ return arr.find(x=>x.id===id); }
function ev(id){ return byId(data.events, id); }
function tlItem(id){ return byId(data.timelineItems, id); }
function team(id){ return byId(data.teams, id); }
function person(id){ return byId(data.people, id); }
function vendor(id){ return byId(data.vendors, id); }
function venueOf(id){ return byId(data.venues, id); }
function contactOf(id){ return byId(data.contacts, id); }

function fmtDate(d, opts){
  return new Date(d).toLocaleDateString('en-US', opts || {weekday:'long', month:'long', day:'numeric'});
}
function fmtTime(d){
  return new Date(d).toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit', hour12:true});
}

function displayTimeLabel(item){
  return item.sourceTimeLabel != null ? normalizeTimeLabel(item.sourceTimeLabel) : fmtTime(item.time);
}
function normalizeTimeLabel(raw){
  if(typeof raw === "number" && Number.isFinite(raw)) {
    const minutes = Math.floor(((raw % 1 + 1) % 1) * 1440 + 1e-7);
    return `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2,"0")} ${minutes < 720 ? "AM" : "PM"}`;
  }
  if(typeof raw !== "string") return raw;
  const TIME_RE = /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?\s*([AaPp][Mm])?$/;
  const parseToken = (tok) => {
    const m = tok.trim().match(TIME_RE);
    if(!m || Number(m[1]) > 23 || Number(m[2]) > 59) return null;
    return {hour: parseInt(m[1], 10), minute: m[2], meridiem: m[3] ? m[3].toUpperCase() : null};
  };
  
  const toMin = (t, meridiem) => ((t.hour % 12) + (meridiem === "PM" ? 12 : 0)) * 60 + parseInt(t.minute, 10);
  const fmt = (t) => `${t.hour % 12 || 12}:${t.minute} ${t.meridiem}`;
  const rangeMatch = raw.match(/^\s*(.+?)\s*[-\u2013\u2014]\s*(.+?)\s*$/);
  if(rangeMatch){
    const start = parseToken(rangeMatch[1]);
    const end = parseToken(rangeMatch[2]);
    if(start && end){
      
      if(!start.meridiem && end.meridiem){
        const same = end.meridiem, other = same === "AM" ? "PM" : "AM";
        start.meridiem = toMin(start, same) <= toMin(end, end.meridiem) ? same : other;
      } else if(!end.meridiem && start.meridiem){
        const same = start.meridiem, other = same === "AM" ? "PM" : "AM";
        end.meridiem = toMin(end, same) >= toMin(start, start.meridiem) ? same : other;
      }
      if(!start.meridiem && !end.meridiem) {
        start.meridiem = start.hour < 12 ? "AM" : "PM";
        end.meridiem = end.hour < 12 ? "AM" : "PM";
      }
      if(start.meridiem && end.meridiem) return `${fmt(start)} \u2013 ${fmt(end)}`;
    }
  }
  const single = parseToken(raw);
  if(single){
    single.meridiem ||= single.hour < 12 ? "AM" : "PM";
    return fmt(single);
  }

  return raw.replace(/\b(\d{1,2}):(\d{2}):\d{2}(?:\.\d+)?/g, "$1:$2");
}
function fmtDateTimeShort(d){
  return new Date(d).toLocaleString('en-US', {month:'short', day:'numeric', hour:'numeric', minute:'2-digit', hour12:true});
}
function esc(s){
  return (s==null? "": String(s)).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function initials(name){
  return name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
}
function telHref(phone){
  return "tel:" + String(phone).replace(/[^\d+]/g,"");
}
function smsHref(phone){
  return "sms:" + String(phone).replace(/[^\d+]/g,"");
}
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._tm);
  toast._tm = setTimeout(()=>t.classList.remove("show"), 2400);
}


function compareWithinEvent(a, b){
  const aHasRow = typeof a.sourceRow === "number";
  const bHasRow = typeof b.sourceRow === "number";
  if(aHasRow && bHasRow) return a.sourceRow - b.sourceRow;
  if(aHasRow !== bHasRow) return aHasRow ? -1 : 1;
  return new Date(a.time) - new Date(b.time);
}

function itemsForEvent(eventId){
  return data.timelineItems.filter(t=>t.eventId===eventId).sort(compareWithinEvent);
}
function allItemsSorted(){
  
  return data.timelineItems
    .map((it, i) => ({it, i}))
    .sort((a,b)=> (new Date(a.it.time) - new Date(b.it.time)) || (a.i - b.i))
    .map(x => x.it);
}



const KIND_META = {
  ritual:      {label:"Ritual",     icon:ICONS.sparkle},
  performance: {label:"Performance",icon:ICONS.mission},
  speech:      {label:"Speech",     icon:ICONS.message},
  entrance:    {label:"Entrance",   icon:ICONS.arrowRight},
  service:     {label:"Service",    icon:ICONS.users},
  prep:        {label:"Prep",       icon:ICONS.clipboard},
  setup:       {label:"Setup",      icon:ICONS.wrench},
  logistics:   {label:"Logistics",  icon:ICONS.target},
  transition:  {label:"Transition", icon:ICONS.chevron},
  photo:       {label:"Photo",      icon:ICONS.checkCircle},
  
  agenda:      {label:"Agenda",     icon:ICONS.timeline}
};
function kindMeta(kind){ return KIND_META[kind] || {label:"Moment", icon:ICONS.timeline}; }


const AUDIENCE_RANK = { public:0, internal:1, ops:2 };
const AUDIENCE_META = {
  public:   {label:"Guests",         short:"Guest-visible"},
  internal: {label:"Wedding Team",   short:"Team"},
  ops:      {label:"Coordinators only", short:"Coordinators"}
};
function audienceRank(a){ return AUDIENCE_RANK[a] ?? AUDIENCE_RANK.ops; }
function visibleTo(item, viewer){ return audienceRank(item.audience) <= audienceRank(viewer); }


function rollupParentOf(item){
  if(!item || !item.rollupParentId) return null;
  const p = tlItem(item.rollupParentId);
  if(!p || p.rollupParentId) return null;   // guard: refuse a second level
  return p;
}
function childrenOf(itemId){
  const parent = tlItem(itemId);
  if(!parent || parent.rollupParentId) return [];   // a child can't have children
  return allItemsSorted().filter(x=>x.rollupParentId === itemId);
}
function isRollupParent(item){ return !!item && !item.rollupParentId && childrenOf(item.id).length > 0; }


function includedTeamStepsLabel(count){
  return `Includes ${count} team step${count===1?'':'s'}`;
}

function shownAsPartOfHtml(parent){
  if(!parent) return "";
  return `Shown to guests as part of <span class="chip" data-open-drawer="timelineItem:${parent.id}" data-layout="padding-4px-9px">${esc(parent.guestTitle || parent.title)}</span>`;
}

function stepVsGuestDurationHtml(stepDur, guestDur){
  if(!stepDur) return "—";
  if(!guestDur || guestDur === stepDur) return stepDur;
  return `This step: ${stepDur}<br><span data-layout="color-var-ink-faint">Guest schedule item: ${guestDur}</span>`;
}


function displayTitle(item, viewer){
  if(viewer === "public" && item.guestTitle) return item.guestTitle;
  return item.title;
}


function endTimeOf(item){
  const start = new Date(item.time).getTime();
  const sorted = allItemsSorted();
  const idx = sorted.findIndex(x=>x.id===item.id);
  const nextInEvent = sorted.slice(idx+1).find(x=>x.eventId===item.eventId);
  if(nextInEvent) return new Date(nextInEvent.time).getTime();
  const parentEvent = ev(item.eventId);
  if(parentEvent) return new Date(parentEvent.endTime).getTime();
  return start + 20*60000;
}

function spanEndOf(item){
  const kids = childrenOf(item.id);
  if(!kids.length) return endTimeOf(item);
  return Math.max(endTimeOf(item), endTimeOf(kids[kids.length-1]));
}
function durationOf(item, opts){
  const end = (opts && opts.rollup) ? spanEndOf(item) : endTimeOf(item);
  return Math.max(0, Math.round((end - new Date(item.time).getTime()) / 60000));
}
function fmtDuration(mins){
  if(mins <= 0) return "";
  if(mins < 60) return mins + " min";
  const h = Math.floor(mins/60), m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}


function dayKeyOf(item){
  const e = ev(item.eventId);
  return (e && e.date) ? e.date : String(item.time).slice(0,10);
}
function deriveDayGroups(){
  const byDay = new Map();
  data.events.forEach(e=>{
    if(!e.date) return;
    if(!byDay.has(e.date)) byDay.set(e.date, []);
    byDay.get(e.date).push(e);
  });
  const days = [...byDay.keys()].sort();
  return days.map(d=>{
    const evs = byDay.get(d).sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));
    const dayLabel = fmtDate(d+"T12:00:00", {month:'short', day:'numeric'});
    return { id:d, label:`${dayLabel} · ${evs.map(e=>e.title).join(" & ")}`, shortLabel:dayLabel, events:evs };
  });
}

function weddingWeekBounds(){
  const dates = data.events.map(e=>e.date).filter(Boolean).sort();
  const fallback = data.wedding.primaryDate;
  return { start: dates[0] || fallback, end: dates[dates.length-1] || fallback };
}


function timelineQuery(opts){
  const o = opts || {};
  const viewer = o.audience || "ops";
  let items = allItemsSorted().filter(it=>visibleTo(it, viewer));
  if(o.day && o.day !== "all") items = items.filter(it=>dayKeyOf(it) === o.day);
  if(o.eventId){
    items = items.filter(it=>it.eventId === o.eventId);
    
    items = items.slice().sort(compareWithinEvent);
  }
  if(o.rollup) items = items.filter(it=>!rollupParentOf(it));
  return items;
}





function linkedTaskCountFor(item){
  if(!hasPlanning()) return 0;
  return openTasks().filter(t=>t.entityType === "timelineItem" && t.entityId === item.id).length;
}

function itemNeedsAttention(item){
  
  if(effectiveStatus(item) === "complete") return false;
  return linkedTaskCountFor(item) > 0;
}


function effectiveStatus(item){
  if(item.status === "tbd") return "tbd";
  const t = now().getTime();
  const start = new Date(item.time).getTime();
  const end = endTimeOf(item);

  if(item.completedAt) return "complete";
  if(item.actualStartTime) return "current";
  if(t < start) return "upcoming";
  if(t >= start && t < end) return "current";
  return "complete";
}


const TIMELINE_AUTO_CROSS_OFF_MS = 30 * 60 * 1000;
function timelineItemIsAutoCrossed(item){
  if(!item || item.status === "tbd") return false;
  const start = new Date(item.time).getTime();
  return Number.isFinite(start) && now().getTime() >= start + TIMELINE_AUTO_CROSS_OFF_MS;
}

function statusMeta(effStatus){
  switch(effStatus){
    case "complete": return {label:"Complete", cls:"status-green", icon:"✓"};
    case "current": return {label:"Happening Now", cls:"status-blue", icon:"●"};
    case "upcoming": return {label:"Upcoming", cls:"status-gray", icon:"○"};
    case "tbd": return {label:"TBD", cls:"status-gray", icon:"?"};
    default: return {label:effStatus, cls:"status-gray", icon:"•"};
  }
}


function getPhase(){
  const t = now();
  const bounds = weddingWeekBounds();
  const weekStart = new Date(bounds.start+"T00:00:00");
  const weekEnd = new Date(bounds.end+"T23:59:59");
  if(t < weekStart) return "planning";
  if(t > weekEnd) return "post";
  return "week";
}
function daysUntil(targetIso){
  const t = now();
  const target = new Date(targetIso+"T00:00:00");
  const ms = target - new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round(ms / 86400000);
}
function currentLiveItem(){
  const sorted = allItemsSorted();
  return sorted.find(it => effectiveStatus(it) === "current");
}
function nextUpcomingItem(){
  const t = now().getTime();
  const sorted = allItemsSorted();
  return sorted.find(it => new Date(it.time).getTime() > t);
}

function currentLiveEvent(){
  const t = now().getTime();
  return data.events.find(e=>{
    const start = new Date(e.startTime).getTime();
    const end = new Date(e.endTime).getTime();
    return t >= start && t < end;
  }) || null;
}

function liveEventPhotoHtml(requestedEventId, allowConfiguredPreview=false){
  const liveItem = currentLiveItem();
  const actualLiveEvent = liveItem ? ev(liveItem.eventId) : currentLiveEvent();
  const requestedEvent = requestedEventId ? ev(requestedEventId) : null;

  const displayEvent = allowConfiguredPreview && requestedEventId ? requestedEvent : actualLiveEvent;
  if(requestedEventId && !allowConfiguredPreview && (!actualLiveEvent || requestedEventId !== actualLiveEvent.id)) return "";
  if(!displayEvent){
    
    if(!requestedEventId && !allowConfiguredPreview){
      const earliestEvent = [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime))[0];
      if(earliestEvent && now() < new Date(earliestEvent.startTime)){
        return `
          <section class="team-live-photo-card is-disabled" aria-label="Guest photo camera — coming soon">
            <div class="team-live-photo-copy">
              <div class="team-live-photo-eyebrow"><span></span> Coming Soon</div>
              <div class="team-live-photo-title">${ICONS.camera} Event Camera</div>
              <p>Photo sharing starts at Vidhi.</p>
            </div>
            <div class="team-live-photo-actions">
              <button class="btn" type="button" disabled aria-disabled="true" title="Check back closer to the wedding.">${ICONS.camera} Check back closer to the wedding.</button>
            </div>
          </section>
        `;
      }
    }
    return "";
  }
  if(displayEvent.id === MEHNDI_EVENT_ID){
    return `
      <section class="team-live-photo-card is-disabled" aria-label="Guest photo camera for ${esc(displayEvent.title)} — not yet available">
        <div class="team-live-photo-copy">
          <div class="team-live-photo-eyebrow"><span></span> Not Yet Available</div>
          <div class="team-live-photo-title">${ICONS.camera} ${esc(displayEvent.title)} Event Camera</div>
          <p>Photo sharing starts at Vidhi — this event's camera link is intentionally disabled during Mehndi.</p>
        </div>
        <div class="team-live-photo-actions">
          <button class="btn" type="button" disabled aria-disabled="true" title="Photo sharing starts at Vidhi">${ICONS.camera} Photo Sharing Starts at Vidhi</button>
        </div>
      </section>
    `;
  }
  const config = displayEvent && displayEvent.lens;
  if(!config || typeof config.url !== "string" || !/^https:\/\//i.test(config.url)) return "";
  const isLive = !!actualLiveEvent && actualLiveEvent.id === displayEvent.id;
  const qr = typeof config.qrImageUrl === "string" && /^(?:https:\/\/|qr\/)/i.test(config.qrImageUrl)
    ? `<details class="team-live-photo-qr"><summary>Show venue QR code</summary><img src="${esc(config.qrImageUrl)}" alt="QR code for the ${esc(displayEvent.title)} event camera"></details>`
    : "";
  return `
    <section class="team-live-photo-card ${isLive?'is-live':'is-preview'}" aria-label="Guest photo camera for ${esc(displayEvent.title)}">
      <div class="team-live-photo-copy">
        <div class="team-live-photo-eyebrow"><span></span> ${isLive?'Guest photo link is live':'Guest photo link ready'}</div>
        <div class="team-live-photo-title">${ICONS.camera} ${esc(displayEvent.title)} Event Camera</div>
        <p>${isLive
          ? 'Guests can open this camera now. Venue QR signs should point to this same event link.'
          : `Use this area to test the camera and venue QR. Guests will only see it during ${esc(fmtTime(displayEvent.startTime))} – ${esc(fmtTime(displayEvent.endTime))}.`}</p>
        ${data.wedding.hashtag ? `<div class="team-live-photo-hashtag">Hashtag stays active: <strong>${esc(data.wedding.hashtag)}</strong></div>` : ""}
      </div>
      <div class="team-live-photo-actions">
        <a class="btn ${isLive?'btn-primary':''}" href="${esc(config.url)}" target="_blank" rel="noopener" aria-label="${isLive?'Take a photo with':'Test'} the ${esc(displayEvent.title)} event camera (opens in a new tab)">${ICONS.camera} ${isLive?'Take a Photo':'Test Photo Link'}</a>
        ${qr}
      </div>
    </section>
  `;
}
function nextUpcomingEvent(){
  const t = now().getTime();
  return [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime)).find(e=>new Date(e.startTime).getTime() > t) || null;
}
function opsThemeEvent(){
  if(state.view !== "mission" && state.timelineEventId && ev(state.timelineEventId)) return ev(state.timelineEventId);
  if(state.missionEventId && ev(state.missionEventId)) return ev(state.missionEventId);
  return currentLiveEvent() || nextUpcomingEvent() || data.events[data.events.length-1] || null;
}

/* V4 themes follow the clock, never the screen: Guest and Ops share the
   rule (event-moment.js) and the guest-facing windows, so both apps dress
   for the same celebration at the same minute. */
function opsMoment(){
  const windows = typeof EVENT_GUEST_WINDOWS !== "undefined" ? EVENT_GUEST_WINDOWS : {};
  return weddingMoment(data.events.map(e=>({
    key: e.id.replace(/^event_/, ""),
    start: celebrationStart(e),
    end: windows[e.id] ? `${e.date}T${windows[e.id][1]}:00` : e.endTime
  })), now());
}
function opsThemeClass(){
  const m = opsMoment();
  return `ops-theme-${m.theme === "invite" ? "countdown" : m.theme === "keepsake" ? "default" : m.theme}`;
}
function applyOpsTheme(){
  applyWeddingMoment(opsMoment());
  const app = document.getElementById("app");
  if(app) app.className = opsThemeClass() + " o4";
  const spotlight = document.getElementById("side-event-spotlight");
  if(spotlight) spotlight.innerHTML = sidebarEventSpotlightHtml();
}

function photoGroupDisplayTitle(title){
  const match = /^Group\s+\d+/.exec(title || "");
  return match ? match[0] : (title || "");
}
function familyReferenceLinksHtml(){
  return `<section class="family-reference-card" aria-label="Wedding reference lists">
    <div class="family-reference-copy">
      <div class="family-reference-eyebrow">Quick references</div>
      <div class="family-reference-title">Find people quickly</div>
      <p>Open the day-of lists right here—no spreadsheet detour.</p>
    </div>
    <div class="family-reference-actions">
      <button class="btn" type="button" data-open-seating="true">${ICONS.users} Reception Seating</button>
      <button class="btn" type="button" data-open-drawer="photoGroups:">${ICONS.camera} Photo Groups</button>
    </div>
  </section>`;
}

function eventToolsHtml(){
  const photoHtml = liveEventPhotoHtml();
  const t = now();
  const weddingStart = new Date("2027-06-12T07:00:00");
  const photoEnd = new Date("2027-06-12T14:00:00");
  const receptionStart = new Date("2027-06-12T18:00:00");
  const receptionEnd = new Date("2027-06-12T23:30:00");
  let secondaryHtml = "";
  if(t >= weddingStart && t < photoEnd){
    const groups = COMBINED_PHOTO_GROUPS.filter(g=>g.count>0);
    const totalPeople = groups.reduce((sum,g)=>sum+g.count, 0);
    secondaryHtml = `
      <div class="event-tools-secondary" data-tool="photo-groups">
        <div class="event-tools-secondary-copy">
          <div class="event-tools-secondary-eyebrow">Wedding ceremony</div>
          <div class="event-tools-secondary-title">${ICONS.camera} Photo Groups</div>
          <p>${groups.length} groups · ${totalPeople} people ready to be called.</p>
        </div>
        <button class="btn btn-sm" type="button" data-open-drawer="photoGroups:">View Groups</button>
      </div>
    `;
  } else if(t >= receptionStart && t < receptionEnd){
    secondaryHtml = `
      <div class="event-tools-secondary" data-tool="reception-seating">
        <div class="event-tools-secondary-copy">
          <div class="event-tools-secondary-eyebrow">Reception</div>
          <div class="event-tools-secondary-title">${ICONS.users} Reception Seating</div>
          <p>Search a name or browse by table — no spreadsheet needed.</p>
        </div>
        <button class="btn btn-sm" type="button" data-open-seating="true">Find a Table</button>
      </div>
    `;
  }
  if(!photoHtml && !secondaryHtml) return "";
  return `
    <section class="event-tools-module" aria-label="Event tools">
      <div class="event-tools-eyebrow">Event Tools</div>
      ${photoHtml ? `<div class="event-tools-primary">${photoHtml}</div>` : ""}
      ${secondaryHtml}
    </section>
  `;
}
function todaysEvents(){
  const t = now();
  const y = t.getFullYear(), m = t.getMonth(), d = t.getDate();
  return data.events.filter(e=>{
    const s = new Date(e.startTime);
    return s.getFullYear()===y && s.getMonth()===m && s.getDate()===d;
  }).sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));
}
function nextMajorEvent(){
  const t = now().getTime();
  return [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime)).find(e=>new Date(e.startTime).getTime() > t);
}




const ENTITY_COLLECTIONS = {
  event:        ()=>data.events,
  timelineItem: ()=>data.timelineItems,
  team:         ()=>data.teams,
  person:       ()=>data.people,
  vendor:       ()=>data.vendors,
  venue:        ()=>data.venues,
  contact:      ()=>data.contacts,
  transportation: ()=>data.transportation||[]
};
function entityById(type, id){
  const get = ENTITY_COLLECTIONS[type];
  return get ? byId(get(), id) : null;
}
function entityLabel(type, id){
  if(type === "task") return taskById(id)?.title || null;
  if(type === "decision") return decisionOf(id)?.title || null;
  if(type === "transportation"){ const t = transportationById(id); return t ? transportationLabel(t) : null; }
  const o = entityById(type, id);
  return o ? (o.title || o.name || id) : null;
}


const ROLE_META = {
  primary:          {label:"Primary",     order:0},
  vendorLiaison:    {label:"Vendor Liaison", order:1},
  familyCoordinator:{label:"Family Coordinator", order:1},
  supporting:       {label:"Supporting",  order:2},
  backup:           {label:"Backup",      order:3}
};
function roleMeta(role){ return ROLE_META[role] || {label:role, order:9}; }

function allAssignments(){ return data.assignments || []; }
function assignmentsFor(targetType, targetId){
  return allAssignments().filter(a=>a.targetType===targetType && a.targetId===targetId)
    .sort((a,b)=>roleMeta(a.role).order-roleMeta(b.role).order);
}
function primaryAssignmentOf(targetType, targetId){
  return assignmentsFor(targetType, targetId).find(a=>a.role==="primary") || null;
}

function assigneeOf(a){
  if(a.assigneeType === "person"){ const p = person(a.assigneeId); return p ? {type:"person", id:p.id, name:p.name, phone:p.phone} : null; }
  const t = team(a.assigneeId); return t ? {type:"team", id:t.id, name:t.name} : null;
}
function assigneeChip(a){
  const who = assigneeOf(a);
  if(!who) return "";
  return `<span class="chip" data-open-drawer="${who.type}:${who.id}">${esc(who.name)}</span>`;
}


function assignmentsForPerson(personId){
  const p = person(personId);
  if(!p) return [];
  const direct = allAssignments().filter(a=>a.assigneeType==="person" && a.assigneeId===personId)
    .map(a=>({...a, via:null}));
  const viaTeams = allAssignments().filter(a=>a.assigneeType==="team" && (p.teamIds||[]).includes(a.assigneeId))
    .map(a=>({...a, via:team(a.assigneeId)?.name || null}));
  return [...direct, ...viaTeams].sort((a,b)=>roleMeta(a.role).order-roleMeta(b.role).order);
}
function assignmentsForTeam(teamId){
  const t = team(teamId);
  if(!t) return [];
  const direct = allAssignments().filter(a=>a.assigneeType==="team" && a.assigneeId===teamId)
    .map(a=>({...a, via:null}));
  const viaMembers = allAssignments().filter(a=>a.assigneeType==="person" && (t.memberIds||[]).includes(a.assigneeId))
    .map(a=>({...a, via:person(a.assigneeId)?.name || null}));
  return [...direct, ...viaMembers].sort((a,b)=>roleMeta(a.role).order-roleMeta(b.role).order);
}
function assignmentsForVendor(vendorId){ return assignmentsFor("vendor", vendorId); }
function vendorLiaisonOf(vendorId){ return assignmentsForVendor(vendorId).find(a=>a.role==="vendorLiaison") || null; }


function timelineItemsForPerson(personId){
  const p = person(personId);
  if(!p) return [];
  const byTeam = data.timelineItems.filter(t=>(t.ownerTeamIds||[]).some(id=>(p.teamIds||[]).includes(id)));
  const byAssignment = assignmentsForPerson(personId)
    .filter(a=>a.targetType==="timelineItem")
    .map(a=>tlItem(a.targetId)).filter(Boolean);
  const seen = new Set();
  return [...byTeam, ...byAssignment].filter(t=>{
    if(seen.has(t.id)) return false; seen.add(t.id); return true;
  }).sort((a,b)=>new Date(a.time)-new Date(b.time));
}
function isSameDay(dateA, dateB){
  return dateA.getFullYear()===dateB.getFullYear() && dateA.getMonth()===dateB.getMonth() && dateA.getDate()===dateB.getDate();
}
function timelineItemsForPersonToday(personId){
  const t = now();
  return timelineItemsForPerson(personId).filter(item=>isSameDay(new Date(item.time), t));
}


function vendorsForPerson(personId){
  const items = timelineItemsForPerson(personId);
  const ids = new Set();
  items.forEach(t=>(t.vendorIds||[]).forEach(id=>ids.add(id)));
  assignmentsForPerson(personId).filter(a=>a.targetType==="vendor").forEach(a=>ids.add(a.targetId));
  return [...ids].map(vendor).filter(Boolean);
}
function openTasksForPerson(personId){
  return openTasks().filter(t=>t.ownerId === personId);
}


const PRIORITY_RANK = { urgent:0, high:1, normal:2, low:3 };
function priorityRank(p){ return PRIORITY_RANK[p] ?? 2; }
function isOverdue(task){
  return !!task.dueDate && effTaskStatus(task) !== "done" && effTaskStatus(task) !== "dismissed" &&
         new Date(task.dueDate+"T23:59:59") < now();
}
function isBlocking(task){
  if(effTaskStatus(task) === "done" || effTaskStatus(task) === "dismissed") return false;
  return task.priority === "urgent" || task.status === "blocked" || isOverdue(task);
}

function isDueSoon(task, days){
  if(!task.dueDate || effTaskStatus(task) === "done" || effTaskStatus(task) === "dismissed") return false;
  const due = new Date(task.dueDate+"T23:59:59").getTime();
  const nowT = now().getTime();
  const windowMs = (days || 3) * 24*60*60*1000;
  return due >= nowT && due <= nowT + windowMs;
}

function isDoNow(task){
  return isBlocking(task) || isDueSoon(task, 3);
}

function severityOf(task){
  if(task.priority === "urgent") return "red";
  if(task.priority === "high") return "yellow";
  if(task.priority === "low") return "gray";
  return "gray";
}
function severityRank(s){ return {red:0, yellow:1, blue:2, gray:3}[s] ?? 4; }




function allTasks(){
  if(!hasPlanning()) return [];
  return planning.tasks || [];
}
function openTasks(){ return allTasks().filter(t=>effTaskStatus(t) !== "done" && effTaskStatus(t) !== "dismissed"); }
function doneTasks(){ return allTasks().filter(t=>effTaskStatus(t) === "done" || effTaskStatus(t) === "dismissed"); }

function planningIssues(){ return openTasks().filter(isBlocking); }
function taskById(id){ return allTasks().find(t=>t.id === id); }

function taskScope(t){
  if(t.scopeEventId) return { type:"event", eventId:t.scopeEventId };
  if(t.blocksEventId) return { type:"event", eventId:t.blocksEventId };
  if(t.entityType === "event" && t.entityId) return { type:"event", eventId:t.entityId };
  return { type:"wedding" };
}
function taskEventId(t){ const s = taskScope(t); return s.type === "event" ? s.eventId : null; }

function tasksForEntity(type, id){
  if(type === "event") return openTasks().filter(t=>taskEventId(t) === id);
  return openTasks().filter(t=>t.entityType===type && t.entityId===id);
}
function sortTasks(list){
  return [...list].sort((a,b)=>
    priorityRank(a.priority)-priorityRank(b.priority) ||
    String(a.dueDate||"9999").localeCompare(String(b.dueDate||"9999")) ||
    String(a.title).localeCompare(String(b.title))
  );
}
function planningReadiness(){
  const all = allTasks();
  return {
    total: all.length,
    done: all.filter(t=>effTaskStatus(t)==="done").length,
    open: openTasks().length,
    blocking: planningIssues().length,
    daysOut: daysUntil(data.wedding.primaryDate)
  };
}


function notesFor(type, id){
  if(!hasPlanning()) return [];
  return (planning.notes||[]).filter(n=>n.entityType===type && n.entityId===id);
}
function decisionOf(id){ return hasPlanning() ? byId(planning.decisions, id) : null; }
function openDecisions(){ return hasPlanning() ? planning.decisions.filter(d=>d.status==="open") : []; }
function decidedDecisions(){ return hasPlanning() ? planning.decisions.filter(d=>d.status==="decided") : []; }



function createAuthoredTask(fields){
  if(!hasPlanning() || !fields.title || !fields.title.trim()) return null;
  if(!fields.ownerId) return null;
  const t = {
    id: "task_"+Math.random().toString(36).slice(2,10),
    source: "authored",
    title: fields.title.trim(),
    detail: fields.detail ? fields.detail.trim() : "",
    status: "open",
    priority: "normal",
    group: null,
    ownerId: fields.ownerId,
    dueDate: fields.dueDate || null
  };
  if(fields.scopeEventId){
    t.scopeEventId = fields.scopeEventId;
    t.blocksEventId = fields.scopeEventId;
  } else if(fields.scope === "wedding"){
    t.scope = "wedding";
  }
  if(fields.linkedTimelineItemId) t.linkedTimelineItemId = fields.linkedTimelineItemId;
  if(fields.entityType && fields.entityId){
    t.entityType = fields.entityType;
    t.entityId = fields.entityId;
    if(fields.entityType === "event" && !t.scopeEventId){ t.scopeEventId = fields.entityId; t.blocksEventId = fields.entityId; }
  }
  planning.tasks.push(t);
  persistPlanning();
  return t.id;
}

function createTaskOwner(name){
  const clean = String(name||"").trim().replace(/\s+/g," ");
  if(!clean) return null;
  const existing = data.people.find(p=>String(p.name||"").trim().toLowerCase()===clean.toLowerCase());
  if(existing) return existing.id;
  const slug = clean.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,32) || "owner";
  let id = `person_${slug}`;
  while(person(id)) id = `person_${slug}_${Math.random().toString(36).slice(2,6)}`;
  data.people.push({id, name:clean, role:"Wedding Team", phone:"", teamIds:[], hotel:"", notes:"", side:""});
  persistDataOverride();
  return id;
}
function setAuthoredTaskStatus(id, status){
  const t = byId(planning.tasks, id);
  if(!t) return;
  t.status = status;
  t.manualStatus = true;
  if(status === "done") t.completedAt = now().toISOString().slice(0,10);
  else delete t.completedAt;
  persistPlanning();
}

function updateAuthoredTaskDetails(id, fields){
  const t = byId(planning.tasks, id);
  if(!t || t.source !== "authored") return false;
  if("ownerId" in fields) t.ownerId = fields.ownerId || null;
  if("dueDate" in fields) t.dueDate = fields.dueDate || null;
  if("scopeEventId" in fields){
    if(fields.scopeEventId){
      t.scopeEventId = fields.scopeEventId;
      t.blocksEventId = fields.scopeEventId;
      t.scope = null;
    } else {
      t.scopeEventId = null;
      t.blocksEventId = null;
      t.scope = "wedding";
      
      if(t.entityType === "event"){ t.entityType = null; t.entityId = null; }
    }
  }
  if("linkedTimelineItemId" in fields) t.linkedTimelineItemId = fields.linkedTimelineItemId || null;
  persistPlanning();
  return true;
}



function markItemStarted(id){
  const t = tlItem(id);
  if(!t) return;
  t.actualStartTime = now().toISOString();
  persistDataOverride();
}
function markItemComplete(id){
  const t = tlItem(id);
  if(!t) return;
  if(!t.actualStartTime) t.actualStartTime = t.time; // backfill so delay math stays sane
  t.completedAt = now().toISOString();
  persistDataOverride();
}
function reopenItem(id){
  const t = tlItem(id);
  if(!t) return;
  t.completedAt = null;
  persistDataOverride();
}
function markVendorArrived(id){
  const v = vendor(id);
  if(!v) return;
  v.checkedInAt = now().toISOString();
  delete v.uncheckedOn;
  persistDataOverride();
}
function unmarkVendorArrived(id){
  const v = vendor(id);
  if(!v) return;
  v.checkedInAt = null;
  v.uncheckedOn = localDateTimeValue(now()).slice(0,10);
  persistDataOverride();
}
function assignmentById(id){ return allAssignments().find(a=>a.id===id) || null; }
function acknowledgeAssignment(id){
  const a = assignmentById(id);
  if(!a) return;
  a.acknowledgedAt = now().toISOString();
  persistDataOverride();
}
function completeAssignment(id){
  const a = assignmentById(id);
  if(!a) return;
  a.completedAt = now().toISOString();
  persistDataOverride();
}
function reopenAssignment(id){
  const a = assignmentById(id);
  if(!a) return;
  a.completedAt = null;
  persistDataOverride();
}


function setVendorStatus(id, status){
  const v = vendor(id);
  if(!v || (status !== "confirmed" && status !== "pending")) return;
  v.status = status;
  persistDataOverride();
}
function setVendorArrival(id, iso){
  const v = vendor(id);
  if(!v) return;
  const e = vendorEventToday(v);
  if(e && v.arrivals) v.arrivals[e] = iso || "";
  else v.arrival = iso || "";
  persistDataOverride();
}
function setVenueAddress(id, address){
  const v = data.venues.find(x=>x.id===id);
  if(!v) return;
  v.address = (address||"").trim();
  persistDataOverride();
}
function setEventOwnerTeams(id, teamIds){
  const e = ev(id);
  if(!e) return;
  e.ownerTeamIds = Array.isArray(teamIds) ? teamIds.filter(Boolean) : [];
  persistDataOverride();
}
function setTimelineItemSong(id, title){
  const t = tlItem(id);
  if(!t || !("songTitle" in t)) return; // only for items the schema already models this on
  t.songTitle = (title||"").trim() || null;
  persistDataOverride();
}
function setTimelineItemSpeakers(id, personIds){
  const t = tlItem(id);
  if(!t || !("speakerPersonIds" in t)) return;
  t.speakerPersonIds = Array.isArray(personIds) ? personIds.filter(Boolean) : [];
  persistDataOverride();
}

function setVendorLiaison(id, personId){
  const v = vendor(id);
  if(!v) return;
  data.assignments = (data.assignments||[]).filter(a=>!(a.targetType==="vendor" && a.targetId===id && a.role==="vendorLiaison"));
  if(personId){
    data.assignments.push({ id:"asn_"+Math.random().toString(36).slice(2,10), assigneeType:"person", assigneeId:personId,
      role:"vendorLiaison", targetType:"vendor", targetId:id, instruction:null, acknowledgedAt:null, completedAt:null });
  }
  persistDataOverride();
}
function setTimelineItemPrimaryAssignee(id, personId){
  const t = tlItem(id);
  if(!t) return;
  data.assignments = (data.assignments||[]).filter(a=>!(a.targetType==="timelineItem" && a.targetId===id && a.role==="primary"));
  if(personId){
    data.assignments.push({ id:"asn_"+Math.random().toString(36).slice(2,10), assigneeType:"person", assigneeId:personId,
      role:"primary", targetType:"timelineItem", targetId:id, instruction:null, acknowledgedAt:null, completedAt:null });
  }
  persistDataOverride();
}

function addNote(type, id, body){
  if(!hasPlanning() || !body.trim()) return;
  planning.notes.push({ id:"note_"+Math.random().toString(36).slice(2,10), entityType:type, entityId:id,
                        body:body.trim(), createdDate: now().toISOString().slice(0,10), authorPersonId:null });
  persistPlanning();
}
function decideDecision(id, chosenOption, rationale){
  const d = decisionOf(id);
  if(!d) return;
  d.status = "decided"; d.chosenOption = chosenOption;
  d.rationale = rationale || ""; d.decidedDate = now().toISOString().slice(0,10);
  persistPlanning();
}


function computeAlerts(){
  return sortTasks(planningIssues()).map(t=>({
    severity: severityOf(t),
    text: t.title,
    sub: t.detail,
    targetType: "task",
    targetId: t.id
  }));
}




function dayOfIssues(){
  const t = now().getTime();
  const WINDOW = 24*60*60*1000;
  return sortTasks(planningIssues().filter(task=>{
    const eid = taskEventId(task);
    if(!eid) return false;
    const e = ev(eid);
    if(!e) return false;
    const start = new Date(e.startTime).getTime();
    const end = new Date(e.endTime).getTime();
    return (t >= start - WINDOW && t <= end) || (t >= start && t <= end);
  }));
}


function eventOfAssignmentTarget(a){
  if(a.targetType === "event") return ev(a.targetId);
  if(a.targetType === "timelineItem") return ev(tlItem(a.targetId)?.eventId);
  if(a.targetType === "vendor"){
    const todayIds = new Set(todaysEvents().map(e=>e.id));
    const v = vendor(a.targetId);
    const matchId = (v?.eventIds||[]).find(id=>todayIds.has(id));
    return matchId ? ev(matchId) : null;
  }
  return null;
}
function assignmentsToday(){
  const todayIds = new Set(todaysEvents().map(e=>e.id));
  if(!todayIds.size) return [];
  return allAssignments().filter(a=>{
    const e = eventOfAssignmentTarget(a);
    return e && todayIds.has(e.id);
  });
}


function weatherFor(eventId){ return ev(eventId)?.weatherNote || null; }
function weatherToday(){
  const e = todaysEvents()[0] || nextMajorEvent();
  return e && e.weatherNote ? {note: e.weatherNote, eventTitle: e.title} : null;
}

function minutesUntil(iso){ return Math.round((new Date(iso).getTime() - now().getTime()) / 60000); }
function countdownLabel(iso){
  const m = minutesUntil(iso);
  if(m <= 0) return "Starting now";
  if(m < 60) return `in ${m} min`;
  const h = Math.floor(m/60), r = m % 60;
  return r ? `in ${h}h ${r}m` : `in ${h}h`;
}


function assignmentCoverage(){
  const requiring = data.timelineItems.filter(t=>t.requiresAssignment);
  const covered = requiring.filter(t=>primaryAssignmentOf("timelineItem", t.id));
  return { total: requiring.length, covered: covered.length, missing: requiring.length - covered.length };
}

function missingResponsibilities(){
  const items = data.timelineItems.filter(t=>t.requiresAssignment && !primaryAssignmentOf("timelineItem", t.id));
  const events = data.events.filter(e=>(!e.ownerTeamIds || !e.ownerTeamIds.length) && !primaryAssignmentOf("event", e.id));
  return { items, events };
}



/* V3: the fictional weekend unfolds with the demo clock. Tasks, check-ins and
   acknowledgments carry scripted times; anything a visitor changes by hand wins. */
function effTaskStatus(t){
  if(t.status === "done" || t.status === "dismissed" || t.manualStatus) return t.status;
  return t.doneAt && new Date(t.doneAt).getTime() <= now().getTime() ? "done" : t.status;
}
function isAcknowledged(a){ return !!a.acknowledgedAt && new Date(a.acknowledgedAt).getTime() <= now().getTime(); }
function vendorEventToday(v){
  const ids = new Set(todaysEvents().map(e=>e.id));
  return (v.eventIds||[]).find(id=>ids.has(id)) || null;
}
function vendorArrivalAt(v){ const e = vendorEventToday(v); return (e && v.arrivals && v.arrivals[e]) || v.arrival || null; }
function vendorCheckInAt(v){
  if(v.checkedInAt && isSameDay(new Date(v.checkedInAt), now()) && new Date(v.checkedInAt) <= now()) return v.checkedInAt;
  if(v.uncheckedOn === localDateTimeValue(now()).slice(0,10)) return null;
  const e = vendorEventToday(v); const c = e && v.checkIns && v.checkIns[e];
  return c && new Date(c).getTime() <= now().getTime() ? c : null;
}
function vendorReadiness(v){
  if(vendorCheckInAt(v)) return "ready";
  const at = vendorArrivalAt(v);
  if(at && now().getTime() >= new Date(at).getTime()) return "flagged";
  return "expected";
}
function vendorsActiveToday(){
  const today = todaysEvents();
  const ids = new Set();
  today.forEach(e=>(e.vendorIds||[]).forEach(id=>ids.add(id)));
  if(!ids.size){
    const nxt = nextMajorEvent();
    if(nxt) (nxt.vendorIds||[]).forEach(id=>ids.add(id));
  }
  return [...ids].map(vendor).filter(Boolean);
}


function coordinatesWithFor(personId){
  const items = timelineItemsForPerson(personId);
  const seen = new Map();
  items.forEach(item=>{
    assignmentsFor("timelineItem", item.id).forEach(a=>{
      const who = assigneeOf(a);
      if(!who || (who.type==="person" && who.id===personId)) return;
      const key = who.type+":"+who.id;
      if(!seen.has(key)) seen.set(key, {...who, itemTitle:item.title});
    });
    (item.vendorIds||[]).forEach(vid=>{
      const v = vendor(vid);
      if(!v) return;
      const key = "vendor:"+vid;
      if(!seen.has(key)) seen.set(key, {type:"vendor", id:vid, name:v.name, itemTitle:item.title});
    });
  });
  return [...seen.values()];
}


function allTransportation(){ return data.transportation || []; }
function transportationById(id){ return allTransportation().find(t=>t.id===id) || null; }
function transportationFor(eventId, venueId){
  return allTransportation().filter(t=>
    (!eventId || t.eventId === eventId) &&
    (!venueId || t.pickupVenueId === venueId || t.destinationVenueId === venueId)
  );
}

function isGuestFacingTransportation(t){ return t.lifecycle === "confirmed" && t.audience === "public"; }

function guestFacingTransportation(eventId){
  return allTransportation()
    .filter(isGuestFacingTransportation)
    .filter(t=>!eventId || t.eventId === eventId)
    .sort((a,b)=>new Date(a.departureTime)-new Date(b.departureTime));
}
function transportationLabel(t){
  const pickup = venueOf(t.pickupVenueId)?.name || "Pickup TBD";
  const dest = venueOf(t.destinationVenueId)?.name || "Destination TBD";
  return `${pickup} → ${dest}`;
}
function transportationDriverLabel(t){
  if(t.vendorId) return vendor(t.vendorId)?.name || null;
  return t.driverName || null;
}
const TRANSPORT_LIFECYCLE_META = {
  draft:     {label:"Draft",     cls:"status-gray"},
  confirmed: {label:"Confirmed", cls:"status-green"}
};


function nextTransportationToday(){
  const t = now().getTime();
  return allTransportation()
    .filter(tr => tr.departureTime && isSameDay(new Date(tr.departureTime), now()))
    .filter(tr => {
      const dep = new Date(tr.departureTime).getTime();
      const arr = tr.arrivalTime ? new Date(tr.arrivalTime).getTime() : dep + 45*60000;
      return t <= arr + 60*60000; // still relevant up to an hour after arrival
    })
    .sort((a,b)=>new Date(a.departureTime)-new Date(b.departureTime))[0] || null;
}


function createTransportation(fields){
  if(!fields || !fields.departureTime) return null;
  if(!data.transportation) data.transportation = [];
  const t = {
    id: "trans_"+Math.random().toString(36).slice(2,10),
    direction: fields.direction || "hotel_to_venue",
    pickupVenueId: fields.pickupVenueId || null,
    destinationVenueId: fields.destinationVenueId || null,
    eventId: fields.eventId || null,
    departureTime: fields.departureTime,
    arrivalTime: fields.arrivalTime || null,
    vendorId: fields.vendorId || null,
    driverName: fields.driverName || null,
    driverPhone: fields.driverPhone || null,
    capacity: fields.capacity ? Number(fields.capacity) : null,
    guestInstructions: fields.guestInstructions || null,
    lifecycle: "draft",
    audience: fields.audience || "public"
  };
  data.transportation.push(t);
  persistDataOverride();
  return t.id;
}
function updateTransportation(id, fields){
  const t = transportationById(id);
  if(!t) return false;
  Object.assign(t, fields);
  persistDataOverride();
  return true;
}
function setTransportationLifecycle(id, lifecycle){
  const t = transportationById(id);
  if(!t) return;
  t.lifecycle = lifecycle;
  persistDataOverride();
}


function createTimelineItem(fields){
  if(!fields || !fields.eventId || !fields.title || !fields.time) return null;
  const e = ev(fields.eventId);
  if(!e) return null;
  if(!data.timelineItems) data.timelineItems = [];
  const item = {
    id: "tl_"+Math.random().toString(36).slice(2,10),
    eventId: fields.eventId,
    time: fields.time,
    title: fields.title,
    kind: fields.kind || "logistics",
    audience: fields.audience || "internal",
    guestTitle: null,
    rollupParentId: null,
    ownerTeamIds: [],
    vendorIds: [],
    venueId: e.venueId || null,
    notes: "",
    status: "upcoming",
    actualStartTime: null,
    completedAt: null
  };
  data.timelineItems.push(item);
  persistDataOverride();
  return item.id;
}


const TYPE_ICON = {
  event: ICONS.calendar, timelineItem: ICONS.timeline, team: ICONS.users, person: ICONS.person, vendor: ICONS.wrench,
  venue: ICONS.mapPin, contact: ICONS.phone,
  task: ICONS.clipboard, decision: ICONS.checkCircle, note: ICONS.message, transportation: ICONS.shuttle
};




const NAV_ITEMS = [
  {id:"mission",   label:"Now",      short:"Now",      icon:ICONS.mission},
  {id:"timeline",  label:"Schedule", short:"Schedule", icon:ICONS.timeline},
  {id:"tasks",     label:"Responsibilities", short:"Tasks", icon:ICONS.clipboard},
  {id:"directory", label:"People & contacts", short:"People", icon:ICONS.directory}
];
function navItems(){ return NAV_ITEMS; }


const DAY_OF_RESPONSIBILITIES = [
  {id:"resp_01",eventId:"event_mehndi",time:"2027-06-10T17:30:00",title:"Final venue setup check",owner:"Lata Mehra",detail:"Confirm the tent, tables, food area, mehndi seating, specialty tables, welcome table, lights and decorations are ready."},
  {id:"resp_03",eventId:"event_mehndi",time:"2027-06-10T21:00:00",title:"Late-guest food",owner:"Isha Patel",detail:"Pack food and ensure it reaches the hotel for guests arriving late."},
  {id:"resp_04",eventId:"event_vidhi",time:"2027-06-11T04:30:00",title:"Draping aunty transportation",owner:"Aarav Shah",detail:"Pick her up and bring her to the hotel by 5:00 AM."},
  {id:"resp_05",eventId:"event_vidhi",time:"2027-06-11T07:45:00",title:"Pooja items onsite",owner:"Sunita Shah & Lata Mehra",detail:"Confirm the required pooja items for both sides are physically onsite and separated."},
  {id:"resp_06",eventId:"event_vidhi",time:"2027-06-11T07:50:00",title:"Immediate-family arrival check",owner:"Sunita Shah",detail:"Everyone required for photos and the opening poojas confirms their own on-time arrival."},
  {id:"resp_07",eventId:"event_vidhi",time:"2027-06-11T08:50:00",title:"Opening pooja participants ready",owner:"Sunita Shah & Lata Mehra",detail:"Gather the participants for both sides' Ganesh Sthapan, Mandva/Mandwa and Thambli."},
  {id:"resp_08",eventId:"event_vidhi",time:"2027-06-11T09:25:00",title:"Mameru front-entrance transition",owner:"Sunita Shah",detail:"Ensure the first Mameru group and required items are ready at the front entrance."},
  {id:"resp_09",eventId:"event_vidhi",time:"2027-06-11T10:50:00",title:"Anika’s outfit change before the Varadh",owner:"Meera Joshi",detail:"Help Anika transition so she reaches Jay's Varadh at the front entrance by 11:20 AM."},
  {id:"resp_10",eventId:"event_vidhi",time:"2027-06-11T11:15:00",title:"Jay's Varadh group ready",owner:"Kabir Shah",detail:"Stage Jay's side and the required ceremonial items at the front entrance."},
  {id:"resp_11",eventId:"event_vidhi",time:"2027-06-11T12:15:00",title:"Lunch delivered to Anika & Jay",owner:"Isha Patel",detail:"Bring the couple's lunch to the suite during their Haldi outfit change."},
  {id:"resp_12",eventId:"event_vidhi",time:"2027-06-11T12:45:00",title:"Haldi entrance lineup",owner:"Meera Joshi",detail:"Gather and order the bridesmaids and groomsmen for the 12:50 PM entrance."},
  {id:"resp_13",eventId:"event_sangeet",time:"2027-06-11T18:20:00",title:"Rickshaw entrance ready",owner:"Anjali Rao",detail:"Confirm the rickshaw, entrance path, couple and music cue are ready."},
  {id:"resp_14",eventId:"event_sangeet",time:"2027-06-11T18:30:00",title:"Performance lineup",owner:"Anjali Rao",detail:"Keep each performer near the stage before their scheduled performance."},
  {id:"resp_15",eventId:"event_sangeet",time:"2027-06-11T18:30:00",title:"Performance audio tested",owner:"Dev Rao",detail:"Confirm every performance MP3 is downloaded locally, labeled and tested."},
  {id:"resp_16",eventId:"event_sangeet",time:"2027-06-11T19:55:00",title:"Skit file and participants ready",owner:"Anjali Rao",detail:"Confirm the final skit audio and details are with the DJ and everyone is ready."},
  {id:"resp_17",eventId:"event_sangeet",time:"2027-06-11T23:00:00",title:"Wedding décor turnover begins",owner:"Kiran Bose",detail:"Confirm Sangeet breakdown and the overnight wedding setup begin on time."},
  {id:"resp_18",eventId:"event_wedding",time:"2027-06-12T04:30:00",title:"Draping aunty transportation",owner:"Aarav Shah",detail:"Pick her up and bring her to the hotel by 5:00 AM."},
  {id:"resp_19",eventId:"event_wedding",time:"2027-06-12T08:00:00",title:"Pandit arrival and ceremony timing",owner:"Maya Pillai",detail:"Confirm the Pandit is onsite and verify the final ceremony timing."},
  {id:"resp_20",eventId:"event_wedding",time:"2027-06-12T08:45:00",title:"Baraat car ready",owner:"Aarav Shah",detail:"Confirm the car is onsite, decorated, accessible and the keys are with the correct person."},
  {id:"resp_21",eventId:"event_wedding",time:"2027-06-12T08:45:00",title:"Baraat readiness and on-time start",owner:"Aarav Shah",detail:"Gather the family, confirm the music cue and ensure the Baraat starts at 9:00 AM."},
  {id:"resp_22",eventId:"event_wedding",time:"2027-06-12T09:35:00",title:"Welcome rituals ready",owner:"Raj Mehra",detail:"Stage the participants and everything needed at the entrance."},
  {id:"resp_23",eventId:"event_wedding",time:"2027-06-12T09:50:00",title:"Ceremony pooja items at mandap",owner:"Maya Pillai",detail:"Verify all ceremony materials are complete and placed per the Pandit's instructions."},
  {id:"resp_24",eventId:"event_wedding",time:"2027-06-12T10:20:00",title:"Processional lineup",owner:"Maya Pillai",detail:"Arrange the flower girls, wedding party, candle entrants and performers in timeline order."},
  {id:"resp_25",eventId:"event_wedding",time:"2027-06-12T10:20:00",title:"Entrance items distributed",owner:"Maya Pillai",detail:"Confirm the sign, baskets, flowers and candles reach the correct people."},
  {id:"resp_26",eventId:"event_wedding",time:"2027-06-12T10:50:00",title:"Bride entrance ready",owner:"Meera Joshi",detail:"Gather Anika, her brothers and mamas and confirm flowers and music are ready."},
  {id:"resp_27",eventId:"event_wedding",time:"2027-06-12T11:00:00",title:"Passed-drink service timing",owner:"Kiran Bose",detail:"Begin service only after Anika is seated and do not interfere with entrances."},
  {id:"resp_28",eventId:"event_wedding",time:"2027-06-12T11:50:00",title:"Photo-exit flowers ready",owner:"Priya Nair",detail:"Distribute the flowers and stage everyone before the 11:55 AM exit."},
  {id:"resp_29",eventId:"event_wedding",time:"2027-06-12T12:00:00",title:"Group-picture coordination",owner:"Priya Nair",detail:"Call photo groups in numerical order and keep the next group ready."},
  {id:"resp_30",eventId:"event_wedding",time:"2027-06-12T09:50:00",title:"Marriage license and rings / jewelry custody",owner:"Maya Pillai",detail:"Confirm who brings them, holds them during the ceremony and takes them afterward."},
  {id:"resp_31",eventId:"event_reception",time:"2027-06-12T19:00:00",title:"Guest seating and ballroom closure",owner:"Naina Gupta",detail:"Help guests find seats and confirm everyone is seated before entrances."},
  {id:"resp_32",eventId:"event_reception",time:"2027-06-12T19:20:00",title:"Reception entrance lineup",owner:"Rohan Mehta",detail:"Arrange every entrance participant in order and coordinate the music cues."},
  {id:"resp_33",eventId:"event_reception",time:"2027-06-12T20:00:00",title:"Cake ready for cutting",owner:"Rohan Mehta",detail:"Confirm the cake, knife, plates, photographer and venue team are ready after the first dance."},
  {id:"resp_34",eventId:"event_reception",time:"2027-06-12T20:10:00",title:"Speakers and dancers on deck",owner:"Rohan Mehta",detail:"Keep the next speaker or performer ready without interrupting the program."},
  {id:"resp_35",eventId:"event_reception",time:"2027-06-12T19:20:00",title:"Reception audio backup tested",owner:"Dev Rao",detail:"Confirm entrance, dance and performance audio is downloaded locally and tested."},
  {id:"resp_36",eventId:"event_reception",time:"2027-06-12T23:00:00",title:"Décor pickup",owner:"Kiran Bose",detail:"Confirm which items are removed, retained or returned."}
];


function dayOfResponsibilitiesForPerson(personId){
  const p = person(personId);
  if(!p) return [];
  const normalize = value => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  const fullName = normalize(p.name);
  const firstName = fullName.split(" ")[0];
  const uniqueFirst = data.people.filter(other=>normalize(other.name).split(" ")[0] === firstName).length === 1;
  return DAY_OF_RESPONSIBILITIES.filter(r=>r.owner.split(/\s*(?:\/|&|,|\band\b)\s*/i).some(owner=>{
    const name = normalize(owner);
    return name === fullName || (uniqueFirst && name === firstName);
  })).sort((a,b)=>new Date(a.time)-new Date(b.time));
}

function responsibilitiesForEvent(eventId){
  return DAY_OF_RESPONSIBILITIES.filter(r=>r.eventId===eventId).sort((a,b)=>new Date(a.time)-new Date(b.time));
}


let installBannerDismissed = false;
function isOpsStandalone(){
  return navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
}
function opsInstallBannerHtml(){
  const isAppleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(navigator.userAgent);
  if((!isAppleMobile && !isAndroid) || isOpsStandalone() || installBannerDismissed) return "";
  try { if(localStorage.getItem('wedding_ops_install_dismissed') === '1') return ""; } catch(e) {}
  return `<aside class="ops-install-banner" aria-label="Save to Home Screen">
    <div><details><summary><span class="ops-install-glint" aria-hidden="true">↓</span> Save to Home Screen <span class="ops-install-chevron" aria-hidden="true">⌄</span></summary>
        ${isAndroid ? `<ol><li>Open this website in Chrome. If you scanned the QR code in another app, open its menu and choose to open in Chrome first.</li><li>Tap the three-dot menu, then <strong>Add to Home screen</strong> or <strong>Install and create shortcut</strong>.</li><li>Choose <strong>Install</strong> if offered, or <strong>Create shortcut</strong>, then confirm <strong>Add</strong>.</li></ol><p>A shortcut may open in Chrome rather than a separate app window. You can dismiss this suggestion after adding it.</p>` : `<ol><li>Open this website in Safari.</li><li>Tap Share (the square with an upward arrow). It may be inside the More menu.</li><li>Choose <strong>Add to Home Screen</strong>. If shown, leave <strong>Open as Web App</strong> on, then tap <strong>Add</strong>.</li></ol>`}
        <p>No download needed. Your existing access protection still applies.</p>
      </details>
    </div>
    <button class="ops-install-dismiss" type="button" data-dismiss-install aria-label="Dismiss save app suggestion">×</button>
  </aside>`;
}

function sidebarEventSpotlightHtml(){
  const event = opsThemeEvent();
  if(!event) return `<span class="side-spotlight-kicker">The celebration</span><strong>Anika &amp; Jay</strong>`;
  return `<span class="side-spotlight-kicker">Event spotlight</span>
    <strong>${esc(event.title)}</strong>
    <span class="side-spotlight-date">${fmtDate(celebrationStart(event),{month:'short',day:'numeric'})} <span aria-hidden="true">·</span> ${fmtTime(celebrationStart(event))}</span>`;
}

function demoClockControlHtml(scope){
  const suffix = scope === "mobile" ? "-mobile" : "";
  const cur = state.simDate ? localDateTimeValue(now()) : "";
  return `<details class="demo-clock-control" data-demo-clock-scope="${scope}">
    <summary><span class="demo-badge-dot" aria-hidden="true"></span><span>Demo clock<small>${state.simDate ? `${fmtDate(now(),{weekday:'short',month:'short',day:'numeric'})} · ${fmtTime(now())}` : 'Choose an event moment'}</small></span><span class="demo-clock-chevron" aria-hidden="true">⌄</span></summary>
    <p class="demo-clock-hint">Jump to a moment of the weekend. Guest has the same list.</p>
    <div class="demo-clock-panel">
      <div class="demo-moments">${OPS_DEMO_MOMENTS.map(p=>`<button type="button" class="demo-moment ${p.value===cur?'is-on':''}" data-demo-at="${p.value}"><span>${esc(p.group)}</span>${esc(p.label)}</button>`).join("")}</div>
      <label for="demo-clock-preset${suffix}" class="visually-hidden">Jump to</label>
      <select id="demo-clock-preset${suffix}" data-demo-clock-preset class="visually-hidden" tabindex="-1" aria-hidden="true">
        <option value="">Choose a moment…</option>
        ${OPS_DEMO_MOMENTS.map(p=>`<option value="${p.value}">${esc(p.label)}</option>`).join("")}
      </select>
      <label for="demo-clock-custom${suffix}">Or pick a date and time</label>
      <input id="demo-clock-custom${suffix}" data-demo-clock-custom type="datetime-local" value="${localDateTimeValue(now())}">
      <div class="demo-clock-actions"><button class="btn btn-sm" data-demo-clock-apply>Apply</button><button class="btn btn-sm" data-demo-clock-live>Real time</button></div>
      ${guestMomentLink()}
    </div>
  </details>`;
}

function clockShellHtml(where){
  const cls = where === "top" ? "clock-strip is-topbar" : "clock-strip";
  return isPreviewMode()
    ? `<button type="button" class="${cls} is-demo" data-clock-strip data-v3-demo aria-haspopup="dialog">${clockStripHtml()}</button>`
    : `<div class="${cls}" data-clock-strip aria-live="off">${clockStripHtml()}</div>`;
}
function renderShell(){
  const app = document.getElementById("app");
  applyWeddingMoment(opsMoment());
  app.className = opsThemeClass() + " o4";
  app.innerHTML = o4ShellHtml();
  wireShellEvents();
}

function wireShellEvents(){
  document.querySelector('[data-dismiss-install]')?.addEventListener('click', (event)=>{
    installBannerDismissed = true;
    try { localStorage.setItem('wedding_ops_install_dismissed', '1'); } catch(e) {}
    event.currentTarget.closest('.ops-install-banner').remove();
  });
  /* V4: every tab and sidebar entry goes through o4Go, which resets the
     view's sub-state (Schedule opens on the picker, Contacts unfiltered…). */
  document.querySelectorAll("#app > .sidebar [data-nav], #app > .bottom-nav [data-nav]").forEach(btn=>{
    btn.addEventListener("click", ()=>o4Go(btn.getAttribute("data-nav")));
  });
  const logoHandler = makeLogoTapHandler();
  const lb1 = document.getElementById("logo-btn-desktop");
  const lb2 = document.getElementById("logo-btn-mobile");
  if(lb1) lb1.addEventListener("click", logoHandler);
  if(lb2) lb2.addEventListener("click", logoHandler);
  const mw1 = document.getElementById("manage-wedding-btn");
  const mw2 = document.getElementById("manage-wedding-btn-mobile");
  if(mw1) mw1.addEventListener("click", openManageWedding);
  if(mw2) mw2.addEventListener("click", openManageWedding);
  const search1 = document.getElementById("global-search-btn");
  const search2 = document.getElementById("global-search-btn-mobile");
  if(search1) search1.addEventListener("click", openSearch);
  if(search2) search2.addEventListener("click", openSearch);
  document.querySelectorAll("[data-v3-demo]").forEach(b=>b.addEventListener("click", ()=>v3OpenDemo(b)));
  function setDemo(value){
    if(!value) return;
    const d = new Date(value);
    if(Number.isNaN(d.getTime())) return;
    state.simDate = d.toISOString();
    try{ localStorage.setItem(LS_KEYS.SIM_DATE,state.simDate); }catch(e){}
    state.view = "mission"; state.timelineEventId = null; state.missionEventId = null;
    renderShell(); renderActiveView();
  }
  document.querySelectorAll(".demo-clock-control").forEach(clock=>{
    const preset = clock.querySelector("[data-demo-clock-preset]");
    const custom = clock.querySelector("[data-demo-clock-custom]");
    const apply = clock.querySelector("[data-demo-clock-apply]");
    const live = clock.querySelector("[data-demo-clock-live]");
    if(preset) preset.addEventListener("change",()=>setDemo(preset.value));
    clock.querySelectorAll("[data-demo-at]").forEach(b=>b.addEventListener("click",()=>setDemo(b.getAttribute("data-demo-at"))));
    if(apply) apply.addEventListener("click",()=>setDemo(custom.value));
    if(live) live.addEventListener("click",()=>{
      state.simDate = null;
      try{ localStorage.removeItem(LS_KEYS.SIM_DATE); }catch(e){}
      state.view = "mission"; state.timelineEventId = null; state.missionEventId = null;
      renderShell(); renderActiveView();
    });
  });
}

function makeLogoTapHandler(){
  let taps = 0, timer = null;
  return function(){
    taps++;
    clearTimeout(timer);
    timer = setTimeout(()=>{ taps = 0; }, 900);
    if(taps >= 3){
      taps = 0;
      clearTimeout(timer);
      openManageWedding();
    }
  };
}

function renderActiveView(){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  if(state.view === "mission"){
    document.getElementById("view-mission").classList.add("active");
    renderMissionControl();
  } else if(state.view === "timeline"){
    document.getElementById("view-timeline").classList.add("active");
    renderTimeline();
  } else if(state.view === "tasks"){
    document.getElementById("view-tasks").classList.add("active");
    renderTasksControl();
  } else if(state.view === "directory"){
    document.getElementById("view-directory").classList.add("active");
    renderContacts();
  } else if(state.view === "manage"){
    document.getElementById("view-manage").classList.add("active");
    renderManageWedding();
  } else if(state.view === "mine"){
    document.getElementById("view-mine").classList.add("active");
    renderMine();
  } else if(state.view === "attention"){
    document.getElementById("view-attention").classList.add("active");
    renderAttention();
  } else if(state.view === "more"){
    document.getElementById("view-more").classList.add("active");
    renderMoreV4();
  }
  if(["directory","tasks","manage","attention"].includes(state.view)) o4AddBackLink(state.view);
  /* Every view gets one level-one heading; views whose design has no
     visible title get a hidden one named after the tab. */
  const active = document.querySelector(".view.active");
  if(active && !active.querySelector("h1")){
    const n = NAV_ITEMS.find(x=>x.id === state.view);
    active.insertAdjacentHTML("afterbegin", `<h1 class="visually-hidden">${esc(n ? n.label : "Event workspaces")}</h1>`);
  }
  syncOpsHash();
  updateClockStrip();
  updateReturnChip();
  applyMeters(document); applyFaces(document);
}

function openManageWedding(){
  state.view = "manage";
  renderShell();
  renderActiveView();
}


function renderManageWedding(){
  const el = document.getElementById("view-manage");
  if(state.missionDrill === "event" && state.missionEventId && ev(state.missionEventId)){
    renderEventWorkspace(el, state.missionEventId);
    return;
  }
  state.missionDrill = null;
  state.eventHubSection = null;
  renderManageLanding(el);
}

function renderManageLanding(el){
  const sortedEvents = [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));

  el.innerHTML = `
    <h1 class="o4-h1" tabindex="-1">Event workspaces</h1>
    <p class="o4-sub">For coordinators: each event’s plan, people and transport, plus the full directory and backups.</p>

    <div class="section">
      <div class="drawer-section-title">Event Workspaces</div>
      <div class="studio-events-grid">
        ${sortedEvents.map(e=>`<div class="studio-event-card clickable" data-event-palette="${e.id}" data-mw-event="${e.id}">
          <div class="studio-event-card-date">${fmtDate(e.startTime,{month:'short',day:'numeric'})}</div>
          <div class="studio-event-card-title">${esc(e.title)}</div>
        </div>`).join("")}
      </div>
    </div>

    <div class="section">
      <div class="drawer-section-title">Directory</div>
      <p data-layout="font-size-12-5px-color-var-ink-faint-margin-3">The full entity directory — People, Teams, Vendors, Venues, and Contacts.</p>
      <button class="btn btn-block" id="mw-directory-btn">${ICONS.directory} Browse Full Directory</button>
    </div>

    <div class="section">
      <div class="drawer-section-title">Data &amp; Backup</div>
      <div data-layout="display-flex-flex-direction-column-gap-10px">
        <button class="btn btn-block" id="mw-export-btn">Export Backup (JSON)</button>
        <button class="btn btn-block" id="mw-import-btn">Import Backup</button>
        <input type="file" id="mw-import-file" accept="application/json" data-layout="display-none">
      </div>
    </div>

  `;
  
  wireManageLandingEvents(el);
}

function wireManageLandingEvents(el){
  el.querySelector("#mw-directory-btn").addEventListener("click", ()=>renderDirectory(el));

  el.querySelectorAll("[data-mw-event]").forEach(c=>c.addEventListener("click", ()=>{
    state.missionDrill = "event";
    state.missionEventId = c.getAttribute("data-mw-event");
    state.eventHubSection = null;
    renderManageWedding();
  }));

  el.querySelector("#mw-export-btn").addEventListener("click", ()=>{
    const snapshot = { data, planning, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `vs-event-ops-backup-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast("Backup exported");
  });
  const fileInput = el.querySelector("#mw-import-file");
  el.querySelector("#mw-import-btn").addEventListener("click", ()=>fileInput.click());
  fileInput.addEventListener("change", (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = ()=>{
      try{
        const parsed = JSON.parse(reader.result);
        if(parsed.data && normalizeDataShape(parsed.data)){
          data = parsed.data;
          persistDataOverride();
          if(parsed.planning && normalizePlanningShape(parsed.planning)){
            planning = parsed.planning;
            persistPlanning();
          }
          
          if(sanitizeVenueTimelineData(data, planning)){
            persistDataOverride();
            if(planning) persistPlanning();
          }
          
          if(reconcileSourceTimelineItems(data, planning)){
            persistDataOverride();
            if(planning) persistPlanning();
          }
          
          if(planning && reconcileChecklistTasks(planning)) persistPlanning();
          renderShell(); renderActiveView();
          toast("Backup imported successfully");
        } else {
          toast("That file doesn't look like a Event Ops Event Operations backup");
        }
      }catch(err){ toast("Import failed — invalid JSON"); }
    };
    reader.readAsText(file);
  });
}



function renderMissionControl(){
  const el = document.getElementById("view-mission");
  state.missionDrill = null;
  state.taskScopeId = null;
  state.eventHubSection = null;

  const phase = getPhase();

  
  /* V4: one calm home for every phase (V3 homes kept below, unused). */
  if(phase === "week"){ renderHomeV4(el); return; }
  if(phase === "planning"){ renderPlanningHomeV4(el); return; }
  if(phase === "post"){ renderPostHomeV4(el); return; }

  const alerts = computeAlerts().sort((a,b)=>severityRank(a.severity)-severityRank(b.severity));
  const heroHtml = phase === "planning" ? heroPlanning(alerts) : heroPostWedding();

  
  el.innerHTML = `
    ${heroHtml}
    ${eventToolsHtml()}
  `;
  /* V3: after the wedding there are no upcoming responsibilities, so the
     V2 "Next responsibilities" panel (always empty here) is left out. */
  wireDrawerTriggers(el);
}


function taskWhyLabel(t){
  if(t.status === "blocked") return "Blocked";
  if(t.priority === "urgent") return "Urgent";
  const overdue = t.dueDate && effTaskStatus(t)!=="done" && new Date(t.dueDate+"T23:59:59") < now();
  if(overdue) return "Overdue";
  const dueToday = t.dueDate && effTaskStatus(t)!=="done" && isSameDay(new Date(t.dueDate+"T12:00:00"), now());
  if(dueToday) return "Due today";
  return "Open";
}

function renderTeamFocusRow(t){
  const owner = ownerName(t.ownerId);
  const scope = taskContextLabel(t) || "Wedding-wide";
  return `
    <div class="ptask is-blocking clickable" data-open-drawer="task:${t.id}">
      <div class="ptask-mark">${ICONS.alertTriangle}</div>
      <div class="ptask-body">
        <div class="ptask-title">${esc(t.title)}</div>
        <div class="ptask-meta">
          <span class="ptask-warn">· ${esc(taskWhyLabel(t))}</span>
          <span>· ${owner ? esc(owner) : "Needs an owner"}</span>
          <span>· ${esc(scope)}</span>
        </div>
      </div>
    </div>
  `;
}



function heroPlanning(alerts){
  const weekendStart = weddingWeekBounds().start;
  const daysLeft = daysUntil(weekendStart);
  const nextEvt = nextMajorEvent();
  return `
    <div class="hero">
      <div class="hero-eyebrow">Planning Phase</div>
      <div class="hero-big">Wedding Weekend Begins in ${daysLeft} Day${daysLeft===1?'':'s'}</div>
      <p class="hero-sub">${esc(data.wedding.coupleNames)} · ${fmtDate(weekendStart+"T00:00:00",{month:'long', day:'numeric', year:'numeric'})}</p>
      <div class="hero-rows">
        <div class="hero-row">
          <div class="hero-row-icon">${ICONS.arrowRight}</div>
          <div class="hero-row-text">
            <div class="hero-row-label">Next Event</div>
            <div class="hero-row-value">${nextEvt ? esc(nextEvt.title) + " · " + fmtDate(nextEvt.startTime,{month:'short', day:'numeric'}) : "All events complete"}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}



function renderDayOfTransportCard(){
  const t = nextTransportationToday();
  if(!t) return "";
  const lm = TRANSPORT_LIFECYCLE_META[t.lifecycle] || TRANSPORT_LIFECYCLE_META.draft;
  const driver = transportationDriverLabel(t);
  const driverPhone = t.vendorId ? vendor(t.vendorId)?.phone : t.driverPhone;
  const returnLeg = allTransportation().find(r=>
    r.id !== t.id && r.direction !== t.direction &&
    r.departureTime && isSameDay(new Date(r.departureTime), now())
  );
  return `
    <div class="section">
      <div class="section-head"><span class="section-title">Transportation</span></div>
      <div class="card">
        <div data-layout="display-flex-justify-content-space-between-a">
          <div>
            <div data-layout="font-weight-700-font-size-15px">${esc(transportationLabel(t))}</div>
            <div data-layout="font-size-13px-color-var-ink-dim-margin-top">Departs ${fmtTime(t.departureTime)} · ${countdownLabel(t.departureTime)}${t.arrivalTime ? " · arrives ~" + fmtTime(t.arrivalTime) : ""}</div>
          </div>
          <span class="status-pill ${lm.cls}"><span class="status-dot"></span>${lm.label}</span>
        </div>
        ${t.lifecycle === "draft" ? `<p data-layout="font-size-12-5px-color-var-yellow-margin-top">Not yet confirmed — treat the schedule as tentative.</p>` : ""}
        ${driver ? `<div data-layout="font-size-13px-color-var-ink-dim-margin-top-10">Driver / vendor: ${esc(driver)}</div>` : ""}
        ${t.capacity ? `<div data-layout="font-size-12-5px-color-var-ink-faint-margin-11">Capacity ${t.capacity}</div>` : ""}
        ${returnLeg ? `<div data-layout="font-size-12-5px-color-var-ink-faint-margin-12">Return departs ${fmtTime(returnLeg.departureTime)}</div>` : ""}
        <div class="tl-actions" data-layout="margin-top-12px">
          <button class="btn btn-sm" data-open-drawer="transportation:${t.id}">View Details</button>
          ${driverPhone ? `` : ""}
        </div>
      </div>
    </div>
  `;
}


const VIDHI_EVENT_ID = "event_vidhi";

const MEHNDI_EVENT_ID = "event_mehndi";
function vidhiSideOf(item){
  const title = (item && item.title || "").trim();
  if(/^jay/i.test(title)) return "alex";
  if(/^anika/i.test(title)) return "jordan";
  return null;
}

function vidhiMergeItem(sortedItems){
  let lastSideTime = null;
  sortedItems.forEach(it=>{
    if(!vidhiSideOf(it)) return;
    const tm = new Date(it.time).getTime();
    if(lastSideTime === null || tm > lastSideTime) lastSideTime = tm;
  });
  if(lastSideTime === null) return null;
  return sortedItems.find(it => new Date(it.time).getTime() > lastSideTime) || null;
}

function vidhiSideStatus(sortedItems, side, mergeItem, nowMs){
  const sideItems = sortedItems.filter(it=>vidhiSideOf(it)===side);
  let current = null, next = null;
  for(const it of sideItems){
    const tm = new Date(it.time).getTime();
    if(tm <= nowMs) current = it; else { next = it; break; }
  }
  if(!next && mergeItem) next = mergeItem;
  return { current, next };
}

function vidhiComputeTracks(items){
  const sorted = items.slice().sort((a,b)=> new Date(a.time) - new Date(b.time));
  const merge = vidhiMergeItem(sorted);
  if(!merge) return null;
  const nowMs = now().getTime();
  const isDual = nowMs < new Date(merge.time).getTime();
  const alex = vidhiSideStatus(sorted, "alex", merge, nowMs);
  const jordan = vidhiSideStatus(sorted, "jordan", merge, nowMs);
  if(!alex.current && !alex.next && !jordan.current && !jordan.next) return null;
  return { sorted, merge, isDual, alex, jordan };
}
function vidhiSideCardHtml(label, side){
  return `
    <div class="vidhi-side-card">
      <div class="vidhi-side-label">${esc(label)}</div>
      <div class="vidhi-side-current">${side.current ? esc(side.current.title) : "Not started yet"}</div>
      ${side.next ? `<div class="vidhi-side-next">Next: ${esc(side.next.title)} · ${fmtTime(side.next.time)}</div>` : ""}
    </div>
  `;
}

function vidhiDualHeroHtml(currentEvent, tracks, actionsHtml){
  return `
    <div class="hero hero-vidhi">
      <div class="hero-eyebrow is-live">Live Now · ${esc(currentEvent.title)}</div>
      <div class="hero-big">Two Sides, Running in Parallel</div>
      <p class="hero-sub">Both sides merge at ${esc(tracks.merge.title)} · ${countdownLabel(tracks.merge.time)}</p>
      <div class="vidhi-side-grid">
        ${vidhiSideCardHtml("Jay's Side", tracks.alex)}
        ${vidhiSideCardHtml("Anika's Side", tracks.jordan)}
      </div>
      ${actionsHtml}
    </div>
  `;
}

function vidhiOpsSummaryCardHtml(items){
  const tracks = vidhiComputeTracks(items);
  if(!tracks) return "";
  return `
    <div class="card vidhi-track-card ${tracks.isDual?'':'is-merged'}">
      <div class="section-title" data-layout="margin-bottom-10px">${tracks.isDual ? "Two Sides, Running in Parallel" : "Together"}</div>
      ${tracks.isDual ? `
        <div class="vidhi-side-grid">
          ${vidhiSideCardHtml("Jay's Side", tracks.alex)}
          ${vidhiSideCardHtml("Anika's Side", tracks.jordan)}
        </div>
        <p class="vidhi-merge-note">Both sides merge at ${esc(tracks.merge.title)} · ${fmtTime(tracks.merge.time)}</p>
      ` : `
        <p class="vidhi-merge-note">Jay's and Anika's sides merged at ${esc(tracks.merge.title)} · ${fmtTime(tracks.merge.time)}.</p>
      `}
    </div>
  `;
}


function heroDayOf(liveItem, nextItem, currentEvent, liveEvent){
  const actionsHtml = `
    <div class="hero-actions">
      <button class="btn btn-primary" data-goto="timeline">${ICONS.timeline} Open Schedule</button>
      <button class="btn" data-open-drawer="emergencyContacts:">${ICONS.siren} Emergency Contacts</button>
    </div>
  `;

  
  const vidhiTracks = (currentEvent && currentEvent.id === VIDHI_EVENT_ID) ? vidhiComputeTracks(itemsForEvent(currentEvent.id)) : null;
  if(vidhiTracks && vidhiTracks.isDual){
    return vidhiDualHeroHtml(currentEvent, vidhiTracks, actionsHtml);
  }
  const vidhiTogetherSuffix = (vidhiTracks && !vidhiTracks.isDual) ? " · Together" : "";

  
  if(!liveItem && liveEvent){
    const nextEventFallback = nextItem ? null : nextUpcomingEvent();
    const subParts = [];
    if(nextItem) subParts.push(`Next: ${esc(nextItem.title)} ${countdownLabel(nextItem.time)}`);
    else if(nextEventFallback) subParts.push(`Next: ${esc(nextEventFallback.title)} ${countdownLabel(nextEventFallback.startTime)}`);
    return `
      <div class="hero">
        <div class="hero-eyebrow is-live">Live Now${vidhiTogetherSuffix}</div>
        <div class="hero-big">${esc(liveEvent.title)}</div>
        <p class="hero-sub">${subParts.length ? subParts.join(" · ") : "In progress"}</p>
        ${actionsHtml}
      </div>
    `;
  }

  if(liveItem){
    const eff = effectiveStatus(liveItem);
    const meta = statusMeta(eff);
    
    const linkedCount = linkedTaskCountFor(liveItem);
    const subParts = [meta.label];
    if(linkedCount) subParts.push(`${linkedCount} linked task${linkedCount===1?'':'s'}`);
    if(nextItem) subParts.push(`Next: ${esc(nextItem.title)} ${countdownLabel(nextItem.time)}`);
    return `
      <div class="hero">
        <div class="hero-eyebrow is-live">Live Now · ${esc(currentEvent?.title||"")}${vidhiTogetherSuffix}</div>
        <div class="hero-big">${esc(liveItem.title)}</div>
        <p class="hero-sub">${subParts.join(" · ")}</p>
        ${actionsHtml}
      </div>
    `;
  }

  
  const today = todaysEvents();
  const dayLabel = fmtDate(now(), {weekday:'long', month:'long', day:'numeric'});
  const compactDayLabel = fmtDate(now(), {weekday:'short', month:'short', day:'numeric'});
  const todayNotStarted = today.length && today.every(e=>new Date(e.startTime) > now());
  const todayWrappedUp = today.length && today.every(e=>new Date(e.endTime) <= now());
  const gapSubhead = !today.length ? "A quieter day between events."
    : todayNotStarted ? "Today's events haven't started yet."
    : todayWrappedUp ? "Today's events have wrapped up."
    : "A short break between today's events.";
  const subParts = [gapSubhead];
  if(nextItem) subParts.push(`Next: ${esc(nextItem.title)} ${countdownLabel(nextItem.time)}`);
  else { const nextEventFallback = nextUpcomingEvent(); if(nextEventFallback) subParts.push(`Next: ${esc(nextEventFallback.title)} ${countdownLabel(nextEventFallback.startTime)}`); }
  return `
    <div class="hero">
      <div class="hero-eyebrow hero-week-banner"><span>Wedding Week · <span class="hero-week-date-full">${dayLabel}</span><span class="hero-week-date-compact">${compactDayLabel}</span></span></div>
      <div class="hero-big">${today.length ? esc(today.map(e=>e.title).join(" + ")) : "No events scheduled today"}</div>
      <p class="hero-sub">${subParts.join(" · ")}</p>
      ${actionsHtml}
    </div>
  `;
}


function renderTodaysAssignments(container, assignments){
  if(!assignments.length){
    container.innerHTML = `<div class="card empty-state"><div class="empty-state-icon">${ICONS.clipboard}</div><p>Nothing individually assigned for today — team ownership covers it.</p></div>`;
    return;
  }
  const sorted = [...assignments].sort((a,b)=>roleMeta(a.role).order-roleMeta(b.role).order);
  container.innerHTML = sorted.map(a=>{
    const who = assigneeOf(a);
    const label = entityLabel(a.targetType, a.targetId);
    const done = !!a.completedAt;
    const ack = isAcknowledged(a);
    const stateLabel = done ? "Done" : (ack ? "Acknowledged" : "Not yet acknowledged");
    return `<div class="card clickable" data-open-drawer="${a.targetType}:${a.targetId}">
      <div class="alert-row">
        <div class="alert-icon ${done?'status-green':(ack?'status-blue':'status-gray')}">${done?ICONS.checkCircle:ICONS.clipboard}</div>
        <div data-layout="flex-1-min-width-0">
          <div class="alert-text">${who ? esc(who.name) : "Unknown"} <span class="arole role-${esc(a.role)}" data-layout="margin-left-4px">${esc(roleMeta(a.role).label)}</span></div>
          <div class="alert-sub">${esc(label||"")} · ${esc(stateLabel)}</div>
        </div>
      </div>
    </div>`;
  }).join("");
  wireDrawerTriggers(container);
}

const VENDOR_READINESS_META = {
  ready:   {label:"Checked In",     cls:"status-green"},
  flagged: {label:"Not Checked In", cls:"status-red"},
  expected:{label:"Expected",       cls:"status-gray"}
};
function renderVendorReadinessGrid(container, list){
  if(list.length===0){
    container.innerHTML = `<div class="card empty-state"><div class="empty-state-icon">${ICONS.wrench}</div><p>No vendors active right now.</p></div>`;
    return;
  }
  container.innerHTML = list.map(v=>{
    const rm = VENDOR_READINESS_META[vendorReadiness(v)];
    return `
    <div class="card clickable vcard" data-open-drawer="vendor:${v.id}">
      <div class="avatar">${initials(v.name)}</div>
      <div class="vcard-body">
        <div class="vcard-name">${esc(v.name)}</div>
        <div class="vcard-role">${esc(v.type)}</div>
        <div class="vcard-meta">${vendorArrivalAt(v) ? "Arrives " + fmtTime(vendorArrivalAt(v)) : "Arrival time TBD"} · ${esc(v.contactName||"")}</div>
      </div>
      <span class="status-pill ${rm.cls}"><span class="status-dot"></span>${rm.label}</span>
    </div>`;
  }).join("");
  wireDrawerTriggers(container);
}


function renderOperationalStatus(container){
  const issues = dayOfIssues();
  const coverage = assignmentCoverage();
  const missing = missingResponsibilities();
  const vendorsToday = vendorsActiveToday();
  const vendorsReady = vendorsToday.filter(v=>vendorReadiness(v)==="ready").length;
  const vendorsFlagged = vendorsToday.filter(v=>vendorReadiness(v)==="flagged").length;

  const stats = [
    {label:"Vendors Ready", value:`${vendorsReady}/${vendorsToday.length}`, warn: vendorsFlagged>0},
    {label:"Assignment Coverage", value:`${coverage.covered}/${coverage.total}`, warn: coverage.missing>0},
    {label:"Open Risks", value:String(issues.length), warn: issues.length>0}
  ];

  const rows = [];
  issues.forEach(t=>rows.push({severity:severityOf(t), text:t.title, sub:t.detail, targetType:"task", targetId:t.id}));
  missing.items.forEach(it=>rows.push({severity:"yellow", text:`${it.title} still needs someone named`, sub: ev(it.eventId)?.title||"", targetType:"timelineItem", targetId:it.id}));
  missing.events.forEach(e=>rows.push({severity:"red", text:`${e.title} has no operations lead`, sub:"No team, no named primary", targetType:"event", targetId:e.id}));

  container.innerHTML = `
    <div class="grid cols-3" data-layout="margin-bottom-14px">
      ${stats.map(s=>`
        <div class="card" data-layout="text-align-center">
          <div data-layout="${s.warn?'font-size-22px-font-weight-800-color-var-yel':'font-size-22px-font-weight-800'}">${esc(s.value)}</div>
          <div data-layout="font-size-11px-color-var-ink-faint-text-tran">${s.label}</div>
        </div>
      `).join("")}
    </div>
    <div class="grid" id="mc-opstatus-list"></div>
  `;
  renderAlertsList(document.getElementById("mc-opstatus-list"), rows.sort((a,b)=>severityRank(a.severity)-severityRank(b.severity)));
}

function renderEmergencyContactsCard(container){
  const list = [contactOf("contact_coordinator"), contactOf("contact_venue_manager"), contactOf("contact_emergency")].filter(Boolean);
  if(!list.length){
    container.innerHTML = `<div class="card empty-state"><div class="empty-state-icon">${ICONS.siren}</div><p>No emergency contacts on file.</p></div>`;
    return;
  }
  container.innerHTML = list.map(c=>`
    <div class="card clickable vcard" data-open-drawer="contact:${c.id}">
      <div class="avatar">${initials(c.name)}</div>
      <div class="vcard-body"><div class="vcard-name">${esc(c.name)}</div><div class="vcard-role">${esc(c.role)}</div></div>
      <div class="vcard-actions">
        ${c.phone ? `<a class="btn btn-sm" href="${telHref(c.phone)}" aria-label="Call ${esc(c.name)}">${ICONS.phone} ${esc(c.phone)}</a>` : `<span class="vcard-meta">Number not yet provided</span>`}
      </div>
    </div>
  `).join("");
  container.querySelectorAll("[data-call]").forEach(b=>b.addEventListener("click", (e)=>{ e.stopPropagation(); window.location.href = telHref(b.getAttribute("data-call")); }));
  wireDrawerTriggers(container);
}

function heroPostWedding(){
  return `
    <div class="hero">
      <div class="hero-eyebrow is-archive">Archive</div>
      <h1 class="hero-big">${esc(data.wedding.coupleNames)} are married</h1>
      <p class="hero-sub">All six events are complete. The schedule, contacts and notes stay here for thank-you cards and vendor follow-ups.</p>
      <div class="hero-rows">
        <div class="hero-row">
          <div class="hero-row-icon">${ICONS.checkCircle}</div>
          <div class="hero-row-text">
            <div class="hero-row-label">Events completed</div>
            <div class="hero-row-value">${data.events.length} of ${data.events.length}</div>
          </div>
        </div>
        <div class="hero-row">
          <div class="hero-row-icon">${ICONS.clipboard}</div>
          <div class="hero-row-text">
            <div class="hero-row-label">Planning</div>
            <div class="hero-row-value">${planningReadiness().done} of ${planningReadiness().total} planning items closed</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderTimelinePreview(){
  const liveItem = currentLiveItem();
  const sorted = allItemsSorted();
  let items;
  if(liveItem){
    const idx = sorted.findIndex(i=>i.id===liveItem.id);
    items = sorted.slice(Math.max(0, idx-1), idx+3);
  } else {
    const nextItem = nextUpcomingItem();
    if(nextItem){
      const idx = sorted.findIndex(i=>i.id===nextItem.id);
      items = sorted.slice(Math.max(0, idx-1), idx+3);
    } else {
      items = sorted.slice(-4);
    }
  }
  if(items.length === 0){
    return `<div class="card empty-state"><div class="empty-state-icon">${ICONS.calendar}</div><p>No timeline items yet.</p></div>`;
  }
  return `<div class="card"><div class="tl-list">${items.map(it=>renderTimelineItemRow(it, {audience:"ops", rollup:false})).join("")}</div></div>`;
}



function renderTimelineItemRow(item, opts){
  const o = opts || {};
  const viewer = o.audience || "ops";
  const eff = effectiveStatus(item);
  const meta = statusMeta(eff);
  const km = kindMeta(item.kind);
  const parent = rollupParentOf(item);
  const isChild = !!parent;
  const isCrossed = timelineItemIsAutoCrossed(item);
  const needsOwner = viewer !== "public" && item.requiresAssignment && !primaryAssignmentOf("timelineItem", item.id);
  const attentionCue = needsOwner
    ? `<span class="tl-aud" data-layout="color-var-yellow-border-color-rgba-250-204-2">Needs owner</span>`
    : "";
  return `
    <div class="tl-item is-${eff} ${isCrossed?'is-auto-crossed':''} kind-${esc(item.kind||'other')} ${isChild?'is-child':''}" data-tl-id="${item.id}">
      <div class="tl-dot">${km.icon}</div>
      <div class="card tl-card clickable" data-open-drawer="timelineItem:${item.id}">
        <div class="tl-top">
          <div>
            <div class="tl-time">${esc(displayTimeLabel(item))}</div>
            <div class="tl-title">${esc(displayTitle(item, viewer))}</div>
            ${attentionCue ? `<div class="tl-meta">${attentionCue}</div>` : ""}
          </div>
          <div class="tl-top-right">
            ${
              eff !== "upcoming" ? `<span class="status-pill ${meta.cls}"><span class="status-dot"></span>${meta.label}</span>` : ""}
            <span class="tl-chevron" aria-hidden="true">${ICONS.chevron}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}


function renderTimelineList(items, viewer){
  const set = new Set(items.map(i=>i.id));
  const out = [];
  items.forEach(item=>{
    if(rollupParentOf(item) && set.has(item.rollupParentId)) return; // rendered inside its parent
    out.push(renderTimelineItemRow(item, {audience:viewer}));
    const kids = childrenOf(item.id).filter(k=>set.has(k.id));
    if(kids.length){
      out.push(`<div class="tl-children">${kids.map(k=>renderTimelineItemRow(k, {audience:viewer, rollup:false})).join("")}</div>`);
    }
  });
  return out.join("");
}


const TIMELINE_PHASE_DEFINITIONS = {
  event_mehndi: [
    {label:"Getting Ready & Travel", from:5, to:8},
    {label:"Setup & Arrivals", from:9, to:11},
    {label:"Mehndi Celebration", from:12, to:16}
  ],
  event_vidhi: [
    {label:"Getting Ready & Setup", from:5, to:11},
    {label:"Arrivals & Family Photos", from:12, to:18},
    {label:"Breakfast & Opening Poojas", from:19, to:21},
    {label:"Family Rituals", from:22, to:30},
    {label:"Lunch & Haldi / Pithi", from:31, to:35}
  ],
  event_sangeet: [
    {label:"Getting Ready & Setup", from:5, to:9},
    {label:"Guest Arrival & Dinner", from:10, to:11},
    {label:"Sangeet Program", from:12, to:29},
    {label:"Garba & Dancing", from:30, to:31},
    {label:"Wedding Setup", from:32, to:33}
  ],
  event_wedding: [
    {label:"Getting Ready & Setup", from:5, to:11},
    {label:"First Look & Photos", from:12, to:17},
    {label:"Pre-Wedding & Baraat", from:18, to:21},
    {label:"Wedding Ceremony", from:22, to:32},
    {label:"Lunch, Vidai & After Rituals", from:33, to:35}
  ],
  event_reception: [
    {label:"Getting Ready & Setup", from:5, to:7},
    {label:"Cocktail Hour & Seating", from:8, to:11},
    {label:"Reception Program", from:12, to:30},
    {label:"Dancing & Dinner", from:31, to:32},
    {label:"Breakdown", from:33, to:33}
  ],
  event_farewell: [
    {label:"Breakfast & Departures", from:5, to:6},
    {label:"Wrap-Up", from:7, to:7}
  ]
};

function timelinePhasesForEvent(eventId, items){
  const definitions = TIMELINE_PHASE_DEFINITIONS[eventId] || [];
  const phases = definitions.map((d, index)=>({...d, id:eventId+"-phase-"+index, items:[]}));
  const added = {id:eventId+"-phase-added", label:"Added Items", from:null, to:null, items:[]};
  items.forEach(item=>{
    const sourceRow = typeof item.sourceRow === "number" ? item.sourceRow : null;
    const phase = sourceRow == null ? added : phases.find(p=>sourceRow>=p.from && sourceRow<=p.to);
    (phase || added).items.push(item);
  });
  if(added.items.length) phases.push(added);
  return phases.filter(p=>p.items.length);
}

function concurrentTimelineGroups(items){
  const groups = [];
  items.forEach(item=>{
    const label = displayTimeLabel(item);
    const last = groups[groups.length-1];
    if(last && last.label === label) last.items.push(item);
    else groups.push({label, items:[item]});
  });
  return groups;
}

function renderOpsRunSheetRow(item, parallel){ return opsRowHtml(item, {parallel}); }

function renderOpsPhase(phase, open, cues, nowState){
  const complete = phase.items.filter(i=>effectiveStatus(i)==="complete").length;
  const current = phase.items.filter(i=>effectiveStatus(i)==="current").length;
  const firstTime = displayTimeLabel(phase.items[0]);
  const statusText = current ? "Happening now" : (complete===phase.items.length ? "Completed" : `${phase.items.length-complete} remaining`);
  const entries = [
    ...phase.items.map((it, i)=>({kind:"item", t:new Date(it.time).getTime(), order:i, it})),
    ...(cues||[]).map((c, i)=>({kind:"cue", t:new Date(c.time).getTime(), order:1000+i, c}))
  ].sort((a,b)=> a.kind === b.kind && a.kind === "item" ? a.order-b.order : (a.t-b.t) || (a.order-b.order));
  const nowMs = now().getTime();
  let prevLabel = null;
  const rows = entries.map(en=>{
    let line = "";
    if(nowState && nowState.pending && en.t > nowMs){ line = nowLineHtml(); nowState.pending = false; }
    if(en.kind === "cue"){ prevLabel = null; return line + cueRowHtml(en.c); }
    const label = displayTimeLabel(en.it);
    const parallel = label === prevLabel;
    prevLabel = label;
    return line + renderOpsRunSheetRow(en.it, parallel);
  }).join("");
  return `
    <details class="ops-phase ${current?'is-current':''} ${complete===phase.items.length?'is-complete':''}" ${open?'open':''} data-ops-phase="${phase.id}">
      <summary class="ops-phase-summary">
        <span class="ops-phase-marker" aria-hidden="true">${complete===phase.items.length ? "✓" : current ? "●" : "○"}</span>
        <span class="ops-phase-heading">
          <span class="ops-phase-title">${esc(phase.label)}</span>
          <span class="ops-phase-time">${esc(firstTime)} · ${phase.items.length} ${phase.items.length===1?'activity':'activities'}${cues && cues.length ? ` · ${cues.length} to do` : ""}</span>
        </span>
        <span class="ops-phase-status"><span class="phase-meter" aria-hidden="true"><span data-p="${(complete/phase.items.length*100).toFixed(1)}%"></span></span><span class="phase-count">${complete}/${phase.items.length}</span> ${esc(statusText)}</span>
        <span class="ops-phase-disclosure" aria-hidden="true">${ICONS.chevron}</span>
      </summary>
      <div class="ops-phase-body run-table">${rows}</div>
    </details>`;
}

function renderOpsFocusStrip(items){
  const current = items.find(i=>effectiveStatus(i)==="current");
  const upcoming = items.find(i=>effectiveStatus(i)==="upcoming");
  if(current){
    /* V3: previous, now and next as three short lines; the full list sits below. */
    const sorted = items.slice().sort((a,b)=>new Date(a.time)-new Date(b.time));
    const prev = sorted.filter(i=>effectiveStatus(i)==="complete").pop();
    const line = (cls, label, it)=>`<button type="button" class="v3-pcn ${cls}" data-open-drawer="timelineItem:${it.id}"><span class="v3-pcn-label">${label}</span><span class="v3-pcn-time">${esc(displayTimeLabel(it))}</span><span class="v3-pcn-title">${esc(it.title)}</span><span class="v3-pcn-who">${esc(firstName(ownerLabelFor(it).text))}</span></button>`;
    return `<div class="v3-focus">${prev ? line("is-prev", "Before", prev) : ""}${line("is-now", "Now", current)}${upcoming ? line("is-next", "Next", upcoming) : ""}
      <button type="button" class="v3-btn v3-jump" data-jump-now>Jump to current activity</button></div>`;
  }
  if(upcoming){
    return `<div class="ops-focus-strip"><span class="ops-focus-live is-next">○ Next</span><b>${esc(upcoming.title)}</b><span class="ops-focus-next">${esc(displayTimeLabel(upcoming))}</span></div>`;
  }
  return `<div class="ops-focus-strip is-complete"><span class="ops-focus-live is-done">✓ Done</span><b>Event schedule complete</b></div>`;
}

function renderOpsRunSheet(eventId, items){
  const phases = timelinePhasesForEvent(eventId, items);
  const activeIndex = phases.findIndex(p=>p.items.some(i=>effectiveStatus(i)==="current"));
  const firstIncompleteIndex = phases.findIndex(p=>p.items.some(i=>effectiveStatus(i)!=="complete"));
  const eventIsCurrent = currentLiveEvent()?.id === eventId || items.some(i=>effectiveStatus(i)==="current");
  const defaultOpenIndex = eventIsCurrent
    ? (activeIndex>=0 ? activeIndex : (firstIncompleteIndex>=0 ? firstIncompleteIndex : Math.max(0, phases.length-1)))
    : -1;
  const remembered = state.openPhases[eventId];
  /* Responsibility cues sit inside the phase whose time window holds them. */
  const cues = responsibilitiesForEvent(eventId);
  const starts = phases.map(p=>p.from == null ? null : Math.min(...p.items.map(i=>new Date(i.time).getTime())));
  const cueMap = phases.map(()=>[]);
  cues.forEach(c=>{
    const ct = new Date(c.time).getTime();
    let idx = starts.findIndex(x=>x != null);
    starts.forEach((st,i)=>{ if(st != null && ct >= st) idx = i; });
    if(idx >= 0) cueMap[idx].push(c);
  });
  const nowState = {pending: eventIsCurrent};
  return `<div class="ops-run-sheet" id="tl-full-list">
    ${renderOpsFocusStrip(items)}
    <div class="run-head" aria-hidden="true"><span>Time</span><span>Activity</span><span>Assigned to</span><span>Status</span></div>
    <div class="ops-phase-list">${phases.map((phase,index)=>renderOpsPhase(phase, remembered ? remembered.includes(phase.id) : index===defaultOpenIndex, cueMap[index], nowState)).join("")}</div>
  </div>`;
}

function renderQuickActions(container, actions){
  container.innerHTML = actions.map((a,i)=>`
    <button class="quick-btn" data-qa="${i}">
      <span class="quick-btn-icon">${a.icon}</span>
      <span class="quick-btn-label">${esc(a.label)}</span>
    </button>
  `).join("");
  container.querySelectorAll("[data-qa]").forEach(btn=>{
    const a = actions[+btn.getAttribute("data-qa")];
    btn.addEventListener("click", ()=>{
      if(a.nav === "timeline"){ state.timelineEventId = null; state.view="timeline"; renderShell(); renderActiveView(); }
      else if(a.nav === "alerts"){ document.getElementById("mc-alerts")?.scrollIntoView({behavior:'smooth', block:'start'}); }
      else if(a.nav === "vendors"){ openDirectorySection("vendors"); }
      else if(a.nav === "teams"){ openDirectorySection("teams"); }
      else if(a.nav === "venue-map"){ const v = todaysEvents()[0]; openDrawer("venue", v ? v.venueId : data.venues[0].id); }
      else if(a.nav === "emergency"){ openDirectorySection("contacts"); }
      else if(a.contact){ openDrawer("contact", a.contact); }
    });
  });
}

function renderActiveVendors(container){
  const today = todaysEvents();
  let vendorIds = new Set();
  today.forEach(e=>(e.vendorIds||[]).forEach(v=>vendorIds.add(v)));
  if(vendorIds.size === 0){

    const nxt = nextMajorEvent();
    if(nxt) (nxt.vendorIds||[]).forEach(v=>vendorIds.add(v));
  }
  const list = [...vendorIds].map(vendor).filter(Boolean);
  if(list.length===0){
    container.innerHTML = `<div class="card empty-state"><div class="empty-state-icon">${ICONS.wrench}</div><p>No vendors active right now.</p></div>`;
    return;
  }
  container.innerHTML = list.map(v=>`
    <div class="card clickable vcard" data-open-drawer="vendor:${v.id}">
      <div class="avatar">${initials(v.name)}</div>
      <div class="vcard-body">
        <div class="vcard-name">${esc(v.name)}</div>
        <div class="vcard-role">${esc(v.type)}</div>
        <div class="vcard-meta">${vendorArrivalAt(v) ? "Arrives " + fmtTime(vendorArrivalAt(v)) : "Arrival time TBD"} · ${esc(v.contactName||"")}</div>
      </div>
      <div class="vcard-actions">
        ${v.phone ? `` : ""}
      </div>
    </div>
  `).join("");
  container.querySelectorAll("[data-call]").forEach(b=>b.addEventListener("click", (ev)=>{ ev.stopPropagation(); window.location.href = telHref(b.getAttribute("data-call")); }));
}

function renderAlertsList(container, alerts){
  if(alerts.length===0){
    container.innerHTML = `<div class="card empty-state"><div class="empty-state-icon">${ICONS.checkCircle}</div><p>No open alerts. Everything's in good shape.</p></div>`;
    return;
  }
  const iconFor = s=>({red:ICONS.alertTriangle, yellow:ICONS.alertTriangle, blue:ICONS.infoCircle, gray:ICONS.infoCircle}[s]||ICONS.infoCircle);
  const clsFor = s=>({red:"status-red", yellow:"status-yellow", blue:"status-blue", gray:"status-gray"}[s]||"status-gray");
  container.innerHTML = alerts.map(a=>`
    <div class="card ${a.targetType ? 'clickable':''}" ${a.targetType && a.targetId ? `data-open-drawer="${a.targetType}:${a.targetId}"`:''}>
      <div class="alert-row">
        <div class="alert-icon ${clsFor(a.severity)}">${iconFor(a.severity)}</div>
        <div data-layout="flex-1-min-width-0">
          <div class="alert-text">${esc(a.text)}</div>
          ${a.sub ? `<div class="alert-sub">${esc(a.sub)}</div>` : ""}
        </div>
      </div>
    </div>
  `).join("");
  wireDrawerTriggers(container);
}



function dayStatusStrip(items){
  if(!items.length) return "";
  const complete = items.filter(it=>effectiveStatus(it)==="complete").length;
  const current = items.filter(it=>effectiveStatus(it)==="current").length;
  
  const withLinkedTasks = items.filter(it=>linkedTaskCountFor(it) > 0).length;
  return `<div class="day-status-strip">
    <span class="dss-item"><b>${complete}</b> of <b>${items.length}</b> complete</span>
    ${current ? `<span class="dss-item is-current">${current} happening now</span>` : ""}
    ${withLinkedTasks ? `<span class="dss-item is-linked">${withLinkedTasks} with linked tasks</span>` : ""}
  </div>`;
}


function renderTimeline(){
  const el = document.getElementById("view-timeline");
  const eventObj = state.timelineEventId ? ev(state.timelineEventId) : null;
  if(!eventObj){ state.timelineEventId = null; renderTimelineEventPicker(el); return; }
  renderTimelineForEvent(el, eventObj);
}


function celebrationStart(e){
  const windows = typeof EVENT_GUEST_WINDOWS !== "undefined" ? EVENT_GUEST_WINDOWS : {};
  return windows[e.id] ? `${e.date}T${windows[e.id][0]}:00` : e.startTime;
}
function renderTimelineEventPicker(el){
  const events = [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));
  const phase = getPhase();
  const liveEventId = phase === "week" && currentLiveItem() ? currentLiveItem().eventId : null;

  const dayGroups = new Map();
  events.forEach(e=>{
    const key = e.date || String(e.startTime).slice(0,10);
    if(!dayGroups.has(key)) dayGroups.set(key, []);
    dayGroups.get(key).push(e);
  });

  el.innerHTML = `
    <header class="o4-head"><h1 class="o4-h1" tabindex="-1">Schedule</h1><p class="o4-sub">Every event of the weekend. Open one for its run of show.</p></header>
    ${[...dayGroups.entries()].map(([day, dayEvents])=>`
      <div class="section-head v3-day-head"><h2 class="section-title v3-group-title">${esc(fmtDate(day+"T12:00:00",{weekday:'long', month:'long', day:'numeric'}))}</h2></div>
      <div class="studio-events-grid timeline-event-grid">
        ${dayEvents.map(e=>{
          const isLive = liveEventId === e.id;
          return `<button type="button" class="studio-event-card timeline-event-card clickable ${isLive?'is-live':''}" data-event-palette="${e.id}" data-timeline-open-event="${e.id}">
            ${isLive ? `<span class="status-pill status-blue timeline-event-live-pill"><span class="status-dot"></span>Live Now</span>` : ""}
            <span class="event-card-kicker">${esc({event_mehndi:"A joyful beginning",event_vidhi:"Blessings & traditions",event_sangeet:"An evening of rhythm",event_wedding:"Together, forever",event_reception:"A night to remember",event_farewell:"Until next time"}[e.id]||"Our celebration")}</span>
            <div class="studio-event-card-title">${esc(e.title)}</div>
            <div class="timeline-event-card-sub">${fmtTime(celebrationStart(e))} · ${esc(venueOf(e.venueId)?.name||"Venue TBD")}</div>
            <span class="event-card-footer">Open the schedule <span aria-hidden="true">↗</span></span>
          </button>`;
        }).join("")}
      </div>
    `).join("")}
    <p class="o4-colophon"><a class="o4-textlink is-quiet" href="${esc(ALL_AUDIO_DOWNLOAD_URL)}" download="demo-audio-notice.txt">About the demo music (text file)</a></p>
  `;
  el.querySelectorAll("[data-timeline-open-event]").forEach(b=>b.addEventListener("click", ()=>{
    state.timelineEventId = b.getAttribute("data-timeline-open-event");
    applyOpsTheme();
    renderTimeline();
    syncOpsHash();
    window.scrollTo(0, 0);
  }));
}


function renderTimelineForEvent(el, eventObj){
  const viewer = "ops"; // always the full Wedding Team view — no in-page guest-preview toggle
  const items = timelineQuery({eventId: eventObj.id, audience: viewer});
  const dayOfMode = getPhase() === "week";

  const listHtml = renderOpsRunSheet(eventObj.id, items);

  
  const addBtn = `<button class="btn ${items.length?'btn-sm':'btn-primary'}" data-layout="${items.length?'default':'margin-top-12px'}" data-open-drawer="newTimelineItem:${eventObj.id}">${ICONS.calendar} Add an activity</button>`;
  const body = items.length
    ? `${listHtml}<div class="v3-add-row">${addBtn}</div>`
    : `<div class="card empty-state"><div class="empty-state-icon">${ICONS.calendar}</div><p>Timeline not added yet.</p>${addBtn}</div>`;

  el.innerHTML = `
    <button class="studio-back" data-timeline-back>${ICONS.chevron} Back to all events</button>
    <div class="event-theme-banner">
      <div class="event-theme-banner-copy">
        <span class="event-theme-kicker">Schedule</span>
        <h1>${esc(eventObj.title)}</h1>
        <span class="event-theme-date">${fmtDate(eventObj.startTime,{weekday:'long', month:'long', day:'numeric'})} · Celebration starts ${fmtTime(celebrationStart(eventObj))}</span>
      </div>
    </div>
    ${eventObj.id === "event_wedding" ? `<div class="v3-event-links"><a class="v3-btn" href="assets/ceremony-guide.html" target="_blank" rel="noopener">Ceremony guide ↗</a><button class="v3-btn" type="button" data-open-drawer="photoGroups:">Photo groups</button></div>` : ""}
    ${eventObj.id === "event_reception" ? `<div class="v3-event-links"><button class="v3-btn" type="button" data-open-seating="true">Find a table</button><a class="v3-btn" href="assets/reception-floor-plan.svg" target="_blank" rel="noopener" aria-label="Hall layout, opens in a new tab">Hall layout ↗</a></div>` : ""}
    ${eventObj.id === VIDHI_EVENT_ID ? vidhiOpsSummaryCardHtml(items) : ""}
    ${body}
  `;
  el.querySelector("[data-timeline-back]").addEventListener("click", ()=>{
    const from = state.timelineEventId;
    state.timelineEventId = null;
    applyOpsTheme();
    renderTimeline();
    syncOpsHash();
    window.scrollTo(0, 0);
    el.querySelector(`[data-timeline-open-event="${CSS.escape(from)}"]`)?.focus({preventScroll:false});
  });
  el.querySelectorAll("details.ops-phase").forEach(d=>d.addEventListener("toggle", ()=>{
    state.openPhases[eventObj.id] = [...el.querySelectorAll("details.ops-phase")].filter(x=>x.open).map(x=>x.getAttribute("data-ops-phase"));
  }));
  el.querySelectorAll("[data-jump-now]").forEach(b=>b.addEventListener("click", jumpToNow));
  wireDrawerTriggers(el);
}


const CONTACT_GROUPS = [
  {id:"essential",    label:"Essential",
    items:()=> data.people.filter(p=>p.id==="person_demo_01" || p.id==="person_demo_02")},
  {id:"coordinators", label:"Coordinators",
    items:()=> data.vendors.filter(v=>v.id==="vendor_demo_3")},
  {id:"familyLeads",  label:"Family Leads",
    items:()=> data.people.filter(p=>/^Parent of/i.test(p.role||""))},
  {id:"teams",        label:"Teams", items:()=> data.teams},
  {id:"vendors",      label:"Vendors",
    items:()=> data.vendors.filter(v=>v.id!=="vendor_demo_3")},
  {id:"venues",       label:"Venues", items:()=> data.venues.filter(v=>v.kind!=="hotel")},
  {id:"hotels",       label:"Hotels", items:()=> data.venues.filter(v=>v.kind==="hotel")},
  {id:"emergency",    label:"Emergency", items:()=> data.contacts}
];
let directoryOpenSection = null;

function openDirectorySection(id){
  directoryOpenSection = id;
  state.view = "directory";
  renderShell();
  renderActiveView();
  setTimeout(()=>{
    document.getElementById("dir-sec-"+id)?.scrollIntoView({behavior:'smooth', block:'start'});
  }, 50);
}


function contactRowHtml(kind, it){
  
  const drawerType = kind === "vendor" ? "contactVendor" : kind === "venue" ? "contactVenue" : kind === "contact" ? "contact" : kind === "team" ? "team" : "contactPerson";
  const name = it.name;
  
  const role = kind === "vendor" ? (it.type || "Vendor")
    : kind === "venue" ? (it.kind === "hotel" ? "Hotel" : "Venue")
    : kind === "team" ? (it.mission || "Wedding team")
    : (it.role || "");
  const phone = it.phone || "";
  const contactLines = kind === "vendor"
    ? [{name:it.contactName, phone}, ...(it.additionalContacts||[])].filter(c=>c.name||c.phone)
    : (phone || it.contactName ? [{name:it.contactName, phone}] : []);
  return `
    <div class="card clickable vcard" data-open-drawer="${drawerType}:${it.id}">
      <div class="avatar">${initials(name)}</div>
      <div class="vcard-body">
        <div class="vcard-name">${esc(name)}</div>
        <div class="vcard-role">${esc(role)}</div>
        ${contactLines.map(c=>`<div class="vcard-meta">${esc([c.name, c.phone].filter(Boolean).join(" · "))}</div>`).join("")}
      </div>
      ${phone ? `
        <div class="vcard-actions">
          <button class="circle-btn" data-call="${esc(phone)}" aria-label="Call ${esc(name)}">${ICONS.phone}</button>
          <button class="circle-btn" data-text="${esc(phone)}" aria-label="Message ${esc(name)}">${ICONS.message}</button>
        </div>
      ` : ""}
    </div>
  `;
}
function contactGroupKind(groupId){
  if(groupId === "coordinators" || groupId === "vendors") return "vendor";
  if(groupId === "venues" || groupId === "hotels") return "venue";
  if(groupId === "teams") return "team";
  if(groupId === "emergency") return "contact";
  return "person"; // essential, familyLeads
}
function renderContacts(){
  const el = document.getElementById("view-directory");
  const q = (state.contactsFilter||"").trim().toLowerCase();
  el.innerHTML = `
    <div class="section-head"><span class="section-title">Contacts</span></div>
    ${familyReferenceLinksHtml()}
    <input class="pinput" id="contacts-search" type="text" placeholder="Search contacts…" aria-label="Search contacts" value="${esc(state.contactsFilter||"")}">
    <div id="contacts-groups"></div>
  `;
  const groupsEl = document.getElementById("contacts-groups");
  const groupsHtml = CONTACT_GROUPS.map(g=>{
    const kind = contactGroupKind(g.id);
    let items = g.items();
    if(q) items = items.filter(it=>(it.name||"").toLowerCase().includes(q) || (it.role||it.type||it.mission||it.address||"").toLowerCase().includes(q));
    if(!items.length) return ""; // never render an empty category
    return `
      <div class="section contacts-group" id="dir-sec-${g.id}">
        <div class="section-head"><h2 class="section-title v3-group-title">${esc(g.label)}</h2></div>
        <div class="subgrid">${items.map(it=>contactRowHtml(kind, it)).join("")}</div>
      </div>
    `;
  }).join("");
  groupsEl.innerHTML = groupsHtml || `<div class="card empty-state"><p>No contacts match "${esc(state.contactsFilter)}".</p></div>`;
  const searchInput = document.getElementById("contacts-search");
  searchInput.addEventListener("input", ()=>{
    state.contactsFilter = searchInput.value;
    const caret = searchInput.selectionStart;
    renderContacts();
    const again = document.getElementById("contacts-search");
    again.focus();
    try{ again.setSelectionRange(caret, caret); }catch(e){}
  });
  if(directoryOpenSection){
    document.getElementById("dir-sec-"+directoryOpenSection)?.scrollIntoView({behavior:'smooth', block:'start'});
    directoryOpenSection = null;
  }
  el.querySelectorAll("[data-call]").forEach(b=>b.addEventListener("click", (e)=>{ e.stopPropagation(); window.location.href = telHref(b.getAttribute("data-call")); }));
  el.querySelectorAll("[data-text]").forEach(b=>b.addEventListener("click", (e)=>{ e.stopPropagation(); window.location.href = smsHref(b.getAttribute("data-text")); }));
  wireDrawerTriggers(el);
}


const DIRECTORY_SECTIONS = [
  {id:"people", label:"People", icon:ICONS.person, items:()=>data.people},
  {id:"teams", label:"Teams", icon:ICONS.users, items:()=>data.teams},
  {id:"vendors", label:"Vendors", icon:ICONS.wrench, items:()=>data.vendors},
  {id:"venues", label:"Venues", icon:ICONS.mapPin, items:()=>data.venues.filter(v=>v.kind!=="hotel")},
  {id:"hotels", label:"Hotels", icon:ICONS.mapPin, items:()=>data.venues.filter(v=>v.kind==="hotel")},
  {id:"contacts", label:"Contacts", icon:ICONS.phone, items:()=>data.contacts}
];

function renderDirectory(el){
  el.innerHTML = `
    <button class="studio-back" data-manage-back>${ICONS.chevron} Event workspaces</button>
    <div class="section-head"><span class="section-title">Directory</span></div>
    <div class="grid" id="dir-cats"></div>
  `;
  el.querySelector("[data-manage-back]").addEventListener("click", ()=>{ renderManageWedding(); });
  const catsEl = document.getElementById("dir-cats");
  catsEl.innerHTML = DIRECTORY_SECTIONS.map(sec=>{
    const count = sec.items().length;
    return `
      <div class="card clickable dir-cat" data-dir-open="${sec.id}">
        <div class="dir-icon">${sec.icon}</div>
        <div>
          <div class="dir-title">${sec.label}</div>
          <div class="dir-count">${count} ${count===1?'entry':'entries'}</div>
        </div>
        <span class="dir-chev">${ICONS.chevron}</span>
      </div>
      <div class="card" id="advdir-sec-${sec.id}" data-layout="display-none">
        <div class="section-title" data-layout="margin-bottom-10px">${sec.label}</div>
        <div class="subgrid">${renderDirectoryItems(sec.id, sec.items())}</div>
      </div>
    `;
  }).join("");
  catsEl.querySelectorAll("[data-dir-open]").forEach(b=>{
    b.addEventListener("click", ()=>{
      const id = b.getAttribute("data-dir-open");
      const secEl = document.getElementById("advdir-sec-"+id);
      const isOpen = getComputedStyle(secEl).display !== "none";
      document.querySelectorAll('[id^="advdir-sec-"]').forEach(s=>s.style.display="none");
      secEl.style.display = isOpen ? "none" : "block";
      if(!isOpen) secEl.scrollIntoView({behavior:'smooth', block:'nearest'});
    });
  });
  wireDrawerTriggers(el);
}

function renderDirectoryItems(sectionId, items){
  return items.map(it=>{
    switch(sectionId){
      case "people": {
        const teamNames = (it.teamIds||[]).map(id=>team(id)?.name).filter(Boolean);
        const isTbd = it.teamIds && it.teamIds.length===0 && /TBD/i.test(it.notes||"");
        return `<div class="card clickable vcard" data-open-drawer="person:${it.id}">
          <div class="avatar">${initials(it.name)}</div>
          <div class="vcard-body"><div class="vcard-name">${esc(it.name)}</div><div class="vcard-role">${esc(it.role)}</div>
          ${teamNames.length ? `<div class="vcard-meta">${esc(teamNames.join(", "))}</div>` : (isTbd ? `<div class="vcard-meta" data-layout="color-var-yellow">Team TBD</div>` : "")}</div>
        </div>`;
      }
      case "teams": {
        const memCount = (it.memberIds||[]).length;
        return `<div class="card clickable" data-open-drawer="team:${it.id}">
          <div class="dir-title">${esc(it.name)}</div>
          <div class="dir-count">${esc(it.mission)} · ${memCount} member${memCount===1?'':'s'}</div>
        </div>`;
      }
      case "vendors": {
        return `<div class="card clickable vcard" data-open-drawer="vendor:${it.id}">
          <div class="avatar">${initials(it.name)}</div>
          <div class="vcard-body"><div class="vcard-name">${esc(it.name)}</div><div class="vcard-role">${esc(it.type)}</div></div>
          <span class="status-pill ${it.status==='confirmed'?'status-green':'status-red'}"><span class="status-dot"></span>${it.status==='confirmed'?'Confirmed':'Pending'}</span>
        </div>`;
      }
      case "venues":
      case "hotels": {
        return `<div class="card clickable" data-open-drawer="venue:${it.id}">
          <div class="dir-title">${esc(it.name)}</div>
          <div class="dir-count">${it.address ? esc(it.address) : 'Details TBD'}</div>
        </div>`;
      }
      case "contacts": {
        return `<div class="card clickable vcard" data-open-drawer="contact:${it.id}">
          <div class="avatar">${initials(it.name)}</div>
          <div class="vcard-body"><div class="vcard-name">${esc(it.name)}</div><div class="vcard-role">${esc(it.role)}</div></div>
          ${it.phone ? `<div class="vcard-actions"></div>` : ""}
        </div>`;
      }
      default: return "";
    }
  }).join("") || `<div class="empty-state" data-layout="grid-column-1-1">Nothing here yet.</div>`;
}


function buildSearchIndex(){
  const idx = [];
  data.people.forEach(p=>idx.push({type:"person", id:p.id, title:p.name, sub:p.role}));
  data.teams.forEach(t=>idx.push({type:"team", id:t.id, title:t.name, sub:t.mission}));
  data.vendors.forEach(v=>idx.push({type:"vendor", id:v.id, title:v.name, sub:v.type}));
  data.events.forEach(e=>idx.push({type:"event", id:e.id, title:e.title, sub:e.subtitle}));
  data.timelineItems.forEach(t=>idx.push({type:"timelineItem", id:t.id, title:t.title, sub:(ev(t.eventId)?.title||"")+" · "+fmtDateTimeShort(t.time)}));
  data.venues.forEach(v=>idx.push({type:"venue", id:v.id, title:v.name, sub:v.address||"Address TBD"}));
  data.contacts.forEach(c=>idx.push({type:"contact", id:c.id, title:c.name, sub:c.role}));
  if(state.planningMode){
    
    openTasks().forEach(t=>idx.push({type:"task", id:t.id, title:t.title, sub:t.detail}));
  }
  return idx;
}
const TYPE_LABEL = {person:"People", team:"Teams", vendor:"Vendors", event:"Events", timelineItem:"Schedule", venue:"Venues", contact:"Contacts", task:"To Do", decision:"Decisions"};

function openSearch(){
  const overlay = document.getElementById("search-overlay");
  overlay.classList.add("open");
  overlay.removeAttribute("aria-hidden");
  const input = document.getElementById("search-input");
  state.searchQuery = "";
  input.value = "";
  renderSearchResults("");
  setTimeout(()=>input.focus(), 30);
}
function closeSearch(){
  const overlay = document.getElementById("search-overlay");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  if(document.activeElement && overlay.contains(document.activeElement)) document.activeElement.blur();
}
function renderSearchResults(query){
  const idx = buildSearchIndex();
  const q = query.trim().toLowerCase();
  const results = q ? idx.filter(r=> r.title.toLowerCase().includes(q) || (r.sub||"").toLowerCase().includes(q)) : idx.slice(0,0);
  const container = document.getElementById("search-results");
  if(!q){
    container.innerHTML = `<div class="search-empty">Start typing to search people, teams, vendors, events, venues, contacts, and issues.</div>`;
    return;
  }
  if(results.length===0){
    container.innerHTML = `<div class="search-empty">No matches for "${esc(query)}"</div>`;
    return;
  }
  const groups = {};
  results.forEach(r=>{ (groups[r.type] = groups[r.type]||[]).push(r); });
  container.innerHTML = Object.keys(groups).map(type=>`
    <div class="search-group-title">${TYPE_LABEL[type]}</div>
    ${groups[type].map(r=>`
      <div class="search-result" data-open-drawer="${r.type}:${r.id}">
        <div class="search-result-icon">${TYPE_ICON[r.type]}</div>
        <div>
          <div class="search-result-title">${esc(r.title)}</div>
          <div class="search-result-sub">${esc(r.sub||"")}</div>
        </div>
      </div>
    `).join("")}
  `).join("");
  container.querySelectorAll("[data-open-drawer]").forEach(el=>{
    el.addEventListener("click", ()=>{
      const raw = el.getAttribute("data-open-drawer");
      const cut = raw.indexOf(":");
      closeSearch();
      openDrawer(raw.slice(0, cut), raw.slice(cut+1));
    });
  });
}


function wireDrawerTriggers(scope){
  scope.querySelectorAll("[data-open-drawer]").forEach(el=>{
    el.addEventListener("click", (e)=>{
      e.stopPropagation();
      
      const raw = el.getAttribute("data-open-drawer");
      const cut = raw.indexOf(":");
      if(!document.getElementById("drawer").classList.contains("open")) drawerReturnFocus = el;
      if(raw.startsWith("timelineItem:") && el.closest("#view-timeline")) setAnchorFromItem(raw.slice(cut+1));
      openDrawer(raw.slice(0, cut), raw.slice(cut+1));
    });
  });
}

function openDrawer(type, id){
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("drawer-overlay");
  drawer.innerHTML = renderDrawerContent(type, id);
  overlay.classList.add("open");
  drawer.classList.add("open");
  drawer.removeAttribute("aria-hidden");
  
  drawer.querySelectorAll("audio").forEach(a=>{ try{ a.load(); }catch(err){} });
  wireDrawerTriggers(drawer);
  wirePhotoGroupSearch(drawer);
  drawer.querySelectorAll("[data-drawer-close]").forEach(b=>b.addEventListener("click", closeDrawer));
  drawer.querySelectorAll("[data-call]").forEach(b=>b.addEventListener("click", ()=>window.location.href=telHref(b.getAttribute("data-call"))));
  drawer.querySelectorAll("[data-text]").forEach(b=>b.addEventListener("click", ()=>window.location.href=smsHref(b.getAttribute("data-text"))));
  wirePlanningDrawer(drawer, type, id);
  wireDayOfDrawer(drawer, type, id);
  wireBriefToggle(drawer, ()=>openDrawer(type, id));
  const st = state.savedStamp;
  if(st && st.type === type && st.id === id && Date.now() - st.at < 4000){
    drawer.querySelector(".drawer-close-row")?.insertAdjacentHTML("afterend", `<p class="drawer-saved" role="status"><span aria-hidden="true">✓</span> Saved in this browser</p>`);
  }
  drawer.querySelectorAll("[data-drawer-nav]").forEach(b=>b.addEventListener("click", ()=>{
    const g = b.getAttribute("data-drawer-nav");
    
    const section = b.getAttribute("data-drawer-nav-section");
    if(g === "directory" && section){ closeDrawer(); openDirectorySection(section); return; }
    closeDrawer();
    
    if(g === "eventHub"){
      
      state.missionDrill = "event";
      state.missionEventId = b.getAttribute("data-drawer-nav-event");
      state.eventHubSection = null;
      state.view = "manage";
      renderShell(); renderActiveView();
      return;
    }
    
    if(g === "timeline") state.timelineEventId = b.getAttribute("data-drawer-nav-event") || null;
    state.view = g;
    renderShell(); renderActiveView();
  }));
  drawer.focus();
}
function closeDrawer(){
  const drawer = document.getElementById("drawer");
  drawer.classList.remove("open");
  document.getElementById("drawer-overlay").classList.remove("open");
  
  drawer.setAttribute("aria-hidden", "true");
  const hadFocus = document.activeElement && drawer.contains(document.activeElement);
  if(hadFocus) document.activeElement.blur();
  /* Like closing the Gallery viewer: focus returns to what opened it, or to
     the same run-of-show row if the sheet was re-rendered underneath. */
  if(hadFocus || drawerReturnFocus){
    if(drawerReturnFocus && drawerReturnFocus.isConnected) drawerReturnFocus.focus({preventScroll:true});
    else if(state.anchor && state.view === "timeline") document.querySelector(`#view-timeline [data-tl-id="${CSS.escape(state.anchor.itemId)}"] .ops-run-card`)?.focus({preventScroll:true});
  }
  drawerReturnFocus = null;
}


function drawerShell(icon, title, subtitle, sections, actions, opts){
  opts = opts || {};
  return `
    <div class="drawer-close-row"><button class="icon-btn" data-drawer-close aria-label="Close">${ICONS.close}</button></div>
    ${opts.hideIcon ? "" : `<div class="drawer-hero-icon">${icon}</div>`}
    <div class="drawer-title">${esc(title)}</div>
    ${subtitle ? `<div class="drawer-subtitle">${subtitle}</div>` : ""}
    ${opts.topActions && opts.topActions.length ? `<div class="drawer-actions drawer-actions-top${opts.compactActions ? " drawer-actions-compact" : ""}">${opts.topActions.join("")}</div>` : ""}
    ${sections.map(s=> s.collapsed ? `
      <details class="drawer-disclosure">
        <summary class="drawer-section-title">${esc(s.title)}</summary>
        <div class="drawer-disclosure-body">${s.html}</div>
      </details>
    ` : `
      <div class="drawer-section">
        <div class="drawer-section-title">${esc(s.title)}</div>
        ${s.html}
      </div>
    `).join("")}
    ${actions && actions.length ? `<div class="drawer-actions">${actions.join("")}</div>` : ""}
  `;
}
function drawerRow(label, value){
  return `<div class="drawer-row"><span class="drawer-row-label">${esc(label)}</span><span class="drawer-row-value">${value}</span></div>`;
}
function chipsFor(items){
  if(!items.length) return `<p data-layout="color-var-ink-faint-font-size-13-5px">None linked yet.</p>`;
  return `<div class="drawer-chip-row">${items.join("")}</div>`;
}


const PLANNING_RECORD_TYPES = new Set(["task","decision","note"]);

const PLANNING_NOTES_OWNED_ELSEWHERE = new Set(["timelineItem"]);

const CONTACT_DRAWER_TYPES = new Set(["contact","contactPerson","contactVendor","contactVenue"]);

function notesComposerHtml(type, id){
  const notes = notesFor(type, id);
  let html = notes.length
    ? notes.map(n=>`<div class="pnote"><div class="pnote-body">${esc(n.body)}</div><div class="pnote-meta">${esc(n.createdDate)}</div></div>`).join("")
    : `<p data-layout="color-var-ink-faint-font-size-13px">No notes yet.</p>`;
  if(hasPlanning() && state.planningMode){
    html += `<div class="pnote-add"><input class="pinput" id="note-input" type="text" placeholder="Add a note…"><button class="btn btn-sm" id="note-save">Add</button></div>`;
  }
  return html;
}

function planningContextHtml(type, id){
  if(!hasPlanning() || !state.planningMode || PLANNING_RECORD_TYPES.has(type) || CONTACT_DRAWER_TYPES.has(type) || type === "timelineItem" || type === "newTask" || type === "transportation" || type === "newTransportation" || type === "newTimelineItem" || type === "emergencyContacts" || type === "photoGroups") return "";
  const tasks = sortTasks(tasksForEntity(type, id));
  let html = `<div class="drawer-section">
    <div class="drawer-section-title">Related Tasks</div>
    ${tasks.length ? `<div class="pgroup-list">${tasks.map(renderTaskRow).join("")}</div>` : `<p data-layout="color-var-ink-faint-font-size-13px">Nothing outstanding here.</p>`}
    <button class="btn btn-sm" data-layout="margin-top-10px" data-open-drawer="newTask:${type}:${id}">+ Add task</button>
  </div>`;
  if(!PLANNING_NOTES_OWNED_ELSEWHERE.has(type)){
    html += `<div class="drawer-section">
      <div class="drawer-section-title">Notes</div>
      ${notesComposerHtml(type, id)}
    </div>`;
  }
  return html;
}
function renderDrawerContent(type, id){
  const html = baseDrawerContent(type, id);
  const extra = planningContextHtml(type, id);
  if(!extra) return html;
  const marker = '<div class="drawer-actions">';
  const at = html.indexOf(marker);
  return at === -1 ? html + extra : html.slice(0, at) + extra + html.slice(at);
}
function baseDrawerContent(type, id){
  switch(type){
    case "vendor": return drawerVendor(vendor(id));
    case "person": return drawerPerson(person(id));
    case "team": return drawerTeam(team(id));
    case "event": return drawerEvent(ev(id));
    case "timelineItem": return drawerTimelineItem(tlItem(id));
    case "venue": return drawerVenue(venueOf(id));
    case "contact": return drawerContact(contactOf(id));
    
    case "contactPerson": return drawerContactPerson(person(id));
    case "contactVendor": return drawerContactVendor(vendor(id));
    case "contactVenue": return drawerContactVenue(venueOf(id));
    case "task": return drawerTask(taskById(id));
    case "decision": return drawerDecision(decisionOf(id));
    case "note": return drawerNote(id);
    case "newTask": return drawerNewTask(id);
    case "transportation": return drawerTransportation(transportationById(id));
    case "newTransportation": return drawerNewTransportation(id);
    case "newTimelineItem": return drawerNewTimelineItem(id);
    case "emergencyContacts": return drawerEmergencyContacts();
    case "photoGroups": return drawerPhotoGroups();
    default: return `<div class="drawer-close-row"><button class="icon-btn" data-drawer-close>${ICONS.close}</button></div><p>Not found.</p>`;
  }
}


function targetChip(a){
  const label = entityLabel(a.targetType, a.targetId);
  if(!label) return '<span data-layout="color-var-ink-faint">Unknown</span>';
  return `<span class="chip" data-open-drawer="${a.targetType}:${a.targetId}">${esc(label)}</span>`;
}

function renderResponsibility(a){
  const rm = roleMeta(a.role);
  const item = a.targetType === "timelineItem" ? tlItem(a.targetId) : null;
  const timeLabel = item ? " · " + displayTimeLabel(item) : "";
  const dayOf = operationalControlsActive(); // WEDDING-DAY SAFETY: real controls, gated (see helper)
  const done = !!a.completedAt;
  const ack = isAcknowledged(a);
  const actionsHtml = (dayOf && a.via === null || dayOf && a.via === undefined) ? `
    <div class="aresp-actions">
      ${!ack && !done ? `<button class="btn btn-sm" data-ack-assignment="${a.id}">Acknowledge</button>` : ""}
      ${ack && !done ? `<span class="aresp-state">Acknowledged</span>` : ""}
      ${!done ? `<button class="btn btn-sm btn-primary" data-complete-assignment="${a.id}">Mark Done</button>` : `<button class="btn btn-sm" data-reopen-assignment="${a.id}">Reopen</button>`}
    </div>` : "";
  return `<div class="aresp">
    <span class="arole role-${esc(a.role)}">${esc(rm.label)}</span>
    <div class="aresp-body">
      <div class="aresp-title">${targetChip(a)}${timeLabel}${done ? ' <span class="aresp-state">· Done</span>' : ""}</div>
      ${a.via ? `<div class="aresp-meta">via ${esc(a.via)}</div>` : ""}
      ${a.instruction ? `<div class="aresp-instr">${esc(a.instruction)}</div>` : ""}
      ${actionsHtml}
    </div>
  </div>`;
}
function timelineItemsForTeam(teamId){
  const byOwner = data.timelineItems.filter(t=>(t.ownerTeamIds||[]).includes(teamId));
  const byAssignment = assignmentsForTeam(teamId).filter(a=>a.targetType==="timelineItem" && !a.via)
    .map(a=>tlItem(a.targetId)).filter(Boolean);
  const seen = new Set();
  return [...byOwner, ...byAssignment].filter(t=>{
    if(seen.has(t.id)) return false; seen.add(t.id); return true;
  }).sort((a,b)=>new Date(a.time)-new Date(b.time));
}

function briefTimelineSection(allItems, todayItems){
  if(!allItems.length) return `<p class="abrief-empty">Timeline not added yet.</p>`;
  return `<div class="abrief-today-toggle"><span>${state.briefToday ? `${todayItems.length} today` : `${allItems.length} total`}</span><button data-toggle-today>${state.briefToday ? "Show all" : "Today only"}</button></div>` +
    (state.briefToday
      ? (todayItems.length ? chipsFor(todayItems.map(i=>`<span class="chip" data-open-drawer="timelineItem:${i.id}">${esc(i.title)} · ${fmtTime(i.time)}</span>`)) : `<p class="abrief-empty">Nothing today.</p>`)
      : chipsFor(allItems.map(i=>`<span class="chip" data-open-drawer="timelineItem:${i.id}">${esc(i.title)} · ${fmtTime(i.time)}</span>`)));
}
function wireBriefToggle(drawer, rerender){
  const btn = drawer.querySelector("[data-toggle-today]");
  if(!btn) return;
  btn.addEventListener("click", ()=>{
    state.briefToday = !state.briefToday;
    rerender();
  });
}

function drawerVendor(v){
  if(!v) return notFoundDrawer();
  const events = data.events.filter(e=>(e.vendorIds||[]).includes(v.id));
  const nextEvent = events.sort((a,b)=>new Date(a.startTime)-new Date(b.startTime)).find(e=>new Date(e.startTime) >= now()) || events[0];
  const items = data.timelineItems.filter(t=>(t.vendorIds||[]).includes(v.id));
  const workingToday = todaysEvents().some(e=>(e.vendorIds||[]).includes(v.id));
  const liaison = vendorLiaisonOf(v.id);
  const dayOf = operationalControlsActive(); // WEDDING-DAY SAFETY: real controls, gated (see helper)
  const sections = [
    {title:"Current Context", html:
      drawerRow("Working today?", workingToday ? "Yes" : "No") +
      drawerRow("Arrival / setup", vendorArrivalAt(v) ? fmtDateTimeShort(vendorArrivalAt(v)) : '<span data-layout="color-var-yellow">Not confirmed</span>') +
      (dayOf ? drawerRow("Checked in", vendorCheckInAt(v) ? fmtTime(vendorCheckInAt(v)) : '<span data-layout="color-var-yellow">Not yet</span>') : "") +
      drawerRow("Related event", nextEvent ? esc(nextEvent.title) : "—") +
      drawerRow("Point of contact", liaison ? assigneeChip(liaison) : '<span data-layout="color-var-yellow">Not named yet</span>')
    },
    {title:"Timeline Responsibilities", html: chipsFor(items.map(i=>`<span class="chip" data-open-drawer="timelineItem:${i.id}">${esc(i.title)} · ${fmtTime(i.time)}</span>`))},
    {title:"Contact", html: drawerRow("Contact", esc(v.contactName||"—")) + (v.phone ? drawerRow("Phone", esc(v.phone)) : "") +
      (v.additionalContacts||[]).map(c=>drawerRow("Contact", esc(c.name||"—")) + (c.phone ? drawerRow("Phone", esc(c.phone)) : "")).join("")},
    {title:"Edit Details", html: `
      <label class="presolve-label">Contract status</label>
      <select class="pinput" id="vendor-edit-status">
        <option value="pending" ${v.status!=="confirmed"?"selected":""}>Contract Pending</option>
        <option value="confirmed" ${v.status==="confirmed"?"selected":""}>Confirmed</option>
      </select>
      <label class="presolve-label" data-layout="margin-top-14px">Arrival / setup time</label>
      <input class="pinput" id="vendor-edit-arrival" type="datetime-local" value="${toLocalInputValue(vendorArrivalAt(v))}">
      <label class="presolve-label" data-layout="margin-top-14px">Point of contact (liaison)</label>
      <select class="pinput" id="vendor-edit-liaison">
        <option value="">Not named yet</option>
        ${data.people.map(p=>`<option value="${p.id}" ${liaison && liaison.assigneeId===p.id?"selected":""}>${esc(p.name)}</option>`).join("")}
      </select>
      <button class="btn btn-primary btn-block" id="vendor-edit-save" data-layout="margin-top-14px">Save Details</button>
    `}
  ];
  const actions = [
    v.phone ? `<button class="btn btn-primary" data-call="${v.phone}">${ICONS.phone} Call ${esc(v.contactName||v.name)}</button>` : `<button class="btn" disabled>No phone on file</button>`,
    ...(v.additionalContacts||[]).filter(c=>c.phone).map(c=>`<button class="btn" data-call="${esc(c.phone)}">${ICONS.phone} Call ${esc(c.name||v.name)}</button>`),
    `<button class="btn" data-drawer-nav="timeline">${ICONS.timeline} View Responsibilities</button>`
  ];
  if(dayOf){
    actions.push(vendorCheckInAt(v)
      ? `<button class="btn" id="vendor-unarrive">Undo Check-In</button>`
      : `<button class="btn btn-primary" id="vendor-arrive">Mark Arrived</button>`);
  }
  return drawerShell(TYPE_ICON.vendor, v.name, `${esc(v.type)} · <span class="status-pill ${v.status==='confirmed'?'status-green':'status-red'}"><span class="status-dot"></span>${v.status==='confirmed'?'Confirmed':'Contract Pending'}</span>`,
    sections, actions
  );
}

function drawerPerson(p){
  if(!p) return notFoundDrawer();
  const teams = (p.teamIds||[]).map(team).filter(Boolean);
  const resp = assignmentsForPerson(p.id);
  const dayResponsibilities = dayOfResponsibilitiesForPerson(p.id);
  const items = timelineItemsForPerson(p.id);
  const todayItems = timelineItemsForPersonToday(p.id);
  const vendors = vendorsForPerson(p.id);
  const tasks = hasPlanning() && state.planningMode ? sortTasks(openTasksForPerson(p.id)) : [];
  const nextResp = [...items, ...dayResponsibilities].sort((a,b)=>new Date(a.time)-new Date(b.time)).find(i=>new Date(i.time) >= now());
  const isTbd = (p.teamIds||[]).length===0 && /TBD/i.test(p.notes||"");
  const membershipLabel = teams.length ? teams.map(t=>esc(t.name)).join(", ") : (isTbd ? '<span data-layout="color-var-yellow">TBD</span>' : "Not applicable");
  const emergency = contactOf("contact_emergency");
  const dayOf = operationalControlsActive(); // WEDDING-DAY SAFETY: real controls, gated (see helper)

  const sections = [];
  
  if(dayOf && nextResp){
    sections.push({title:"Up Next", html: `<div class="updnext-card">
      <div class="updnext-title">${esc(nextResp.title)}</div>
      <div class="updnext-meta">${fmtTime(nextResp.time)} · ${esc(ev(nextResp.eventId)?.title||"")} · ${countdownLabel(nextResp.time)}</div>
    </div>`});
  }
  sections.push({title:"Current Context", html:
      drawerRow("Next responsibility", nextResp ? esc(nextResp.title)+" · "+fmtTime(nextResp.time) : "None scheduled") +
      drawerRow("Related event", nextResp ? esc(ev(nextResp.eventId)?.title||"—") : "—") +
      drawerRow("Team membership", membershipLabel)
  });
  sections.push({title:"Responsibilities", html: resp.length || dayResponsibilities.length
      ? resp.map(renderResponsibility).join("") + dayResponsibilities.map(r=>`<div class="responsibility-card" data-event-palette="${r.eventId}"><div class="responsibility-time">${fmtDate(r.time,{month:"short",day:"numeric"})}<br>${fmtTime(r.time)}</div><div class="responsibility-copy"><div class="responsibility-title">${esc(r.title)}</div><div class="responsibility-owner"><span>Assigned to</span> ${esc(r.owner)}</div><div class="responsibility-detail">${esc(r.detail)}</div></div></div>`).join("")
      : `<p data-layout="color-var-ink-faint-font-size-13px">Nothing individually assigned — team ownership covers them for now.</p>`});
  if(dayOf){
    const coord = coordinatesWithFor(p.id);
    sections.push({title:"Coordinate With", html: coord.length
      ? chipsFor(coord.map(c=>`<span class="chip" data-open-drawer="${c.type}:${c.id}">${esc(c.name)}</span>`))
      : `<p data-layout="color-var-ink-faint-font-size-13px">Nobody else is tied to the same responsibilities right now.</p>`});
  }
  sections.push({title: "Schedule", html: briefTimelineSection(items, todayItems)});
  sections.push({title:"Related Vendors", html: chipsFor(vendors.map(v=>`<span class="chip" data-open-drawer="vendor:${v.id}">${esc(v.name)}</span>`))});
  if(tasks.length){
    sections.push({title:"Planning Tasks", html: `<div class="pgroup-list">${tasks.map(renderTaskRow).join("")}</div>`});
  }
  sections.push({title:"Hotel", html: drawerRow("Hotel", p.hotel ? esc(p.hotel) : "Not on file")});
  sections.push({title:"Emergency Contact", html: emergency
    ? drawerRow(emergency.role, esc(emergency.name))
    : "—"});
  sections.push({title:"Notes", html: p.notes ? `<p data-layout="font-size-13-5px-color-var-ink-dim">${esc(p.notes)}</p>` : `<p data-layout="color-var-ink-faint-font-size-13-5px">No notes.</p>`});

  return drawerShell(TYPE_ICON.person, p.name, esc(p.role),
    sections,
    [
      p.phone ? `` : ``,
      p.phone ? `` : `<button class="btn" data-drawer-nav="timeline">${ICONS.timeline} View Timeline</button>`
    ]
  );
}

function drawerTeam(t){
  if(!t) return notFoundDrawer();
  const members = (t.memberIds||[]).map(person).filter(Boolean);
  const items = timelineItemsForTeam(t.id);
  const todayItems = items.filter(i=>isSameDay(new Date(i.time), now()));
  const resp = assignmentsForTeam(t.id);
  const teamOnly = resp.filter(a=>!a.via);
  const viaMembers = resp.filter(a=>a.via);
  const nextResp = items.find(i=>new Date(i.time) >= now());
  return drawerShell(TYPE_ICON.team, t.name, esc(t.mission),
    [
      {title:"Current Context", html:
        drawerRow("Members", members.length ? String(members.length) : '<span data-layout="color-var-yellow">0 — empty roster</span>') +
        drawerRow("Next responsibility", nextResp ? esc(nextResp.title)+" · "+fmtTime(nextResp.time) : "None scheduled")
      },
      {title:"Duties", html: `<div class="drawer-chip-row">${(t.duties||[]).map(d=>`<span class="chip">${esc(d)}</span>`).join("")}</div>`},
      {title:"Responsibilities", html:
        (teamOnly.length ? teamOnly.map(renderResponsibility).join("") : "") +
        (viaMembers.length ? `<p data-layout="${teamOnly.length?'font-size-11px-color-var-ink-faint-font-weig':'font-size-11px-color-var-ink-faint-font-weig-31'}">Individually, by member</p>${viaMembers.map(renderResponsibility).join("")}` : "") +
        (!teamOnly.length && !viaMembers.length ? `<p data-layout="color-var-ink-faint-font-size-13px">Nothing individually assigned yet.</p>` : "")
      },
      {title:"Members", html: chipsFor(members.map(m=>`<span class="chip" data-open-drawer="person:${m.id}">${esc(m.name)}</span>`))},
      {title:"Schedule", html: briefTimelineSection(items, todayItems)}
    ],
    [ members[0] && members[0].phone ? `` : ``,
      `<button class="btn" data-drawer-nav="timeline">${ICONS.timeline} View Timeline</button>` ]
  );
}


function drawerEvent(e){
  if(!e) return notFoundDrawer();
  const venue = venueOf(e.venueId);
  const { items, tasks, decisions, vendors, resp, contacts } = eventHubCounts(e.id);
  const teams = (e.ownerTeamIds||[]).map(team).filter(Boolean);
  const overdueCount = tasks.filter(isOverdue).length;
  const openDecisionCount = decisions.filter(d=>d.status==="open").length;

  const headerFacts = [`${tasks.length} open task${tasks.length===1?'':'s'}`];
  if(overdueCount) headerFacts.push(`${overdueCount} overdue`);
  if(openDecisionCount) headerFacts.push(`${openDecisionCount} open decision${openDecisionCount===1?'':'s'}`);

  const subtitle = `
    ${esc(e.subtitle||"")}
    <div class="drawer-event-meta">
      <span>${fmtDate(e.startTime,{weekday:'long',month:'long',day:'numeric'})}</span>
      <span>${fmtTime(e.startTime)} – ${fmtTime(e.endTime)}</span>
      ${venue ? `<span class="chip" data-open-drawer="venue:${venue.id}" data-layout="padding-3px-9px">${esc(venue.name)}</span>` : '<span data-layout="color-var-yellow">Venue TBD</span>'}
    </div>
    <div class="drawer-fact-row">${headerFacts.map(f=>`<span class="hub-fact">${esc(f)}</span>`).join("")}</div>
  `;

  
  const topActions = [
    ...(state.planningMode ? [`<button class="btn btn-primary" data-drawer-nav="eventHub" data-drawer-nav-event="${e.id}">${ICONS.wrench} Manage This Event</button>`] : []),
    `<button class="btn" data-drawer-nav="timeline" data-drawer-nav-event="${e.id}">${ICONS.timeline} Open Schedule</button>`,
    `<button class="btn" data-open-drawer="newTask:event:${e.id}">${ICONS.clipboard} Add Task</button>`
  ];

  const sections = [];
  if(teams.length || resp.length || vendors.length || contacts.length){
    let html = "";
    if(teams.length) html += `<div class="drawer-subsection-label">Owning Teams</div>` + chipsFor(teams.map(t=>`<span class="chip" data-open-drawer="team:${t.id}">${esc(t.name)}</span>`));
    if(resp.length) html += `<div class="drawer-subsection-label" data-layout="${teams.length?'margin-top-12px':'margin-top-0'}">Individually Assigned</div>` + resp.map(renderResponsibility).join("");
    if(vendors.length) html += `<div class="drawer-subsection-label" data-layout="margin-top-12px">Vendors</div>` + chipsFor(vendors.map(v=>`<span class="chip" data-open-drawer="vendor:${v.id}">${esc(v.name)}</span>`));
    if(contacts.length) html += `<div class="drawer-subsection-label" data-layout="margin-top-12px">Contacts</div>` + chipsFor(contacts.map(c=>`<span class="chip" data-open-drawer="contact:${c.id}">${esc(c.name)}</span>`));
    sections.push({title:"People & Partners", collapsed:true, html});
  }
  if(decisions.length){
    const html = `<div class="drawer-subsection-label">Decisions</div>` + chipsFor(decisions.map(d=>`<span class="chip" data-open-drawer="decision:${d.id}">${esc(d.title)}</span>`));
    sections.push({title:"Decisions", collapsed:true, html});
  }
  if(items.length){
    sections.push({title:"Schedule", collapsed:true, html: chipsFor(items.map(i=>`<span class="chip" data-open-drawer="timelineItem:${i.id}">${esc(i.title)} · ${fmtTime(i.time)}</span>`))});
  }
  sections.push({title:"Edit Details", collapsed:true, html: `
    <div class="drawer-subsection-label">Ops-lead team(s)</div>
    <div data-layout="display-flex-flex-direction-column-gap-6px-m">
      ${data.teams.map(t=>`
        <label data-layout="display-flex-align-items-center-gap-8px-font">
          <input type="checkbox" class="event-edit-owner-team" value="${t.id}" ${(e.ownerTeamIds||[]).includes(t.id)?"checked":""}>
          ${esc(t.name)}
        </label>
      `).join("")}
    </div>
    <button class="btn btn-primary btn-block" id="event-edit-save" data-layout="margin-top-14px">Save Details</button>
  `});

  return drawerShell(TYPE_ICON.event, e.title, subtitle, sections, [], {topActions});
}



function renderAudioTracks(t){
  const tracks = Array.isArray(t && t.audioTracks) ? t.audioTracks.filter(tr=>tr && tr.url) : [];
  if(!tracks.length) return "";
  const rows = tracks.map(tr => `
    <div class="timeline-item-audio-track">
      <div class="timeline-item-audio-label">${esc(tr.label || "Track")}</div>
      <audio controls preload="none" data-layout="width-100" src="${esc(tr.url)}"></audio>
      <div class="timeline-item-audio-links">
        <a class="timeline-item-audio-openlink" href="${esc(tr.url)}" target="_blank" rel="noopener">${ICONS.music} Open audio</a>
        <a class="timeline-item-audio-openlink" href="${esc(tr.url)}" download>${ICONS.download} Download MP3</a>
      </div>
    </div>
  `).join("");
  return `<div class="timeline-item-audio">${rows}</div>`;
}

function drawerTimelineItem(t){
  if(!t) return notFoundDrawer();
  const eff = effectiveStatus(t);
  const meta = statusMeta(eff);
  const e = ev(t.eventId);
  const owners = (t.ownerTeamIds||[]).map(team).filter(Boolean);
  const vendors = (t.vendorIds||[]).map(vendor).filter(Boolean);
  const kids = childrenOf(t.id);
  const dur = fmtDuration(durationOf(t));
  const spanDur = kids.length ? fmtDuration(durationOf(t, {rollup:true})) : null;
  const resp = assignmentsFor("timelineItem", t.id);
  const primary = resp.find(a=>a.role==="primary");
  const primaryWho = primary ? assigneeOf(primary) : null;
  const linkedTasks = sortTasks(tasksForEntity("timelineItem", t.id));
  const dayOf = operationalControlsActive();

  
  const ownerLine = primaryWho ? `Owner: ${esc(primaryWho.name)}`
    : owners.length ? `Team: ${owners.map(o=>esc(o.name)).join(", ")}`
    : t.requiresAssignment ? `Owner: <span data-layout="color-var-yellow">Unassigned</span>`
    : "";
  const subtitle = `
    <div class="drawer-event-meta">
      <strong>${esc(displayTimeLabel(t))}</strong>
      ${dur ? `<span aria-hidden="true">·</span><span>${dur}</span>` : ""}
      ${e ? `<span aria-hidden="true">·</span><span>${esc(e.title)}</span>` : ""}
    </div>
    ${eff !== "upcoming" ? `<div class="drawer-fact-row"><span class="status-pill ${meta.cls}"><span class="status-dot"></span>${meta.label}</span></div>` : ""}
    ${ownerLine ? `<div class="drawer-owner-line">${ownerLine}</div>` : ""}
    ${t.notes ? `<div class="timeline-item-note-preview"><div class="timeline-item-note-label">What to know</div><p>${esc(t.notes)}</p></div>` : ""}
    ${renderAudioTracks(t)}
  `;

  const callAction = primaryWho && primaryWho.type==="person" && primaryWho.phone
    ? ``
    : (owners[0] && person(owners[0].memberIds?.[0])?.phone
        ? ``
        : null);
  const topActions = [
    callAction,
    `<button class="btn btn-sm" data-open-drawer="newTask:timelineItem:${t.id}">${ICONS.clipboard} Add Task</button>`
  ].filter(Boolean);
  if(dayOf){
    if(!t.completedAt && !t.actualStartTime) topActions.push(`<button class="btn" id="tli-start">Mark Started</button>`);
    if(!t.completedAt) topActions.push(`<button class="btn btn-primary" id="tli-complete">Mark Complete</button>`);
    else topActions.push(`<button class="btn" id="tli-reopen">Reopen</button>`);
  }

  
  const moreDetails = [];
  const detailRows =
    (t.venueId ? drawerRow("Venue", esc(venueOf(t.venueId)?.name||"TBD")) : "") +
    (owners.length ? drawerRow("Team", `<span class="drawer-chip-row" data-layout="justify-content-flex-end">${owners.map(o=>`<span class="chip" data-open-drawer="team:${o.id}">${esc(o.name)}</span>`).join("")}</span>`) : "") +
    (vendors.length ? drawerRow("Vendor", `<span class="drawer-chip-row" data-layout="justify-content-flex-end">${vendors.map(v=>`<span class="chip" data-open-drawer="vendor:${v.id}">${esc(v.name)}</span>`).join("")}</span>`) : "") +
    (kids.length ? drawerRow("Guest schedule", stepVsGuestDurationHtml(dur, spanDur)) : "") +
    (dayOf ? drawerRow("Started", t.actualStartTime ? fmtTime(t.actualStartTime) : "Not yet") : "") +
    (dayOf ? drawerRow("Completed", t.completedAt ? fmtTime(t.completedAt) : "Not yet") : "");
  if(detailRows){
    moreDetails.push(`<div class="timeline-detail-group"><div class="drawer-subsection-label">Logistics</div>${detailRows}</div>`);
  }
  if(resp.length || t.requiresAssignment){
    moreDetails.push(`<div class="timeline-detail-group"><div class="drawer-subsection-label">Responsibilities</div>${resp.length
      ? resp.map(renderResponsibility).join("")
      : `<p class="timeline-detail-copy attention">A named owner is still needed.</p>`}</div>`);
  }
  if(kids.length){
    moreDetails.push(`<div class="timeline-detail-group"><div class="drawer-subsection-label">Included team steps</div>
      <p class="timeline-detail-copy" data-layout="margin-bottom-10px">Shown as one moment on the guest schedule.</p>
      ${chipsFor(kids.map(k=>`<span class="chip" data-open-drawer="timelineItem:${k.id}">${esc(k.title)} · ${fmtTime(k.time)}</span>`))}
    </div>`);
  }

  const editRows = [];
  if("songTitle" in t){
    editRows.push(`
      <label class="presolve-label">Entrance / moment song</label>
      <input class="pinput" id="tli-edit-song" type="text" placeholder="Song title" value="${esc(t.songTitle||"")}">
    `);
  }
  if("speakerPersonIds" in t){
    const current = new Set(t.speakerPersonIds||[]);
    editRows.push(`
      <label class="presolve-label" data-layout="margin-top-14px">Speakers</label>
      <div data-layout="display-flex-flex-direction-column-gap-6px-m">
        ${data.people.map(p=>`
          <label data-layout="display-flex-align-items-center-gap-8px-font">
            <input type="checkbox" class="tli-edit-speaker" value="${p.id}" ${current.has(p.id)?"checked":""}>
            ${esc(p.name)}
          </label>
        `).join("")}
      </div>
    `);
  }
  if(t.requiresAssignment){
    editRows.push(`
      <label class="presolve-label" data-layout="margin-top-14px">Primary assignee</label>
      <select class="pinput" id="tli-edit-primary">
        <option value="">Unassigned</option>
        ${data.people.map(p=>`<option value="${p.id}" ${primary && primary.assigneeId===p.id?"selected":""}>${esc(p.name)}</option>`).join("")}
      </select>
    `);
  }
  if(editRows.length){
    moreDetails.push(`<div class="timeline-detail-group"><div class="drawer-subsection-label">Edit details</div>
      ${editRows.join("")}
      <button class="btn btn-primary btn-block" id="tli-edit-save" data-layout="margin-top-14px">Save Details</button>
    </div>`);
  }

  const dynNotes = notesFor("timelineItem", t.id);
  const noteNeedsFullView = t.notes && (t.notes.length > 180 || t.notes.includes("\n"));
  if(noteNeedsFullView || dynNotes.length || (hasPlanning() && state.planningMode)){
    moreDetails.push(`<div class="timeline-detail-group"><div class="drawer-subsection-label">Notes</div>
      ${noteNeedsFullView ? `<p data-layout="font-size-13-5px-color-var-ink-dim-margin-bo">${esc(t.notes)}</p>` : ""}
      ${dynNotes.map(n=>`<div class="pnote"><div class="pnote-body">${esc(n.body)}</div><div class="pnote-meta">${esc(n.createdDate)}</div></div>`).join("")}
      ${hasPlanning() && state.planningMode ? `<div class="pnote-add"><input class="pinput" id="note-input" type="text" placeholder="Add a note…"><button class="btn btn-sm" id="note-save">Add</button></div>` : ""}
    </div>`);
  }

  const sections = [];
  if(linkedTasks.length){
    sections.push({title:`Tasks · ${linkedTasks.length}`, collapsed:true, html:`<div class="pgroup-list">${linkedTasks.map(renderTaskRow).join("")}</div>`});
  }
  if(moreDetails.length){
    sections.push({title:"More details", collapsed:true, html:moreDetails.join("")});
  }

  return drawerShell(TYPE_ICON.timelineItem, t.title, subtitle, sections, [], {topActions, hideIcon:true, compactActions:true});
}

function drawerVenue(v){
  if(!v) return notFoundDrawer();
  const events = (v.eventIds||[]).map(ev).filter(Boolean);
  return drawerShell(TYPE_ICON.venue, v.name, v.address ? esc(v.address) : '<span data-layout="color-var-yellow">Address TBD</span>',
    [
      {title:"Current Context", html:
        drawerRow("Contact", v.contactName ? esc(v.contactName) : "—") +
        "" +
        drawerRow("Parking", v.parkingNotes ? esc(v.parkingNotes) : "Not specified")
      },
      {title:"Events Here", html: chipsFor(events.map(e=>`<span class="chip" data-open-drawer="event:${e.id}">${esc(e.title)}</span>`))},
      {title:"Edit Details", html: `
        <label class="presolve-label">Address</label>
        <input class="pinput" id="venue-edit-address" type="text" placeholder="Street address" value="${esc(v.address||"")}">
        <button class="btn btn-primary btn-block" id="venue-edit-save" data-layout="margin-top-14px">Save Details</button>
      `}
    ],
    [ v.phone ? `` : ``,
      v.address ? `<a class="btn" href="https://maps.google.com/?q=${encodeURIComponent(v.address)}" target="_blank" rel="noopener">${ICONS.map} Navigate</a>` : `<button class="btn" disabled>${ICONS.map} Address TBD</button>` ]
  );
}


function drawerContact(c){
  if(!c) return notFoundDrawer();
  const rows = (c.phone ? drawerRow("Phone", `<a href="${telHref(c.phone)}">${esc(c.phone)}</a>`) : drawerRow("Phone", "Number not yet provided")) +
    (c.email ? drawerRow("Email", esc(c.email)) : "");
  return drawerShell(TYPE_ICON.contact, c.name, esc(c.role),
    [{title:"Contact Info", html:rows}],
    [c.phone ? `<a class="btn btn-primary" href="${telHref(c.phone)}">${ICONS.phone} Call</a>` : "",
     c.phone ? `<a class="btn" href="${smsHref(c.phone)}">${ICONS.message} Text</a>` : "",
     c.email ? `<a class="btn" href="mailto:${esc(c.email)}">${ICONS.mail} Mail</a>` : ""]);
}


function drawerContactPerson(p){
  if(!p) return notFoundDrawer();
  const rows = "" +
    (p.email ? drawerRow("Email", esc(p.email)) : "");
  return drawerShell(TYPE_ICON.person, p.name, esc(p.role||""),
    [ {title:"Contact Info", html: rows} ],
    [ p.phone ? `` : ``,
      p.phone ? `` : "",
      p.email ? `<a class="btn" href="mailto:${p.email}">${ICONS.mail} Mail</a>` : "" ]
  );
}
function drawerContactVendor(v){
  if(!v) return notFoundDrawer();
  
  const rows = drawerRow("Service", esc(v.type||"Vendor")) +
    (v.contactName ? drawerRow("Contact", esc(v.contactName)) : "") +
    (v.phone ? drawerRow("Phone", esc(v.phone)) : "") +
    (v.additionalContacts||[]).map(c=>(c.name ? drawerRow("Contact", esc(c.name)) : "") + (c.phone ? drawerRow("Phone", esc(c.phone)) : "")).join("") +
    (v.email ? drawerRow("Email", esc(v.email)) : "");
  return drawerShell(TYPE_ICON.vendor, v.name, esc(v.type||""),
    [ {title:"Contact Info", html: rows} ],
    [ v.phone ? `<button class="btn btn-primary" data-call="${v.phone}">${ICONS.phone} Call ${esc(v.contactName||v.name)}</button>` : `<button class="btn" disabled>No phone</button>`,
      v.phone ? `<button class="btn" data-text="${v.phone}">${ICONS.message} Text ${esc(v.contactName||v.name)}</button>` : "",
      ...(v.additionalContacts||[]).filter(c=>c.phone).flatMap(c=>[
        `<button class="btn" data-call="${esc(c.phone)}">${ICONS.phone} Call ${esc(c.name||v.name)}</button>`,
        `<button class="btn" data-text="${esc(c.phone)}">${ICONS.message} Text ${esc(c.name||v.name)}</button>`
      ]),
      v.email ? `<a class="btn" href="mailto:${v.email}">${ICONS.mail} Mail</a>` : "" ]
  );
}
function drawerContactVenue(v){
  if(!v) return notFoundDrawer();
  return drawerContact({name:v.name,role:v.contactName||"Venue",phone:v.phone,email:v.email});
}



function ownerName(id){ return id ? (person(id)?.name || null) : null; }

function taskContextLabel(t){
  const eid = taskEventId(t);
  return eid ? (ev(eid)?.title || null) : null;
}

function groupTasksByEvent(list){
  const groups = new Map();
  data.events.forEach(e=>groups.set(e.id, {id:e.id, label:e.title, date:e.date, tasks:[]}));
  const weddingWide = {id:"__wedding_wide", label:"Wedding-wide", date:"9999", tasks:[]};
  list.forEach(t=>{
    const eid = taskEventId(t);
    (eid && groups.has(eid) ? groups.get(eid) : weddingWide).tasks.push(t);
  });
  const out = [...groups.values()].filter(g=>g.tasks.length).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  if(weddingWide.tasks.length) out.push(weddingWide);
  return out;
}

function renderTaskRow(t){
  const owner = ownerName(t.ownerId);
  const blocking = isBlocking(t);
  const done = effTaskStatus(t) === "done";
  const dismissed = effTaskStatus(t) === "dismissed";
  const overdue = t.dueDate && !done && new Date(t.dueDate+"T23:59:59") < now();
  const moment = t.linkedTimelineItemId ? entityById("timelineItem", t.linkedTimelineItemId) : null;
  return `
    <div class="ptask ${blocking?'is-blocking':''} ${done?'is-done':''} ${dismissed?'is-dismissed':''} clickable" data-open-drawer="task:${t.id}">
      <div class="ptask-mark">${done ? ICONS.checkCircle : (blocking ? ICONS.alertTriangle : ICONS.clipboard)}</div>
      <div class="ptask-body">
        <div class="ptask-title">${esc(t.title)}</div>
        <div class="ptask-meta">
          ${owner ? `<span class="ptask-owner">${esc(owner)}</span>` : `<span class="ptask-owner is-unassigned">Assign owner</span>`}
          ${t.dueDate && !done ? `<span class="${overdue?'ptask-warn':''}">· ${overdue?'Overdue ':'Due '}${fmtDate(t.dueDate+"T12:00:00",{month:'short',day:'numeric'})}</span>` : ""}
          ${moment ? `<span>· ${esc(moment.title)}</span>` : ""}
          ${dismissed ? `<span>· Set aside</span>` : ""}
          ${done && t.completedAt ? `<span>· Closed ${fmtDate(t.completedAt+"T12:00:00",{month:'short',day:'numeric'})}</span>` : ""}
        </div>
      </div>
    </div>
  `;
}


function decisionsForEvent(eventId){
  if(!hasPlanning()) return [];
  const itemIds = new Set(itemsForEvent(eventId).map(i=>i.id));
  return planning.decisions.filter(d=>
    (d.entityType==="event" && d.entityId===eventId) ||
    (d.entityType==="timelineItem" && itemIds.has(d.entityId))
  );
}
function notesForEvent(eventId){
  if(!hasPlanning()) return [];
  const itemIds = new Set(itemsForEvent(eventId).map(i=>i.id));
  return planning.notes.filter(n=>
    (n.entityType==="event" && n.entityId===eventId) ||
    (n.entityType==="timelineItem" && itemIds.has(n.entityId))
  ).sort((a,b)=>String(b.createdDate||"").localeCompare(String(a.createdDate||"")));
}

function eventContacts(eventId){
  const e = ev(eventId);
  if(!e) return [];
  const out = [];
  const venue = venueOf(e.venueId);
  if(venue && (venue.contactName || venue.phone)) out.push({name: venue.contactName || venue.name, role:"Venue", phone: venue.phone || null});
  const primary = primaryAssignmentOf("event", eventId);
  if(primary){ const who = assigneeOf(primary); if(who) out.push({name: who.name, role:"Primary owner", phone: who.phone || null}); }
  (e.vendorIds||[]).forEach(vid=>{
    const liaison = vendorLiaisonOf(vid);
    if(!liaison) return;
    const who = assigneeOf(liaison);
    const v = vendor(vid);
    if(who) out.push({name: who.name, role:`${v ? v.name : "Vendor"} liaison`, phone: who.phone || v?.phone || null});
  });
  return out;
}

function recentDecisions(limit){
  return decidedDecisions().slice()
    .sort((a,b)=>String(b.decidedDate||"").localeCompare(String(a.decidedDate||"")))
    .slice(0, limit);
}

function recentlyCompleted(limit){
  return allTasks().filter(t=>effTaskStatus(t)==="done" && (t.completedAt || t.doneAt))
    .sort((a,b)=>String(b.completedAt).localeCompare(String(a.completedAt)))
    .slice(0, limit);
}
function upcomingDeadlines(limit){
  return sortTasks(openTasks().filter(t=>t.dueDate))
    .sort((a,b)=>String(a.dueDate).localeCompare(String(b.dueDate)))
    .slice(0, limit);
}



function eventHubCounts(eventId){
  const e = ev(eventId);
  const items = itemsForEvent(eventId);
  const tasks = tasksForEntity("event", eventId);
  const decisions = decisionsForEvent(eventId);
  const vendors = (e.vendorIds||[]).map(vendor).filter(Boolean);
  const resp = [...assignmentsFor("event", e.id), ...items.flatMap(i=>assignmentsFor("timelineItem", i.id))];
  const contacts = eventContacts(eventId);
  const transport = transportationFor(eventId);
  return { items, tasks, decisions, vendors, resp, contacts, transport };
}
function renderEventWorkspace(el, eventId){
  const e = ev(eventId);
  if(!e){ state.missionDrill = null; state.eventHubSection = null; renderManageWedding(); return; }
  if(state.eventHubSection){ renderEventHubSection(el, eventId, state.eventHubSection); return; }

  const { items, decisions, vendors, resp, contacts, transport } = eventHubCounts(eventId);
  const responsibilities = responsibilitiesForEvent(eventId);
  const venue = venueOf(e.venueId);
  const openDecisionCount = decisions.filter(d=>d.status==="open").length;

  
  const headerFacts = [`${responsibilities.length} responsibilit${responsibilities.length===1?'y':'ies'}`];
  if(openDecisionCount) headerFacts.push(`${openDecisionCount} open decision${openDecisionCount===1?'':'s'}`);

  
  const timelineSummary = (()=>{
    if(!items.length) return "Timeline not added yet";
    const live = items.find(i=>effectiveStatus(i)==="current");
    if(live) return `${items.length} moment${items.length===1?'':'s'} · ${esc(live.title)} happening now`;
    const next = items.find(i=>effectiveStatus(i)==="upcoming");
    return next ? `${items.length} moment${items.length===1?'':'s'} · next: ${esc(next.title)} at ${fmtTime(next.time)}` : `${items.length} moment${items.length===1?'':'s'}`;
  })();

  const cards = [
    { key:"tasks", label:"Responsibilities", count:responsibilities.length,
      summary: `${responsibilities.length} ${responsibilities.length===1?'responsibility':'responsibilities'}`,
      action:"data-hub-tasks" },
    { key:"timeline", label:"Schedule", count:items.length, summary:timelineSummary, action:"data-hub-timeline" },
    { key:"people", label:"People & Partners", count: resp.length+vendors.length+contacts.length,
      summary: `${resp.length} assigned · ${vendors.length} vendor${vendors.length===1?'':'s'} · ${contacts.length} contact${contacts.length===1?'':'s'}`,
      action:"data-hub-section", section:"people" },
    { key:"plans", label:"Plans & Notes", count: decisions.length,
      summary: `${decisions.length} decision${decisions.length===1?'':'s'}`,
      action:"data-hub-section", section:"plans" }
  ];
  
  if(transport.length){
    cards.push({ key:"transport", label:"Transportation", count:transport.length,
      summary: `${transport.length} leg${transport.length===1?'':'s'}`,
      action:"data-hub-section", section:"transport" });
  }

  el.innerHTML = `
    <button class="studio-back" data-mission-back>${ICONS.chevron} Event workspaces</button>
    <div class="studio-event-head">
      <div class="studio-event-head-eyebrow">${fmtDate(e.startTime,{weekday:'long', month:'long', day:'numeric'})}</div>
      <h1 class="studio-event-head-title">${esc(e.title)}</h1>
      <div class="studio-event-head-meta">
        <span>${venue ? esc(venue.name) : "Venue TBD"}</span>
        <span>${fmtTime(e.startTime)} – ${fmtTime(e.endTime)}</span>
      </div>
      <div class="studio-event-head-facts">${headerFacts.map(f=>`<span class="hub-fact">${esc(f)}</span>`).join("")}</div>
    </div>

    ${liveEventPhotoHtml(eventId, true)}

    <div class="hub-primary-actions">
      <button class="btn btn-primary" data-hub-tasks>${ICONS.clipboard} View Responsibilities</button>
      <button class="btn" data-hub-timeline>${ICONS.timeline} Open Schedule</button>
      <button class="btn-text" data-hub-add-note>+ Add note</button>
    </div>

    <div class="hub-dest-grid">
      ${cards.map(c=>`
        <div class="hub-dest-card clickable" ${c.action}="${c.section||''}" data-hub-card="${c.key}">
          <div class="hub-dest-card-top">
            <span class="hub-dest-card-label">${esc(c.label)}</span>
            <span class="studio-card-count">${c.count}</span>
          </div>
          <div class="hub-dest-card-summary">${esc(c.summary)}</div>
        </div>
      `).join("")}
    </div>
  `;

  el.querySelector("[data-mission-back]").addEventListener("click", ()=>{
    state.missionDrill = null; state.eventHubSection = null; renderManageWedding();
  });
  el.querySelectorAll("[data-hub-timeline]").forEach(b=>b.addEventListener("click", ()=>{
    state.timelineEventId = eventId; state.eventHubSection = null; state.view = "timeline";
    renderShell(); renderActiveView();
  }));
  el.querySelectorAll("[data-hub-tasks]").forEach(tasksCard=>tasksCard.addEventListener("click", ()=>{
    state.view = "tasks"; state.taskScopeId = eventId; state.taskScopeReturnsToHub = true;
    renderShell(); renderActiveView();
  }));
  el.querySelectorAll("[data-hub-section]").forEach(b=>b.addEventListener("click", ()=>{
    state.eventHubSection = b.getAttribute("data-hub-section");
    renderEventWorkspace(el, eventId);
  }));
  
  const addNoteBtn = el.querySelector("[data-hub-add-note]");
  if(addNoteBtn) addNoteBtn.addEventListener("click", ()=>{
    state.eventHubSection = "plans";
    renderEventWorkspace(el, eventId);
  });
  wireDrawerTriggers(el);
}


function renderEventHubSection(el, eventId, section){
  const e = ev(eventId);
  if(!e){ state.missionDrill = null; state.eventHubSection = null; renderManageWedding(); return; }
  const { items, vendors, resp, contacts, decisions, transport } = eventHubCounts(eventId);
  const notes = notesForEvent(eventId);
  const musicVendors = vendors.filter(v=>/dj|music|entertain/i.test(v.type||""));
  const photoVendors = vendors.filter(v=>/photo|video/i.test(v.type||""));
  const otherVendors = vendors.filter(v=>!musicVendors.includes(v) && !photoVendors.includes(v));

  let title, bodyHtml;
  if(section === "people"){
    title = "People & Partners";
    const groups = [];
    groups.push({ h:"Assignments", body: resp.length ? resp.map(renderResponsibility).join("") : `<p class="studio-empty">No named individual yet — team ownership only.</p>` });
    if(vendors.length) groups.push({ h:"Vendors", body: chipsFor(vendors.map(v=>`<span class="chip" data-open-drawer="vendor:${v.id}">${esc(v.name)}${vendorCheckInAt(v)?" ✓":""}</span>`)) });
    if(contacts.length) groups.push({ h:"Contacts", body: contacts.map(c=>`
        <div class="studio-contact-row">
          <div><div class="studio-contact-name">${esc(c.name)}</div><div class="studio-contact-role">${esc(c.role)}</div></div>
          ${c.phone ? `<a class="btn btn-sm" href="${telHref(c.phone)}" aria-label="Call ${esc(c.name)}">${ICONS.phone} ${esc(c.phone)}</a>` : `<span class="vcard-meta">Number not yet provided</span>`}
        </div>`).join("") });
    bodyHtml = groups.map(g=>`<div class="studio-card"><div class="studio-card-title">${esc(g.h)}</div>${g.body}</div>`).join("");
    if(!bodyHtml) bodyHtml = `<p class="studio-empty">Nothing on file for this event yet.</p>`;
  } else if(section === "plans"){
    title = "Plans & Notes";
    const groups = [];
    if(decisions.length) groups.push({ h:"Decisions", body: decisions.map(d=>`
        <div class="card clickable pdecision" data-open-drawer="decision:${d.id}">
          <div class="pdecision-title">${esc(d.title)}${d.status==='decided'?` · ${esc(d.chosenOption||"")}`:""}</div>
          <div class="pdecision-q">${esc(d.status==='open' ? (d.question||"") : (d.rationale||""))}</div>
        </div>`).join("") });
    if(musicVendors.length) groups.push({ h:"Music", body:
        chipsFor(musicVendors.map(v=>`<span class="chip" data-open-drawer="vendor:${v.id}">${esc(v.name)}</span>`)) });
    if(photoVendors.length) groups.push({ h:"Photo Plans", body:
        chipsFor(photoVendors.map(v=>`<span class="chip" data-open-drawer="vendor:${v.id}">${esc(v.name)}</span>`)) });
    groups.push({ h:"Notes", body:
        (notes.length ? notes.map(n=>`<div class="pnote"><div class="pnote-body">${esc(n.body)}</div><div class="pnote-meta">${esc(n.createdDate)}</div></div>`).join("") : `<p class="studio-empty">No notes yet.</p>`) +
        `<div class="pnote-add"><input class="pinput" id="ws-note-input" type="text" placeholder="Add a note…"><button class="btn btn-sm" id="ws-note-save">Add</button></div>` });
    bodyHtml = groups.map(g=>`<div class="studio-card"><div class="studio-card-title">${esc(g.h)}</div>${g.body}</div>`).join("");
  } else if(section === "transport"){
    title = "Transportation";
    bodyHtml = transport.length ? `
      <div class="studio-card">
        <div class="studio-card-title-row">
          <div class="studio-card-title" data-layout="margin-bottom-0">${ICONS.shuttle} Legs<span class="studio-card-count">${transport.length}</span></div>
          <button class="studio-card-add" data-open-drawer="newTransportation:${e.id}">+ Add</button>
        </div>
        ${transport.map(t=>{
          const lm = TRANSPORT_LIFECYCLE_META[t.lifecycle] || TRANSPORT_LIFECYCLE_META.draft;
          return `<div class="card clickable pdecision" data-open-drawer="transportation:${t.id}">
            <div class="pdecision-title">${esc(transportationLabel(t))}</div>
            <div class="pdecision-q">${fmtTime(t.departureTime)}${t.arrivalTime ? " – " + fmtTime(t.arrivalTime) : ""} · <span class="status-pill ${lm.cls}" data-layout="padding-1px-7px-font-size-10-5px"><span class="status-dot"></span>${lm.label}</span></div>
          </div>`;
        }).join("")}
      </div>` : `<p class="studio-empty">No transportation on file for this event.</p>`;
  } else {
    state.eventHubSection = null; renderEventWorkspace(el, eventId); return;
  }

  el.innerHTML = `
    <button class="studio-back" data-hub-back>${ICONS.chevron} Back to ${esc(e.title)}</button>
    <div class="section-head">
      <span class="section-title">${esc(title)}</span>
    </div>
    <div class="studio-grid">${bodyHtml}</div>
  `;
  el.querySelector("[data-hub-back]").addEventListener("click", ()=>{
    state.eventHubSection = null; renderEventWorkspace(el, eventId);
  });
  el.querySelectorAll("[data-call]").forEach(b=>b.addEventListener("click", ()=>window.location.href=telHref(b.getAttribute("data-call"))));
  const wsNoteSave = el.querySelector("#ws-note-save");
  if(wsNoteSave) wsNoteSave.addEventListener("click", ()=>{
    const inp = el.querySelector("#ws-note-input");
    if(!inp.value.trim()) return;
    addNote("event", eventId, inp.value);
    toast("Note added");
    renderEventHubSection(el, eventId, section);
  });
  wireDrawerTriggers(el);
}


function taskCountsForScope(scopeId){
  const isWeddingWide = scopeId === "__wedding_wide";
  const inScope = t => isWeddingWide ? taskScope(t).type === "wedding" : taskEventId(t) === scopeId;
  const open = openTasks().filter(inScope);
  return { open: open.length, overdue: open.filter(isOverdue).length, completed: doneTasks().filter(inScope).length };
}

function renderTasksControl(){
  const el = document.getElementById("view-tasks");
  if(state.taskScopeId && ev(state.taskScopeId)){
    renderResponsibilityDetail(el, state.taskScopeId);
  } else {
    state.taskScopeId = null;
    renderResponsibilityPicker(el);
  }
}
function renderResponsibilityPicker(el){
  const sortedEvents = [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime));
  const cards = sortedEvents.filter(e=>responsibilitiesForEvent(e.id).length).map(e=>({id:e.id, label:e.title, date:e.date}));

  el.innerHTML = `
    <div class="section-head">
      <span class="section-title">Responsibilities</span>
      <span class="section-sub">Who’s doing what, event by event</span>
    </div>
    <div class="studio-events-grid timeline-event-grid task-scope-grid">
      ${cards.map(c=>{
        const list = responsibilitiesForEvent(c.id);
        const unassigned = list.filter(r=>r.owner==="TBD").length;
        return `<button type="button" class="studio-event-card timeline-event-card task-scope-card clickable" data-event-palette="${c.id}" data-task-scope="${c.id}">
          <div class="event-card-kicker">${fmtDate(c.date+"T00:00:00",{month:'short',day:'numeric'})}</div>
          <div class="studio-event-card-title">${esc(c.label)}</div>
          <div class="timeline-event-card-sub">${list.length} ${list.length===1?'responsibility':'responsibilities'}${unassigned?` · ${unassigned} still need${unassigned===1?'s':''} someone`:''}</div>
          <div class="event-card-footer">View responsibilities <span aria-hidden="true">↗</span></div>
        </button>`;
      }).join("")}
    </div>
  `;

  el.querySelectorAll("[data-task-scope]").forEach(c=>c.addEventListener("click", ()=>{
    state.taskScopeId = c.getAttribute("data-task-scope");
    state.taskScopeReturnsToHub = false;
    renderTasksControl();
    window.scrollTo(0,0);
  }));
}

function renderResponsibilityDetail(el, scopeId){
  const scopeEvent = ev(scopeId);
  const label = scopeEvent.title;
  const list = responsibilitiesForEvent(scopeId);
  const returnsToHub = state.taskScopeReturnsToHub;
  const backLabel = returnsToHub ? `Back to ${esc(label)}` : "All Events";

  el.innerHTML = `
    <button class="studio-back" data-tasks-scope-back>${ICONS.chevron} ${backLabel}</button>
    <div class="task-detail-toolbar">
      <div class="section-head task-detail-title">
        <span class="section-title">${esc(label)}</span>
        <span class="section-sub">${list.length} ${list.length===1?"responsibility":"responsibilities"}</span>
      </div>
    </div>
    <div class="responsibility-list">
      ${list.map(r=>`<article class="responsibility-card ${r.owner==='TBD'?'is-unassigned':''}" data-event-palette="${r.eventId}">
        <div class="responsibility-time">${fmtTime(r.time)}</div>
        <div class="responsibility-copy">
          <div class="responsibility-title">${esc(r.title)}</div>
          <div class="responsibility-owner"><span>Assigned to</span> ${esc(r.owner)}</div>
          <div class="responsibility-detail">${esc(r.detail)}</div>
        </div>
      </article>`).join("")}
    </div>
  `;

  el.querySelector("[data-tasks-scope-back]").addEventListener("click", ()=>{
    if(returnsToHub){
      state.taskScopeId = null; state.taskScopeReturnsToHub = false;
      state.missionDrill = "event"; state.missionEventId = scopeId; state.eventHubSection = null;
      state.view = "manage";
      renderShell(); renderActiveView();
      return;
    }
    state.taskScopeId = null; renderTasksControl();
  });
}





function drawerTask(t){
  if(!t) return notFoundDrawer();
  const done = effTaskStatus(t) === "done";
  const owner = ownerName(t.ownerId);
  const eventScopeId = taskEventId(t);
  const notes = notesFor("task", t.id);
  const pill = done ? `<span class="status-pill status-green"><span class="status-dot"></span>Closed</span>`
            : isBlocking(t) ? `<span class="status-pill status-red"><span class="status-dot"></span>Holding something up</span>`
            : `<span class="status-pill status-gray"><span class="status-dot"></span>Open</span>`;

  
  const ownerFieldHtml = `<div class="task-owner-control"><select class="pinput" id="task-owner-edit">
        <option value="">Needs an owner</option>
        ${data.people.map(p=>`<option value="${p.id}" ${t.ownerId===p.id?"selected":""}>${esc(p.name)}</option>`).join("")}
        <option value="__new__">+ Add a new owner…</option>
      </select><button class="btn btn-sm task-new-owner-button" id="task-owner-new-toggle" type="button">+ New owner</button></div>
      <input class="pinput task-new-owner-input" id="task-owner-new-edit" type="text" placeholder="Enter the new owner's name" data-layout="display-none-margin-top-8px">`;
  const dueFieldHtml = `<input class="pinput" id="task-due-edit" type="date" value="${esc(t.dueDate||"")}" data-layout="max-width-180px">`;
  const scopeFieldHtml = `<div class="passignee-row" data-layout="gap-8px-flex-wrap-wrap">
        <label data-layout="display-flex-align-items-center-gap-6px-font"><input type="radio" name="task-scope-edit" id="task-scope-wedding-radio" value="wedding" ${!eventScopeId?"checked":""}> Wedding-wide</label>
        <label data-layout="display-flex-align-items-center-gap-6px-font"><input type="radio" name="task-scope-edit" id="task-scope-event-radio" value="event" ${eventScopeId?"checked":""}> One event</label>
      </div>
      <select class="pinput" id="task-scope-event-edit" data-layout="${eventScopeId?'margin-top-8px':'margin-top-8px-display-none'}">
        <option value="">Choose an event…</option>
        ${data.events.map(e=>`<option value="${e.id}" ${eventScopeId===e.id?"selected":""}>${esc(e.title)}</option>`).join("")}
      </select>
      <details class="drawer-disclosure" data-layout="margin-top-8px">
        <summary class="drawer-section-title">More options — link to a specific schedule moment</summary>
        <div class="drawer-disclosure-body">
          <select class="pinput" id="task-moment-edit" data-layout="${eventScopeId?'default':'display-none'}">
            <option value="">No specific schedule moment</option>
            ${eventScopeId ? itemsForEvent(eventScopeId).map(i=>`<option value="${i.id}" ${t.linkedTimelineItemId===i.id?"selected":""}>${esc(i.title)} · ${fmtTime(i.time)}</option>`).join("") : ""}
          </select>
        </div>
      </details>`;

  const sections = [
    {title:"What this is", html:
      `<p data-layout="font-size-13-5px-color-var-ink-dim-line-heig">${esc(t.detail||"")}</p>`},
    {title:"Details", html:
      drawerRow("Owner", ownerFieldHtml) +
      drawerRow("Scope", scopeFieldHtml) +
      (t.entityType && t.entityId && entityLabel(t.entityType,t.entityId) && !(t.entityType==="event" && t.entityId===eventScopeId)
        ? drawerRow("About", `<span class="chip" data-open-drawer="${t.entityType}:${t.entityId}" data-layout="padding-4px-9px">${esc(entityLabel(t.entityType,t.entityId))}</span>`) : "") +
      drawerRow("Due", dueFieldHtml) +
      (t.group ? drawerRow("Area", esc(t.group)) : "") +
      `<button class="btn btn-sm" id="task-details-save" data-layout="margin-top-10px">Save changes</button>`}
  ];

  sections.push({title:"How this closes", html:
    `<p class="phowclose">You wrote this one, so you close it. Nothing in the wedding data can tell whether it is done.</p>`});

  sections.push({title:"Notes", html:
    (notes.length ? notes.map(n=>`<div class="pnote"><div class="pnote-body">${esc(n.body)}</div><div class="pnote-meta">${esc(n.createdDate)}</div></div>`).join("")
                  : `<p data-layout="color-var-ink-faint-font-size-13px">No notes yet.</p>`) +
    `<div class="pnote-add"><input class="pinput" id="note-input" type="text" placeholder="Add a note…"><button class="btn btn-sm" id="note-save">Add</button></div>`});

  const actions = [
    done ? `<button class="btn btn-block" id="task-reopen">Reopen</button>`
         : `<button class="btn btn-primary btn-block" id="task-done">Mark as done</button>`
  ];

  return drawerShell(TYPE_ICON.task, t.title, pill, sections, actions);
}


const NEW_TASK_ENTITY_TYPES = [
  {value:"vendor", label:"Vendor"},
  {value:"venue", label:"Venue"},
  {value:"team", label:"Team"},
  {value:"person", label:"Person"}
];
function entityOptionsFor(type){
  const list = ENTITY_COLLECTIONS[type] ? ENTITY_COLLECTIONS[type]() : [];
  return list.map(o=>`<option value="${o.id}">${esc(o.title||o.name||o.id)}</option>`).join("");
}




function taskScopeFieldsHtml(fixedEventId, fixedItemId){
  if(fixedEventId){
    return `
      <input type="hidden" id="nt-scope-event" value="${esc(fixedEventId)}">
      <input type="hidden" id="nt-timeline-item" value="${esc(fixedItemId||"")}">
    `;
  }
  const eventOpts = data.events.map(e=>`<option value="${e.id}">${esc(e.title)}</option>`).join("");
  return `
    <label class="presolve-label" data-layout="margin-top-14px">Scope</label>
    <div class="passignee-row" data-layout="gap-8px">
      <label data-layout="display-flex-align-items-center-gap-6px-font"><input type="radio" name="nt-scope" id="nt-scope-wedding" value="wedding" checked> Wedding-wide</label>
      <label data-layout="display-flex-align-items-center-gap-6px-font"><input type="radio" name="nt-scope" id="nt-scope-event-radio" value="event"> One event</label>
    </div>
    <select class="pinput" id="nt-scope-event" data-layout="margin-top-8px-display-none">
      <option value="">Choose an event…</option>
      ${eventOpts}
    </select>
    <input type="hidden" id="nt-timeline-item" value="">
  `;
}

function drawerNewTask(prefill){
  
  const raw = prefill || "";
  const viewOrigin = raw.startsWith("view:");
  const rest = viewOrigin ? raw.slice(5) : raw;
  const cut = rest.indexOf(":");
  const preType = cut > -1 ? rest.slice(0, cut) : "";
  const preId = cut > -1 ? rest.slice(cut+1) : "";
  const peopleOpts = data.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join("");

  
  let fixedEventId = null, fixedItemId = null, connectPreType = preType, connectPreId = preId;
  if(preType === "event"){ fixedEventId = preId; connectPreType = null; connectPreId = null; }
  else if(preType === "timelineItem"){
    const item = entityById("timelineItem", preId);
    if(item){ fixedEventId = item.eventId; fixedItemId = preId; }
    connectPreType = null; connectPreId = null;
  }
  const preLabel = connectPreType && connectPreId ? entityLabel(connectPreType, connectPreId) : null;

  
  const contextBanner = fixedEventId ? `
    <div class="nt-context">
      For: <span class="chip" data-layout="padding-3px-9px">${esc(ev(fixedEventId)?.title || "Event")}</span>${fixedItemId ? ` → <span class="chip" data-layout="padding-3px-9px">${esc(entityById("timelineItem", fixedItemId)?.title || "Moment")}</span>` : ""}
    </div>
  ` : "";

  
  const connectHtml = preLabel ? `
    <label class="presolve-label" data-layout="margin-top-14px">About</label>
    <div><span class="chip">${esc(preLabel)}</span></div>
    <input type="hidden" id="nt-entity-type" value="${esc(connectPreType)}">
    <input type="hidden" id="nt-entity-id" value="${esc(connectPreId)}">
  ` : "";

  return `
    <div class="drawer-close-row"><button class="icon-btn" data-drawer-close aria-label="Close">${ICONS.close}</button></div>
    <div class="drawer-hero-icon">${ICONS.clipboard}</div>
    <div class="drawer-title">New Task</div>
    <div class="drawer-subtitle">Capture something that needs doing.</div>
    ${contextBanner}

    <div class="drawer-section">
      <label class="presolve-label">What needs to happen?</label>
      <input class="pinput" id="nt-title" type="text" placeholder="What needs to happen">

      <label class="presolve-label" data-layout="margin-top-14px">Assigned to</label>
      <select class="pinput" id="nt-owner">
        <option value="">Choose an owner…</option>
        ${peopleOpts}
        <option value="__new__">+ Add a new owner…</option>
      </select>
      <button class="btn btn-sm task-new-owner-button" id="nt-owner-new-toggle" type="button" data-layout="margin-top-8px">+ Add a new owner</button>
      <input class="pinput task-new-owner-input" id="nt-owner-new" type="text" placeholder="Enter the new owner's name" data-layout="display-none-margin-top-8px">

      <label class="presolve-label" data-layout="margin-top-14px">Due date <span data-layout="font-weight-400-text-transform-none-letter-s">— optional</span></label>
      <input class="pinput" id="nt-due" type="date">

      ${taskScopeFieldsHtml(fixedEventId, fixedItemId)}

      <label class="presolve-label" data-layout="margin-top-14px">Notes <span data-layout="font-weight-400-text-transform-none-letter-s">— optional</span></label>
      <textarea class="pinput" id="nt-detail" rows="3" placeholder="Any context worth capturing"></textarea>

      ${connectHtml}
    </div>

    <div class="drawer-actions">
      <button class="btn btn-primary btn-block" id="nt-save" data-nt-return="${connectPreType && connectPreId && !viewOrigin ? esc(connectPreType+":"+connectPreId) : ""}">Save Task</button>
    </div>
  `;
}

function drawerDecision(d){
  if(!d) return notFoundDrawer();
  const open = d.status === "open";
  const sections = [
    {title:"The question", html:`<p data-layout="font-size-13-5px-color-var-ink-dim-line-heig">${esc(d.question||"")}</p>`},
    {title: open ? "Options" : "Options considered", html:
      (d.options||[]).map(o=>`
        <div class="poption ${!open && d.chosenOption===o.label ? 'chosen':''}" data-option="${esc(o.label)}">
          <div class="poption-label">${esc(o.label)}${!open && d.chosenOption===o.label?' · chosen':''}</div>
          ${o.note?`<div class="poption-note">${esc(o.note)}</div>`:""}
        </div>`).join("")}
  ];
  if(open){
    sections.push({title:"Make the call", html:
      `<label class="presolve-label">Why</label>
       <input class="pinput" id="decision-rationale" type="text" placeholder="The reason, in one line — this is the part people forget">
       <p data-layout="font-size-12px-color-var-ink-faint-margin-to">Pick an option above, then record it.</p>`});
  } else {
    sections.push({title:"Why", html:`<p data-layout="font-size-13-5px-color-var-ink-dim-line-heig">${esc(d.rationale||"")}</p>`
      + (d.decidedDate ? drawerRow("Decided", fmtDate(d.decidedDate+"T12:00:00",{month:'long',day:'numeric',year:'numeric'})) : "")});
  }
  const actions = open ? [`<button class="btn btn-primary btn-block" id="decision-save">Record the decision</button>`] : [];
  return drawerShell(TYPE_ICON.decision, d.title,
    open ? `<span class="status-pill status-yellow"><span class="status-dot"></span>Still open</span>`
         : `<span class="status-pill status-green"><span class="status-dot"></span>${esc(d.chosenOption||"Decided")}</span>`,
    sections, actions);
}


function drawerEmergencyContacts(){
  const list = [contactOf("contact_coordinator"), contactOf("contact_venue_manager"), contactOf("contact_emergency")].filter(Boolean);
  const rowsHtml = list.length ? list.map(c=>`
    <div class="card clickable vcard" data-open-drawer="contact:${c.id}">
      <div class="avatar">${initials(c.name)}</div>
      <div class="vcard-body"><div class="vcard-name">${esc(c.name)}</div><div class="vcard-role">${esc(c.role)}</div></div>
      <div class="vcard-actions">
        ${c.phone ? `<a class="btn btn-sm" href="${telHref(c.phone)}" aria-label="Call ${esc(c.name)}">${ICONS.phone} ${esc(c.phone)}</a>` : `<span class="vcard-meta">Number not yet provided</span>`}
      </div>
    </div>
  `).join("") : `<div class="card empty-state"><div class="empty-state-icon">${ICONS.siren}</div><p>No emergency contacts on file.</p></div>`;
  return `
    <div class="drawer-close-row"><button class="icon-btn" data-drawer-close aria-label="Close">${ICONS.close}</button></div>
    <div class="drawer-hero-icon">${ICONS.siren}</div>
    <div class="drawer-title">Emergency Contacts</div>
    <div class="drawer-subtitle">Call the wedding coordinator or venue. For a medical or safety emergency, call 911.</div>
    <div class="drawer-section" data-layout="display-flex-flex-direction-column-gap-8px">${rowsHtml}</div>
    <div class="drawer-actions">
      <button class="btn btn-block" data-drawer-nav="directory" data-drawer-nav-section="emergency">${ICONS.users} View All Contacts</button>
    </div>
  `;
}


function wirePhotoGroupSearch(drawer){
  const input = drawer.querySelector("#photo-group-search");
  if(!input) return;
  input.addEventListener("input", ()=>{
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let matches = 0;
    drawer.querySelectorAll("[data-photo-search]").forEach(group=>{
      group.hidden = !terms.every(term=>group.getAttribute("data-photo-search").includes(term));
      group.open = terms.length > 0 && !group.hidden;
      if(!group.hidden) matches++;
    });
    const status = drawer.querySelector("[data-photo-search-status]");
    status.hidden = !terms.length;
    status.textContent = matches ? `${matches} matching ${matches === 1 ? "group" : "groups"}` : "No matching groups. Try another name or group number.";
  });
}

function drawerPhotoGroups(){
  const groups = COMBINED_PHOTO_GROUPS.filter(g=>g.count>0);
  const totalPeople = groups.reduce((sum,g)=>sum+g.count, 0);
  return `
    <div class="drawer-close-row"><button class="icon-btn" data-drawer-close aria-label="Close">${ICONS.close}</button></div>
    <div class="drawer-hero-icon">${ICONS.camera}</div>
    <div class="drawer-title">Photo Groups</div>
    <div class="drawer-subtitle">${groups.length} groups · ${totalPeople} people. Tap a group to see who's in it.</div>
    <div class="drawer-section">
      <label for="photo-group-search">Find your photo group</label>
      <input id="photo-group-search" class="photo-group-search" type="search" placeholder="Search by name or group number" autocomplete="off">
      <p data-photo-search-status role="status" aria-live="polite" hidden></p>
      <div class="photo-group-grid">
        ${groups.map(g=>`<details class="photo-group-card" data-photo-search="${esc([g.title, ...g.names].join(" ").toLowerCase())}">
          <summary><span>${esc(photoGroupDisplayTitle(g.title))}</span><span class="photo-group-count">${g.count}</span></summary>
          ${/^Group\s+\d+\s+—\s+/.test(g.title) ? `<p class="photo-group-family"><strong>${esc(g.title.replace(/^Group\s+\d+\s+—\s+/, ""))}</strong></p>` : ""}
          <div class="photo-group-names">${g.names.map(n=>`<span>${esc(n)}</span>`).join("")}</div>
        </details>`).join("")}
      </div>
    </div>
  `;
}


function seatingGuestIndex(){
  const idx = [];
  RECEPTION_SEATING_TABLES.forEach(t=>{
    (t.guests||[]).forEach(name=> idx.push({ name, table: t.number }));
  });
  return idx;
}
function openSeatingDirectory(){
  const overlay = document.getElementById("seating-overlay");
  if(!overlay) return;
  overlay.classList.add("open");
  overlay.removeAttribute("aria-hidden");
  const input = document.getElementById("seating-search-input");
  if(input) input.value = "";
  renderSeatingMatch("");
  renderSeatingTables();
  setTimeout(()=>{ if(input) input.focus(); }, 30);
}
function closeSeatingDirectory(){
  const overlay = document.getElementById("seating-overlay");
  if(!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  if(document.activeElement && overlay.contains(document.activeElement)) document.activeElement.blur();
}
function renderSeatingMatch(query){
  const el = document.getElementById("seating-match");
  if(!el) return;
  const q = (query||"").trim().toLowerCase();
  if(!q){ el.hidden = true; el.innerHTML = ""; return; }
  el.hidden = false;
  if(!RECEPTION_SEATING_LOADED){
    el.innerHTML = `<div class="seating-match-empty">The seating chart hasn't been loaded into Event Ops Event Operations yet — see the Table list below.</div>`;
    return;
  }
  const matches = seatingGuestIndex().filter(g=>g.name.toLowerCase().includes(q));
  if(!matches.length){
    el.innerHTML = `<div class="seating-match-empty">No guest named "${esc(query)}" found.</div>`;
    return;
  }
  el.innerHTML = matches.slice(0,8).map(m=>`
    <div class="seating-match-row"><span>${esc(m.name)}</span><span class="seating-match-table">Table ${m.table}</span></div>
  `).join("");
}
function receptionFloorPlanHtml(){
  return `<details class="reception-floor-plan"><summary>Reception Table Layout</summary>
    <p>Table locations only. Guest assignments and counts below follow the reception spreadsheet.</p>
    <a href="assets/reception-floor-plan.svg" target="_blank" rel="noopener" aria-label="Open reception table layout full size"><img src="assets/reception-floor-plan.svg" alt="Example Skyline Hall reception floor plan: numbered tables around the central dance floor, with stage and entrances." loading="lazy"></a>
    <a class="btn btn-sm" href="assets/reception-floor-plan.svg" target="_blank" rel="noopener">Open Full-Size Layout</a>
  </details>`;
}

function renderSeatingTables(){
  const container = document.getElementById("seating-tables");
  if(!container) return;
  if(!RECEPTION_SEATING_LOADED){
    container.innerHTML = receptionFloorPlanHtml() + `<div class="seating-empty">The reception seating chart hasn't been loaded into Event Ops Event Operations yet. Once it is, every table will be searchable and browsable right here — no spreadsheet needed.</div>`;
    return;
  }
  
  const tables = RECEPTION_SEATING_TABLES.filter(t=>t.guests.length>0);
  if(!tables.length){
    container.innerHTML = receptionFloorPlanHtml() + `<div class="seating-empty">No tables have guests assigned yet.</div>`;
    return;
  }
  const cards = tables.map(t=>`
    <div class="seating-table-card">
      <div class="seating-table-head"><span class="seating-table-number">Table ${t.number}</span><span class="seating-table-count">${t.guests.length} guest${t.guests.length===1?'':'s'}</span></div>
      <div class="seating-table-guests">
        ${t.guests.map(n=>`<span>${esc(n)}</span>`).join("")}
      </div>
    </div>
  `).join("");
  
  container.innerHTML = receptionFloorPlanHtml() + `<div class="seating-table-grid">${cards}</div>`;
}


function transportDriverFieldsHtml(t){
  const t2 = t || {};
  const vendorOpts = data.vendors.map(v=>`<option value="${v.id}" ${t2.vendorId===v.id?'selected':''}>${esc(v.name)}</option>`).join("");
  const current = t2.vendorId ? "vendor" : (t2.driverName ? "driver" : "");
  return `
    <label class="presolve-label" data-layout="margin-top-14px">Vendor or driver <span data-layout="font-weight-400-text-transform-none-letter-s">— optional</span></label>
    <select class="pinput" id="tr-driver-type">
      <option value="" ${!current?'selected':''}>None</option>
      <option value="vendor" ${current==='vendor'?'selected':''}>Vendor</option>
      <option value="driver" ${current==='driver'?'selected':''}>Driver</option>
    </select>
    <select class="pinput" id="tr-vendor" data-layout="${current==='vendor'?'margin-top-8px-display':'margin-top-8px-display-none'}">${vendorOpts}</select>
    <div id="tr-driver-fields" data-layout="${current==='driver'?'display-flex-margin-top-8px-flex-direction-c':'display-none-margin-top-8px-flex-direction-c'}">
      <input class="pinput" id="tr-driver-name" type="text" placeholder="Driver name" value="${esc(t2.driverName||"")}">

    </div>
  `;
}
function wireTransportDriverToggle(drawer){
  const sel = drawer.querySelector("#tr-driver-type");
  if(!sel) return;
  sel.addEventListener("change", ()=>{
    drawer.querySelector("#tr-vendor").style.display = sel.value === "vendor" ? "block" : "none";
    drawer.querySelector("#tr-driver-fields").style.display = sel.value === "driver" ? "flex" : "none";
  });
}
function readTransportDriverFields(drawer){
  const type = drawer.querySelector("#tr-driver-type").value;
  if(type === "vendor") return { vendorId: drawer.querySelector("#tr-vendor").value, driverName:null, driverPhone:null };
  if(type === "driver") return { vendorId:null, driverName: drawer.querySelector("#tr-driver-name").value||null, driverPhone:null };
  return { vendorId:null, driverName:null, driverPhone:null };
}
function toLocalInputValue(iso){
  if(!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,16);
}


function drawerNewTimelineItem(eventId){
  const e = ev(eventId);
  if(!e) return notFoundDrawer();
  const kindOptions = Object.keys(KIND_META).map(k=>`<option value="${k}">${esc(KIND_META[k].label)}</option>`).join("");
  return `
    <div class="drawer-close-row"><button class="icon-btn" data-drawer-close aria-label="Close">${ICONS.close}</button></div>
    <div class="drawer-hero-icon">${ICONS.timeline}</div>
    <div class="drawer-title">New Timeline Item</div>
    <div class="drawer-subtitle">For ${esc(e.title)}</div>

    <div class="drawer-section">
      <label class="presolve-label">Title</label>
      <input class="pinput" id="nti-title" type="text" placeholder="What's happening">

      <label class="presolve-label" data-layout="margin-top-14px">Time</label>
      <input class="pinput" id="nti-time" type="datetime-local">

      <label class="presolve-label" data-layout="margin-top-14px">Kind</label>
      <select class="pinput" id="nti-kind">${kindOptions}</select>

      <label class="presolve-label" data-layout="margin-top-14px">Who can see this</label>
      <select class="pinput" id="nti-audience">
        <option value="public">Guests</option>
        <option value="internal" selected>Wedding Team</option>
        <option value="ops">Coordinators only</option>
      </select>
    </div>

    <div class="drawer-actions">
      <button class="btn btn-primary btn-block" id="nti-save" data-nti-event="${esc(eventId)}">Add to Timeline</button>
    </div>
  `;
}


function drawerNewTransportation(eventId){
  const e = ev(eventId);
  if(!e) return notFoundDrawer();
  const hotel = data.venues.find(v=>v.kind==="hotel");
  return `
    <div class="drawer-close-row"><button class="icon-btn" data-drawer-close aria-label="Close">${ICONS.close}</button></div>
    <div class="drawer-hero-icon">${ICONS.shuttle}</div>
    <div class="drawer-title">New Shuttle</div>
    <div class="drawer-subtitle">For ${esc(e.title)}${hotel ? " · " + esc(hotel.name) : ""}</div>

    <div class="drawer-section">
      <label class="presolve-label">Direction</label>
      <select class="pinput" id="tr-direction">
        <option value="hotel_to_venue">${hotel ? esc(hotel.name) : "Hotel"} → ${esc(e.title)} (pickup)</option>
        <option value="venue_to_hotel">${esc(e.title)} → ${hotel ? esc(hotel.name) : "Hotel"} (return)</option>
      </select>

      <label class="presolve-label" data-layout="margin-top-14px">Departure</label>
      <input class="pinput" id="tr-departure" type="datetime-local">

      <label class="presolve-label" data-layout="margin-top-14px">Expected arrival <span data-layout="font-weight-400-text-transform-none-letter-s">— optional</span></label>
      <input class="pinput" id="tr-arrival" type="datetime-local">

      ${transportDriverFieldsHtml(null)}

      <label class="presolve-label" data-layout="margin-top-14px">Capacity <span data-layout="font-weight-400-text-transform-none-letter-s">— optional</span></label>
      <input class="pinput" id="tr-capacity" type="number" min="1" placeholder="Seats">

      <label class="presolve-label" data-layout="margin-top-14px">Who can see this</label>
      <select class="pinput" id="tr-audience">
        <option value="public">Guests</option>
        <option value="internal">Wedding Team</option>
        <option value="ops">Coordinators only</option>
      </select>

      <label class="presolve-label" data-layout="margin-top-14px">Guest instructions <span data-layout="font-weight-400-text-transform-none-letter-s">— optional</span></label>
      <textarea class="pinput" id="tr-instructions" rows="3" placeholder="Where to gather, what to look for"></textarea>

      <p data-layout="font-size-12px-color-var-ink-faint-margin-to-55">Saves as a draft. Confirm it once the schedule is locked — drafts never show to guests.</p>
    </div>

    <div class="drawer-actions">
      <button class="btn btn-primary btn-block" id="tr-save" data-tr-event="${esc(eventId)}">Save Draft</button>
    </div>
  `;
}


function drawerTransportation(t){
  if(!t) return notFoundDrawer();
  const e = ev(t.eventId);
  const lm = TRANSPORT_LIFECYCLE_META[t.lifecycle] || TRANSPORT_LIFECYCLE_META.draft;
  const sections = [
    {title:"Route", html:
      drawerRow("From", esc(venueOf(t.pickupVenueId)?.name||"TBD")) +
      drawerRow("To", esc(venueOf(t.destinationVenueId)?.name||"TBD")) +
      (e ? drawerRow("Event", `<span class="chip" data-open-drawer="event:${e.id}" data-layout="padding-4px-9px">${esc(e.title)}</span>`) : "")
    },
    {title:"Schedule", html:
      `<label class="presolve-label">Departure</label>
       <input class="pinput" id="tr-departure" type="datetime-local" value="${toLocalInputValue(t.departureTime)}">
       <label class="presolve-label" data-layout="margin-top-14px">Expected arrival</label>
       <input class="pinput" id="tr-arrival" type="datetime-local" value="${toLocalInputValue(t.arrivalTime)}">
       ${transportDriverFieldsHtml(t)}
       <label class="presolve-label" data-layout="margin-top-14px">Capacity</label>
       <input class="pinput" id="tr-capacity" type="number" min="1" value="${t.capacity||""}">
       <label class="presolve-label" data-layout="margin-top-14px">Who can see this</label>
       <select class="pinput" id="tr-audience">
         <option value="public" ${t.audience==='public'?'selected':''}>Guests</option>
         <option value="internal" ${t.audience==='internal'?'selected':''}>Wedding Team</option>
         <option value="ops" ${t.audience==='ops'?'selected':''}>Coordinators only</option>
       </select>
       <label class="presolve-label" data-layout="margin-top-14px">Guest instructions</label>
       <textarea class="pinput" id="tr-instructions" rows="3">${esc(t.guestInstructions||"")}</textarea>
       <button class="btn btn-primary btn-block" id="tr-save-edit" data-layout="margin-top-14px" data-tr-id="${t.id}">Save Changes</button>`
    }
  ];
  const actions = t.lifecycle === "draft"
    ? [`<button class="btn btn-primary btn-block" id="tr-confirm" data-tr-id="${t.id}">Mark Confirmed</button>`]
    : [`<button class="btn btn-block" id="tr-unconfirm" data-tr-id="${t.id}">Revert to Draft</button>`];
  return drawerShell(TYPE_ICON.transportation, transportationLabel(t),
    `<span class="status-pill ${lm.cls}"><span class="status-dot"></span>${lm.label}</span> <span class="drawer-src">${AUDIENCE_META[t.audience]?.label||t.audience}</span>`,
    sections, actions);
}

function drawerNote(id){
  const n = hasPlanning() ? byId(planning.notes, id) : null;
  if(!n) return notFoundDrawer();
  const label = entityLabel(n.entityType, n.entityId);
  return drawerShell(TYPE_ICON.note, "Note", esc(n.createdDate),
    [{title:"Note", html:`<p data-layout="font-size-13-5px-color-var-ink-dim-line-heig">${esc(n.body)}</p>`},
     {title:"About", html: label ? `<span class="chip" data-open-drawer="${n.entityType}:${n.entityId}">${esc(label)}</span>` : "—"}], []);
}


function refreshPlanning(reopen){
  if(reopen) state.savedStamp = {type:reopen.type, id:reopen.id, at:Date.now()};
  const keepFocus = drawerReturnFocus;
  renderShell(); renderActiveView();
  restoreAnchor();
  if(keepFocus && !keepFocus.isConnected && state.anchor) drawerReturnFocus = document.querySelector(`#view-timeline [data-tl-id="${CSS.escape(state.anchor.itemId)}"] .ops-run-card`) || null;
  if(reopen) openDrawer(reopen.type, reopen.id); else closeDrawer();
}


function wireDayOfDrawer(drawer, type, id){
  if(getPhase() !== "week") return;

  drawer.querySelectorAll("[data-ack-assignment]").forEach(b=>b.addEventListener("click", ()=>{
    acknowledgeAssignment(b.getAttribute("data-ack-assignment"));
    toast("Acknowledged");
    refreshPlanning({type, id});
  }));
  drawer.querySelectorAll("[data-complete-assignment]").forEach(b=>b.addEventListener("click", ()=>{
    completeAssignment(b.getAttribute("data-complete-assignment"));
    toast("Marked done");
    refreshPlanning({type, id});
  }));
  drawer.querySelectorAll("[data-reopen-assignment]").forEach(b=>b.addEventListener("click", ()=>{
    reopenAssignment(b.getAttribute("data-reopen-assignment"));
    toast("Reopened");
    refreshPlanning({type, id});
  }));

  if(type === "vendor"){
    const arrive = drawer.querySelector("#vendor-arrive");
    if(arrive) arrive.addEventListener("click", ()=>{
      markVendorArrived(id); toast("Marked arrived"); refreshPlanning({type, id});
    });
    const unarrive = drawer.querySelector("#vendor-unarrive");
    if(unarrive) unarrive.addEventListener("click", ()=>{
      unmarkVendorArrived(id); toast("Check-in undone"); refreshPlanning({type, id});
    });
  }

  if(type === "timelineItem"){
    const start = drawer.querySelector("#tli-start");
    if(start) start.addEventListener("click", ()=>{
      markItemStarted(id); toast("Marked started"); refreshPlanning({type, id});
    });
    const complete = drawer.querySelector("#tli-complete");
    if(complete) complete.addEventListener("click", ()=>{
      markItemComplete(id); toast("Marked complete"); refreshPlanning({type, id});
    });
    const reopen = drawer.querySelector("#tli-reopen");
    if(reopen) reopen.addEventListener("click", ()=>{
      reopenItem(id); toast("Reopened"); refreshPlanning({type, id});
    });
  }
}

function wirePlanningDrawer(drawer, type, id){
  
  const noteSave = drawer.querySelector("#note-save");
  if(noteSave) noteSave.addEventListener("click", ()=>{
    const inp = drawer.querySelector("#note-input");
    if(!inp.value.trim()) return;
    addNote(type, id, inp.value);
    toast("Note added");
    refreshPlanning({type, id});
  });

  
  if(type === "vendor"){
    const save = drawer.querySelector("#vendor-edit-save");
    if(save) save.addEventListener("click", ()=>{
      setVendorStatus(id, drawer.querySelector("#vendor-edit-status").value);
      setVendorArrival(id, drawer.querySelector("#vendor-edit-arrival").value);
      setVendorLiaison(id, drawer.querySelector("#vendor-edit-liaison").value || null);
      toast("Details saved");
      refreshPlanning({type, id});
    });
  }
  if(type === "venue"){
    const save = drawer.querySelector("#venue-edit-save");
    if(save) save.addEventListener("click", ()=>{
      setVenueAddress(id, drawer.querySelector("#venue-edit-address").value);
      toast("Details saved");
      refreshPlanning({type, id});
    });
  }
  if(type === "event"){
    const save = drawer.querySelector("#event-edit-save");
    if(save) save.addEventListener("click", ()=>{
      const teamIds = [...drawer.querySelectorAll(".event-edit-owner-team:checked")].map(cb=>cb.value);
      setEventOwnerTeams(id, teamIds);
      toast("Details saved");
      refreshPlanning({type, id});
    });
  }
  if(type === "timelineItem"){
    const save = drawer.querySelector("#tli-edit-save");
    if(save) save.addEventListener("click", ()=>{
      const songInput = drawer.querySelector("#tli-edit-song");
      if(songInput) setTimelineItemSong(id, songInput.value);
      const speakerBoxes = drawer.querySelectorAll(".tli-edit-speaker:checked");
      if(speakerBoxes.length || drawer.querySelector(".tli-edit-speaker")){
        setTimelineItemSpeakers(id, [...speakerBoxes].map(cb=>cb.value));
      }
      const primarySel = drawer.querySelector("#tli-edit-primary");
      if(primarySel) setTimelineItemPrimaryAssignee(id, primarySel.value || null);
      toast("Details saved");
      refreshPlanning({type, id});
    });
  }

  if(type === "newTask"){
    const newOwnerSelect = drawer.querySelector("#nt-owner");
    const newOwnerInput = drawer.querySelector("#nt-owner-new");
    const newOwnerToggle = drawer.querySelector("#nt-owner-new-toggle");
    if(newOwnerSelect && newOwnerInput){
      newOwnerSelect.addEventListener("change", ()=>{
        newOwnerInput.style.display = newOwnerSelect.value === "__new__" ? "block" : "none";
        if(newOwnerSelect.value === "__new__") newOwnerInput.focus();
      });
      if(newOwnerToggle) newOwnerToggle.addEventListener("click", ()=>{
        newOwnerSelect.value = "__new__";
        newOwnerInput.style.display = "block";
        newOwnerInput.focus();
      });
    }
    const typeSel = drawer.querySelector("#nt-entity-type");
    if(typeSel && typeSel.tagName === "SELECT"){
      typeSel.addEventListener("change", ()=>{
        const idSel = drawer.querySelector("#nt-entity-id");
        idSel.innerHTML = entityOptionsFor(typeSel.value);
        idSel.style.display = typeSel.value ? "block" : "none";
      });
    }
    
    const scopeEventSel = drawer.querySelector("select#nt-scope-event");
    const scopeRadios = drawer.querySelectorAll('input[name="nt-scope"]');
    const timelineItemSel = drawer.querySelector("select#nt-timeline-item");
    if(scopeEventSel && scopeRadios.length){
      const syncScopeVisibility = ()=>{
        const isEvent = drawer.querySelector("#nt-scope-event-radio")?.checked;
        scopeEventSel.style.display = isEvent ? "block" : "none";
        if(timelineItemSel) timelineItemSel.style.display = (isEvent && scopeEventSel.value) ? "block" : "none";
      };
      scopeRadios.forEach(r=>r.addEventListener("change", syncScopeVisibility));
      scopeEventSel.addEventListener("change", ()=>{
        if(timelineItemSel){
          const items = scopeEventSel.value ? itemsForEvent(scopeEventSel.value) : [];
          timelineItemSel.innerHTML = `<option value="">No specific timeline moment</option>` +
            items.map(i=>`<option value="${i.id}">${esc(i.title)} · ${fmtTime(i.time)}</option>`).join("");
        }
        syncScopeVisibility();
      });
      syncScopeVisibility();
    }
    const save = drawer.querySelector("#nt-save");
    if(save) save.addEventListener("click", ()=>{
      const title = drawer.querySelector("#nt-title").value;
      if(!title.trim()){ toast("Give it a title"); return; }
      let ownerId = drawer.querySelector("#nt-owner").value || null;
      if(ownerId === "__new__"){
        ownerId = createTaskOwner(drawer.querySelector("#nt-owner-new")?.value);
        if(!ownerId){ toast("Enter the new owner's name"); return; }
      }
      if(!ownerId){ toast("Choose an owner"); return; }

      
      let scope = null, scopeEventId = null, linkedTimelineItemId = null;
      const fixedScopeEl = drawer.querySelector("#nt-scope-event");
      if(fixedScopeEl && fixedScopeEl.tagName !== "SELECT"){
        scopeEventId = fixedScopeEl.value || null;
        linkedTimelineItemId = drawer.querySelector("#nt-timeline-item")?.value || null;
      } else {
        const isEvent = drawer.querySelector("#nt-scope-event-radio")?.checked;
        if(isEvent){
          scopeEventId = drawer.querySelector("select#nt-scope-event")?.value || null;
          if(!scopeEventId){ toast("Choose which event this belongs to"); return; }
          linkedTimelineItemId = drawer.querySelector("select#nt-timeline-item")?.value || null;
        } else {
          scope = "wedding";
        }
      }

      const etypeEl = drawer.querySelector("#nt-entity-type");
      const eidEl = drawer.querySelector("#nt-entity-id");
      const entityType = etypeEl && etypeEl.value ? etypeEl.value : null;
      const entityId = entityType && eidEl && eidEl.value ? eidEl.value : null;
      const newId = createAuthoredTask({
        title, ownerId, scope, scopeEventId, linkedTimelineItemId,
        entityType: entityId ? entityType : null,
        entityId: entityId || null,
        dueDate: drawer.querySelector("#nt-due").value || null,
        detail: drawer.querySelector("#nt-detail").value || ""
      });
      if(!newId) return;
      toast("Task added");
      const ret = save.getAttribute("data-nt-return");
      if(ret){ const c = ret.indexOf(":"); refreshPlanning({type: ret.slice(0,c), id: ret.slice(c+1)}); }
      else refreshPlanning(null);
    });
    return;
  }
  if(type === "newTransportation"){
    wireTransportDriverToggle(drawer);
    const save = drawer.querySelector("#tr-save");
    if(save) save.addEventListener("click", ()=>{
      const departure = drawer.querySelector("#tr-departure").value;
      if(!departure){ toast("Set a departure time"); return; }
      const eventId = save.getAttribute("data-tr-event");
      const e = ev(eventId);
      const hotel = data.venues.find(v=>v.kind==="hotel");
      const direction = drawer.querySelector("#tr-direction").value;
      const pickupVenueId = direction === "hotel_to_venue" ? (hotel && hotel.id) : (e && e.venueId);
      const destinationVenueId = direction === "hotel_to_venue" ? (e && e.venueId) : (hotel && hotel.id);
      const driverFields = readTransportDriverFields(drawer);
      const arrival = drawer.querySelector("#tr-arrival").value;
      createTransportation({
        direction, eventId, pickupVenueId, destinationVenueId,
        departureTime: new Date(departure).toISOString(),
        arrivalTime: arrival ? new Date(arrival).toISOString() : null,
        ...driverFields,
        capacity: drawer.querySelector("#tr-capacity").value || null,
        audience: drawer.querySelector("#tr-audience").value,
        guestInstructions: drawer.querySelector("#tr-instructions").value || null
      });
      toast("Draft saved");
      refreshPlanning(null);
    });
    return;
  }
  if(type === "newTimelineItem"){
    const save = drawer.querySelector("#nti-save");
    if(save) save.addEventListener("click", ()=>{
      const title = drawer.querySelector("#nti-title").value.trim();
      const timeVal = drawer.querySelector("#nti-time").value;
      if(!title){ toast("Give it a title"); return; }
      if(!timeVal){ toast("Set a time"); return; }
      const eventId = save.getAttribute("data-nti-event");
      const newId = createTimelineItem({
        eventId, title,
        time: new Date(timeVal).toISOString(),
        kind: drawer.querySelector("#nti-kind").value,
        audience: drawer.querySelector("#nti-audience").value
      });
      if(!newId) return;
      toast("Added to timeline");
      refreshPlanning(null);
    });
    return;
  }
  if(type === "transportation"){
    wireTransportDriverToggle(drawer);
    const saveEdit = drawer.querySelector("#tr-save-edit");
    if(saveEdit) saveEdit.addEventListener("click", ()=>{
      const departure = drawer.querySelector("#tr-departure").value;
      if(!departure){ toast("Set a departure time"); return; }
      const arrival = drawer.querySelector("#tr-arrival").value;
      const capVal = drawer.querySelector("#tr-capacity").value;
      updateTransportation(id, {
        departureTime: new Date(departure).toISOString(),
        arrivalTime: arrival ? new Date(arrival).toISOString() : null,
        ...readTransportDriverFields(drawer),
        capacity: capVal ? Number(capVal) : null,
        audience: drawer.querySelector("#tr-audience").value,
        guestInstructions: drawer.querySelector("#tr-instructions").value || null
      });
      toast("Saved");
      refreshPlanning({type:"transportation", id});
    });
    const confirmBtn = drawer.querySelector("#tr-confirm");
    if(confirmBtn) confirmBtn.addEventListener("click", ()=>{
      setTransportationLifecycle(id, "confirmed"); toast("Confirmed"); refreshPlanning({type:"transportation", id});
    });
    const unconfirmBtn = drawer.querySelector("#tr-unconfirm");
    if(unconfirmBtn) unconfirmBtn.addEventListener("click", ()=>{
      setTransportationLifecycle(id, "draft"); toast("Reverted to draft"); refreshPlanning({type:"transportation", id});
    });
    return;
  }
  if(type === "task"){
    const t = taskById(id);
    if(!t) return;
    const done = drawer.querySelector("#task-done");
    if(done) done.addEventListener("click", ()=>{
      setAuthoredTaskStatus(id, "done"); toast("Closed"); refreshPlanning(null);
    });
    const reopen = drawer.querySelector("#task-reopen");
    if(reopen) reopen.addEventListener("click", ()=>{
      setAuthoredTaskStatus(id, "open"); toast("Reopened"); refreshPlanning({type:"task", id});
    });
    
    const scopeEventEditSel = drawer.querySelector("#task-scope-event-edit");
    const scopeEditRadios = drawer.querySelectorAll('input[name="task-scope-edit"]');
    const momentEditSel = drawer.querySelector("#task-moment-edit");
    if(scopeEventEditSel && scopeEditRadios.length){
      const syncScopeEditVisibility = ()=>{
        const isEvent = drawer.querySelector("#task-scope-event-radio")?.checked;
        scopeEventEditSel.style.display = isEvent ? "block" : "none";
        if(momentEditSel) momentEditSel.style.display = (isEvent && scopeEventEditSel.value) ? "block" : "none";
      };
      scopeEditRadios.forEach(r=>r.addEventListener("change", syncScopeEditVisibility));
      scopeEventEditSel.addEventListener("change", ()=>{
        if(momentEditSel){
          const items = scopeEventEditSel.value ? itemsForEvent(scopeEventEditSel.value) : [];
          momentEditSel.innerHTML = `<option value="">No specific timeline moment</option>` +
            items.map(i=>`<option value="${i.id}">${esc(i.title)} · ${fmtTime(i.time)}</option>`).join("");
        }
        syncScopeEditVisibility();
      });
    }
    const ownerEditSel = drawer.querySelector("#task-owner-edit");
    const ownerEditNew = drawer.querySelector("#task-owner-new-edit");
    const ownerEditToggle = drawer.querySelector("#task-owner-new-toggle");
    if(ownerEditSel && ownerEditNew){
      ownerEditSel.addEventListener("change", ()=>{
        ownerEditNew.style.display = ownerEditSel.value === "__new__" ? "block" : "none";
        if(ownerEditSel.value === "__new__") ownerEditNew.focus();
      });
      if(ownerEditToggle) ownerEditToggle.addEventListener("click", ()=>{
        ownerEditSel.value = "__new__";
        ownerEditNew.style.display = "block";
        ownerEditNew.focus();
      });
    }
    const detailsSave = drawer.querySelector("#task-details-save");
    if(detailsSave) detailsSave.addEventListener("click", ()=>{
      const ownerSel = drawer.querySelector("#task-owner-edit");
      const dueInput = drawer.querySelector("#task-due-edit");
      const fields = {};
      if(ownerSel){
        fields.ownerId = ownerSel.value || null;
        if(fields.ownerId === "__new__"){
          fields.ownerId = createTaskOwner(ownerEditNew?.value);
          if(!fields.ownerId){ toast("Enter the new owner's name"); return; }
        }
      }
      if(dueInput) fields.dueDate = dueInput.value || null;
      
      const isEventScope = drawer.querySelector("#task-scope-event-radio")?.checked;
      if(isEventScope){
        const chosenEventId = scopeEventEditSel?.value || "";
        if(!chosenEventId){ toast("Choose which event this belongs to"); return; }
        fields.scopeEventId = chosenEventId;
        fields.linkedTimelineItemId = momentEditSel?.value || null;
      } else {
        fields.scopeEventId = null;
        fields.linkedTimelineItemId = null;
      }
      if(updateAuthoredTaskDetails(id, fields)){
        toast("Saved");
        refreshPlanning({type:"task", id});
      }
    });
  }
  if(type === "decision"){
    const d = decisionOf(id);
    if(!d || d.status !== "open") return;
    let chosen = null;
    drawer.querySelectorAll("[data-option]").forEach(o=>o.addEventListener("click", ()=>{
      drawer.querySelectorAll("[data-option]").forEach(x=>x.classList.remove("picked"));
      o.classList.add("picked");
      chosen = o.getAttribute("data-option");
    }));
    const save = drawer.querySelector("#decision-save");
    if(save) save.addEventListener("click", ()=>{
      if(!chosen){ toast("Pick an option first"); return; }
      const why = drawer.querySelector("#decision-rationale").value;
      if(!why.trim()){ toast("Record why — that is the point"); return; }
      decideDecision(id, chosen, why.trim());
      toast("Decision recorded");
      refreshPlanning(null);
    });
  }
}


/* ==========================================================================
   OPS "PROGRAM" REFRESH (2026-12-17)
   The backstage copy of the guest program: the same rail, type pair and
   event accents, printed in ink with a denser rhythm. Additions:
     - hash routes (#/now, #/schedule/<event>, #/responsibilities,
       #/contacts, #/manage) so refresh, Back and direct entry keep place;
     - a steady clock strip (fixed-width tabular time) on every screen;
     - a Now ledger: what is live, what is next, who owns it, what needs
       attention, and the next handoff cues;
     - a run-of-show table with owner and status columns, a "now" line and
       interleaved responsibility cues;
     - return-to-place: opening an item remembers the exact row; edits
       re-render the sheet with that row in the same spot, stamped "Saved";
       wandering into search or contacts shows a "Back to <row>" chip.
   ========================================================================== */
const OPS_ROUTE_SLUGS = {mission:"now", mine:"mine", attention:"attention", timeline:"schedule", tasks:"responsibilities", directory:"contacts", manage:"manage", more:"more"};
const OPS_SLUG_VIEWS = {now:"mission", mine:"mine", attention:"attention", schedule:"timeline", responsibilities:"tasks", contacts:"directory", manage:"manage", more:"more"};
const opsPlaceMemory = new Map();
let opsSuppressHashPush = false;
function opsHashFor(){
  if(state.view === "timeline" && state.timelineEventId) return `#/schedule/${encodeURIComponent(state.timelineEventId)}`;
  return `#/${OPS_ROUTE_SLUGS[state.view] || "now"}`;
}
function syncOpsHash(){
  const h = opsHashFor();
  if(location.hash === h) return;
  opsPlaceMemory.set(location.hash || "#/now", window.scrollY);
  if(!location.hash || opsSuppressHashPush) history.replaceState(null, "", h);
  else history.pushState(null, "", h);
}
function applyOpsHash(){
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  const view = OPS_SLUG_VIEWS[parts[0]];
  if(!view) return false;
  state.view = view;
  state.timelineEventId = view === "timeline" && parts[1] && ev(parts[1]) ? parts[1] : null;
  if(view === "tasks"){ state.taskScopeId = null; state.taskScopeReturnsToHub = false; }
  return true;
}
function onOpsPopState(){
  if(!applyOpsHash()) return;
  closeDrawer(); closeSearch(); closeSeatingDirectory();
  opsSuppressHashPush = true;
  renderShell(); renderActiveView();
  opsSuppressHashPush = false;
  const y = opsPlaceMemory.get(location.hash);
  window.scrollTo(0, y || 0);
}

/* ---------- Clock strip ---------- */
function clockStripHtml(){
  const t = now();
  const live = currentLiveEvent();
  const nextEv = live ? null : nextUpcomingEvent();
  const status = live ? `<span class="lamp is-live" aria-hidden="true"></span><span>Live · ${esc(live.title)}</span>`
    : nextEv ? `<span class="lamp" aria-hidden="true"></span><span>Next · ${esc(nextEv.title)} ${esc(countdownLabel(nextEv.startTime))}</span>`
    : `<span class="lamp is-done" aria-hidden="true"></span><span>All events complete</span>`;
  return `<span class="clock-time" aria-label="Current ${state.simDate ? "demo " : ""}time ${esc(fmtTime(t))}">${esc(fmtTime(t))}</span>
    <span class="clock-date">${esc(fmtDate(t,{weekday:'short', month:'short', day:'numeric'}))}${isPreviewMode() ? ` <span class="clock-demo">${state.simDate ? "Demo" : "Live"}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></span>` : ""}</span>
    <span class="clock-status">${status}</span>${isPreviewMode() ? `<span class="visually-hidden">: change the demo time</span>` : ""}`;
}
function updateClockStrip(){
  document.querySelectorAll("[data-clock-strip]").forEach(el=>{
    const html = clockStripHtml();
    if(el.innerHTML !== html) el.innerHTML = html;
  });
}

/* ---------- Ownership & status cells ---------- */
function ownerLabelFor(item){
  const a = primaryAssignmentOf("timelineItem", item.id);
  if(a){ const w = assigneeOf(a); if(w) return {text:w.name, kind:"person"}; }
  const teams = (item.ownerTeamIds||[]).map(team).filter(Boolean);
  if(teams.length) return {text:teams.map(t=>t.name).join(", "), kind:"team"};
  if(item.requiresAssignment) return {text:"Needs someone", kind:"missing"};
  const e = ev(item.eventId);
  const leadA = e ? primaryAssignmentOf("event", e.id) : null;
  const leadW = leadA ? assigneeOf(leadA) : null;
  if(leadW) return {text:leadW.name, kind:"lead", note:`${e.title} lead`};
  const lead = (e?.ownerTeamIds||[]).map(team).filter(Boolean)[0];
  return lead ? {text:lead.name, kind:"lead", note:`${e.title} lead`} : {text:"Not assigned yet", kind:"none"};
}
function itemProgress(item){
  const s = new Date(item.time).getTime(), e = endTimeOf(item), t = now().getTime();
  if(!(e > s)) return 0;
  return Math.max(0, Math.min(1, (t - s) / (e - s)));
}
function cueRowHtml(r){
  const past = new Date(r.time).getTime() < now().getTime() - 15*60000;
  return `<div class="ops-cue ${past?'is-past':''}" data-cue-id="${esc(r.id)}">
      <span class="run-time">${esc(fmtTime(r.time))}</span>
      <span class="cue-main"><span class="cue-tag">To do</span> ${esc(r.title)}<span class="cue-detail">${esc(r.detail)}</span></span>
      <span class="run-owner owner-team">${esc(r.owner)}</span>
      <span class="run-status st-cue">${past ? "Passed" : esc(countdownLabel(r.time).replace("Starting now","Due now"))}</span>
    </div>`;
}
function nowLineHtml(){
  return `<div class="now-line" id="now-line" role="separator" aria-label="Now, ${esc(fmtTime(now()))}"><span>Now · ${esc(fmtTime(now()))}</span></div>`;
}

/* ---------- Now ledger (Home during the wedding week) ---------- */
function upcomingCues(){
  const t = now().getTime();
  return DAY_OF_RESPONSIBILITIES
    .filter(r=>{ const rt = new Date(r.time).getTime(); return rt >= t - 10*60000 && rt <= t + 150*60000; })
    .sort((a,b)=>new Date(a.time)-new Date(b.time)).slice(0,4);
}
/* ==========================================================================
   OPS V2 — "Living command center" (2026-12-17)
   --------------------------------------------------------------------------
   Built on the V1 Now ledger. V2 adds:
     • the day track: the whole day (or the live event) as one line, with
       every moment as a tick, the finished stretch filled in and a playhead
       that moves with the clock;
     • a Now block with a countdown ring that changes tone as time runs
       out, the owner as a face (initials), the next handoff, and the tools
       that belong to the event that is live;
     • attention triage: critical / overdue / soon / FYI / handled, with
       repeated alerts grouped, progressive disclosure, and a local
       a local acknowledge so a handled alert stops shouting;
     • event identity carried over from Guest (accent + faint line motif).
   Meters (progress, ring, positions) are set through the CSSOM after render
   so the strict style-src policy holds on standalone hosting.
   ========================================================================== */
const OPS_DEMO_MOMENTS = [
  {value: "2027-05-27T12:00", label: "Two weeks before", group: "Before"},
  {value: "2027-06-10T18:20", label: "Mehndi welcome", group: "Thu"},
  {value: "2027-06-11T09:50", label: "Vidhi · two sides", group: "Fri"},
  {value: "2027-06-11T13:05", label: "Haldi", group: "Fri"},
  {value: "2027-06-11T19:10", label: "Sangeet performances", group: "Fri"},
  {value: "2027-06-12T09:10", label: "Baraat", group: "Sat"},
  {value: "2027-06-12T10:20", label: "Wedding ceremony", group: "Sat"},
  {value: "2027-06-12T18:05", label: "Cocktail hour", group: "Sat"},
  {value: "2027-06-12T20:02", label: "First dance", group: "Sat"},
  {value: "2027-06-13T08:30", label: "Farewell breakfast", group: "Sun"},
  {value: "2027-06-14T12:00", label: "After the wedding", group: "After"}
];
function guestMomentLink(){
  if(!state.simDate || !/\/demos\/wedding-ops(?:\.html)?\/?$/.test(location.pathname)) return "";
  return `<a class="demo-clock-guest" href="${location.pathname.replace(/wedding-ops(\.html)?\/?$/, "wedding-guest$1")}?demo=1&amp;at=${encodeURIComponent(localDateTimeValue(now()))}">See this moment as a guest ›</a>`;
}

/* ---------- Shared motif (same line art family as Guest, kept small) ---------- */
function opsArt(key){
  const P = d=>`<path pathLength="1" d="${d}"/>`;
  const ring = (cx,cy,r,n,f)=>{ let s=""; for(let i=0;i<n;i++){ const a=Math.PI*2*i/n-Math.PI/2; s+=f(cx+Math.cos(a)*r, cy+Math.sin(a)*r, a, i); } return s; };
  const dot = (x,y,r)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="f"/>`;
  const art = {
    mehndi: P("M128 30c52 4 80 52 70 102c-10 52-62 82-104 66-34-13-44-56-18-76 22-17 52-4 50 22-2 20-24 26-34 14") + P("M126 52c38 6 56 42 48 78-8 36-44 56-72 46") + ring(126,128,96,20,(x,y,a,i)=>i%2?dot(x,y,2.4):""),
    vidhi: P("M4 34Q120 104 236 34") + [30,62,94,120,146,178,210].map((x,i)=>{ const y = 34 + (1-Math.pow((x-120)/116,2))*35; const d = 26+(i%2?16:0); return P(`M${x} ${y.toFixed(1)}v${d}`) + ring(x, y+d+9, 6, 9, (px,py)=>`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.2"/>`); }).join(""),
    sangeet: P("M120 22a98 98 0 1 1 -0.1 0") + P("M120 56a64 64 0 1 1 -0.1 0") + P("M70 186L170 58") + P("M170 186L70 58") + ring(120,120,98,16,(x,y,a,i)=>i%2?dot(x,y,3.4):""),
    wedding: P("M42 222V96M198 222V96M78 222V112M162 222V112") + P("M30 98Q120 4 210 98") + P("M42 112Q60 136 78 112Q100 138 120 112Q140 138 162 112Q180 136 198 112") + P("M24 222h192") + P("M120 204c-14-14-4-28 0-40 4 12 14 26 0 40z"),
    reception: P("M0 40Q60 92 120 44Q180 92 240 40") + P("M0 92Q70 140 140 96Q200 132 240 100") + [18,42,66,90,110,140,164,188,212].map(x=>{ const y = 40 + Math.abs(Math.sin(Math.PI*x/120))*40; return dot(x, y+13, 5); }).join("") + P("M56 158Q56 170 68 170Q56 170 56 182Q56 170 44 170Q56 170 56 158z"),
    farewell: P("M36 150a84 84 0 0 1 168 0") + P("M10 150h220") + P("M30 170q15-8 30 0t30 0 30 0 30 0 30 0 30 0")
  };
  return `<svg class="o-motif" viewBox="0 0 240 240" aria-hidden="true" focusable="false">${art[key] || art.reception}</svg>`;
}
function eventKey(e){ return e ? e.id.replace(/^event_/, "") : ""; }

/* ---------- Meters via CSSOM ---------- */
function applyMeters(scope){
  (scope || document).querySelectorAll("[data-p]").forEach(el=>el.style.setProperty("--p", el.getAttribute("data-p")));
  (scope || document).querySelectorAll("[data-x]").forEach(el=>el.style.setProperty("--x", el.getAttribute("data-x")));
  (scope || document).querySelectorAll("[data-w]").forEach(el=>el.style.setProperty("--w", el.getAttribute("data-w")));
}

/* ---------- Owners as faces ---------- */
const OWNER_HUES = ["#d9b77a","#86cfa1","#9fc4ef","#e7a2c4","#c9a3e6","#f0b48a","#a2d7d0"];
function ownerHue(text){ let h = 0; for(const c of String(text)) h = (h*31 + c.charCodeAt(0)) >>> 0; return OWNER_HUES[h % OWNER_HUES.length]; }
function ownerFaceHtml(o, big){
  if(o.kind === "missing" || o.kind === "none") return `<span class="face is-empty ${big?'is-big':''}" aria-hidden="true">!</span>`;
  const ini = o.text.split(/[\s,&]+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
  return `<span class="face ${big?'is-big':''}" data-hue="${ownerHue(o.text)}" aria-hidden="true">${esc(ini)}</span>`;
}
function ownerCellHtml(item){
  const o = ownerLabelFor(item);
  return `<span class="run-owner owner-${o.kind}">${ownerFaceHtml(o)}<span class="owner-name">${esc(o.text)}${o.kind === "lead" ? '<span class="owner-via"> · lead</span>' : ""}</span></span>`;
}
function applyFaces(scope){
  (scope || document).querySelectorAll(".face[data-hue]").forEach(f=>f.style.setProperty("--hue", f.getAttribute("data-hue")));
}

/* ---------- Status with urgency ---------- */
function urgencyOf(item){
  const m = Math.round((new Date(item.time).getTime() - now().getTime())/60000);
  if(effectiveStatus(item) !== "upcoming") return "";
  if(m <= 5) return "is-imminent";
  if(m <= 15) return "is-soon";
  return "";
}
function statusCellHtml(item){
  const eff = effectiveStatus(item);
  const label = eff === "current" ? "Now" : eff === "complete" ? "Done" : eff === "tbd" ? "TBD" : (countdownLabel(item.time) || "Next");
  const glyph = {current:"●", complete:"✓", tbd:"?", upcoming:"○"}[eff] || "○";
  return `<span class="run-status st-${eff} ${urgencyOf(item)}"><span class="st-glyph" aria-hidden="true">${eff === "complete" ? '<svg viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg>' : glyph}</span>${esc(label)}</span>`;
}
function opsRowHtml(item, opts){
  const o = opts || {};
  const eff = effectiveStatus(item);
  const saved = state.savedStamp && state.savedStamp.type === "timelineItem" && state.savedStamp.id === item.id && Date.now() - state.savedStamp.at < 5000;
  const edited = !!(item.actualStartTime || item.completedAt) || notesFor("timelineItem", item.id).length > 0;
  return `<div class="tl-item ops-run-row is-${eff} ${timelineItemIsAutoCrossed(item)?'is-auto-crossed':''} ${o.parallel?'is-parallel':''} ${saved?'is-saved':''} ${saved && eff==='complete'?'is-just-done':''}" data-tl-id="${item.id}" data-event-palette="${item.eventId}">
    <button type="button" class="ops-run-card" data-open-drawer="timelineItem:${item.id}" aria-label="${esc(displayTimeLabel(item))}, ${esc(item.title)}, ${esc(ownerLabelFor(item).text)}, ${esc(statusMeta(eff).label)}">
      <span class="run-rail" aria-hidden="true"></span>
      <span class="run-time">${o.parallel ? '<span class="run-same" aria-hidden="true">┆</span>' : esc(displayTimeLabel(item))}</span>
      <span class="run-main"><span class="run-title">${esc(item.title)}</span>${o.showEvent ? `<span class="run-event">${esc(ev(item.eventId)?.title || "")}</span>` : ""}${edited ? '<span class="run-edited" title="Edited in this browser">edited</span>' : ""}</span>
      ${ownerCellHtml(item)}
      ${statusCellHtml(item)}
      ${eff === "current" ? `<span class="run-progress" aria-hidden="true" data-p="${(itemProgress(item)*100).toFixed(1)}%"></span>` : ""}
      ${saved ? '<span class="saved-stamp" aria-hidden="true">Saved</span>' : ""}
    </button>
  </div>`;
}

/* ---------- The day track ---------- */
function dayTrackHtml(compact){
  const evs = todaysEvents();
  if(!evs.length) return "";
  const ids = new Set(evs.map(e=>e.id));
  const items = allItemsSorted().filter(it=>ids.has(it.eventId));
  if(!items.length) return "";
  const live = currentLiveEvent() || (currentLiveItem() ? ev(currentLiveItem().eventId) : null);
  const t = now().getTime();
  const zoom = live && ids.has(live.id) ? live : null;
  const scoped = zoom ? items.filter(it=>it.eventId === zoom.id) : items;
  const startMs = Math.min(...scoped.map(it=>new Date(it.time).getTime()), new Date((zoom||evs[0]).startTime).getTime());
  const endMs = Math.max(...scoped.map(it=>endTimeOf(it)), new Date((zoom||evs[evs.length-1]).endTime).getTime());
  const span = Math.max(1, endMs - startMs);
  const pct = ms=>Math.max(0, Math.min(100, (ms - startMs)/span*100));
  const hours = [];
  const h0 = new Date(startMs); h0.setMinutes(0,0,0);
  for(let h = h0.getTime() + 3600000; h < endMs; h += 3600000) hours.push(h);
  const every = span > 12*3600000 ? 3 : span > 6*3600000 ? 2 : 1;
  const nextUp = scoped.filter(it=>new Date(it.time).getTime() > t && effectiveStatus(it) !== "complete").slice(0, compact ? 1 : 2);
  const done = scoped.filter(it=>effectiveStatus(it) === "complete" || endTimeOf(it) <= t).length;
  const nowIn = t >= startMs && t <= endMs;
  return `<section class="day-track ${compact?'is-compact':''}" aria-label="${esc(zoom ? zoom.title : "Today")}: ${done} of ${scoped.length} moments done">
      <div class="track-head"><span class="track-title">${esc(zoom ? zoom.title : "Today")} <span class="track-sub">${esc(fmtTime(startMs))} – ${esc(fmtTime(endMs))}</span></span><span class="track-count"><b>${done}</b>/${scoped.length} done</span></div>
      <div class="track-body">
        <div class="track-line"><span class="track-fill" data-w="${pct(Math.min(t,endMs)).toFixed(2)}%"></span></div>
        ${zoom ? "" : evs.map(e=>`<span class="track-seg" data-event-palette="${e.id}" data-x="${pct(new Date(e.startTime).getTime()).toFixed(2)}%" data-w="${(pct(new Date(e.endTime).getTime())-pct(new Date(e.startTime).getTime())).toFixed(2)}%"><span>${esc(e.title)}</span></span>`).join("")}
        ${hours.filter((h,i)=>new Date(h).getHours() % every === 0).map(h=>`<span class="track-hour" data-x="${pct(h).toFixed(2)}%" aria-hidden="true">${esc(fmtTime(h).replace(":00",""))}</span>`).join("")}
        ${scoped.map(it=>{ const eff = effectiveStatus(it); const st = eff === "complete" || (eff !== "current" && endTimeOf(it) <= t) ? "done" : eff === "current" ? "now" : "next";
          return `<span class="track-tick is-${st}" data-x="${pct(new Date(it.time).getTime()).toFixed(2)}%" data-open-drawer="timelineItem:${it.id}" data-event-palette="${it.eventId}" aria-hidden="true" title="${esc(displayTimeLabel(it))} · ${esc(it.title)}"></span>`; }).join("")}
        ${nextUp.map((it,i)=>`<span class="track-flag ${i?'is-second':''}" data-x="${pct(new Date(it.time).getTime()).toFixed(2)}%" aria-hidden="true"><b>${esc(displayTimeLabel(it))}</b> ${esc(it.title)}</span>`).join("")}
        ${nowIn ? `<span class="track-head-now" data-x="${pct(t).toFixed(2)}%" aria-hidden="true"><span>${esc(fmtTime(t))}</span></span>` : ""}
      </div>
    </section>`;
}

/* ---------- Attention triage ---------- */
function attnAcks(){
  try{ return JSON.parse(localStorage.getItem(LS_KEYS.ATTENTION_ACK) || "{}") || {}; }catch(e){ return {}; }
}
function ackAttention(key){
  const a = attnAcks(); a[key] = now().toISOString();
  try{ localStorage.setItem(LS_KEYS.ATTENTION_ACK, JSON.stringify(a)); }catch(e){}
}
function minutesLate(iso){ return Math.max(0, Math.round((now().getTime() - new Date(iso).getTime())/60000)); }
function lateLabel(iso){ const m = minutesLate(iso); return m >= 90 ? `${Math.round(m/60)}h late` : `${m} min late`; }

/* ---------- Now block ---------- */

function jumpToNow(){
  const live = currentLiveItem();
  const e = live ? ev(live.eventId) : (currentLiveEvent() || todaysEvents()[0]);
  if(!e) return;
  state.view = "timeline"; state.timelineEventId = e.id;
  renderShell(); renderActiveView();
  requestAnimationFrame(()=>{
    const target = document.getElementById("now-line") || document.querySelector('#view-timeline .ops-run-row.is-current');
    if(target){
      target.closest("details")?.setAttribute("open", "");
      target.scrollIntoView({block:"center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
      (target.querySelector?.(".ops-run-card") || document.querySelector('#view-timeline .ops-run-row.is-current .ops-run-card'))?.focus({preventScroll:true});
    }
  });
}

/* ---------- Anchors: return to the exact row ---------- */
let drawerReturnFocus = null;
function setAnchorFromItem(itemId){
  const it = tlItem(itemId);
  if(!it) return;
  const row = document.querySelector(`#view-timeline [data-tl-id="${CSS.escape(itemId)}"]`);
  state.anchor = {eventId: it.eventId, itemId, title: it.title, time: displayTimeLabel(it), offset: row ? row.getBoundingClientRect().top : Math.round(window.innerHeight/3)};
}
function restoreAnchor(opts){
  const o = opts || {};
  if(!state.anchor || state.view !== "timeline" || state.timelineEventId !== state.anchor.eventId) return false;
  const row = document.querySelector(`#view-timeline [data-tl-id="${CSS.escape(state.anchor.itemId)}"]`);
  if(!row) return false;
  const phase = row.closest("details");
  if(phase && !phase.open) phase.open = true;
  const delta = row.getBoundingClientRect().top - (o.center ? window.innerHeight/2 - row.offsetHeight/2 : state.anchor.offset);
  window.scrollBy(0, delta);
  if(o.focus) row.querySelector(".ops-run-card")?.focus({preventScroll:true});
  if(o.flash){ row.classList.remove("is-returned"); void row.offsetWidth; row.classList.add("is-returned"); }
  return true;
}
function returnChipHtml(){
  const a = state.anchor;
  if(!a) return "";
  if(state.view === "timeline" && state.timelineEventId === a.eventId) return "";
  return `<button type="button" class="return-chip" data-return-anchor>${ICONS.timeline}<span>Back to <b>${esc(a.time)}</b> ${esc(a.title)}</span></button>`;
}
function updateReturnChip(){
  document.querySelectorAll("[data-return-slot]").forEach(slot=>{
    const html = returnChipHtml();
    if(slot.innerHTML !== html) slot.innerHTML = html;
  });
}
function returnToAnchor(){
  const a = state.anchor;
  if(!a) return;
  closeDrawer(); closeSearch(); closeSeatingDirectory();
  state.view = "timeline"; state.timelineEventId = a.eventId;
  renderShell(); renderActiveView();
  requestAnimationFrame(()=>restoreAnchor({center:true, focus:true, flash:true}));
}

function notFoundDrawer(){
  return `<div class="drawer-close-row"><button class="icon-btn" data-drawer-close>${ICONS.close}</button></div><p data-layout="margin-top-20px-color-var-ink-faint">This item couldn't be found.</p>`;
}


function enterTeamApp(){
  renderShell();
  renderActiveView();
}



function wireGlobalEvents(){
  document.getElementById("search-close-btn").addEventListener("click", closeSearch);
  document.getElementById("search-overlay").addEventListener("click", (e)=>{ if(e.target.id === "search-overlay") closeSearch(); });
  document.getElementById("search-input").addEventListener("input", (e)=>{
    state.searchQuery = e.target.value;
    renderSearchResults(state.searchQuery);
  });
  document.getElementById("drawer-overlay").addEventListener("click", closeDrawer);
  
  const seatingOverlay = document.getElementById("seating-overlay");
  if(seatingOverlay){
    const seatingClose = document.getElementById("seating-close-btn");
    if(seatingClose) seatingClose.addEventListener("click", closeSeatingDirectory);
    seatingOverlay.addEventListener("click", (e)=>{ if(e.target.id === "seating-overlay") closeSeatingDirectory(); });
    const seatingInput = document.getElementById("seating-search-input");
    if(seatingInput) seatingInput.addEventListener("input", (e)=> renderSeatingMatch(e.target.value));
  }
  document.addEventListener("click", (e)=>{
    if(e.target.closest && e.target.closest("[data-return-anchor]")){ e.preventDefault(); returnToAnchor(); }
  });
  window.addEventListener("popstate", onOpsPopState);
  document.addEventListener("click", (e)=>{
    const trigger = e.target.closest && e.target.closest("[data-open-seating]");
    if(!trigger) return;
    e.stopPropagation();
    closeDrawer();
    closeSearch();
    openSeatingDirectory();
  });
  document.addEventListener("keydown", (e)=>{
    const isK = (e.key === "k" || e.key === "K");
    if((e.metaKey || e.ctrlKey) && isK){
      e.preventDefault();
      const searchOpen = document.getElementById("search-overlay").classList.contains("open");
      if(searchOpen) closeSearch(); else openSearch();
    }
    if(e.key === "Escape"){
      closeSearch();
      closeDrawer();
      closeSeatingDirectory();
    }
  });
}


/* ==========================================================================
   OPS V3 — "Glance, explore, detail" (2026-12-17)
   --------------------------------------------------------------------------
   V3 keeps every V2 tool but changes what the first screen asks of a person.
   The landing view answers five questions and nothing else:
     what is happening, what is next, how long is left, who is leading it,
     and whether anything needs you.
   Everything else is one tap away in a sheet (attention, my tasks, the demo
   clock) or two taps away in the existing views (run of show, contacts,
   responsibilities, drawers). Desktop keeps two columns but shows the same
   hierarchy. State that a visitor changes (acknowledged, resolved, done) is
   kept in this browser only, under ops_demo_v3_* keys.
   ========================================================================== */
const V3_KEYS = { ATTN: "ops_demo_v3_attention_state", ME: "ops_demo_v3_me", CUE_DONE: "ops_demo_v3_cue_done" };
function v3Load(k){ try{ return JSON.parse(localStorage.getItem(k) || "{}") || {}; }catch(e){ return {}; } }
function v3Save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function v3Reduced(){ return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
function v3Wide(){ return !!(window.matchMedia && window.matchMedia("(min-width: 1024px)").matches); }
function firstName(n){ return String(n || "").split(" ")[0]; }
function personName(id){ const p = person(id); return p ? p.name : ""; }
function minutesLabel(m){
  if(m < 60) return `${m} min`;
  const h = Math.floor(m/60), r = m % 60;
  return r ? `${h} hr ${r} min` : `${h} hr`;
}

/* ---------- Attention: one model, three meanings ----------
   Acknowledge = "I'm handling it": the item stays visible with who and when.
   Resolve     = "It's fixed": the item moves to Resolved with the time.
   Review      = open the details (vendor, task or the item's own sheet). */
const V3_LEVELS = {
  urgent: {label:"Urgent", glyph:"◆", order:0},
  delay:  {label:"Running late", glyph:"▲", order:1},
  fix:    {label:"To fix", glyph:"●", order:2},
  waiting:{label:"Waiting", glyph:"○", order:3}
};
function v3Attention(){
  const st = v3Load(V3_KEYS.ATTN);
  const t = now().getTime();
  const todayIds = new Set(todaysEvents().map(e=>e.id));
  const items = [];
  const localOf = k=>st[k] || null;
  (data.incidents || []).forEach(inc=>{
    if(!todayIds.has(inc.eventId)) return;
    const appears = new Date(inc.appearsAt).getTime();
    if(t < appears) return;
    const k = "inc:" + inc.id, local = localOf(k);
    const scripted = t >= new Date(inc.resolvedAt).getTime();
    const resolvedHere = local && local.state === "resolved";
    items.push({key:k, level:inc.level, title:inc.title, detail:inc.detail, ownerId:inc.ownerId, vendorId:inc.vendorId,
      since:inc.appearsAt, resolved:scripted || resolvedHere,
      resolvedAt: scripted && !resolvedHere ? inc.resolvedAt : (resolvedHere ? local.at : null),
      resolution: scripted && !resolvedHere ? inc.resolution : "Marked resolved on this device.",
      ackAt: local && local.state === "ack" ? local.at : null, open: inc.vendorId ? `vendor:${inc.vendorId}` : ""});
  });
  vendorsActiveToday().filter(v=>vendorReadiness(v) === "flagged").forEach(v=>{
    const k = "vendor:" + v.id, local = localOf(k), at = vendorArrivalAt(v), liaison = vendorLiaisonOf(v.id);
    items.push({key:k, level:"delay", title:`${v.name} hasn’t checked in`, detail:`Expected at ${fmtTime(at)}, now ${lateLabel(at)}.${v.contactName ? ` Their contact is ${v.contactName}.` : ""}`,
      ownerId: liaison ? liaison.assigneeId : null, vendorId:v.id, since:at,
      resolved: !!(local && local.state === "resolved"), resolvedAt: local && local.state === "resolved" ? local.at : null,
      resolution:"Marked resolved on this device.", ackAt: local && local.state === "ack" ? local.at : null, open:`vendor:${v.id}`});
  });
  dayOfIssues().forEach(task=>{
    const k = "task:" + task.id, local = localOf(k);
    items.push({key:k, level: severityOf(task) === "red" ? "urgent" : "fix", title:task.title, detail:`${taskWhyLabel(task)}. ${task.detail || ""}`.trim(),
      ownerId:task.ownerId, since:null, resolved: !!(local && local.state === "resolved"), resolvedAt: local && local.state === "resolved" ? local.at : null,
      resolution:"Marked resolved on this device.", ackAt: local && local.state === "ack" ? local.at : null, open:`task:${task.id}`});
  });
  const open = items.filter(i=>!i.resolved).sort((a,b)=>V3_LEVELS[a.level].order - V3_LEVELS[b.level].order);
  const resolved = items.filter(i=>i.resolved).sort((a,b)=>String(b.resolvedAt).localeCompare(String(a.resolvedAt)));
  const waiting = assignmentsToday().filter(a=>!isAcknowledged(a) && !a.completedAt && !(st["asn:" + a.id]));
  return {open, resolved, waiting, needs: open.filter(i=>i.level !== "waiting")};
}
function v3SetAttention(key, stateName){
  const st = v3Load(V3_KEYS.ATTN);
  if(stateName) st[key] = {state:stateName, at:now().toISOString()}; else delete st[key];
  v3Save(V3_KEYS.ATTN, st);
}

/* ---------- Building blocks ---------- */
function v3Face(name, cls){
  if(!name) return `<span class="face is-empty ${cls||''}" aria-hidden="true">?</span>`;
  const ini = name.split(/[\s,&]+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
  return `<span class="face ${cls||''}" data-hue="${ownerHue(name)}" aria-hidden="true">${esc(ini)}</span>`;
}
function v3Lead(owner, label){
  const role = owner.kind === "lead" ? (owner.note || "Event lead") : "";
  return `<span class="v3-lead"><span class="v3-lead-label">${esc(label || "Lead")}</span>${v3Face(owner.kind === "missing" || owner.kind === "none" ? "" : owner.text)}<span class="v3-lead-name">${esc(owner.text)}</span>${role ? `<span class="v3-lead-role">${esc(role)}</span>` : ""}</span>`;
}
function v3Ring(minsLeft, frac, tone){
  const r = 26, c = 2*Math.PI*r;
  return `<span class="v3-ring tone-${tone}" aria-hidden="true"><svg viewBox="0 0 64 64"><circle class="ring-bg" cx="32" cy="32" r="${r}"/><circle class="ring-fg" cx="32" cy="32" r="${r}" stroke-dasharray="${c.toFixed(2)}" data-p="${(c*(1-frac)).toFixed(2)}"/></svg></span>`;
}
function v3StatusHtml(att){
  const n = att.needs.length, w = att.waiting.length + att.open.filter(i=>i.level === "waiting").length;
  const waitLine = w ? `${w} waiting for confirmation` : "";
  if(!n){
    return `<button type="button" class="v3-status is-clear" data-v3-attention aria-haspopup="dialog">
        <span class="v3-status-icon" aria-hidden="true"><svg viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg></span>
        <span class="v3-status-copy"><span class="v3-status-title">Everything is on track</span><span class="v3-status-sub">${esc(waitLine || (att.resolved.length ? `${att.resolved.length} resolved earlier today` : "Nothing needs you right now"))}</span></span>
        <span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span>
      </button>`;
  }
  const top = att.needs[0];
  const who = top.ackAt ? "Being handled" : (top.ownerId ? `${firstName(personName(top.ownerId))} is on it` : "Needs someone");
  return `<button type="button" class="v3-status is-${top.level}" data-v3-attention aria-haspopup="dialog">
      <span class="v3-status-icon" aria-hidden="true">${V3_LEVELS[top.level].glyph}</span>
      <span class="v3-status-copy"><span class="v3-status-title">${n === 1 ? esc(top.title) : `${n} items need attention`}</span>
      <span class="v3-status-sub">${n === 1 ? esc(who) : esc(att.needs.slice(0,2).map(i=>i.title).join(" · "))}</span></span>
      <span class="v3-status-cta">${n === 1 ? "Details" : "Review"}<span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span></span>
    </button>`;
}
function v3ToolsHtml(e){
  const ctx = !e ? null
    : e.id === "event_reception" ? `<button type="button" class="v3-tool" data-open-seating="true">${ICONS.users}<span>Seating</span></button>`
    : e.id === "event_wedding" ? `<button type="button" class="v3-tool" data-open-drawer="photoGroups:">${ICONS.camera}<span>Photo groups</span></button>`
    : `<button type="button" class="v3-tool" data-open-drawer="venue:${e.venueId}">${ICONS.mapPin}<span>Venue</span></button>`;
  return `<nav class="v3-tools" aria-label="Tools">
      <button type="button" class="v3-tool" data-v3-schedule>${ICONS.timeline}<span>Schedule</span></button>
      ${ctx || `<button type="button" class="v3-tool" data-open-seating="true">${ICONS.users}<span>Seating</span></button>`}
      <button type="button" class="v3-tool" data-nav-to="directory">${ICONS.directory}<span>Contacts</span></button>
      <button type="button" class="v3-tool" data-v3-mytasks aria-haspopup="dialog">${ICONS.clipboard}<span>My tasks</span></button>
    </nav>
    <button type="button" class="v3-emergency" data-open-drawer="emergencyContacts:">${ICONS.siren}<span>Emergency contacts</span></button>`;
}
function v3NowHtml(liveItem, nextItem, currentEvent){
  const pal = (liveItem ? liveItem.eventId : currentEvent ? currentEvent.id : "");
  if(!liveItem){
    const upcomingToday = todaysEvents().find(e=>new Date(e.startTime) > now());
    const target = upcomingToday || nextMajorEvent();
    if(!target) return `<section class="v3-now is-quiet"><p class="v3-kicker">All done</p><h1 class="v3-title">The weekend is complete</h1><p class="v3-meta">Thank you for helping.</p></section>`;
    const lead = primaryAssignmentOf("event", target.id); const leadW = lead ? assigneeOf(lead) : null;
    return `<section class="v3-now is-waiting" data-event-palette="${target.id}" aria-labelledby="v3-now-title">
        <span class="now-art" aria-hidden="true">${opsArt(eventKey(target))}</span>
        <p class="v3-kicker"><span class="lamp" aria-hidden="true"></span>Next event</p>
        <h1 class="v3-title" id="v3-now-title"><button type="button" class="v3-title-btn" data-open-drawer="event:${target.id}">${esc(target.title)}</button></h1>
        <p class="v3-meta"><b>${esc(relativeDayWord(target.startTime))} ${esc(fmtTime(target.startTime))}</b> · ${esc(countdownLabel(target.startTime).replace(/^in /, "in "))} · ${esc(venueOf(target.venueId)?.name || "")}</p>
        ${leadW ? v3Lead({text:leadW.name, kind:"lead", note:`${target.title} lead`}) : ""}
      </section>`;
  }
  const tracks = currentEvent && currentEvent.id === VIDHI_EVENT_ID ? vidhiComputeTracks(itemsForEvent(currentEvent.id)) : null;
  if(tracks && tracks.isDual) return v3VidhiHtml(currentEvent, tracks);
  const endMs = endTimeOf(liveItem), startMs = new Date(liveItem.time).getTime();
  const left = Math.max(0, Math.round((endMs - now().getTime())/60000));
  const frac = Math.max(0, Math.min(1, (endMs - now().getTime()) / Math.max(1, endMs - startMs)));
  const tone = left <= 3 ? "late" : left <= 10 ? "soon" : "calm";
  return `<section class="v3-now tone-${tone}" data-event-palette="${pal}" aria-labelledby="v3-now-title">
      <span class="now-art" aria-hidden="true">${opsArt(eventKey(currentEvent))}</span>
      <p class="v3-kicker"><span class="lamp is-live" aria-hidden="true"></span>Live now · ${esc(currentEvent ? currentEvent.title : "")}</p>
      <h1 class="v3-title" id="v3-now-title"><button type="button" class="v3-title-btn" data-open-drawer="timelineItem:${liveItem.id}">${esc(liveItem.title)}</button></h1>
      <div class="v3-now-row">
        <p class="v3-left"><span class="v3-left-num">${esc(minutesLabel(left))}</span> left<span class="v3-left-sub">${esc(fmtTime(startMs))} – ${esc(fmtTime(endMs))}</span></p>
        ${v3Ring(left, frac, tone)}
      </div>
      ${v3Lead(ownerLabelFor(liveItem))}
    </section>
    ${nextItem ? v3NextHtml(nextItem) : ""}`;
}
function v3VidhiHtml(e, tracks){
  const side = (label, st)=>{
    const cur = st.current, nxt = st.next, o = cur ? ownerLabelFor(cur) : nxt ? ownerLabelFor(nxt) : null;
    const strip = x=>x ? x.title.replace(/^(Jay|Anika)’s Side — /, "") : "";
    return `<div class="v3-side">
        <p class="v3-side-label">${esc(label)}</p>
        ${cur ? `<button type="button" class="v3-side-now" data-open-drawer="timelineItem:${cur.id}">${esc(strip(cur))}</button>` : `<p class="v3-side-now is-idle">Between rituals</p>`}
        ${nxt ? `<p class="v3-side-next">Next: ${esc(strip(nxt))} · ${esc(fmtTime(nxt.time))}</p>` : ""}
        ${o ? `<p class="v3-side-who">${v3Face(o.text, "is-small")}<span>${esc(o.text)}</span></p>` : ""}
      </div>`;
  };
  return `<section class="v3-now is-dual" data-event-palette="${e.id}" aria-labelledby="v3-now-title">
      <span class="now-art" aria-hidden="true">${opsArt(eventKey(e))}</span>
      <p class="v3-kicker"><span class="lamp is-live" aria-hidden="true"></span>Live now · ${esc(e.title)}</p>
      <h1 class="v3-title" id="v3-now-title">Both sides at once</h1>
      <div class="v3-sides">${side("Jay’s side", tracks.alex)}${side("Anika’s side", tracks.jordan)}</div>
      <p class="v3-merge">Together again at <b>${esc(tracks.merge.title)}</b> · ${esc(fmtTime(tracks.merge.time))}</p>
    </section>`;
}
function relativeDayWord(iso){
  const d = new Date(iso), t = now();
  if(isSameDay(d, t)) return "Today";
  const tm = new Date(t); tm.setDate(tm.getDate()+1);
  if(isSameDay(d, tm)) return "Tomorrow";
  return fmtDate(d, {weekday:'short', month:'short', day:'numeric'});
}
function v3NextHtml(item){
  const o = ownerLabelFor(item);
  return `<button type="button" class="v3-next" data-open-drawer="timelineItem:${item.id}" data-event-palette="${item.eventId}">
      <span class="v3-next-label">Up next</span>
      <span class="v3-next-main"><span class="v3-next-title">${esc(item.title)}</span><span class="v3-next-when"><b>${esc(displayTimeLabel(item))}</b> · ${esc(countdownLabel(item.time))}</span></span>
      <span class="v3-next-who">${v3Face(o.text)}<span>${esc(firstName(o.text))}</span></span>
    </button>`;
}
function v3RowHtml(item){
  const o = ownerLabelFor(item), eff = effectiveStatus(item);
  return `<li><button type="button" class="v3-row is-${eff}" data-open-drawer="timelineItem:${item.id}">
      <span class="v3-row-time">${esc(displayTimeLabel(item))}</span>
      <span class="v3-row-title">${esc(item.title)}</span>
      <span class="v3-row-who">${v3Face(o.text, "is-small")}<span>${esc(firstName(o.text))}</span></span>
    </button></li>`;
}
function v3CueDone(){ return v3Load(V3_KEYS.CUE_DONE); }
function v3CueRowHtml(r){
  const done = !!v3CueDone()[r.id];
  return `<li class="v3-cue ${done?'is-done':''}"><span class="v3-row-time">${esc(fmtTime(r.time))}</span>
      <span class="v3-cue-main"><span class="v3-row-title">${esc(r.title)}</span><span class="v3-cue-detail">${esc(r.detail)}</span></span>
      <span class="v3-row-who">${v3Face(r.owner.split(/\s*&\s*/)[0], "is-small")}<span>${esc(r.owner.split(/\s*&\s*/).map(firstName).join(" & "))}</span></span></li>`;
}

/* ---------- The landing view ---------- */
function renderDayOfHome(el){
  const liveItem = currentLiveItem();
  const nextItem = nextUpcomingItem();
  const liveEvent = liveItem ? null : currentLiveEvent();
  const currentEvent = liveItem ? ev(liveItem.eventId) : (liveEvent || todaysEvents()[0] || null);
  const t = now().getTime();
  const todayIds = new Set(todaysEvents().map(e=>e.id));
  const todays = allItemsSorted().filter(it=>todayIds.has(it.eventId));
  const later = todays.filter(it=>new Date(it.time).getTime() > t && it !== nextItem && effectiveStatus(it) !== "complete");
  const done = todays.filter(it=>effectiveStatus(it) === "complete").reverse();
  const cues = DAY_OF_RESPONSIBILITIES.filter(r=>{ const rt = new Date(r.time).getTime(); return rt >= t - 5*60000 && rt <= t + 120*60000; }).sort((a,b)=>new Date(a.time)-new Date(b.time));
  const att = v3Attention();
  const wide = v3Wide();
  const rem = state.v3Open || {};
  const isOpen = (k, dflt)=> rem[k] !== undefined ? rem[k] : dflt;
  el.innerHTML = `
    <div class="v3-home">
      <div class="v3-glance">
        ${v3NowHtml(liveItem, nextItem, currentEvent)}
        ${v3StatusHtml(att)}
        ${v3ToolsHtml(currentEvent)}
      </div>
      <div class="v3-explore">
        ${wide ? dayTrackHtml(true) : ""}
        <details class="v3-more" data-v3-sec="later" ${isOpen("later", wide) ? "open" : ""}>
          <summary><span class="v3-more-title">Later today</span><span class="v3-more-count">${later.length}</span><span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span></summary>
          ${later.length ? `<ol class="v3-list">${later.slice(0, 8).map(v3RowHtml).join("")}</ol>${later.length > 8 ? `<button type="button" class="v3-link" data-v3-schedule>See all ${later.length} in the schedule</button>` : ""}` : `<p class="v3-empty">Nothing else today.</p>`}
        </details>
        <details class="v3-more" data-v3-sec="cues" ${isOpen("cues", wide) ? "open" : ""}>
          <summary><span class="v3-more-title">Upcoming responsibilities</span><span class="v3-more-count">${cues.length}</span><span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span></summary>
          ${cues.length ? `<ol class="v3-list">${cues.map(v3CueRowHtml).join("")}</ol>` : `<p class="v3-empty">Nothing in the next two hours.</p>`}
          <button type="button" class="v3-link" data-nav-to="tasks">All responsibilities</button>
        </details>
        <details class="v3-more is-done" data-v3-sec="done" ${isOpen("done", false) ? "open" : ""}>
          <summary><span class="v3-more-title">Done today</span><span class="v3-more-count">${done.length}</span><span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span></summary>
          ${done.length ? `<ol class="v3-list">${done.map(v3RowHtml).join("")}</ol>` : `<p class="v3-empty">Nothing finished yet.</p>`}
        </details>
      </div>
    </div>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  v3WireHome(el);
}
function renderPlanningHomeV3(el){
  const start = weddingWeekBounds().start;
  const days = daysUntil(start);
  const first = [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime))[0];
  const open = sortTasks(openTasks()).sort((a,b)=>String(a.dueDate||"9999").localeCompare(String(b.dueDate||"9999")));
  const thisWeek = open.filter(t=>t.dueDate && new Date(t.dueDate+"T23:59:59").getTime() - now().getTime() <= 7*86400000);
  const overdue = open.filter(isOverdue);
  const row = t=>{ const who = ownerName(t.ownerId); const due = t.dueDate ? new Date(t.dueDate+"T12:00:00") : null;
    const dueLabel = !due ? "No date" : isOverdue(t) ? `Overdue since ${fmtDate(due,{month:'short',day:'numeric'})}` : isSameDay(due, now()) ? "Due today" : `Due ${fmtDate(due,{weekday:'short',month:'short',day:'numeric'})}`;
    return `<li class="v3-task ${isOverdue(t)?'is-late':''}"><button type="button" class="v3-check" data-v3-task-done="${t.id}" aria-pressed="false" aria-label="Mark done: ${esc(t.title)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg></button>
      <span class="v3-task-copy"><span class="v3-task-time">${esc(dueLabel)}</span><span class="v3-task-title">${esc(t.title)}</span><span class="v3-task-detail">${who ? `${esc(who)} · ` : ""}${esc(t.detail || "")}</span></span></li>`; };
  el.innerHTML = `<div class="v3-home">
      <div class="v3-glance">
        <section class="v3-now is-waiting" data-event-palette="${first ? first.id : ""}" aria-labelledby="v3-now-title">
          <span class="now-art" aria-hidden="true">${opsArt(eventKey(first))}</span>
          <p class="v3-kicker"><span class="lamp" aria-hidden="true"></span>Countdown</p>
          <h1 class="v3-title" id="v3-now-title">${days} day${days===1?"":"s"} to go</h1>
          <p class="v3-meta">The weekend starts with <b>${esc(first ? first.title : "")}</b> on ${esc(fmtDate(start+"T12:00:00",{weekday:'long', month:'long', day:'numeric'}))}.</p>
        </section>
        <div class="v3-status ${overdue.length ? "is-delay" : thisWeek.length ? "is-fix" : "is-clear"}" role="status">
          <span class="v3-status-icon" aria-hidden="true">${thisWeek.length || overdue.length ? "●" : '<svg viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg>'}</span>
          <span class="v3-status-copy"><span class="v3-status-title">${thisWeek.length ? `${thisWeek.length} thing${thisWeek.length===1?"":"s"} to finish this week` : "Planning is on track"}</span><span class="v3-status-sub">${open.length} open in total${overdue.length ? ` · ${overdue.length} overdue` : ""}</span></span>
        </div>
        ${v3ToolsHtml(null)}
      </div>
      <div class="v3-explore">
        <details class="v3-more" data-v3-sec="week" open><summary><span class="v3-more-title">This week</span><span class="v3-more-count">${thisWeek.length}</span><span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span></summary>
          ${thisWeek.length ? `<ul class="v3-tasks is-inline">${thisWeek.map(row).join("")}</ul>` : `<p class="v3-empty">Nothing due this week.</p>`}</details>
        <details class="v3-more" data-v3-sec="later-tasks"><summary><span class="v3-more-title">Later</span><span class="v3-more-count">${open.length - thisWeek.length}</span><span class="v3-chev" aria-hidden="true">${ICONS.chevron}</span></summary>
          ${open.length - thisWeek.length ? `<ul class="v3-tasks is-inline">${open.filter(t=>!thisWeek.includes(t)).map(row).join("")}</ul>` : `<p class="v3-empty">Nothing else.</p>`}</details>
      </div>
    </div>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  el.querySelectorAll("[data-v3-task-done]").forEach(b=>b.addEventListener("click", ()=>{
    const li = b.closest("li"); li.classList.add("is-done"); b.setAttribute("aria-pressed","true");
    setAuthoredTaskStatus(b.getAttribute("data-v3-task-done"), "done");
    const s = document.getElementById("ops-live-status"); if(s) s.textContent = "Marked done.";
    setTimeout(()=>{ const y = window.scrollY; renderPlanningHomeV3(el); window.scrollTo(0,y); }, v3Reduced() ? 0 : 700);
  }));
  v3WireHome(el);
}
function v3WireHome(el){
  el.querySelectorAll("[data-v3-schedule]").forEach(b=>b.addEventListener("click", ()=>jumpToNow()));
  el.querySelectorAll("[data-nav-to]").forEach(b=>b.addEventListener("click", ()=>{
    state.view = b.getAttribute("data-nav-to"); state.taskScopeId = null; state.taskScopeReturnsToHub = false;
    renderShell(); renderActiveView(); window.scrollTo(0,0);
  }));
  el.querySelectorAll("[data-v3-attention]").forEach(b=>b.addEventListener("click", ()=>v3OpenAttention(b)));
  el.querySelectorAll("[data-v3-mytasks]").forEach(b=>b.addEventListener("click", ()=>v3OpenMyTasks(b)));
  el.querySelectorAll("details[data-v3-sec]").forEach(d=>d.addEventListener("toggle", ()=>{ state.v3Open = state.v3Open || {}; state.v3Open[d.getAttribute("data-v3-sec")] = d.open; }));
  wireDrawerTriggers(el);
  applyMeters(el); applyFaces(el);
}
function v3RefreshHome(){
  const el = document.getElementById("view-mission");
  refreshShellCounts();
  if(state.view === "attention"){ const y = window.scrollY; renderAttention(); window.scrollTo(0, y); return; }
  if(state.view === "mine"){ const y = window.scrollY; renderMine(); window.scrollTo(0, y); return; }
  if(state.view !== "mission" || !el) return;
  const y = window.scrollY;
  renderMissionControl();
  window.scrollTo(0, y);
}

/* ---------- Sheets ----------
   One <dialog> for every sheet: native modality, Escape to close, focus
   returns to the button that opened it. Bottom sheet on phones, side panel
   on wide screens. */
let v3SheetOpenerKey = null;
let v3SheetOpener = null;
function v3Sheet(){
  let d = document.getElementById("v3-sheet");
  if(d) return d;
  d = document.createElement("dialog");
  d.id = "v3-sheet"; d.className = "v3-sheet";
  d.setAttribute("aria-labelledby", "v3-sheet-title");
  document.body.appendChild(d);
  d.addEventListener("click", e=>{ if(e.target === d) v3CloseSheet(); });
  d.addEventListener("cancel", e=>{ e.preventDefault(); v3CloseSheet(); });
  return d;
}
function v3OpenSheet(opener, title, sub, bodyHtml, wire){
  const d = v3Sheet();
  v3SheetOpener = opener || document.activeElement;
  v3SheetOpenerKey = v3SheetOpener && v3SheetOpener.getAttributeNames ? (v3SheetOpener.getAttributeNames().find(n=>n.startsWith("data-v3-")) || null) : null;
  d.innerHTML = `<div class="v3-sheet-inner">
      <div class="v3-sheet-grip" aria-hidden="true"></div>
      <header class="v3-sheet-head"><div><h2 id="v3-sheet-title">${esc(title)}</h2>${sub ? `<p class="v3-sheet-sub">${sub}</p>` : ""}</div>
      <button type="button" class="v3-sheet-close" data-v3-close aria-label="Close">×</button></header>
      <div class="v3-sheet-body">${bodyHtml}</div></div>`;
  d.querySelector("[data-v3-close]").addEventListener("click", v3CloseSheet);
  if(!d.open){ d.showModal(); document.documentElement.classList.add("v3-sheet-open"); }
  d.classList.remove("is-closing");
  if(wire) wire(d);
  applyFaces(d);
  return d;
}
function v3CloseSheet(){
  const d = document.getElementById("v3-sheet");
  if(!d || !d.open) return;
  const done = ()=>{ d.close(); d.classList.remove("is-closing"); document.documentElement.classList.remove("v3-sheet-open");
    /* The home may have redrawn while the sheet was open (after Acknowledge,
       for example); then focus goes to the redrawn control of the same kind. */
    let back = v3SheetOpener && document.contains(v3SheetOpener) ? v3SheetOpener : null;
    if(!back && v3SheetOpenerKey) back = [...document.querySelectorAll(`[${v3SheetOpenerKey}]`)].find(el=>el.offsetParent !== null) || null;
    (back || document.getElementById("v3-now-title") || document.querySelector(".view.active"))?.focus({preventScroll:true}); };
  if(v3Reduced()) return done();
  d.classList.add("is-closing"); setTimeout(done, 180);
}

/* Attention sheet */
function v3AttnItemHtml(i){
  const owner = i.ownerId ? personName(i.ownerId) : "";
  const lv = V3_LEVELS[i.level] || V3_LEVELS.fix;
  if(i.resolved) return `<li class="v3-attn is-resolved"><span class="v3-attn-glyph" aria-hidden="true">✓</span><div class="v3-attn-copy"><p class="v3-attn-title">${esc(i.title)}</p><p class="v3-attn-detail">${esc(i.resolution || "")} <span class="v3-attn-when">${esc(fmtTime(i.resolvedAt))}</span></p></div>
      ${/device/.test(i.resolution) ? `<button type="button" class="v3-btn is-quiet" data-v3-reopen="${esc(i.key)}">Undo</button>` : ""}</li>`;
  return `<li class="v3-attn lv-${i.level}" data-attn="${esc(i.key)}">
      <span class="v3-attn-glyph" aria-hidden="true">${lv.glyph}</span>
      <div class="v3-attn-copy">
        <p class="v3-attn-kind">${esc(lv.label)}${i.since ? ` · since ${esc(fmtTime(i.since))}` : ""}</p>
        <p class="v3-attn-title">${esc(i.title)}</p>
        <p class="v3-attn-detail">${esc(i.detail)}</p>
        <p class="v3-attn-owner">${owner ? `${v3Face(owner, "is-small")}<span><b>${esc(owner)}</b> ${i.ackAt ? `is handling it · acknowledged ${esc(fmtTime(i.ackAt))}` : "is responsible"}</span>` : `<span>No one assigned yet</span>`}</p>
        <div class="v3-attn-actions">
          ${i.ackAt ? `<button type="button" class="v3-btn is-quiet" data-v3-unack="${esc(i.key)}">Undo acknowledge</button>` : `<button type="button" class="v3-btn" data-v3-ack="${esc(i.key)}">Acknowledge</button>`}
          <button type="button" class="v3-btn is-primary" data-v3-resolve="${esc(i.key)}">Resolve</button>
          ${i.open ? `<button type="button" class="v3-btn is-link" data-v3-review="${esc(i.open)}">Review</button>` : ""}
        </div>
      </div></li>`;
}
function v3WaitingHtml(a){
  const w = assigneeOf(a);
  return `<li class="v3-attn lv-waiting"><span class="v3-attn-glyph" aria-hidden="true">○</span><div class="v3-attn-copy">
      <p class="v3-attn-title">${esc(w ? w.name : "Someone")} hasn’t confirmed</p>
      <p class="v3-attn-detail">${esc(entityLabel(a.targetType, a.targetId))}</p>
      <div class="v3-attn-actions"><button type="button" class="v3-btn" data-v3-confirm="${esc(a.id)}">Mark confirmed</button></div></div></li>`;
}
function v3AttentionBody(){
  const att = v3Attention();
  const waitingIncidents = att.open.filter(i=>i.level === "waiting");
  return `${att.needs.length ? `<ul class="v3-attn-list">${att.needs.map(v3AttnItemHtml).join("")}</ul>`
        : `<p class="v3-clear"><span class="v3-status-icon" aria-hidden="true"><svg viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg></span>Everything is on track.</p>`}
      ${waitingIncidents.length || att.waiting.length ? `<h3 class="v3-sheet-h">Waiting for confirmation</h3><ul class="v3-attn-list">${waitingIncidents.map(v3AttnItemHtml).join("")}${att.waiting.map(v3WaitingHtml).join("")}</ul>` : ""}
      ${att.resolved.length ? `<details class="v3-resolved"><summary>Resolved today (${att.resolved.length})</summary><ul class="v3-attn-list">${att.resolved.map(v3AttnItemHtml).join("")}</ul></details>` : ""}
      <p class="v3-legend"><b>Acknowledge</b> tells everyone it’s being handled. <b>Resolve</b> means it’s fixed. Changes stay on this device.</p>`;
}
function v3OpenAttention(opener){
  const render = d=>{
    d.querySelector(".v3-sheet-body").innerHTML = v3AttentionBody();
    wire(d); applyFaces(d);
  };
  const act = (d, li, fn, key)=>{
    /* After a change the list redraws; focus goes to the same item's new
       control (Undo, Reopen) or, if the item left the list, to the sheet's
       first control, so keyboard and screen-reader users never land on the page body. */
    const go = ()=>{ fn(); render(d); v3RefreshHome(); const s = document.getElementById("ops-live-status"); if(s) s.textContent = "Updated.";
      const k = key ? CSS.escape(key) : null;
      const target = (k && d.querySelector(`[data-v3-unack="${k}"],[data-v3-ack="${k}"],[data-v3-reopen="${k}"],[data-v3-resolve="${k}"]`)) || d.querySelector(".v3-sheet-body button, .v3-sheet-body summary") || d.querySelector("[data-v3-close]");
      target?.focus({preventScroll:false}); };
    if(li && !v3Reduced()){ li.classList.add("is-leaving"); setTimeout(go, 260); } else go();
  };
  const wire = d=>{
    d.querySelectorAll("[data-v3-ack]").forEach(b=>b.addEventListener("click", ()=>act(d, null, ()=>v3SetAttention(b.getAttribute("data-v3-ack"), "ack"), b.getAttribute("data-v3-ack"))));
    d.querySelectorAll("[data-v3-unack]").forEach(b=>b.addEventListener("click", ()=>act(d, null, ()=>v3SetAttention(b.getAttribute("data-v3-unack"), null), b.getAttribute("data-v3-unack"))));
    d.querySelectorAll("[data-v3-resolve]").forEach(b=>b.addEventListener("click", ()=>act(d, b.closest("li"), ()=>v3SetAttention(b.getAttribute("data-v3-resolve"), "resolved"), b.getAttribute("data-v3-resolve"))));
    d.querySelectorAll("[data-v3-reopen]").forEach(b=>b.addEventListener("click", ()=>act(d, null, ()=>v3SetAttention(b.getAttribute("data-v3-reopen"), null), b.getAttribute("data-v3-reopen"))));
    d.querySelectorAll("[data-v3-confirm]").forEach(b=>b.addEventListener("click", ()=>act(d, b.closest("li"), ()=>{ const st = v3Load(V3_KEYS.ATTN); st["asn:" + b.getAttribute("data-v3-confirm")] = {state:"ack", at:now().toISOString()}; v3Save(V3_KEYS.ATTN, st); })));
    d.querySelectorAll("[data-v3-review]").forEach(b=>b.addEventListener("click", ()=>{ const raw = b.getAttribute("data-v3-review"); const cut = raw.indexOf(":"); v3CloseSheet(); setTimeout(()=>openDrawer(raw.slice(0,cut), raw.slice(cut+1)), v3Reduced() ? 0 : 200); }));
  };
  v3OpenSheet(opener, "Needs attention", esc(fmtDate(now(), {weekday:'long', month:'short', day:'numeric'})) + " · " + esc(fmtTime(now())), v3AttentionBody(), wire);
}

/* My tasks sheet */
function v3MyTasksBody(meId){
  const me = person(meId);
  if(!me){
    const helpers = data.people.filter(p=>p.notes).sort((a,b)=>a.name.localeCompare(b.name));
    return `<p class="v3-sheet-lead">Who are you? We’ll remember on this device.</p>
      <ul class="v3-people">${helpers.map(p=>`<li><button type="button" class="v3-person" data-v3-me="${p.id}">${v3Face(p.name)}<span><b>${esc(p.name)}</b><small>${esc(p.notes)}</small></span></button></li>`).join("")}</ul>`;
  }
  const t = now().getTime();
  const items = timelineItemsForPersonToday(meId);
  const cues = dayOfResponsibilitiesForPerson(meId).filter(r=>isSameDay(new Date(r.time), now()));
  const doneCues = v3CueDone();
  const row = (id, time, title, detail, done, kind)=>`<li class="v3-task ${done?'is-done':''}">
      <button type="button" class="v3-check" data-v3-done="${kind}:${id}" aria-pressed="${done}" aria-label="${done ? "Mark not done" : "Mark done"}: ${esc(title)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg></button>
      <span class="v3-task-copy"><span class="v3-task-time">${esc(time)}</span><span class="v3-task-title">${esc(title)}</span>${detail ? `<span class="v3-task-detail">${esc(detail)}</span>` : ""}</span></li>`;
  const all = [
    ...cues.map(r=>({t:new Date(r.time).getTime(), html:row(r.id, fmtTime(r.time), r.title, r.detail, !!doneCues[r.id], "cue")})),
    ...items.map(i=>({t:new Date(i.time).getTime(), html:row(i.id, displayTimeLabel(i), i.title, i.notes, !!i.completedAt, "item")}))
  ].sort((a,b)=>a.t-b.t);
  const list = all.filter(x=>x.t >= t - 30*60000), earlier = all.filter(x=>x.t < t - 30*60000);
  return `<p class="v3-sheet-lead">${v3Face(me.name)}<span><b>${esc(me.name)}</b> · ${esc(me.notes || me.role || "")}</span></p>
    ${list.length ? `<ul class="v3-tasks">${list.map(x=>x.html).join("")}</ul>` : `<p class="v3-empty">Nothing else for you today. Enjoy the celebration.</p>`}
    ${earlier.length ? `<details class="v3-resolved"><summary>Earlier today (${earlier.length})</summary><ul class="v3-tasks">${earlier.map(x=>x.html).join("")}</ul></details>` : ""}
    <button type="button" class="v3-link" data-v3-switch>Not ${esc(firstName(me.name))}? Choose someone else</button>`;
}
function v3OpenMyTasks(opener){
  const wire = d=>{
    d.querySelectorAll("[data-v3-me]").forEach(b=>b.addEventListener("click", ()=>{ v3Save(V3_KEYS.ME, {id:b.getAttribute("data-v3-me")}); refresh(d); (d.querySelector(".v3-sheet-body .v3-check, .v3-sheet-body summary, .v3-sheet-body .v3-link") || d.querySelector("[data-v3-close]"))?.focus(); }));
    d.querySelectorAll("[data-v3-switch]").forEach(b=>b.addEventListener("click", ()=>{ v3Save(V3_KEYS.ME, {}); refresh(d); d.querySelector(".v3-sheet-body [data-v3-me]")?.focus(); }));
    d.querySelectorAll("[data-v3-done]").forEach(b=>b.addEventListener("click", ()=>{
      const [kind, id] = b.getAttribute("data-v3-done").split(":");
      const li = b.closest("li"); const willBeDone = !li.classList.contains("is-done");
      if(kind === "cue"){ const s = v3CueDone(); if(willBeDone) s[id] = now().toISOString(); else delete s[id]; v3Save(V3_KEYS.CUE_DONE, s); }
      else { if(willBeDone) markItemComplete(id); else reopenItem(id); }
      li.classList.toggle("is-done", willBeDone); b.setAttribute("aria-pressed", String(willBeDone));
      b.setAttribute("aria-label", `${willBeDone ? "Mark not done" : "Mark done"}: ${li.querySelector(".v3-task-title").textContent}`);
      const s = document.getElementById("ops-live-status"); if(s) s.textContent = willBeDone ? "Marked done." : "Marked not done.";
      v3RefreshHome();
    }));
  };
  const refresh = d=>{ d.querySelector(".v3-sheet-body").innerHTML = v3MyTasksBody((v3Load(V3_KEYS.ME)||{}).id); wire(d); applyFaces(d); };
  v3OpenSheet(opener, "My tasks", "Today", v3MyTasksBody((v3Load(V3_KEYS.ME)||{}).id), wire);
}

/* Demo clock sheet: the header clock is the control. */
function v3DemoBody(){
  const cur = state.simDate ? localDateTimeValue(now()) : "";
  const groups = [];
  OPS_DEMO_MOMENTS.forEach(m=>{ let g = groups.find(x=>x.name === m.group); if(!g){ g = {name:m.group, items:[]}; groups.push(g); } g.items.push(m); });
  return `<p class="v3-sheet-lead">Preview the app at any moment of the weekend. Guest has the same moments.</p>
    <div class="v3-moments">${groups.map(g=>`<div class="v3-moment-day"><p class="v3-moment-group">${esc({Thu:"Thursday",Fri:"Friday",Sat:"Saturday",Sun:"Sunday"}[g.name] || g.name)}</p>
      ${g.items.map(m=>`<button type="button" class="v3-moment ${m.value === cur ? "is-on" : ""}" data-demo-at="${m.value}" ${m.value === cur ? 'aria-current="true"' : ""}><span>${esc(m.label)}</span><small>${esc(fmtTime(m.value + ":00"))}</small></button>`).join("")}</div>`).join("")}</div>
    <div class="v3-custom"><label for="v3-demo-custom">Or choose a date and time</label>
      <div class="v3-custom-row"><input id="v3-demo-custom" type="datetime-local" value="${localDateTimeValue(now())}"><button type="button" class="v3-btn" data-v3-demo-apply>Go</button></div></div>
    <div class="v3-demo-foot"><button type="button" class="v3-btn is-quiet" data-v3-demo-live>Use the real time</button>${guestMomentLink()}</div>
    <p class="v3-legend">Fictional wedding for a portfolio demo. Changes stay in this browser.</p>`;
}
function v3SetDemo(value){
  if(value){ const d = new Date(value); if(Number.isNaN(d.getTime())) return; state.simDate = d.toISOString(); try{ localStorage.setItem(LS_KEYS.SIM_DATE, state.simDate); }catch(e){} }
  else { state.simDate = null; try{ localStorage.removeItem(LS_KEYS.SIM_DATE); }catch(e){} }
  state.view = "mission"; state.timelineEventId = null; state.missionEventId = null;
  v3CloseSheet();
  document.documentElement.classList.add("v3-moment-change");
  renderShell(); renderActiveView(); window.scrollTo(0,0);
  setTimeout(()=>document.documentElement.classList.remove("v3-moment-change"), 700);
  const s = document.getElementById("ops-live-status"); if(s) s.textContent = `Showing ${fmtDate(now(),{weekday:'long'})} ${fmtTime(now())}.`;
}
function v3OpenDemo(opener){
  v3OpenSheet(opener, "Demo clock", state.simDate ? `Showing ${esc(fmtDate(now(),{weekday:'short', month:'short', day:'numeric'}))} · ${esc(fmtTime(now()))}` : "Showing the real time", v3DemoBody(), d=>{
    d.querySelectorAll("[data-demo-at]").forEach(b=>b.addEventListener("click", ()=>v3SetDemo(b.getAttribute("data-demo-at"))));
    d.querySelector("[data-v3-demo-apply]")?.addEventListener("click", ()=>v3SetDemo(d.querySelector("#v3-demo-custom").value));
    d.querySelector("[data-v3-demo-live]")?.addEventListener("click", ()=>v3SetDemo(null));
    d.querySelector(".v3-moment.is-on")?.scrollIntoView({block:"nearest"});
  });
}



/* ==========================================================================
   OPS V4 — "Calm by default" (2026-12-17)
   --------------------------------------------------------------------------
   The people opening Ops are parents, cousins and friends with one job each,
   usually on a phone, usually mid-conversation. V3 still greeted them with a
   dashboard. V4 greets them with three plain answers, in this order:

     Now              what is happening (and what follows it)
     You              what you, personally, have to do
     Needs attention  one line: either "on track" or how many things are not

   Each answer opens its own page. Everything a coordinator needs (the full
   run of show, every responsibility, event workspaces, search, backups) is
   still here, one level down under More, and in the desktop sidebar.

   Navigation: Home · My tasks · Schedule · More (phones), a sidebar on wide
   screens. Routes: #/now, #/mine, #/attention, #/schedule[/<event>],
   #/contacts, #/responsibilities, #/manage, #/more. State a visitor changes
   stays in this browser (ops_demo_v3_* keys are kept so V3 visitors keep
   their marks).
   ========================================================================== */
const O4_NAV = [
  {id:"mission", label:"Home", icon:"home"},
  {id:"mine", label:"My tasks", icon:"mine"},
  {id:"timeline", label:"Schedule", icon:"schedule"},
  {id:"more", label:"More", icon:"more"}
];
const O4_ICONS = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></svg>',
  mine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m8.4 12.3 2.4 2.4 4.8-5.2"/></svg>',
  schedule:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5h13M7 12h13M7 19h13"/><circle cx="3.6" cy="5" r=".9" fill="currentColor"/><circle cx="3.6" cy="12" r=".9" fill="currentColor"/><circle cx="3.6" cy="19" r=".9" fill="currentColor"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="5.5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="18.5" cy="12" r="1.2" fill="currentColor"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.8-3.2 3-4.8 5.5-4.8s4.7 1.6 5.5 4.8"/><path d="M15.5 5.6a3 3 0 0 1 0 5.8M17.5 14.6c1.6.6 2.7 2 3.1 4.4"/></svg>',
  flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4.5h11l-2 4 2 4H5"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  check:'<svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5"/></svg>',
  dot:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="4"/></svg>'
};
function o4Wide(){ return !!(window.matchMedia && window.matchMedia("(min-width: 1024px)").matches); }
function o4Me(){ const id = (v3Load(V3_KEYS.ME) || {}).id; return id ? person(id) : null; }
function o4DemoText(){ return state.simDate ? `${fmtDate(now(),{weekday:'short'})} ${fmtTime(now())}` : "Real time"; }
function o4Status(msg){ const s = document.getElementById("ops-live-status"); if(s){ s.textContent = ""; setTimeout(()=>{ s.textContent = msg; }, 40); } }
function o4Go(view){
  state.view = view;
  if(view === "timeline") state.timelineEventId = null;
  if(view === "tasks"){ state.taskScopeId = null; state.taskScopeReturnsToHub = false; }
  if(view === "directory") state.contactsFilter = "";
  if(view === "manage"){ state.missionDrill = null; state.missionEventId = null; }
  renderShell(); renderActiveView(); window.scrollTo(0, 0);
  const pane = document.querySelector(".view.active");
  if(pane){ pane.classList.add("o4-enter"); setTimeout(()=>pane.classList.remove("o4-enter"), 400); }
  pane?.querySelector("h1")?.focus({preventScroll:true});
}
function o4TabOf(view){
  if(view === "mission") return "mission";
  if(view === "mine") return "mine";
  if(view === "timeline") return "timeline";
  return "more";
}

/* ---------- Shell ---------- */
function o4ShellHtml(){
  const tab = o4TabOf(state.view);
  const side = (id, label, icon, sub)=>`<button type="button" class="o4-side-btn ${state.view===id?'is-on':''}" data-nav="${id}" ${state.view===id?'aria-current="page"':''}>${O4_ICONS[icon] || ""}<span>${esc(label)}</span>${sub ? `<small>${sub}</small>` : ""}</button>`;
  const att = getPhase() === "week" ? v3Attention() : null;
  const attN = att ? att.needs.length : 0;
  return `
    <nav class="sidebar o4-sidebar" aria-label="Main navigation">
      <button class="o4-brand" id="logo-btn-desktop" type="button"><span class="o4-seal" aria-hidden="true">A<i>&amp;</i>J</span><span class="o4-brand-copy"><span class="o4-brand-name">Anika &amp; Jay</span><span class="o4-brand-sub">Wedding helpers</span></span></button>
      <div class="o4-side-group">
        ${side("mission","Home","home")}
        ${side("mine","My tasks","mine")}
        ${side("timeline","Schedule","schedule")}
        ${side("directory","People","people")}
      </div>
      <p class="o4-side-label">Coordinating</p>
      <div class="o4-side-group is-quiet">
        ${side("attention","Needs attention","flag", attN ? `<span class="o4-count">${attN}</span>` : "")}
        ${side("tasks","Responsibilities","list")}
        ${side("manage","Event workspaces","layers")}
        <button type="button" class="o4-side-btn" id="global-search-btn" aria-keyshortcuts="Meta+K Control+K">${O4_ICONS.search}<span>Search</span><small class="o4-kbd" aria-hidden="true">⌘K</small></button>
      </div>
      <div class="return-slot o4-return" data-return-slot>${returnChipHtml()}</div>
      <button type="button" class="o4-demo is-side" data-v3-demo aria-haspopup="dialog"><span class="o4-demo-dot" aria-hidden="true"></span><span class="o4-demo-time">${esc(o4DemoText())}</span><span class="visually-hidden">. Demo clock and about this demo</span></button>
    </nav>
    <div class="app-main o4-main">
      <header class="topbar o4-top">
        <button class="o4-brand" id="logo-btn-mobile" type="button"><span class="o4-seal" aria-hidden="true">A<i>&amp;</i>J</span><span class="o4-brand-name">Wedding helpers</span><span class="visually-hidden">, home</span></button>
        <button type="button" class="o4-demo" data-v3-demo aria-haspopup="dialog"><span class="o4-demo-dot" aria-hidden="true"></span><span class="o4-demo-time">${esc(o4DemoText())}</span><span class="visually-hidden">. Demo clock and about this demo</span></button>
      </header>
      <div class="mobile-clock-row return-slot o4-return-m" data-return-slot>${returnChipHtml()}</div>
      <main id="view-mission" class="view"></main>
      <main id="view-mine" class="view"></main>
      <main id="view-attention" class="view"></main>
      <main id="view-timeline" class="view"></main>
      <main id="view-tasks" class="view"></main>
      <main id="view-directory" class="view"></main>
      <main id="view-manage" class="view"></main>
      <main id="view-more" class="view"></main>
    </div>
    <nav class="bottom-nav o4-tabs" aria-label="Sections">
      ${O4_NAV.map(n=>`<button type="button" class="o4-tab ${tab===n.id?'is-on':''}" data-nav="${n.id}" ${tab===n.id?'aria-current="page"':''}>${O4_ICONS[n.icon]}<span>${esc(n.label)}</span>${n.id==="more" && attN ? `<span class="o4-tab-dot" aria-hidden="true"></span><span class="visually-hidden"> (${attN} need attention)</span>` : ""}</button>`).join("")}
    </nav>`;
}

/* ---------- Home ---------- */
function o4NowModel(){
  const liveItem = currentLiveItem();
  const liveEvent = liveItem ? ev(liveItem.eventId) : currentLiveEvent();
  if(liveItem){
    const e = ev(liveItem.eventId);
    const tracks = e && e.id === VIDHI_EVENT_ID ? vidhiComputeTracks(itemsForEvent(e.id)) : null;
    const endMs = endTimeOf(liveItem), startMs = new Date(liveItem.time).getTime();
    const left = Math.max(0, Math.round((endMs - now().getTime())/60000));
    const frac = Math.max(0, Math.min(1, (now().getTime() - startMs) / Math.max(1, endMs - startMs)));
    return {kind:"live", event:e, item:liveItem, tracks: tracks && tracks.isDual ? tracks : null, left, frac, endMs};
  }
  if(liveEvent) return {kind:"between", event:liveEvent};
  const upcomingToday = todaysEvents().find(e=>new Date(e.startTime) > now());
  const target = upcomingToday || nextMajorEvent();
  if(target) return {kind:"waiting", event:target};
  return {kind:"done"};
}
function o4NowHtml(m){
  const pal = m.event ? m.event.id : "";
  if(m.kind === "done") return `<section class="o4-now is-done" aria-labelledby="o4-now-title"><p class="o4-eyebrow">All done</p><h1 class="o4-title" id="o4-now-title" tabindex="-1">The weekend is complete</h1><p class="o4-meta">Thank you for helping.</p></section>`;
  if(m.kind === "waiting" || m.kind === "between"){
    const e = m.event;
    const lead = primaryAssignmentOf("event", e.id), leadW = lead ? assigneeOf(lead) : null;
    const started = new Date(e.startTime) <= now();
    return `<section class="o4-now is-waiting" data-event-palette="${pal}" aria-labelledby="o4-now-title">
        <span class="o4-art" aria-hidden="true">${opsArt(eventKey(e))}</span>
        <p class="o4-eyebrow">${started ? `<span class="o4-lamp is-live" aria-hidden="true"></span>Happening now` : `Next · ${esc(relativeDayWord(e.startTime))} at ${esc(fmtTime(e.startTime))}`}</p>
        <h1 class="o4-title" id="o4-now-title" tabindex="-1"><button type="button" class="o4-title-btn" data-open-drawer="event:${e.id}">${esc(e.title)}</button></h1>
        <p class="o4-meta">${started ? `Until ${esc(fmtTime(e.endTime))}` : esc(countdownLabel(e.startTime).replace(/^in /, "Starts in "))} · ${esc(venueOf(e.venueId)?.name || "")}${leadW ? ` · ${esc(firstName(leadW.name))} leads` : ""}</p>
      </section>`;
  }
  const e = m.event;
  if(m.tracks){
    const side = (label, st)=>{
      const strip = x=>x ? x.title.replace(/^(Jay|Anika)’s Side — /, "") : "";
      const cur = st.current, o = cur ? ownerLabelFor(cur) : null;
      return `<div class="o4-track"><p class="o4-track-label">${esc(label)}</p>${cur ? `<button type="button" class="o4-track-now" data-open-drawer="timelineItem:${cur.id}">${esc(strip(cur))}</button>` : `<p class="o4-track-now is-idle">Between rituals</p>`}${o ? `<p class="o4-track-who">${esc(o.text)}</p>` : ""}</div>`;
    };
    return `<section class="o4-now is-dual" data-event-palette="${pal}" aria-labelledby="o4-now-title">
        <span class="o4-art" aria-hidden="true">${opsArt(eventKey(e))}</span>
        <p class="o4-eyebrow"><span class="o4-lamp is-live" aria-hidden="true"></span>Now · ${esc(e.title)}</p>
        <h1 class="o4-title" id="o4-now-title" tabindex="-1">Both sides at once</h1>
        <div class="o4-tracks">${side("Jay’s side", m.tracks.partnerOne || m.tracks.alex)}${side("Anika’s side", m.tracks.partnerTwo || m.tracks.jordan)}</div>
        <p class="o4-meta">Together again at ${esc(m.tracks.merge.title)}, ${esc(fmtTime(m.tracks.merge.time))}</p>
      </section>`;
  }
  const o = ownerLabelFor(m.item);
  const tone = m.left <= 3 ? "late" : m.left <= 10 ? "soon" : "calm";
  return `<section class="o4-now tone-${tone}" data-event-palette="${pal}" aria-labelledby="o4-now-title">
      <span class="o4-art" aria-hidden="true">${opsArt(eventKey(e))}</span>
      <p class="o4-eyebrow"><span class="o4-lamp is-live" aria-hidden="true"></span>Now · ${esc(e ? e.title : "")}</p>
      <h1 class="o4-title" id="o4-now-title" tabindex="-1"><button type="button" class="o4-title-btn" data-open-drawer="timelineItem:${m.item.id}">${esc(m.item.title)}</button></h1>
      <p class="o4-meta"><b>${esc(minutesLabel(m.left))} left</b> · until ${esc(fmtTime(m.endMs))} · ${esc(o.text)}</p>
      <div class="o4-progress" role="img" aria-label="${Math.round(m.frac*100)} percent of this activity has passed"><span data-w="${(m.frac*100).toFixed(1)}%"></span></div>
    </section>`;
}
function o4ThenHtml(m){
  if(m.kind !== "live" || m.tracks) return "";
  const next = nextUpcomingItem();
  if(!next) return "";
  const o = ownerLabelFor(next);
  return `<button type="button" class="o4-then" data-open-drawer="timelineItem:${next.id}" data-event-palette="${next.eventId}">
      <span class="o4-then-label">Then</span>
      <span class="o4-then-main"><span class="o4-then-title">${esc(next.title)}</span><span class="o4-then-meta">${esc(displayTimeLabel(next))} · ${esc(countdownLabel(next.time))} · ${esc(firstName(o.text))}</span></span>
      ${O4_ICONS.chev}
    </button>`;
}
/* Everything the signed-in helper has to do today, with what's done. */
function o4MyWork(me){
  if(!me) return null;
  const t = now().getTime();
  const doneCues = v3CueDone();
  const cues = dayOfResponsibilitiesForPerson(me.id).filter(r=>isSameDay(new Date(r.time), now()))
    .map(r=>({kind:"cue", id:r.id, t:new Date(r.time).getTime(), time:fmtTime(r.time), title:r.title, detail:r.detail, done:!!doneCues[r.id], eventId:r.eventId}));
  const items = timelineItemsForPersonToday(me.id)
    .map(i=>({kind:"item", id:i.id, t:new Date(i.time).getTime(), time:displayTimeLabel(i), title:i.title, detail:i.notes || "", done:!!i.completedAt, eventId:i.eventId}));
  const confirm = assignmentsForPerson(me.id).filter(a=>{ const e = eventOfAssignmentTarget(a); return e && isSameDay(new Date(e.startTime), now()) && !isAcknowledged(a) && !a.completedAt && a.assigneeType === "person"; })
    .map(a=>({kind:"asn", id:a.id, title:entityLabel(a.targetType, a.targetId), role:roleMeta(a.role).label}));
  const all = [...cues, ...items].sort((a,b)=>a.t-b.t);
  const open = all.filter(x=>!x.done);
  /* Anything that started more than 45 minutes ago and was never ticked
     is folded into "Earlier today" rather than shouting "This hour". */
  const earlier = open.filter(x=>x.t < t - 45*60000);
  const soon = open.filter(x=>x.t >= t - 45*60000 && x.t <= t + 60*60000);
  const later = open.filter(x=>x.t > t + 60*60000);
  const done = all.filter(x=>x.done);
  return {confirm, earlier, soon, later, done, all, open: [...soon, ...later]};
}
function o4YouHtml(){
  const me = o4Me();
  if(!me) return `<button type="button" class="o4-row" data-nav="mine">
      <span class="o4-row-icon is-quiet" aria-hidden="true">${O4_ICONS.mine}</span>
      <span class="o4-row-copy"><span class="o4-row-title">See your tasks</span><span class="o4-row-sub">Choose your name once and we’ll remember it on this phone</span></span>${O4_ICONS.chev}</button>`;
  const w = o4MyWork(me);
  const n = w.soon.length + w.confirm.length;
  const first = w.confirm[0] ? `Please confirm: ${w.confirm[0].title}` : w.soon[0] ? `${w.soon[0].time} · ${w.soon[0].title}` : w.later[0] ? `Next: ${w.later[0].title} at ${w.later[0].time}` : "Enjoy the celebration";
  const title = n ? `${n} thing${n===1?"":"s"} for you this hour` : w.later.length ? "Nothing for you this hour" : "You’re all set for today";
  return `<button type="button" class="o4-row ${n ? "is-active" : "is-calm"}" data-nav="mine">
      <span class="o4-row-icon" aria-hidden="true">${n ? `<b>${n}</b>` : O4_ICONS.check}</span>
      <span class="o4-row-copy"><span class="o4-row-title">${esc(title)}</span><span class="o4-row-sub">${esc(firstName(me.name))} · ${esc(first)}</span></span>${O4_ICONS.chev}</button>`;
}
function o4AttentionRowHtml(att){
  const n = att.needs.length;
  const waiting = att.waiting.length + att.open.filter(i=>i.level === "waiting").length;
  if(!n) return `<button type="button" class="o4-row is-calm" data-nav="attention">
      <span class="o4-row-icon is-ok" aria-hidden="true">${O4_ICONS.check}</span>
      <span class="o4-row-copy"><span class="o4-row-title">Everything is on track</span><span class="o4-row-sub">${waiting ? `${waiting} waiting for a confirmation` : att.resolved.length ? `${att.resolved.length} sorted out earlier today` : "Nothing needs anyone right now"}</span></span>${O4_ICONS.chev}</button>`;
  const top = att.needs[0];
  const lv = top.level;
  return `<button type="button" class="o4-row is-alert lv-${lv}" data-nav="attention">
      <span class="o4-row-icon" aria-hidden="true"><b>${n}</b></span>
      <span class="o4-row-copy"><span class="o4-row-title">${n === 1 ? "1 thing needs attention" : `${n} things need attention`}</span><span class="o4-row-sub">${esc(top.title)}${n > 1 ? ` and ${n-1} more` : ""}</span></span>${O4_ICONS.chev}</button>`;
}
function o4ContextLinkHtml(e){
  if(!e) return "";
  if(e.id === "event_reception") return `<button type="button" class="o4-textlink" data-open-seating="true">Find a guest’s table</button>`;
  if(e.id === "event_wedding") return `<button type="button" class="o4-textlink" data-open-drawer="photoGroups:">Photo groups</button>`;
  return `<button type="button" class="o4-textlink" data-open-drawer="venue:${e.venueId}">${esc(venueOf(e.venueId)?.name || "Venue")} details</button>`;
}
function o4ComingUpHtml(){
  const t = now().getTime();
  const todayIds = new Set(todaysEvents().map(e=>e.id));
  const later = allItemsSorted().filter(it=>todayIds.has(it.eventId) && new Date(it.time).getTime() > t && effectiveStatus(it) !== "complete").slice(0, 7);
  if(!later.length) return "";
  return `<aside class="o4-aside" aria-labelledby="o4-aside-title"><h2 class="o4-aside-title" id="o4-aside-title">Later today</h2>
      <ol class="o4-list">${later.map(it=>{ const o = ownerLabelFor(it); return `<li><button type="button" class="o4-line" data-open-drawer="timelineItem:${it.id}"><span class="o4-line-time">${esc(displayTimeLabel(it))}</span><span class="o4-line-title">${esc(it.title)}</span><span class="o4-line-who">${esc(firstName(o.text))}</span></button></li>`; }).join("")}</ol>
      <button type="button" class="o4-textlink" data-v3-schedule>Full run of show</button></aside>`;
}
function renderHomeV4(el){
  const m = o4NowModel();
  const att = v3Attention();
  const e = m.event || null;
  const aside = o4Wide() ? o4ComingUpHtml() : "";
  el.innerHTML = `
    <div class="o4-home ${aside ? "" : "is-single"}">
      <div class="o4-glance">
        ${o4NowHtml(m)}
        ${o4ThenHtml(m)}
        <div class="o4-rows">
          ${o4YouHtml()}
          ${o4AttentionRowHtml(att)}
        </div>
        <div class="o4-quiet-links">${o4ContextLinkHtml(m.kind === "live" ? e : null)}<button type="button" class="o4-textlink is-quiet" data-open-drawer="emergencyContacts:">Emergency contacts</button></div>
      </div>
      ${aside}
    </div>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  o4WireCommon(el);
}
function renderPlanningHomeV4(el){
  const start = weddingWeekBounds().start;
  const days = daysUntil(start);
  const first = [...data.events].sort((a,b)=>new Date(a.startTime)-new Date(b.startTime))[0];
  const open = sortTasks(openTasks());
  const thisWeek = open.filter(t=>t.dueDate && new Date(t.dueDate+"T23:59:59").getTime() - now().getTime() <= 7*86400000);
  const overdue = open.filter(isOverdue);
  const me = o4Me();
  const mine = me ? openTasksForPerson(me.id) : [];
  el.innerHTML = `
    <div class="o4-home is-single">
      <div class="o4-glance">
        <section class="o4-now is-waiting" data-event-palette="${first ? first.id : ""}" aria-labelledby="o4-now-title">
          <span class="o4-art" aria-hidden="true">${opsArt(eventKey(first))}</span>
          <p class="o4-eyebrow">The weekend starts ${esc(fmtDate(start+"T12:00:00",{weekday:'long', month:'long', day:'numeric'}))}</p>
          <h1 class="o4-title" id="o4-now-title" tabindex="-1">${days} day${days===1?"":"s"} to go</h1>
          <p class="o4-meta">First up: ${esc(first ? first.title : "")}, ${esc(fmtTime(first ? first.startTime : start))} at ${esc(first ? (venueOf(first.venueId)?.name || "") : "")}</p>
        </section>
        <div class="o4-rows">
          ${me ? `<button type="button" class="o4-row ${mine.length ? "is-active" : "is-calm"}" data-nav="mine"><span class="o4-row-icon" aria-hidden="true">${mine.length ? `<b>${mine.length}</b>` : O4_ICONS.check}</span><span class="o4-row-copy"><span class="o4-row-title">${mine.length ? `${mine.length} planning item${mine.length===1?"":"s"} with your name` : "Nothing on your list"}</span><span class="o4-row-sub">${esc(firstName(me.name))}${mine[0] ? ` · ${esc(mine[0].title)}` : ""}</span></span>${O4_ICONS.chev}</button>` : o4YouHtml()}
          <button type="button" class="o4-row ${overdue.length ? "is-alert lv-delay" : thisWeek.length ? "is-active" : "is-calm"}" data-nav="tasks">
            <span class="o4-row-icon ${!thisWeek.length && !overdue.length ? "is-ok" : ""}" aria-hidden="true">${thisWeek.length || overdue.length ? `<b>${thisWeek.length || overdue.length}</b>` : O4_ICONS.check}</span>
            <span class="o4-row-copy"><span class="o4-row-title">${thisWeek.length ? `${thisWeek.length} to finish this week` : "Planning is on track"}</span><span class="o4-row-sub">${open.length} open in total${overdue.length ? ` · ${overdue.length} overdue` : ""}${thisWeek[0] ? ` · ${esc(thisWeek[0].title)}` : ""}</span></span>${O4_ICONS.chev}</button>
        </div>
      </div>
    </div>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  o4WireCommon(el);
}
function renderPostHomeV4(el){
  const r = planningReadiness();
  el.innerHTML = `
    <div class="o4-home is-single">
      <div class="o4-glance">
        <section class="o4-now is-done" data-event-palette="event_farewell" aria-labelledby="o4-now-title">
          <span class="o4-art" aria-hidden="true">${opsArt("farewell")}</span>
          <p class="o4-eyebrow">Archive</p>
          <h1 class="o4-title" id="o4-now-title" tabindex="-1">${esc(data.wedding.coupleNames)} are married</h1>
          <p class="o4-meta">All ${data.events.length} events are complete and ${r.done} of ${r.total} planning items are closed. The schedule, contacts and notes stay here for thank-you cards and vendor follow-ups.</p>
        </section>
        <div class="o4-rows">
          <button type="button" class="o4-row is-calm" data-nav="timeline"><span class="o4-row-icon is-ok" aria-hidden="true">${O4_ICONS.check}</span><span class="o4-row-copy"><span class="o4-row-title">Look back at the schedule</span><span class="o4-row-sub">Every event, moment and who ran it</span></span>${O4_ICONS.chev}</button>
          <button type="button" class="o4-row is-calm" data-nav="directory"><span class="o4-row-icon is-quiet" aria-hidden="true">${O4_ICONS.people}</span><span class="o4-row-copy"><span class="o4-row-title">People and vendors</span><span class="o4-row-sub">For thank-you notes and final payments</span></span>${O4_ICONS.chev}</button>
        </div>
      </div>
    </div>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  o4WireCommon(el);
}
function o4WireCommon(el){
  el.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click", ()=>o4Go(b.getAttribute("data-nav"))));
  el.querySelectorAll("[data-v3-schedule]").forEach(b=>b.addEventListener("click", ()=>jumpToNow()));
  wireDrawerTriggers(el);
  applyMeters(el); applyFaces(el);
}
function o4RefreshHome(){
  const el = document.getElementById("view-mission");
  if(state.view !== "mission" || !el) return;
  const y = window.scrollY;
  renderMissionControl();
  window.scrollTo(0, y);
}

/* ---------- My tasks ---------- */
function o4TaskRowHtml(x){
  return `<li class="o4-task ${x.done ? "is-done" : ""}" data-task="${x.kind}:${x.id}">
      <button type="button" class="o4-check" data-o4-done="${x.kind}:${x.id}" aria-pressed="${x.done}" aria-label="${x.done ? "Mark not done" : "Mark done"}: ${esc(x.title)}">${O4_ICONS.check}</button>
      <span class="o4-task-copy"><span class="o4-task-time">${esc(x.time)}${x.eventId && ev(x.eventId) ? ` · ${esc(ev(x.eventId).title)}` : ""}</span><span class="o4-task-title">${esc(x.title)}</span>${x.detail ? `<span class="o4-task-detail">${esc(x.detail)}</span>` : ""}</span>
    </li>`;
}
function renderMine(){
  const el = document.getElementById("view-mine");
  const me = o4Me();
  if(!me){
    const helpers = data.people.filter(p=>p.notes).sort((a,b)=>a.name.localeCompare(b.name));
    el.innerHTML = `<header class="o4-head"><h1 class="o4-h1" tabindex="-1">Who’s helping?</h1><p class="o4-sub">Choose your name. This phone will remember it, and you can change it any time.</p></header>
      <div class="o4-field">${O4_ICONS.search}<input type="search" id="o4-me-q" placeholder="Search your name" autocomplete="off" aria-label="Search your name"></div>
      <ul class="o4-people">${helpers.map(p=>`<li data-me-text="${esc((p.name + " " + p.notes).toLowerCase())}"><button type="button" class="o4-person" data-o4-me="${p.id}">${v3Face(p.name)}<span><b>${esc(p.name)}</b><small>${esc(p.notes)}</small></span>${O4_ICONS.chev}</button></li>`).join("")}</ul>`;
    const q = el.querySelector("#o4-me-q");
    q.addEventListener("input", ()=>{ const v = q.value.trim().toLowerCase(); el.querySelectorAll("[data-me-text]").forEach(li=>{ li.hidden = !!v && !li.getAttribute("data-me-text").includes(v); }); });
    el.querySelectorAll("[data-o4-me]").forEach(b=>b.addEventListener("click", ()=>{ v3Save(V3_KEYS.ME, {id:b.getAttribute("data-o4-me")}); renderMine(); el.querySelector("h1")?.focus({preventScroll:true}); o4Status(`Showing tasks for ${person(b.getAttribute("data-o4-me"))?.name || ""}.`); refreshShellCounts(); }));
    applyFaces(el);
    return;
  }
  const w = o4MyWork(me);
  const week = getPhase() === "week";
  const planningTasks = openTasksForPerson(me.id);
  const nothing = !w.confirm.length && !w.open.length;
  el.innerHTML = `<header class="o4-head">
      <p class="o4-eyebrow is-plain">${esc(fmtDate(now(),{weekday:'long', month:'long', day:'numeric'}))}</p>
      <h1 class="o4-h1" tabindex="-1">${esc(firstName(me.name))}’s tasks</h1>
      <p class="o4-sub">${esc(me.notes || me.role || "")}</p>
    </header>
    ${w.confirm.length ? `<section class="o4-sec" aria-labelledby="o4-confirm"><h2 class="o4-h2" id="o4-confirm">Please confirm</h2><p class="o4-sec-note">Let the coordinators know you’ve got these.</p>
      <ul class="o4-confirms">${w.confirm.map(a=>`<li class="o4-confirm"><span class="o4-confirm-copy"><b>${esc(a.title)}</b><small>${esc(a.role)}</small></span><button type="button" class="o4-btn is-primary" data-o4-ack="${a.id}">Got it</button></li>`).join("")}</ul></section>` : ""}
    ${week ? (nothing ? `<div class="o4-calm"><span class="o4-calm-mark" aria-hidden="true">${O4_ICONS.check}</span><p class="o4-calm-title">${w.earlier.length ? "Nothing else coming up today" : w.done.length ? "That’s everything for today" : "Nothing on your list today"}</p><p class="o4-calm-sub">Enjoy the celebration. If anything comes up, it will show here.</p></div>` : `
      ${w.soon.length ? `<section class="o4-sec" aria-labelledby="o4-soon"><h2 class="o4-h2" id="o4-soon">This hour</h2><ul class="o4-tasks">${w.soon.map(o4TaskRowHtml).join("")}</ul></section>` : ""}
      ${w.later.length ? `<section class="o4-sec" aria-labelledby="o4-later"><h2 class="o4-h2" id="o4-later">Later today</h2><ul class="o4-tasks">${w.later.map(o4TaskRowHtml).join("")}</ul></section>` : ""}`) : ""}
    ${w.earlier.length ? `<details class="o4-done-list"><summary>Earlier today, not ticked off <span>${w.earlier.length}</span></summary><ul class="o4-tasks">${w.earlier.map(o4TaskRowHtml).join("")}</ul></details>` : ""}
    ${w.done.length ? `<details class="o4-done-list"><summary>Done today <span>${w.done.length}</span></summary><ul class="o4-tasks">${w.done.map(o4TaskRowHtml).join("")}</ul></details>` : ""}
    ${planningTasks.length ? `<details class="o4-done-list" ${week ? "" : "open"}><summary>Planning to-dos <span>${planningTasks.length}</span></summary><ul class="o4-plan">${planningTasks.map(t=>`<li><button type="button" class="o4-line" data-open-drawer="task:${t.id}"><span class="o4-line-time">${t.dueDate ? esc(fmtDate(t.dueDate+"T12:00:00",{month:'short', day:'numeric'})) : "No date"}</span><span class="o4-line-title">${esc(t.title)}</span></button></li>`).join("")}</ul></details>` : ""}
    <button type="button" class="o4-textlink is-quiet" data-o4-switch>Not ${esc(firstName(me.name))}? Choose someone else</button>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  el.querySelectorAll("[data-o4-done]").forEach(b=>b.addEventListener("click", ()=>{
    const [kind, id] = b.getAttribute("data-o4-done").split(":");
    const li = b.closest("li"); const willBeDone = !li.classList.contains("is-done");
    if(kind === "cue"){ const s = v3CueDone(); if(willBeDone) s[id] = now().toISOString(); else delete s[id]; v3Save(V3_KEYS.CUE_DONE, s); }
    else { if(willBeDone) markItemComplete(id); else reopenItem(id); }
    li.classList.toggle("is-done", willBeDone); b.setAttribute("aria-pressed", String(willBeDone));
    if(willBeDone) li.classList.add("is-completing");
    o4Status(willBeDone ? "Marked done." : "Marked not done.");
    setTimeout(()=>{ renderMine(); const back = el.querySelector(`[data-o4-done="${CSS.escape(kind+":"+id)}"]`); (back || el.querySelector(".o4-check, h1"))?.focus({preventScroll:true}); refreshShellCounts(); }, v3Reduced() ? 0 : 650);
  }));
  el.querySelectorAll("[data-o4-ack]").forEach(b=>b.addEventListener("click", ()=>{
    acknowledgeAssignment(b.getAttribute("data-o4-ack"));
    const li = b.closest("li"); li.classList.add("is-confirmed"); b.textContent = "Confirmed"; b.disabled = true;
    o4Status("Confirmed. The coordinators can see you’ve got it.");
    setTimeout(()=>{ renderMine(); el.querySelector(".o4-check, h1")?.focus({preventScroll:true}); refreshShellCounts(); }, v3Reduced() ? 0 : 900);
  }));
  el.querySelector("[data-o4-switch]")?.addEventListener("click", ()=>{ v3Save(V3_KEYS.ME, {}); renderMine(); el.querySelector("#o4-me-q")?.focus(); });
  wireDrawerTriggers(el);
}

/* ---------- Needs attention ---------- */
function renderAttention(){
  const el = document.getElementById("view-attention");
  const att = v3Attention();
  el.innerHTML = `<header class="o4-head"><p class="o4-eyebrow is-plain">${esc(fmtDate(now(), {weekday:'long', month:'short', day:'numeric'}))} · ${esc(fmtTime(now()))}</p><h1 class="o4-h1" tabindex="-1">Needs attention</h1></header>
    <div class="o4-attn">${v3AttentionBody().replace(/<h3 /g, "<h2 ").replace(/<\/h3>/g, "</h2>")}</div>
    <div class="visually-hidden" aria-live="polite" id="ops-live-status"></div>`;
  const act = (li, fn, key)=>{
    const go = ()=>{ fn(); renderAttention(); refreshShellCounts(); o4Status("Updated.");
      const k = key ? CSS.escape(key) : null;
      const target = (k && el.querySelector(`[data-v3-unack="${k}"],[data-v3-ack="${k}"],[data-v3-reopen="${k}"],[data-v3-resolve="${k}"]`)) || el.querySelector(".o4-attn button, .o4-attn summary") || el.querySelector("h1");
      target?.focus({preventScroll:true}); };
    if(li && !v3Reduced()){ li.classList.add("is-leaving"); setTimeout(go, 260); } else go();
  };
  el.querySelectorAll("[data-v3-ack]").forEach(b=>b.addEventListener("click", ()=>act(null, ()=>v3SetAttention(b.getAttribute("data-v3-ack"), "ack"), b.getAttribute("data-v3-ack"))));
  el.querySelectorAll("[data-v3-unack]").forEach(b=>b.addEventListener("click", ()=>act(null, ()=>v3SetAttention(b.getAttribute("data-v3-unack"), null), b.getAttribute("data-v3-unack"))));
  el.querySelectorAll("[data-v3-resolve]").forEach(b=>b.addEventListener("click", ()=>act(b.closest("li"), ()=>v3SetAttention(b.getAttribute("data-v3-resolve"), "resolved"), b.getAttribute("data-v3-resolve"))));
  el.querySelectorAll("[data-v3-reopen]").forEach(b=>b.addEventListener("click", ()=>act(null, ()=>v3SetAttention(b.getAttribute("data-v3-reopen"), null), b.getAttribute("data-v3-reopen"))));
  el.querySelectorAll("[data-v3-confirm]").forEach(b=>b.addEventListener("click", ()=>act(b.closest("li"), ()=>{ const st = v3Load(V3_KEYS.ATTN); st["asn:" + b.getAttribute("data-v3-confirm")] = {state:"ack", at:now().toISOString()}; v3Save(V3_KEYS.ATTN, st); })));
  el.querySelectorAll("[data-v3-review]").forEach(b=>b.addEventListener("click", ()=>{ const raw = b.getAttribute("data-v3-review"); const cut = raw.indexOf(":"); openDrawer(raw.slice(0,cut), raw.slice(cut+1)); }));
  applyFaces(el);
}
function refreshShellCounts(){
  const att = getPhase() === "week" ? v3Attention() : null;
  const n = att ? att.needs.length : 0;
  document.querySelectorAll('.o4-side-btn[data-nav="attention"] small').forEach(s=>s.remove());
  if(n) document.querySelector('.o4-side-btn[data-nav="attention"]')?.insertAdjacentHTML("beforeend", `<small><span class="o4-count">${n}</span></small>`);
  const more = document.querySelector('.o4-tab[data-nav="more"]');
  if(more){ more.querySelectorAll(".o4-tab-dot,.visually-hidden").forEach(x=>x.remove()); if(n) more.insertAdjacentHTML("beforeend", `<span class="o4-tab-dot" aria-hidden="true"></span><span class="visually-hidden"> (${n} need attention)</span>`); }
}

/* ---------- More ---------- */
function renderMoreV4(){
  const el = document.getElementById("view-more");
  const att = getPhase() === "week" ? v3Attention() : null;
  const n = att ? att.needs.length : 0;
  const row = (attrs, title, sub, extra)=>`<button type="button" class="o4-list-row" ${attrs}><span class="o4-list-copy"><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}</span>${extra || ""}${O4_ICONS.chev}</button>`;
  const isAppleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const canInstall = (isAppleMobile || isAndroid) && !isOpsStandalone();
  el.innerHTML = `<header class="o4-head"><h1 class="o4-h1" tabindex="-1">More</h1></header>
    <section class="o4-sec" aria-labelledby="o4-m1"><h2 class="o4-h2 is-label" id="o4-m1">Everyday</h2>
      <div class="o4-list-group">
        ${row('data-nav="directory"', "People &amp; contacts", "Family, helpers, vendors and venues")}
        ${row('data-open-seating="true"', "Seating", "Find any guest’s table")}
        ${row('data-open-drawer="photoGroups:"', "Photo groups", "Who’s in each group, in order")}
        ${row('data-open-drawer="emergencyContacts:"', "Emergency contacts", "Coordinator, venue and 911")}
      </div>
    </section>
    <section class="o4-sec" aria-labelledby="o4-m2"><h2 class="o4-h2 is-label" id="o4-m2">For coordinators</h2>
      <div class="o4-list-group">
        ${row('data-nav="attention"', "Needs attention", n ? `${n} open now` : "Everything is on track", n ? `<span class="o4-count">${n}</span>` : "")}
        ${row('data-nav="tasks"', "All responsibilities", "Who’s doing what, by event")}
        ${row('data-nav="manage"', "Event workspaces", "Plans, people and transport for each event, backups")}
        ${row('data-o4-search', "Search everything", "People, vendors, events, venues")}
      </div>
    </section>
    <section class="o4-sec" aria-labelledby="o4-m3"><h2 class="o4-h2 is-label" id="o4-m3">This app</h2>
      <div class="o4-list-group">
        ${row('data-v3-demo aria-haspopup="dialog"', "About this demo", `Fictional wedding · showing ${esc(o4DemoText())}`)}
        ${isOpsStandalone() ? row('data-o4-refresh', "Refresh", "Get the latest from the coordinators") : ""}
      </div>
      ${canInstall ? `<details class="o4-install"><summary>Add Ops to your Home Screen</summary>${isAndroid
        ? `<ol><li>Open this site in Chrome.</li><li>Tap the three-dot menu, then <b>Add to Home screen</b> or <b>Install</b>.</li><li>Confirm with <b>Install</b> or <b>Add</b>.</li></ol>`
        : `<ol><li>Open this site in Safari.</li><li>Tap Share (the square with an arrow).</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol>`}<p>No download needed.</p></details>` : ""}
    </section>
    <p class="o4-colophon">Portfolio demo · Fictional data · Changes stay in this browser</p>`;
  el.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click", ()=>o4Go(b.getAttribute("data-nav"))));
  el.querySelector("[data-o4-search]")?.addEventListener("click", openSearch);
  el.querySelector("[data-o4-refresh]")?.addEventListener("click", ()=>location.reload());
  el.querySelectorAll("[data-v3-demo]").forEach(b=>b.addEventListener("click", ()=>v3OpenDemo(b)));
  wireDrawerTriggers(el);
}
/* Secondary views get a back link to More, so a helper who wandered in
   always has an obvious way out. */
function o4BackToMoreHtml(){
  return `<button type="button" class="o4-back" data-o4-back>${O4_ICONS.back}<span>More</span></button>`;
}
function o4AddBackLink(view){
  if(o4Wide()) return;
  const el = document.getElementById("view-" + view);
  if(!el || el.querySelector("[data-o4-back]")) return;
  if(view === "manage" && state.missionDrill === "event") return;
  if(view === "tasks" && state.taskScopeId) return;
  el.insertAdjacentHTML("afterbegin", o4BackToMoreHtml());
  el.querySelector("[data-o4-back]").addEventListener("click", ()=>o4Go("more"));
}


function boot(){
  loadPersisted();
  wireGlobalEvents();
  applyOpsHash();
  enterTeamApp();


  setInterval(()=>{

    applyOpsTheme();
    if(document.getElementById("drawer").classList.contains("open") ||
       document.getElementById("search-overlay").classList.contains("open") ||
       document.getElementById("seating-overlay")?.classList.contains("open")) return;
    updateClockStrip();
    document.querySelectorAll(".o4-demo-time").forEach(t=>{ t.textContent = o4DemoText(); });
    if(state.view === "mine" || state.view === "attention"){
      const pane = document.getElementById("view-" + state.view);
      if(pane && !pane.contains(document.activeElement)) v3RefreshHome();
    }
    if(state.planningMode && state.view === "mission"){
      const pane = document.getElementById("view-mission");
      const focusKey = document.activeElement && pane && pane.contains(document.activeElement) ? document.activeElement.getAttribute("data-open-drawer") : null;
      const y = window.scrollY;
      renderMissionControl();
      window.scrollTo(0, y);
      if(focusKey) pane.querySelector(`[data-open-drawer="${CSS.escape(focusKey)}"]`)?.focus({preventScroll:true});
    }
    if(state.planningMode && state.view === "timeline"){
      const pane = document.getElementById("view-timeline");
      if(!pane || pane.querySelector("input:focus,textarea:focus,select:focus")) return;
      const controls = [...pane.querySelectorAll("button,a,summary")];
      const focusedIndex = controls.indexOf(document.activeElement);
      const openPhases = [...pane.querySelectorAll("details")].map(d=>d.open);
      const y = window.scrollY;
      renderTimeline();
      pane.querySelectorAll("details").forEach((d,i)=>{ if(i < openPhases.length) d.open = openPhases[i]; });
      window.scrollTo(0, y);
      if(focusedIndex >= 0) pane.querySelectorAll("button,a,summary")[focusedIndex]?.focus({preventScroll:true});
    }
    applyMeters(document); applyFaces(document);
  }, 30000);
}

document.addEventListener("DOMContentLoaded", boot);
})();

