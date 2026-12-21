// Trip plan data. Edit here; the page reads P (places) and D (days).
// ---------- PLACES (lat, lng) ----------
window.P={
 home:{n:"Kula apartment, 36–39 Maiden Lane",ll:[51.5106,-0.1230],k:"home"},
 hotel:{n:"Radisson Blu, 31–36 Leicester Sq (parents, brother)",ll:[51.5101,-0.1297],k:"hotel"},
 lyceum:{n:"Lyceum Theatre",ll:[51.5115,-0.1202],sh:"Lion King"},
 palace:{n:"Palace Theatre, Cambridge Circus",ll:[51.5131,-0.1289],sh:"Cursed Child"},
 cambridge:{n:"Cambridge Theatre, Seven Dials",ll:[51.5140,-0.1263],sh:"Matilda"},
 sevenDials:{n:"Seven Dials",ll:[51.5141,-0.1270],sh:"Seven Dials"},
 vpt:{n:"Victoria Palace Theatre",ll:[51.4966,-0.1427],sh:"Hamilton"},
 design:{n:"Design Museum, Kensington High St",ll:[51.4998,-0.2002],sh:"Design Museum"},
 ww:{n:"Winter Wonderland (Hyde Park Corner gate)",ll:[51.5052,-0.1548],sh:"Winter Wonderland"},
 market:{n:"Covent Garden Market",ll:[51.5119,-0.1227],sh:"Covent Garden"},
 trafalgar:{n:"Trafalgar Square",ll:[51.5080,-0.1281],sh:"Trafalgar Sq"},
 admiralty:{n:"Admiralty Arch → The Mall",ll:[51.5066,-0.1290],sh:"Admiralty Arch"},
 buckpal:{n:"Buckingham Palace",ll:[51.5014,-0.1419],sh:"Buckingham Palace"},
 stjames:{n:"St James's Park, Blue Bridge",ll:[51.5027,-0.1345],sh:"St James's Park"},
 horse:{n:"Horse Guards Parade",ll:[51.5046,-0.1285],sh:"Horse Guards"},
 bigben:{n:"Big Ben & Parliament Square",ll:[51.5007,-0.1255],sh:"Big Ben"},
 eye:{n:"London Eye (from outside)",ll:[51.5033,-0.1196],sh:"London Eye"},
 southbank:{n:"South Bank riverside",ll:[51.5061,-0.1165],sh:"South Bank"},
 jubilee:{n:"Golden Jubilee Bridge",ll:[51.5065,-0.1205],sh:"Jubilee Bridge"},
 picc:{n:"Piccadilly Circus",ll:[51.5100,-0.1347],sh:"Piccadilly Circus"},
 fortnums:{n:"Fortnum & Mason windows, Piccadilly",ll:[51.5086,-0.1381],sh:"Fortnum's"},
 regent:{n:"Regent Street lights",ll:[51.5115,-0.1380],sh:"Regent St"},
 hamleys:{n:"Hamleys, Regent Street",ll:[51.5128,-0.1402],sh:"Hamleys"},
 carnaby:{n:"Carnaby Street lights",ll:[51.5134,-0.1389],sh:"Carnaby St"},
 kingly:{n:"Kingly Court (lunch)",ll:[51.5126,-0.1387],sh:"Kingly Court"},
 cgStn:{n:"Covent Garden station",ll:[51.5129,-0.1243],sh:"Covent Garden stn"},
 hpcStn:{n:"Hyde Park Corner station",ll:[51.5027,-0.1527],sh:"Hyde Park Corner stn"},
 embStn:{n:"Embankment station",ll:[51.5074,-0.1223],sh:"Embankment stn"},
 hskStn:{n:"High Street Kensington station",ll:[51.5009,-0.1925],sh:"High St Ken stn"},
 vicStn:{n:"Victoria station",ll:[51.4952,-0.1441],sh:"Victoria stn"},
 diana:{n:"Diana Memorial Playground, Kensington Gardens",ll:[51.5075,-0.1880],sh:"Diana Playground"},
 nhm:{n:"Natural History Museum",ll:[51.4967,-0.1764],sh:"Natural History Museum"},
 somerset:{n:"Somerset House",ll:[51.5110,-0.1172],sh:"Somerset House"}
};

