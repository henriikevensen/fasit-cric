import { Match, Player, PlayerDetails } from '../types';

export const mockMatches: Match[] = [
  {
    id: "live-rcb-kkr-2026",
    name: "Royal Challengers Bengaluru vs Kolkata Knight Riders, 46th Match, IPL 2026",
    matchType: "t20",
    status: "RCB: 162/3 (16.1 overs). Virat Kohli 75* (42). RCB opted to bat.",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T16:00:00",
    teams: ["Royal Challengers Bengaluru", "Kolkata Knight Riders"],
    teamInfo: [
      { name: "Royal Challengers Bengaluru", shortname: "RCB", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Kolkata Knight Riders", shortname: "KKR", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 162, w: 3, o: 16.1, inning: "Royal Challengers Bengaluru Inning 1" }
    ],
    series_id: "ipl-2026-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "live-ind-aus-2026",
    name: "India vs Australia, 1st T20I, Australia Tour of India 2026",
    matchType: "t20",
    status: "IND: 184/4 (17.2 overs). Virat Kohli 84* (45), Mitchell Starc 2/38. India opted to bat.",
    venue: "Narendra Modi Stadium, Ahmedabad",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T14:30:00",
    teams: ["India", "Australia"],
    teamInfo: [
      { name: "India", shortname: "IND", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Australia", shortname: "AUS", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 184, w: 4, o: 17.2, inning: "India Inning 1" }
    ],
    series_id: "ind-aus-2026-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "live-pak-nz-2026",
    name: "Pakistan vs New Zealand, 3rd ODI, New Zealand Tour of Pakistan 2026",
    matchType: "odi",
    status: "Pakistan need 152 runs to win from 25.2 overs at 6.00 RPO.",
    venue: "Gaddafi Stadium, Lahore",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T09:30:00",
    teams: ["Pakistan", "New Zealand"],
    teamInfo: [
      { name: "Pakistan", shortname: "PAK", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "New Zealand", shortname: "NZ", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 293, w: 9, o: 50.0, inning: "New Zealand Inning 1" },
      { r: 142, w: 3, o: 24.4, inning: "Pakistan Inning 1" }
    ],
    series_id: "pak-nz-2026-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "live-mi-csk-2026",
    name: "Mumbai Indians vs Chennai Super Kings, 45th Match, IPL 2026",
    matchType: "t20",
    status: "CSK need 127 runs from 11.2 overs. Ruturaj Gaikwad 42*(22).",
    venue: "Wankhede Stadium, Mumbai",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T15:30:00",
    teams: ["Mumbai Indians", "Chennai Super Kings"],
    teamInfo: [
      { name: "Mumbai Indians", shortname: "MI", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Chennai Super Kings", shortname: "CSK", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 211, w: 5, o: 20.0, inning: "Mumbai Indians Inning 1" },
      { r: 85, w: 2, o: 8.4, inning: "Chennai Super Kings Inning 1" }
    ],
    series_id: "ipl-2026-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "2c0b414e-9fed-4311-ac53-e688e4e729ce",
    name: "England Women vs South Africa Women, 2nd Semi-Final, ICC Womens T20 World Cup 2026",
    matchType: "t20",
    status: "England Women opted to bat. South Africa Women need 77 runs to win.",
    venue: "Kennington Oval, London",
    date: "2026-07-02",
    dateTimeGMT: "2026-07-02T17:30:00",
    teams: ["England Women", "South Africa Women"],
    teamInfo: [
      { name: "England Women", shortname: "ENGW", img: "https://g.cricapi.com/iapi/24-637877067109151578.webp?w=48" },
      { name: "South Africa Women", shortname: "RSAW", img: "https://g.cricapi.com/iapi/83-637877067733114809.webp?w=48" }
    ],
    score: [
      { r: 76, w: 3, o: 10.3, inning: "England Women Inning 1" }
    ],
    series_id: "f3e5c7dd-332c-4893-9067-aa2bfe6d2b85",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: false,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "8dbbb9ea-b98f-486c-8837-aa9dc7d352a5",
    name: "Los Angeles Knight Riders vs Washington Freedom, 16th Match, Major League Cricket 2026",
    matchType: "t20",
    status: "Washington Freedom won by 6 wkts",
    venue: "Knight Riders Cricket Field, Pomona",
    date: "2026-07-02",
    dateTimeGMT: "2026-07-02T01:30:00",
    teams: ["Los Angeles Knight Riders", "Washington Freedom"],
    teamInfo: [
      { name: "Los Angeles Knight Riders", shortname: "LAKR", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Washington Freedom", shortname: "WF", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 108, w: 10, o: 17.5, inning: "los angeles knight riders Inning 1" },
      { r: 110, w: 4, o: 17.1, inning: "Los Angeles Knight Riders,Washington Freedom Inning 1" }
    ],
    series_id: "5994841b-0383-4706-a913-e3cd95793b62",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "96f877db-42e1-4823-8032-897d5ed8c657",
    name: "Shivamogga Yodhas vs Gulbarga Mystics, 18th Match, Maharaja Trophy KSCA T20 2026",
    matchType: "t20",
    status: "Shivamogga Yodhas won by 1 run (VJD Method)",
    venue: "KSCA Hubli Cricket Ground, Hubli",
    date: "2026-06-30",
    dateTimeGMT: "2026-06-30T09:00:00",
    teams: ["Shivamogga Yodhas", "Gulbarga Mystics"],
    teamInfo: [
      { name: "Gulbarga Mystics", shortname: "GUM", img: "https://g.cricapi.com/iapi/1977-637992886521127923.webp?w=48" },
      { name: "Shivamogga Yodhas", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 180, w: 7, o: 20, inning: "Shivamogga Yodhas Inning 1" },
      { r: 126, w: 7, o: 12, inning: "Gulbarga Mystics Inning 1" }
    ],
    series_id: "f19b8271-df1a-4ed1-bec3-98f3bb3ae6e6",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: false,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "f12e87c0-2396-407f-95d6-89f9123f72e3",
    name: "India vs Pakistan, Group Stage, Asia Cup 2026",
    matchType: "odi",
    status: "India won by 48 runs",
    venue: "R.Premadasa Stadium, Colombo",
    date: "2026-07-01",
    dateTimeGMT: "2026-07-01T09:30:00",
    teams: ["India", "Pakistan"],
    teamInfo: [
      { name: "India", shortname: "IND", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Pakistan", shortname: "PAK", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 312, w: 6, o: 50, inning: "India Inning 1" },
      { r: 264, w: 10, o: 46.4, inning: "Pakistan Inning 1" }
    ],
    series_id: "74597738-d75d-43b5-8aff-ed79811e42fa",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "e43b18a2-a9b1-47cc-98f3-d123e4b7899a",
    name: "Australia vs England, 1st Test, The Ashes 2026",
    matchType: "test",
    status: "Day 3: Australia trail by 112 runs",
    venue: "Melbourne Cricket Ground, Melbourne",
    date: "2026-07-02",
    dateTimeGMT: "2026-07-02T05:00:00",
    teams: ["Australia", "England"],
    teamInfo: [
      { name: "Australia", shortname: "AUS", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "England", shortname: "ENG", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 412, w: 10, o: 114.2, inning: "England Inning 1" },
      { r: 300, w: 8, o: 98.0, inning: "Australia Inning 1" }
    ],
    series_id: "ashes-2026-series",
    fantasyEnabled: false,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "live-eng-ind-test-2026",
    name: "England vs India, 1st Test, India Tour of England 2026",
    matchType: "test",
    status: "Day 1: IND: 94/1 (28.4 overs). Yashasvi Jaiswal 45*, Rohit Sharma 38. England opted to bowl.",
    venue: "Lord's, London",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T11:00:00",
    teams: ["England", "India"],
    teamInfo: [
      { name: "England", shortname: "ENG", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "India", shortname: "IND", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 94, w: 1, o: 28.4, inning: "India Inning 1" }
    ],
    series_id: "ind-eng-test-2026-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "live-surrey-somerset-2026",
    name: "Surrey vs Somerset, South Group, Vitality Blast 2026",
    matchType: "t20",
    status: "SUR: 142/2 (12.4 overs). Will Jacks 68* (31). Surrey chose to bat.",
    venue: "The Kia Oval, London",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T18:30:00",
    teams: ["Surrey", "Somerset"],
    teamInfo: [
      { name: "Surrey", shortname: "SUR", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Somerset", shortname: "SOM", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 142, w: 2, o: 12.4, inning: "Surrey Inning 1" }
    ],
    series_id: "vitality-blast-2026",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "live-tsk-so-2026",
    name: "Texas Super Kings vs Seattle Orcas, 18th Match, Major League Cricket 2026",
    matchType: "t20",
    status: "TSK: 124/5 (14.2 overs). Faf du Plessis 52 (28). Seattle Orcas opted to bowl.",
    venue: "Grand Prairie Stadium, Dallas",
    date: "2026-07-03",
    dateTimeGMT: "2026-07-03T20:00:00",
    teams: ["Texas Super Kings", "Seattle Orcas"],
    teamInfo: [
      { name: "Texas Super Kings", shortname: "TSK", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Seattle Orcas", shortname: "SO", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 124, w: 5, o: 14.2, inning: "Texas Super Kings Inning 1" }
    ],
    series_id: "mlc-2026",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: false
  },
  {
    id: "up-pak-sa-2026",
    name: "Pakistan vs South Africa, 1st T20I, South Africa Tour of Pakistan 2026",
    matchType: "t20",
    status: "Upcoming. Match starts at 19:30 Local Time.",
    venue: "National Stadium, Karachi",
    date: "2026-07-04",
    dateTimeGMT: "2026-07-04T14:30:00",
    teams: ["Pakistan", "South Africa"],
    teamInfo: [
      { name: "Pakistan", shortname: "PAK", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "South Africa", shortname: "SA", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    series_id: "pak-sa-2026-series",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: true,
    matchStarted: false,
    matchEnded: false
  },
  {
    id: "up-ban-afg-2026",
    name: "Bangladesh vs Afghanistan, 3rd T20I, Afghanistan Tour of Bangladesh 2026",
    matchType: "t20",
    status: "Upcoming. Series level at 1-1.",
    venue: "Sher-e-Bangla National Cricket Stadium, Mirpur",
    date: "2026-07-04",
    dateTimeGMT: "2026-07-04T12:00:00",
    teams: ["Bangladesh", "Afghanistan"],
    teamInfo: [
      { name: "Bangladesh", shortname: "BAN", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Afghanistan", shortname: "AFG", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    series_id: "ban-afg-2026-series",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: true,
    matchStarted: false,
    matchEnded: false
  },
  {
    id: "up-nep-ned-2026",
    name: "Nepal vs Netherlands, 4th Match, T20I Tri-Series 2026",
    matchType: "t20",
    status: "Upcoming. Group stage clash.",
    venue: "Tribhuvan University International Cricket Ground, Kirtipur",
    date: "2026-07-05",
    dateTimeGMT: "2026-07-05T07:15:00",
    teams: ["Nepal", "Netherlands"],
    teamInfo: [
      { name: "Nepal", shortname: "NEP", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Netherlands", shortname: "NED", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    series_id: "tri-series-2026",
    fantasyEnabled: false,
    bbbEnabled: false,
    hasSquad: true,
    matchStarted: false,
    matchEnded: false
  },
  {
    id: "up-srh-kkr-2026",
    name: "Sunrisers Hyderabad vs Kolkata Knight Riders, 47th Match, IPL 2026",
    matchType: "t20",
    status: "Upcoming. Playoff race heats up.",
    venue: "Rajiv Gandhi International Cricket Stadium, Hyderabad",
    date: "2026-07-04",
    dateTimeGMT: "2026-07-04T15:30:00",
    teams: ["Sunrisers Hyderabad", "Kolkata Knight Riders"],
    teamInfo: [
      { name: "Sunrisers Hyderabad", shortname: "SRH", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Kolkata Knight Riders", shortname: "KKR", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    series_id: "ipl-2026-series",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: true,
    matchStarted: false,
    matchEnded: false
  },
  {
    id: "up-sydney-sixers-stars-2026",
    name: "Sydney Sixers vs Melbourne Stars, 1st Match, Big Bash League 2026",
    matchType: "t20",
    status: "Upcoming. Season Opener.",
    venue: "Sydney Cricket Ground, Sydney",
    date: "2026-07-15",
    dateTimeGMT: "2026-07-15T08:15:00",
    teams: ["Sydney Sixers", "Melbourne Stars"],
    teamInfo: [
      { name: "Sydney Sixers", shortname: "SYS", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Melbourne Stars", shortname: "MLS", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    series_id: "bbl-2026",
    fantasyEnabled: true,
    bbbEnabled: false,
    hasSquad: true,
    matchStarted: false,
    matchEnded: false
  },
  {
    id: "res-ind-sa-wc-2024",
    name: "India vs South Africa, Final, ICC Men's T20 World Cup 2024",
    matchType: "t20",
    status: "India won by 7 runs. Champion India!",
    venue: "Kensington Oval, Bridgetown, Barbados",
    date: "2024-06-29",
    dateTimeGMT: "2024-06-29T14:30:00",
    teams: ["India", "South Africa"],
    teamInfo: [
      { name: "India", shortname: "IND", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "South Africa", shortname: "SA", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 176, w: 7, o: 20.0, inning: "India Inning 1" },
      { r: 169, w: 8, o: 20.0, inning: "South Africa Inning 1" }
    ],
    series_id: "t20-wc-2024",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "res-aus-ind-wc-2023",
    name: "India vs Australia, Final, ICC Men's Cricket World Cup 2023",
    matchType: "odi",
    status: "Australia won by 6 wickets. Travis Head 137 (120).",
    venue: "Narendra Modi Stadium, Ahmedabad",
    date: "2023-11-19",
    dateTimeGMT: "2023-11-19T08:30:00",
    teams: ["India", "Australia"],
    teamInfo: [
      { name: "India", shortname: "IND", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Australia", shortname: "AUS", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 240, w: 10, o: 50.0, inning: "India Inning 1" },
      { r: 241, w: 4, o: 43.0, inning: "Australia Inning 1" }
    ],
    series_id: "odi-wc-2023",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "res-eng-nz-wc-2019",
    name: "England vs New Zealand, Final, ICC Cricket World Cup 2019",
    matchType: "odi",
    status: "Match tied. Super over tied. England won on boundary count!",
    venue: "Lord's, London",
    date: "2019-07-14",
    dateTimeGMT: "2019-07-14T09:30:00",
    teams: ["England", "New Zealand"],
    teamInfo: [
      { name: "England", shortname: "ENG", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "New Zealand", shortname: "NZ", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 241, w: 8, o: 50.0, inning: "New Zealand Inning 1" },
      { r: 241, w: 10, o: 50.0, inning: "England Inning 1" }
    ],
    series_id: "odi-wc-2019",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "res-csk-gt-ipl-2023",
    name: "Gujarat Titans vs Chennai Super Kings, Final, IPL 2023",
    matchType: "t20",
    status: "Chennai Super Kings won by 5 wickets (DLS Method). Ravindra Jadeja 15*(6).",
    venue: "Narendra Modi Stadium, Ahmedabad",
    date: "2023-05-29",
    dateTimeGMT: "2023-05-29T14:30:00",
    teams: ["Gujarat Titans", "Chennai Super Kings"],
    teamInfo: [
      { name: "Gujarat Titans", shortname: "GT", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Chennai Super Kings", shortname: "CSK", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 214, w: 4, o: 20.0, inning: "Gujarat Titans Inning 1" },
      { r: 171, w: 5, o: 15.0, inning: "Chennai Super Kings Inning 1" }
    ],
    series_id: "ipl-2023-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "res-kkr-srh-ipl-2024",
    name: "Kolkata Knight Riders vs Sunrisers Hyderabad, Final, IPL 2024",
    matchType: "t20",
    status: "Kolkata Knight Riders won by 8 wickets. KKR dominated!",
    venue: "MA Chidambaram Stadium, Chennai",
    date: "2024-05-26",
    dateTimeGMT: "2024-05-26T14:00:00",
    teams: ["Kolkata Knight Riders", "Sunrisers Hyderabad"],
    teamInfo: [
      { name: "Kolkata Knight Riders", shortname: "KKR", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Sunrisers Hyderabad", shortname: "SRH", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 113, w: 10, o: 18.3, inning: "Sunrisers Hyderabad Inning 1" },
      { r: 114, w: 2, o: 10.3, inning: "Kolkata Knight Riders Inning 1" }
    ],
    series_id: "ipl-2024-series",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  },
  {
    id: "res-usa-pak-wc-2024",
    name: "United States vs Pakistan, 11th Match, ICC Men's T20 World Cup 2024",
    matchType: "t20",
    status: "United States won in the Super Over! Historic upset!",
    venue: "Grand Prairie Stadium, Dallas",
    date: "2024-06-06",
    dateTimeGMT: "2024-06-06T15:30:00",
    teams: ["United States", "Pakistan"],
    teamInfo: [
      { name: "United States", shortname: "USA", img: "https://h.cricapi.com/img/icon512.png" },
      { name: "Pakistan", shortname: "PAK", img: "https://h.cricapi.com/img/icon512.png" }
    ],
    score: [
      { r: 159, w: 7, o: 20.0, inning: "Pakistan Inning 1" },
      { r: 159, w: 3, o: 20.0, inning: "United States Inning 1" }
    ],
    series_id: "t20-wc-2024",
    fantasyEnabled: true,
    bbbEnabled: true,
    hasSquad: true,
    matchStarted: true,
    matchEnded: true
  }
];

export const mockPlayers: Player[] = [
  { id: "c61d247d-7f77-452c-b495-2813a9cd0ac4", name: "Virat Kohli", country: "India" },
  { id: "sachin-tendulkar-mock", name: "Sachin Tendulkar", country: "India" },
  { id: "ms-dhoni-mock", name: "MS Dhoni", country: "India" },
  { id: "rohit-sharma-mock", name: "Rohit Sharma", country: "India" },
  { id: "steve-smith-mock", name: "Steve Smith", country: "Australia" },
  { id: "kane-williamson-mock", name: "Kane Williamson", country: "New Zealand" },
  { id: "babar-azam-mock", name: "Babar Azam", country: "Pakistan" },
  { id: "rashid-khan-mock", name: "Rashid Khan", country: "Afghanistan" }
];

export const mockPlayerDetails: Record<string, PlayerDetails> = {
  "c61d247d-7f77-452c-b495-2813a9cd0ac4": {
    id: "c61d247d-7f77-452c-b495-2813a9cd0ac4",
    name: "Virat Kohli",
    dateOfBirth: "1988-11-05T00:00:00",
    role: "Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm medium",
    placeOfBirth: "Delhi",
    country: "India",
    playerImg: "https://g.cricapi.com/iapi/31-637877061080567215.webp?w=200",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "123" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "9230" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "46.85" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "30" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "303" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "14181" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "57.65" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "51" }
    ]
  },
  "sachin-tendulkar-mock": {
    id: "sachin-tendulkar-mock",
    name: "Sachin Tendulkar",
    dateOfBirth: "1973-04-24T00:00:00",
    role: "Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm legbreak",
    placeOfBirth: "Bombay (now Mumbai)",
    country: "India",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "200" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "15921" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "53.78" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "51" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "463" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "18426" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "44.83" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "49" }
    ]
  },
  "ms-dhoni-mock": {
    id: "ms-dhoni-mock",
    name: "MS Dhoni",
    dateOfBirth: "1981-07-07T00:00:00",
    role: "WK-Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm medium",
    placeOfBirth: "Ranchi, Bihar (now Jharkhand)",
    country: "India",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "90" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "4876" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "38.09" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "6" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "350" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "10773" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "50.57" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "10" }
    ]
  },
  "rohit-sharma-mock": {
    id: "rohit-sharma-mock",
    name: "Rohit Sharma",
    dateOfBirth: "1987-04-30T00:00:00",
    role: "Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm offbreak",
    placeOfBirth: "Bansod, Nagpur, Maharashtra",
    country: "India",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "59" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "4137" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "45.46" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "12" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "265" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "10866" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "49.16" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "31" }
    ]
  },
  "steve-smith-mock": {
    id: "steve-smith-mock",
    name: "Steve Smith",
    dateOfBirth: "1989-06-02T00:00:00",
    role: "Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm legbreak",
    placeOfBirth: "Sydney, New South Wales",
    country: "Australia",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "109" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "9685" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "56.97" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "32" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "155" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "5416" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "43.32" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "12" }
    ]
  },
  "kane-williamson-mock": {
    id: "kane-williamson-mock",
    name: "Kane Williamson",
    dateOfBirth: "1990-08-08T00:00:00",
    role: "Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm offbreak",
    placeOfBirth: "Tauranga",
    country: "New Zealand",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "100" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "8743" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "54.98" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "32" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "165" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "6811" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "48.65" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "13" }
    ]
  },
  "babar-azam-mock": {
    id: "babar-azam-mock",
    name: "Babar Azam",
    dateOfBirth: "1994-10-15T00:00:00",
    role: "Batsman",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm offbreak",
    placeOfBirth: "Lahore",
    country: "Pakistan",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "batting", matchtype: "test", stat: "m", value: "52" },
      { fn: "batting", matchtype: "test", stat: "runs", value: "3898" },
      { fn: "batting", matchtype: "test", stat: "avg", value: "45.85" },
      { fn: "batting", matchtype: "test", stat: "100s", value: "9" },
      { fn: "batting", matchtype: "odi", stat: "m", value: "117" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "5729" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "56.72" },
      { fn: "batting", matchtype: "odi", stat: "100s", value: "19" }
    ]
  },
  "rashid-khan-mock": {
    id: "rashid-khan-mock",
    name: "Rashid Khan",
    dateOfBirth: "1998-09-20T00:00:00",
    role: "Bowler",
    battingStyle: "Right Handed Bat",
    bowlingStyle: "Right-arm legbreak",
    placeOfBirth: "Nangarhar",
    country: "Afghanistan",
    playerImg: "https://h.cricapi.com/img/icon512.png",
    stats: [
      { fn: "bowling", matchtype: "odi", stat: "m", value: "103" },
      { fn: "bowling", matchtype: "odi", stat: "wkts", value: "180" },
      { fn: "bowling", matchtype: "odi", stat: "avg", value: "20.45" },
      { fn: "bowling", matchtype: "odi", stat: "econ", value: "4.21" },
      { fn: "batting", matchtype: "odi", stat: "runs", value: "1320" },
      { fn: "batting", matchtype: "odi", stat: "avg", value: "19.70" }
    ]
  }
};

// Generate 492 additional cricket players to reach 500 total players
const POOLS = [
  {
    country: "India",
    first: ["Jasprit", "Hardik", "Ravindra", "Shubman", "Shreyas", "Suryakumar", "Yashasvi", "Axar", "Mohammed", "Kuldeep", "Yuzvendra", "Ishan", "Sanju", "Rinku", "Ruturaj", "Prasidh", "Shardul", "Tilak", "Arshdeep", "Ravi", "Umesh", "Cheteshwar", "Ajinkya", "Hanuma", "Ravichandran", "Washington", "Devdutt", "Shivam", "Ishant", "Bhuvneshwar", "Shikhar", "Krunal", "Mayank", "Deepak", "Rahul", "Manish"],
    last: ["Bumrah", "Pandya", "Jadeja", "Gill", "Iyer", "Yadav", "Jaiswal", "Patel", "Shami", "Yadav", "Chahal", "Kishan", "Samson", "Singh", "Gaikwad", "Krishna", "Thakur", "Varma", "Singh", "Bishnoi", "Yadav", "Pujara", "Rahane", "Vihari", "Ashwin", "Sundar", "Padikkal", "Dube", "Sharma", "Kumar", "Dhawan", "Pandya", "Agarwal", "Chahar", "Tewatia", "Pandey"],
    places: ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Ahmedabad", "Pune", "Jaipur", "Lucknow"]
  },
  {
    country: "Australia",
    first: ["Travis", "Mitchell", "Pat", "Josh", "David", "Glenn", "Marcus", "Cameron", "Alex", "Adam", "Marnus", "Nathan", "Usman", "Matthew", "Aaron", "Sean", "Jhye", "Lance", "Michael", "Ashton", "Peter", "Chris", "Ben", "Daniel", "Moises", "D'Arcy", "Riley", "Wes", "Hilton"],
    last: ["Head", "Marsh", "Cummins", "Hazlewood", "Warner", "Maxwell", "Stoinis", "Green", "Carey", "Zampa", "Labuschagne", "Lyon", "Khawaja", "Starc", "Wade", "Finch", "Harris", "Abbott", "Richardson", "Morris", "Neser", "Agar", "Handscomb", "Ellis", "McDermott", "Sams", "Henriques", "Short", "Meredith"],
    places: ["Sydney", "Melbourne", "Brisbane", "Adelaide", "Perth", "Hobart", "Canberra", "Geelong", "Newcastle", "Gold Coast"]
  },
  {
    country: "England",
    first: ["Joe", "Jos", "Ben", "Jonny", "Harry", "Liam", "Sam", "Chris", "Adil", "Jofra", "Mark", "Ollie", "Zak", "Rehan", "Gus", "Tom", "Will", "Phil", "Reece", "Luke", "Matthew", "Dawid", "Alex", "James", "Stuart", "Jason", "Moeen", "Eoin", "David", "Saqib"],
    last: ["Root", "Buttler", "Stokes", "Bairstow", "Brook", "Livingstone", "Curran", "Woakes", "Rashid", "Archer", "Wood", "Pope", "Crawley", "Ahmed", "Atkinson", "Hartley", "Jacks", "Salt", "Topley", "Potts", "Malan", "Hales", "Anderson", "Broad", "Roy", "Ali", "Morgan", "Willey", "Mahmood", "Carse"],
    places: ["London", "Manchester", "Birmingham", "Leeds", "Nottingham", "Bristol", "Sheffield", "Newcastle", "Southampton", "Leicester"]
  },
  {
    country: "Pakistan",
    first: ["Shaheen", "Mohammad", "Rizwan", "Fakhar", "Shadab", "Haris", "Naseem", "Iftikhar", "Abdullah", "Saud", "Salman", "Agha", "Usama", "Zaman", "Saim", "Azam", "Imad", "Hasan", "Sarfaraz", "Shoaib", "Wahab", "Shan", "Kamran", "Asif", "Khushdil", "Shahnawaz", "Anwar", "Yasir", "Nauman"],
    last: ["Afridi", "Rizwan", "Zaman", "Khan", "Rauf", "Shah", "Ahmed", "Haq", "Shafique", "Shakeel", "Ali", "Agha", "Mir", "Ayub", "Wasim", "Nawaz", "Ahmed", "Malik", "Riaz", "Masood", "Akmal", "Dahani", "Haris", "Sajid", "Ashraf", "Jamal", "Sohail", "Tahir", "Nazir"],
    places: ["Lahore", "Karachi", "Islamabad", "Peshawar", "Multan", "Rawalpindi", "Faisalabad", "Quetta", "Sialkot", "Gujranwala"]
  },
  {
    country: "South Africa",
    first: ["Temba", "Quinton", "Aiden", "Kagiso", "David", "Anrich", "Keshav", "Lungi", "Reeza", "Heinrich", "Marco", "Tristan", "Gerald", "Tabraiz", "Ryan", "Dewald", "Tony", "Nandre", "Wiaan", "Bjorn", "Kyle", "Wayne", "Rassie", "Dwaine", "Beuran", "Lizaad", "Simon", "George", "Duanne", "Keegan"],
    last: ["Bavuma", "de Kock", "Markram", "Rabada", "Miller", "Nortje", "Maharaj", "Ngidi", "Hendricks", "Klaasen", "Jansen", "Stubbs", "Coetzee", "Shamsi", "Rickelton", "Brevis", "de Zorzi", "Burger", "Mulder", "Fortuin", "Verreynne", "Parnell", "van der Dussen", "Pretorius", "Williams", "Harmer", "Linde", "Olivier", "Petersen", "Hamza"],
    places: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Gqeberha", "Bloemfontein", "Centurion", "East London", "Kimberley", "Paarl"]
  },
  {
    country: "New Zealand",
    first: ["Devon", "Daryl", "Mitchell", "Tom", "Matt", "Glenn", "Tim", "Lockie", "Ish", "Trent", "Rachin", "Will", "Michael", "Kyle", "Henry", "Finn", "Adam", "Ben", "Ajaz", "Blair", "Jimmy", "Martin", "Ross", "Colin", "BJ", "Corey", "Mark", "Neil", "Jacob"],
    last: ["Conway", "Mitchell", "Santner", "Latham", "Henry", "Phillips", "Southee", "Ferguson", "Sodhi", "Boult", "Ravindra", "Young", "Bracewell", "Jamieson", "Nicholls", "Allen", "Milne", "Sears", "Patel", "Tickner", "Neesham", "Guptill", "Taylor", "de Grandhomme", "Watling", "Anderson", "Munro", "Chapman", "Wagner"],
    places: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Tauranga", "Dunedin", "Palmerston North", "Napier", "Nelson", "Rotorua"]
  }
];

const totalTarget = 500;
let currentIndex = 0;
while (mockPlayers.length < totalTarget && currentIndex < 10000) {
  const pool = POOLS[currentIndex % POOLS.length];
  
  // Choose names deterministically using Cartesian product index to avoid short cycles
  const idx = Math.floor(currentIndex / POOLS.length);
  const fIndex = idx % pool.first.length;
  const lIndex = Math.floor(idx / pool.first.length) % pool.last.length;
  const placeIndex = (idx + 5) % pool.places.length;
  
  const firstName = pool.first[fIndex];
  const lastName = pool.last[lIndex];
  const fullName = `${firstName} ${lastName}`;
  const country = pool.country;
  const placeOfBirth = pool.places[placeIndex];
  
  // Avoid duplicating existing names
  if (!mockPlayers.some(p => p.name.toLowerCase() === fullName.toLowerCase())) {
    const id = `gen-player-${currentIndex + 1}`;
    
    mockPlayers.push({ id, name: fullName, country });
    
    // Determine player details
    const roles = ["Batsman", "Bowler", "All-Rounder", "WK-Batsman"];
    const role = roles[currentIndex % roles.length];
    
    let battingStyle = "Right Handed Bat";
    if (currentIndex % 5 === 0) {
      battingStyle = "Left Handed Bat";
    }
    
    let bowlingStyle = "None";
    if (role === "Bowler") {
      const bowStyle = ["Right-arm fast", "Right-arm medium", "Right-arm legbreak", "Left-arm orthodox", "Left-arm fast"];
      bowlingStyle = bowStyle[currentIndex % bowStyle.length];
    } else if (role === "All-Rounder") {
      const bowStyle = ["Right-arm offbreak", "Right-arm fast-medium", "Left-arm orthodox"];
      bowlingStyle = bowStyle[currentIndex % bowStyle.length];
    }
    
    // Birth year
    const birthYear = 1985 + (currentIndex % 18);
    const birthMonth = 1 + (currentIndex % 12);
    const birthDay = 1 + (currentIndex % 28);
    const dateOfBirth = `${birthYear}-${String(birthMonth).padStart(2, '0')}-${String(birthDay).padStart(2, '0')}T00:00:00`;
    
    // Generate Stats deterministically
    const stats: any[] = [];
    const testMatches = 15 + (currentIndex % 95);
    const odiMatches = 20 + (currentIndex % 180);
    
    if (role === "Batsman") {
      const testRuns = testMatches * (35 + (currentIndex % 20));
      const testAvg = (35 + (currentIndex % 18) + (currentIndex % 10) / 10).toFixed(2);
      const test100s = Math.floor(testMatches / 8);
      
      const odiRuns = odiMatches * (32 + (currentIndex % 22));
      const odiAvg = (32 + (currentIndex % 20) + (currentIndex % 10) / 10).toFixed(2);
      const odi100s = Math.floor(odiMatches / 12);
      
      stats.push(
        { fn: "batting", matchtype: "test", stat: "m", value: String(testMatches) },
        { fn: "batting", matchtype: "test", stat: "runs", value: String(testRuns) },
        { fn: "batting", matchtype: "test", stat: "avg", value: testAvg },
        { fn: "batting", matchtype: "test", stat: "100s", value: String(test100s) },
        { fn: "batting", matchtype: "odi", stat: "m", value: String(odiMatches) },
        { fn: "batting", matchtype: "odi", stat: "runs", value: String(odiRuns) },
        { fn: "batting", matchtype: "odi", stat: "avg", value: odiAvg },
        { fn: "batting", matchtype: "odi", stat: "100s", value: String(odi100s) }
      );
    } else if (role === "Bowler") {
      const testWickets = Math.floor(testMatches * (2.1 + (currentIndex % 10) / 10));
      const testBowlAvg = (21 + (currentIndex % 12) + (currentIndex % 10) / 10).toFixed(2);
      const testEcon = (2.7 + (currentIndex % 10) / 10).toFixed(2);
      
      const odiWickets = Math.floor(odiMatches * (1.3 + (currentIndex % 10) / 10));
      const odiBowlAvg = (24 + (currentIndex % 12) + (currentIndex % 10) / 10).toFixed(2);
      const odiEcon = (4.3 + (currentIndex % 10) / 10).toFixed(2);
      
      stats.push(
        { fn: "bowling", matchtype: "test", stat: "m", value: String(testMatches) },
        { fn: "bowling", matchtype: "test", stat: "wkts", value: String(testWickets) },
        { fn: "bowling", matchtype: "test", stat: "avg", value: testBowlAvg },
        { fn: "bowling", matchtype: "test", stat: "econ", value: testEcon },
        { fn: "bowling", matchtype: "odi", stat: "m", value: String(odiMatches) },
        { fn: "bowling", matchtype: "odi", stat: "wkts", value: String(odiWickets) },
        { fn: "bowling", matchtype: "odi", stat: "avg", value: odiBowlAvg },
        { fn: "bowling", matchtype: "odi", stat: "econ", value: odiEcon }
      );
    } else if (role === "All-Rounder") {
      const testRuns = testMatches * (25 + (currentIndex % 12));
      const testAvg = (25 + (currentIndex % 12) + (currentIndex % 10) / 10).toFixed(2);
      const test100s = Math.floor(testMatches / 18);
      const testWickets = Math.floor(testMatches * (1.2 + (currentIndex % 10) / 10));
      const testBowlAvg = (28 + (currentIndex % 12)).toFixed(2);
      
      const odiRuns = odiMatches * (22 + (currentIndex % 15));
      const odiAvg = (22 + (currentIndex % 12) + (currentIndex % 10) / 10).toFixed(2);
      const odi100s = Math.floor(odiMatches / 25);
      const odiWickets = Math.floor(odiMatches * (0.9 + (currentIndex % 10) / 10));
      const odiBowlAvg = (32 + (currentIndex % 12)).toFixed(2);
      
      stats.push(
        { fn: "batting", matchtype: "test", stat: "m", value: String(testMatches) },
        { fn: "batting", matchtype: "test", stat: "runs", value: String(testRuns) },
        { fn: "batting", matchtype: "test", stat: "avg", value: testAvg },
        { fn: "batting", matchtype: "test", stat: "100s", value: String(test100s) },
        { fn: "bowling", matchtype: "test", stat: "wkts", value: String(testWickets) },
        { fn: "bowling", matchtype: "test", stat: "avg", value: testBowlAvg },
        { fn: "batting", matchtype: "odi", stat: "m", value: String(odiMatches) },
        { fn: "batting", matchtype: "odi", stat: "runs", value: String(odiRuns) },
        { fn: "batting", matchtype: "odi", stat: "avg", value: odiAvg },
        { fn: "batting", matchtype: "odi", stat: "100s", value: String(odi100s) },
        { fn: "bowling", matchtype: "odi", stat: "wkts", value: String(odiWickets) },
        { fn: "bowling", matchtype: "odi", stat: "avg", value: odiBowlAvg }
      );
    } else { // WK-Batsman
      const testRuns = testMatches * (28 + (currentIndex % 15));
      const testAvg = (28 + (currentIndex % 15) + (currentIndex % 10) / 10).toFixed(2);
      const test100s = Math.floor(testMatches / 12);
      
      const odiRuns = odiMatches * (26 + (currentIndex % 18));
      const odiAvg = (26 + (currentIndex % 18) + (currentIndex % 10) / 10).toFixed(2);
      const odi100s = Math.floor(odiMatches / 18);
      
      stats.push(
        { fn: "batting", matchtype: "test", stat: "m", value: String(testMatches) },
        { fn: "batting", matchtype: "test", stat: "runs", value: String(testRuns) },
        { fn: "batting", matchtype: "test", stat: "avg", value: testAvg },
        { fn: "batting", matchtype: "test", stat: "100s", value: String(test100s) },
        { fn: "batting", matchtype: "odi", stat: "m", value: String(odiMatches) },
        { fn: "batting", matchtype: "odi", stat: "runs", value: String(odiRuns) },
        { fn: "batting", matchtype: "odi", stat: "avg", value: odiAvg },
        { fn: "batting", matchtype: "odi", stat: "100s", value: String(odi100s) }
      );
    }
    
    mockPlayerDetails[id] = {
      id,
      name: fullName,
      country,
      role,
      battingStyle,
      bowlingStyle,
      placeOfBirth,
      dateOfBirth,
      playerImg: "https://h.cricapi.com/img/icon512.png",
      stats
    };
  }
  
  currentIndex++;
}

