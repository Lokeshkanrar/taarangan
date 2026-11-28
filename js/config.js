/* ===== EDIT HERE: all festival content lives in this block ===== */
const CONFIG = {
  start: "2026-12-21T00:00:00+05:30",
  registration: { individual:"", team:"", college:"", deadline:"" },   // paste official form URLs / deadline text
  events: [ // side: "dev" | "devil"
    {name:"Event name 1",cat:"Category TBA",side:"dev",desc:"Description to be added.",date:"Date TBA",venue:"Venue TBA",url:""},
    {name:"Event name 2",cat:"Category TBA",side:"devil",desc:"Description to be added.",date:"Date TBA",venue:"Venue TBA",url:""},
    {name:"Event name 3",cat:"Category TBA",side:"dev",desc:"Description to be added.",date:"Date TBA",venue:"Venue TBA",url:""},
    {name:"Event name 4",cat:"Category TBA",side:"devil",desc:"Description to be added.",date:"Date TBA",venue:"Venue TBA",url:""},
    {name:"Event name 5",cat:"Category TBA",side:"dev",desc:"Description to be added.",date:"Date TBA",venue:"Venue TBA",url:""},
    {name:"Event name 6",cat:"Category TBA",side:"devil",desc:"Description to be added.",date:"Date TBA",venue:"Venue TBA",url:""}
  ],
  schedule: [
    {day:"Day 1 · 21 Dec",items:[{t:"Time TBA",n:"Session to be announced",s:"dev"}]},
    {day:"Day 2 · 22 Dec",items:[{t:"Time TBA",n:"Session to be announced",s:"devil"}]},
    {day:"Day 3 · 23 Dec",items:[{t:"Time TBA",n:"Session to be announced",s:"dev"}]}
  ],
  leaderboard: { updated:"", feedUrl:"", /* optional: URL returning JSON [{"college":"..","points":0}] for live scores */ rows:[
    {college:"College name 1",points:0},{college:"College name 2",points:0},{college:"College name 3",points:0}
  ]}
};
/* ================================================================ */