// ---------- DAYS ----------
// kind: booked | plan | book (still to book) | idea (optional, off until added)
// via: {m:'tube'|'taxi', t:'text', min:n}   branch: place id the line starts from (someone else's route)
window.D=[
{id:"tue-22",date:"2026-12-22",tab:"Tue 22",sub:"Arrival",title:"Arrival evening",lede:"Land at Luton 18:45, taxi straight to the apartment.",
 notes:[["warn","Do the Kula online pre-check-in before you fly: the door codes are only sent once it's done (2:45pm on arrival day)."],["","Parents and your brother check in at the Radisson; meet tomorrow."]],
 s:[
 {id:"t1",t:"18:45",p:null,h:"Land at Luton",d:"Wizz Air W9 5302 from Tel Aviv.",k:"booked",who:"Family 4"},
 {id:"t2",t:"~19:30",p:"home",h:"Taxi to the apartment",d:"Booked on Booking.com with 2 child seats. Around 1 h 15 into central London.",k:"booked",via:{m:"taxi",t:"Taxi from Luton, ~1 h 15",min:75},who:"Family 4"} ],
 ideas:[{id:"t3",t:"21:00",p:"market",h:"Covent Garden tree and lights",d:"5-minute stroll if the kids still have energy; late snack nearby.",k:"idea",who:"Family 4",after:"t2"}]},
{id:"wed-23",date:"2026-12-23",tab:"Wed 23",sub:"Wonderland + Matilda",title:"Winter Wonderland, then Matilda",lede:"A walk west along Piccadilly to Hyde Park, Tube back, rest, then Matilda at 19:00.",
 notes:[["warn","Winter Wonderland isn't booked yet: daytime slots (before 16:00) are £5.50 each; on the gate it's £10."],["","Could swap with Saturday: then do the Design Museum this morning instead."]],
 s:[
 {id:"w1",t:"10:00",p:"home",h:"Leave the apartment",k:"plan",who:"Family 4"},
 {id:"w2",t:"10:10",p:"hotel",h:"Meet the others at the Radisson",d:"Everyone coming along today meets here.",k:"plan",who:"Everyone joining"},
 {id:"w3",t:"10:20",p:"picc",h:"Piccadilly Circus",k:"plan"},
 {id:"w4",t:"10:35",p:"fortnums",h:"Fortnum & Mason Christmas windows",k:"plan"},
 {id:"w5",t:"11:00",p:"ww",h:"Hyde Park Winter Wonderland",d:"Rides are paid separately (about £5 each). Bags A4 or smaller.",k:"book"},
 {id:"w6",t:"15:00",p:"cgStn",h:"Tube back to Covent Garden",d:"Piccadilly line, Hyde Park Corner → Covent Garden, 4 stops.",k:"plan",via:{m:"tube",t:"Walk to Hyde Park Corner, Piccadilly line 4 stops",min:20}},
 {id:"w7",t:"15:30",p:"home",h:"Rest at the apartment",k:"plan"},
 {id:"w8",t:"17:15",p:"sevenDials",h:"Early dinner around Seven Dials",d:"2 minutes from the theatre.",k:"plan"},
 {id:"w9",t:"18:40",p:"cambridge",h:"Matilda, 19:00",d:"Cambridge Theatre. Dress Circle A3–A6.",k:"booked",who:"Family 4"},
 {id:"w10",t:"after show",p:"home",h:"Walk home",k:"plan"}
 ],
 ideas:[{id:"wi1",t:"10:50",p:"design",h:"Design Museum, Wildwood, all together (instead of Wonderland)",d:"Straight from the Radisson by Tube. Replaces the Winter Wonderland walk; the afternoon carries on as planned.",k:"idea",after:"w2",replaces:["w3","w4","w5","w6"],via:{m:"tube",t:"from Leicester Square, about 30 min",min:30},who:"Everyone joining"}]},
{id:"thu-24",date:"2026-12-24",tab:"Thu 24",sub:"Lion King",title:"Christmas Eve: The Lion King",lede:"Easy morning in Covent Garden, lunch with everyone, then two shows at the same time.",
 notes:[["","Your brother and his wife see Cursed Child (13:00, Palace Theatre) while the rest of you see the Lion King. Both finish around 16:00."],["warn","Tube and buses wind down early tonight. Tell me where Christmas Eve dinner is and I'll route it."]],
 s:[
 {id:"h1",t:"10:30",p:"home",h:"Slow start",k:"plan",who:"Family 4"},
 {id:"h2",t:"10:40",p:"market",h:"Covent Garden market and the big tree",k:"plan"},
 {id:"h3",t:"11:45",p:"hotel",h:"Meet everyone at the Radisson, early lunch nearby",k:"plan",who:"All 8"},
 {id:"h4",t:"12:40",p:"palace",h:"Cursed Child, 13:00 (brother + wife)",d:"About 2 h 55, ends ~15:55.",k:"booked",branch:"hotel",who:"Brother + wife"},
 {id:"h5",t:"13:10",p:"lyceum",h:"The Lion King, 13:30",d:"Stalls E20–E25. Ends ~16:00.",k:"booked",who:"Family 4 + grandparents"},
 {id:"h6",t:"16:00",p:"home",h:"Back to rest before dinner",k:"plan"},
 {id:"h7",t:"18:00",p:null,h:"Christmas Eve dinner",d:"Already arranged. Location not on the map yet.",k:"booked",who:"Everyone"}
 ]},
{id:"fri-25",date:"2026-12-25",tab:"Fri 25",sub:"Christmas Day",title:"Christmas Day walk",lede:"No Tube or buses all day, and the streets are empty. A loop past the palace and the river, all on foot.",
 notes:[["warn","The Cotswolds / Clarkson's Farm day trip for 8 isn't booked yet. If you book it, I'll replace this walk with the trip."],["","Most sights are closed today; this is about seeing them from outside without the crowds."]],
 s:[
 {id:"c1",t:"10:00",p:"home",h:"Leave the apartment",k:"plan",who:"Family 4"},
 {id:"c2",t:"10:10",p:"hotel",h:"Meet everyone at the Radisson",k:"plan",who:"All 8"},
 {id:"c3",t:"10:20",p:"trafalgar",h:"Trafalgar Square tree",k:"plan"},
 {id:"c4",t:"10:35",p:"admiralty",h:"Through Admiralty Arch onto The Mall",k:"plan"},
 {id:"c5",t:"11:00",p:"buckpal",h:"Buckingham Palace",k:"plan"},
 {id:"c6",t:"11:20",p:"stjames",h:"St James's Park, Blue Bridge",d:"Ducks, geese and the pelicans.",k:"plan"},
 {id:"c7",t:"11:50",p:"horse",h:"Horse Guards Parade",k:"plan"},
 {id:"c8",t:"12:05",p:"bigben",h:"Big Ben and Parliament",k:"plan"},
 {id:"c9",t:"12:20",p:"eye",h:"Over Westminster Bridge to the London Eye",k:"plan"},
 {id:"c10",t:"12:40",p:"southbank",h:"Along the South Bank",k:"plan"},
 {id:"c11",t:"13:00",p:"jubilee",h:"Back over the Golden Jubilee Bridge",k:"plan"},
 {id:"c12",t:"13:20",p:"hotel",h:"Drop the others at the Radisson",k:"plan"},
 {id:"c13",t:"13:30",p:"home",h:"Home",k:"plan"}
 ]},
{id:"sat-26",date:"2026-12-26",tab:"Sat 26",sub:"Boxing Day",title:"Boxing Day: Regent Street and Soho",lede:"Lights, Hamleys and lunch in Soho, back for a rest before Gabie's birthday dinner.",
 notes:[["","Reduced transport today; everything here is walkable."],["","Shop opening hours on Boxing Day vary, check Hamleys before going."]],
 s:[
 {id:"s1",t:"10:00",p:"home",h:"Leave the apartment",k:"plan",who:"Family 4"},
 {id:"s2",t:"10:10",p:"hotel",h:"Meet whoever's coming at the Radisson",k:"plan"},
 {id:"s3",t:"10:25",p:"picc",h:"Piccadilly Circus",k:"plan"},
 {id:"s4",t:"10:35",p:"regent",h:"Regent Street lights",k:"plan"},
 {id:"s5",t:"10:45",p:"hamleys",h:"Hamleys",d:"Seven floors of toys; budget time for this one.",k:"plan"},
 {id:"s6",t:"12:15",p:"carnaby",h:"Carnaby Street lights",k:"plan"},
 {id:"s7",t:"12:30",p:"kingly",h:"Lunch at Kingly Court",k:"plan"},
 {id:"s8",t:"14:00",p:"home",h:"Walk home and rest",k:"plan"},
 {id:"s9",t:"19:00",p:null,h:"Gabie's birthday dinner",d:"Already arranged. Location not on the map yet.",k:"booked",who:"Everyone"}
 ],
 ideas:[{id:"si1",t:"14:15",p:"ww",h:"Winter Wonderland here instead of Wednesday",d:"Daytime slot before 16:00 is £5.50 each; Tube from Piccadilly Circus to Hyde Park Corner.",k:"idea",after:"s7"}]},
{id:"sun-27",date:"2026-12-27",tab:"Sun 27",sub:"Design Museum + Hamilton",title:"Wildwood, then Hamilton",lede:"Everyone to Kensington for the Design Museum; Amir and Amelie head on to Victoria for Hamilton.",
 notes:[["warn","Design Museum isn't booked yet: 10:00 entry, £64 for 2 adults + 2 kids."],["","Last evening: dinner all together, then pack."]],
 s:[
 {id:"u1",t:"09:20",p:"home",h:"Leave the apartment",k:"plan",who:"Family 4"},
 {id:"u2",t:"09:28",p:"embStn",h:"Embankment station",d:"District or Circle line west.",k:"plan"},
 {id:"u3",t:"09:50",p:"hskStn",h:"High Street Kensington",k:"plan",via:{m:"tube",t:"District/Circle, ~20 min",min:20}},
 {id:"u4",t:"10:00",p:"design",h:"Design Museum: LAIKA presents Wildwood",k:"book",who:"Family 4"},
 {id:"u6",t:"13:05",p:"hskStn",h:"Amir + Amelie: Tube to Victoria",k:"plan",who:"Amir + Amelie"},
 {id:"u7",t:"13:30",p:"vicStn",h:"Victoria",k:"plan",via:{m:"tube",t:"District/Circle direct, ~15 min",min:15}},
 {id:"u8",t:"14:00",p:"vpt",h:"Hamilton, 14:30",d:"Victoria Palace Theatre. Ends ~17:15.",k:"booked",who:"Amir + Amelie"},
 {id:"u9",t:"17:30",p:"home",h:"Back to the apartment",k:"plan",via:{m:"tube",t:"Victoria → Embankment, District/Circle, or a taxi",min:25}} ],
 ideas:[{id:"u5",t:"12:45",p:"diana",h:"Nissan + Neil: Diana Memorial Playground",d:"About 20 min walk through Kensington Gardens. Or the Natural History Museum (free, book a slot).",k:"idea",branch:"design",who:"Nissan + Neil",after:"u4"},
 {id:"u10",t:"19:00",p:"hotel",h:"Last dinner with everyone near Leicester Square",k:"idea",who:"All 8",after:"u9"}]},
{id:"mon-28",date:"2026-12-28",tab:"Mon 28",sub:"Fly home",title:"Going home",lede:"Pack, taxi to Luton around 10:00, fly 13:35.",
 notes:[["warn","The taxi to Luton isn't booked yet."]],
 s:[
 {id:"m1",t:"09:30",p:"home",h:"Check out, bags ready",k:"plan",who:"Family 4"},
 {id:"m2",t:"10:00",p:null,h:"Taxi to Luton",k:"book",via:{m:"taxi",t:"~1 h 15",min:75}},
 {id:"m3",t:"13:35",p:null,h:"Flight home",d:"Wizz Air W9 5305.",k:"booked"}
 ]}
];

