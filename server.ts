import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { mockPlayers, mockPlayerDetails } from "./src/data/mockData";


// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Fallback Mock data in case CricAPI hits limits or keys are missing
const mockMatches = [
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

// SIMULATION ENGINE FOR OFFLINE / LIVE MOCK MATCHES
// Keep track of the current stats in memory so they increment smoothly over time
let ind_r = 184;
let ind_w = 4;
let ind_o = 17.2;
let ind_vScore = 84;
let ind_vBalls = 45;
let ind_is_aus_chasing = false;
let aus_r_chase = 0;
let aus_w_chase = 0;
let aus_o_chase = 0.0;

let pak_r = 142;
let pak_w = 3;
let pak_o = 24.4;

let csk_r = 85;
let csk_w = 2;
let csk_o = 8.4;

let engw_r = 76;
let engw_w = 3;
let engw_o = 10.3;
let engw_is_saw_chasing = false;
let saw_r_chase = 0;
let saw_w_chase = 0;
let saw_o_chase = 0.0;

let rcb_r = 162;
let rcb_w = 3;
let rcb_o = 16.1;
let rcb_vScore = 75;
let rcb_vBalls = 42;
let rcb_is_kkr_chasing = false;
let kkr_r_chase = 0;
let kkr_w_chase = 0;
let kkr_o_chase = 0.0;

let eng_ind_r = 94;
let eng_ind_w = 1;
let eng_ind_o = 28.4;
let eng_ind_jScore = 45;
let eng_ind_jBalls = 72;

let sur_som_r = 142;
let sur_som_w = 2;
let sur_som_o = 12.4;
let sur_som_jScore = 68;
let sur_som_jBalls = 31;
let sur_som_is_som_chasing = false;
let som_r_chase = 0;
let som_w_chase = 0;
let som_o_chase = 0.0;

let tsk_so_r = 124;
let tsk_so_w = 5;
let tsk_so_o = 14.2;
let tsk_so_fScore = 52;
let tsk_so_fBalls = 28;
let tsk_so_is_so_chasing = false;
let so_r_chase = 0;
let so_w_chase = 0;
let so_o_chase = 0.0;

function runCricketSimulation() {
  const incrementOver = (currentOver: number): number => {
    let overs = Math.floor(currentOver);
    let balls = Math.round((currentOver - overs) * 10);
    balls += 1;
    if (balls >= 6) {
      overs += 1;
      balls = 0;
    }
    return parseFloat(`${overs}.${balls}`);
  };

  const getRuns = (): number => {
    const r = Math.random();
    if (r < 0.35) return 1;
    if (r < 0.55) return 0;
    if (r < 0.75) return 2;
    if (r < 0.88) return 4;
    if (r < 0.96) return 6;
    return 3;
  };

  // 1. India vs Australia T20
  const matchIndAus = mockMatches.find(m => m.id === "live-ind-aus-2026");
  if (matchIndAus && !matchIndAus.matchEnded) {
    if (!ind_is_aus_chasing) {
      if (ind_o < 20.0 && ind_w < 10) {
        ind_o = incrementOver(ind_o);
        const runs = getRuns();
        ind_r += runs;
        if (Math.random() < 0.6) {
          ind_vScore += runs;
          ind_vBalls += 1;
        }
        if (Math.random() < 0.04 && ind_w < 9) {
          ind_w += 1;
        }
        matchIndAus.score = [{ r: ind_r, w: ind_w, o: ind_o, inning: "India Inning 1" }];
        matchIndAus.status = `IND: ${ind_r}/${ind_w} (${ind_o} overs). Virat Kohli ${ind_vScore}* (${ind_vBalls}), Mitchell Starc 2/38. India opted to bat.`;
      } else {
        ind_is_aus_chasing = true;
      }
    } else {
      const target = ind_r + 1;
      if (aus_o_chase < 20.0 && aus_r_chase < target && aus_w_chase < 10) {
        aus_o_chase = incrementOver(aus_o_chase);
        const runs = getRuns();
        aus_r_chase += runs;
        if (Math.random() < 0.05 && aus_w_chase < 10) {
          aus_w_chase += 1;
        }
        matchIndAus.score = [
          { r: ind_r, w: ind_w, o: ind_o, inning: "India Inning 1" },
          { r: aus_r_chase, w: aus_w_chase, o: aus_o_chase, inning: "Australia Inning 1" }
        ];
        const ballsRemaining = Math.round((20 - Math.floor(aus_o_chase)) * 6 - ((aus_o_chase - Math.floor(aus_o_chase)) * 10));
        matchIndAus.status = `AUS need ${target - aus_r_chase} runs from ${ballsRemaining} balls. AUS: ${aus_r_chase}/${aus_w_chase} (${aus_o_chase} overs).`;
      } else {
        matchIndAus.matchEnded = true;
        if (aus_r_chase >= target) {
          matchIndAus.status = `Australia won by ${10 - aus_w_chase} wickets! AUS: ${aus_r_chase}/${aus_w_chase} (${aus_o_chase} overs), IND: ${ind_r}/${ind_w} (${ind_o} overs).`;
        } else {
          matchIndAus.status = `India won by ${ind_r - aus_r_chase} runs! IND: ${ind_r}/${ind_w} (${ind_o} overs), AUS: ${aus_r_chase}/${aus_w_chase} (${aus_o_chase} overs).`;
        }
      }
    }
  }

  // 2. Pakistan vs New Zealand ODI
  const matchPakNz = mockMatches.find(m => m.id === "live-pak-nz-2026");
  if (matchPakNz && !matchPakNz.matchEnded) {
    const target = 294;
    if (pak_o < 50.0 && pak_r < target && pak_w < 10) {
      pak_o = incrementOver(pak_o);
      const runs = getRuns();
      pak_r += runs;
      if (Math.random() < 0.03 && pak_w < 10) {
        pak_w += 1;
      }
      matchPakNz.score = [
        { r: 293, w: 9, o: 50.0, inning: "New Zealand Inning 1" },
        { r: pak_r, w: pak_w, o: pak_o, inning: "Pakistan Inning 1" }
      ];
      const oversRemaining = (50 - pak_o).toFixed(1);
      matchPakNz.status = `Pakistan need ${target - pak_r} runs to win from ${oversRemaining} overs. PAK: ${pak_r}/${pak_w} (${pak_o} overs).`;
    } else {
      matchPakNz.matchEnded = true;
      if (pak_r >= target) {
        matchPakNz.status = `Pakistan won by ${10 - pak_w} wickets! PAK: ${pak_r}/${pak_w} (${pak_o} overs), NZ: 293/9 (50.0 overs).`;
      } else {
        matchPakNz.status = `New Zealand won by ${293 - pak_r} runs! NZ: 293/9 (50.0 overs), PAK: ${pak_r}/${pak_w} (${pak_o} overs).`;
      }
    }
  }

  // 3. Mumbai Indians vs Chennai Super Kings T20
  const matchMiCsk = mockMatches.find(m => m.id === "live-mi-csk-2026");
  if (matchMiCsk && !matchMiCsk.matchEnded) {
    const target = 212;
    if (csk_o < 20.0 && csk_r < target && csk_w < 10) {
      csk_o = incrementOver(csk_o);
      const runs = getRuns();
      csk_r += runs;
      if (Math.random() < 0.04 && csk_w < 10) {
        csk_w += 1;
      }
      matchMiCsk.score = [
        { r: 211, w: 5, o: 20.0, inning: "Mumbai Indians Inning 1" },
        { r: csk_r, w: csk_w, o: csk_o, inning: "Chennai Super Kings Inning 1" }
      ];
      const ballsRemaining = Math.round((20 - Math.floor(csk_o)) * 6 - ((csk_o - Math.floor(csk_o)) * 10));
      matchMiCsk.status = `CSK need ${target - csk_r} runs from ${ballsRemaining} balls. CSK: ${csk_r}/${csk_w} (${csk_o} overs).`;
    } else {
      matchMiCsk.matchEnded = true;
      if (csk_r >= target) {
        matchMiCsk.status = `Chennai Super Kings won by ${10 - csk_w} wickets! CSK: ${csk_r}/${csk_w} (${csk_o} overs), MI: 211/5 (20.0 overs).`;
      } else {
        matchMiCsk.status = `Mumbai Indians won by ${211 - csk_r} runs! MI: 211/5 (20.0 overs), CSK: ${csk_r}/${csk_w} (${csk_o} overs).`;
      }
    }
  }

  // 4. England Women vs South Africa Women
  const matchEngwSaw = mockMatches.find(m => m.id === "2c0b414e-9fed-4311-ac53-e688e4e729ce");
  if (matchEngwSaw && !matchEngwSaw.matchEnded) {
    if (!engw_is_saw_chasing) {
      if (engw_o < 20.0 && engw_w < 10) {
        engw_o = incrementOver(engw_o);
        const runs = getRuns();
        engw_r += runs;
        if (Math.random() < 0.04 && engw_w < 9) {
          engw_w += 1;
        }
        matchEngwSaw.score = [{ r: engw_r, w: engw_w, o: engw_o, inning: "England Women Inning 1" }];
        matchEngwSaw.status = `ENGW: ${engw_r}/${engw_w} (${engw_o} overs). England Women opted to bat and are building their total.`;
      } else {
        engw_is_saw_chasing = true;
      }
    } else {
      const target = engw_r + 1;
      if (saw_o_chase < 20.0 && saw_r_chase < target && saw_w_chase < 10) {
        saw_o_chase = incrementOver(saw_o_chase);
        const runs = getRuns();
        saw_r_chase += runs;
        if (Math.random() < 0.04 && saw_w_chase < 10) {
          saw_w_chase += 1;
        }
        matchEngwSaw.score = [
          { r: engw_r, w: engw_w, o: engw_o, inning: "England Women Inning 1" },
          { r: saw_r_chase, w: saw_w_chase, o: saw_o_chase, inning: "South Africa Women Inning 1" }
        ];
        const ballsRemaining = Math.round((20 - Math.floor(saw_o_chase)) * 6 - ((saw_o_chase - Math.floor(saw_o_chase)) * 10));
        matchEngwSaw.status = `RSAW need ${target - saw_r_chase} runs from ${ballsRemaining} balls. RSAW: ${saw_r_chase}/${saw_w_chase} (${saw_o_chase} overs).`;
      } else {
        matchEngwSaw.matchEnded = true;
        if (saw_r_chase >= target) {
          matchEngwSaw.status = `South Africa Women won by ${10 - saw_w_chase} wickets! RSAW: ${saw_r_chase}/${saw_w_chase} (${saw_o_chase} overs), ENGW: ${engw_r}/${engw_w} (${engw_o} overs).`;
        } else {
          matchEngwSaw.status = `England Women won by ${engw_r - saw_r_chase} runs! ENGW: ${engw_r}/${engw_w} (${engw_o} overs), RSAW: ${saw_r_chase}/${saw_w_chase} (${saw_o_chase} overs).`;
        }
      }
    }
  }

  // 5. Royal Challengers Bengaluru vs Kolkata Knight Riders T20
  const matchRcbKkr = mockMatches.find(m => m.id === "live-rcb-kkr-2026");
  if (matchRcbKkr && !matchRcbKkr.matchEnded) {
    if (!rcb_is_kkr_chasing) {
      if (rcb_o < 20.0 && rcb_w < 10) {
        rcb_o = incrementOver(rcb_o);
        const runs = getRuns();
        rcb_r += runs;
        if (Math.random() < 0.6) {
          rcb_vScore += runs;
          rcb_vBalls += 1;
        }
        if (Math.random() < 0.04 && rcb_w < 9) {
          rcb_w += 1;
        }
        matchRcbKkr.score = [{ r: rcb_r, w: rcb_w, o: rcb_o, inning: "Royal Challengers Bengaluru Inning 1" }];
        matchRcbKkr.status = `RCB: ${rcb_r}/${rcb_w} (${rcb_o} overs). Virat Kohli ${rcb_vScore}* (${rcb_vBalls}). RCB opted to bat.`;
      } else {
        rcb_is_kkr_chasing = true;
      }
    } else {
      const target = rcb_r + 1;
      if (kkr_o_chase < 20.0 && kkr_r_chase < target && kkr_w_chase < 10) {
        kkr_o_chase = incrementOver(kkr_o_chase);
        const runs = getRuns();
        kkr_r_chase += runs;
        if (Math.random() < 0.04 && kkr_w_chase < 10) {
          kkr_w_chase += 1;
        }
        matchRcbKkr.score = [
          { r: rcb_r, w: rcb_w, o: rcb_o, inning: "Royal Challengers Bengaluru Inning 1" },
          { r: kkr_r_chase, w: kkr_w_chase, o: kkr_o_chase, inning: "Kolkata Knight Riders Inning 1" }
        ];
        const ballsRemaining = Math.round((20 - Math.floor(kkr_o_chase)) * 6 - ((kkr_o_chase - Math.floor(kkr_o_chase)) * 10));
        matchRcbKkr.status = `KKR need ${target - kkr_r_chase} runs from ${ballsRemaining} balls. KKR: ${kkr_r_chase}/${kkr_w_chase} (${kkr_o_chase} overs).`;
      } else {
        matchRcbKkr.matchEnded = true;
        if (kkr_r_chase >= target) {
          matchRcbKkr.status = `Kolkata Knight Riders won by ${10 - kkr_w_chase} wickets! KKR: ${kkr_r_chase}/${kkr_w_chase} (${kkr_o_chase} overs), RCB: ${rcb_r}/${rcb_w} (${rcb_o} overs).`;
        } else {
          matchRcbKkr.status = `Royal Challengers Bengaluru won by ${rcb_r - kkr_r_chase} runs! RCB: ${rcb_r}/${rcb_w} (${rcb_o} overs), KKR: ${kkr_r_chase}/${kkr_w_chase} (${kkr_o_chase} overs).`;
        }
      }
    }
  }

  // 6. England vs India Test
  const matchEngInd = mockMatches.find(m => m.id === "live-eng-ind-test-2026");
  if (matchEngInd && !matchEngInd.matchEnded) {
    if (eng_ind_o < 90.0 && eng_ind_w < 10) {
      eng_ind_o = incrementOver(eng_ind_o);
      const runs = getRuns();
      eng_ind_r += runs;
      if (Math.random() < 0.6) {
        eng_ind_jScore += runs;
        eng_ind_jBalls += 1;
      }
      if (Math.random() < 0.02 && eng_ind_w < 10) {
        eng_ind_w += 1;
      }
      matchEngInd.score = [{ r: eng_ind_r, w: eng_ind_w, o: eng_ind_o, inning: "India Inning 1" }];
      matchEngInd.status = `Day 1: IND: ${eng_ind_r}/${eng_ind_w} (${eng_ind_o} overs). Yashasvi Jaiswal ${eng_ind_jScore}* (${eng_ind_jBalls}), Rohit Sharma 38. England opted to bowl.`;
    } else {
      matchEngInd.matchEnded = true;
      matchEngInd.status = `Stumps - Day 1. IND: ${eng_ind_r}/${eng_ind_w} (${eng_ind_o} overs). Yashasvi Jaiswal ${eng_ind_jScore}* (${eng_ind_jBalls}).`;
    }
  }

  // 7. Surrey vs Somerset T20
  const matchSurSom = mockMatches.find(m => m.id === "live-surrey-somerset-2026");
  if (matchSurSom && !matchSurSom.matchEnded) {
    if (!sur_som_is_som_chasing) {
      if (sur_som_o < 20.0 && sur_som_w < 10) {
        sur_som_o = incrementOver(sur_som_o);
        const runs = getRuns();
        sur_som_r += runs;
        if (Math.random() < 0.6) {
          sur_som_jScore += runs;
          sur_som_jBalls += 1;
        }
        if (Math.random() < 0.04 && sur_som_w < 9) {
          sur_som_w += 1;
        }
        matchSurSom.score = [{ r: sur_som_r, w: sur_som_w, o: sur_som_o, inning: "Surrey Inning 1" }];
        matchSurSom.status = `SUR: ${sur_som_r}/${sur_som_w} (${sur_som_o} overs). Will Jacks ${sur_som_jScore}* (${sur_som_jBalls}). Surrey chose to bat.`;
      } else {
        sur_som_is_som_chasing = true;
      }
    } else {
      const target = sur_som_r + 1;
      if (som_o_chase < 20.0 && som_r_chase < target && som_w_chase < 10) {
        som_o_chase = incrementOver(som_o_chase);
        const runs = getRuns();
        som_r_chase += runs;
        if (Math.random() < 0.04 && som_w_chase < 10) {
          som_w_chase += 1;
        }
        matchSurSom.score = [
          { r: sur_som_r, w: sur_som_w, o: sur_som_o, inning: "Surrey Inning 1" },
          { r: som_r_chase, w: som_w_chase, o: som_o_chase, inning: "Somerset Inning 1" }
        ];
        const ballsRemaining = Math.round((20 - Math.floor(som_o_chase)) * 6 - ((som_o_chase - Math.floor(som_o_chase)) * 10));
        matchSurSom.status = `SOM need ${target - som_r_chase} runs from ${ballsRemaining} balls. SOM: ${som_r_chase}/${som_w_chase} (${som_o_chase} overs).`;
      } else {
        matchSurSom.matchEnded = true;
        if (som_r_chase >= target) {
          matchSurSom.status = `Somerset won by ${10 - som_w_chase} wickets! SOM: ${som_r_chase}/${som_w_chase} (${som_o_chase} overs), SUR: ${sur_som_r}/${sur_som_w} (${sur_som_o} overs).`;
        } else {
          matchSurSom.status = `Surrey won by ${sur_som_r - som_r_chase} runs! SUR: ${sur_som_r}/${sur_som_w} (${sur_som_o} overs), SOM: ${som_r_chase}/${som_w_chase} (${som_o_chase} overs).`;
        }
      }
    }
  }

  // 8. Texas Super Kings vs Seattle Orcas
  const matchTskSo = mockMatches.find(m => m.id === "live-tsk-so-2026");
  if (matchTskSo && !matchTskSo.matchEnded) {
    if (!tsk_so_is_so_chasing) {
      if (tsk_so_o < 20.0 && tsk_so_w < 10) {
        tsk_so_o = incrementOver(tsk_so_o);
        const runs = getRuns();
        tsk_so_r += runs;
        if (Math.random() < 0.6) {
          tsk_so_fScore += runs;
          tsk_so_fBalls += 1;
        }
        if (Math.random() < 0.04 && tsk_so_w < 9) {
          tsk_so_w += 1;
        }
        matchTskSo.score = [{ r: tsk_so_r, w: tsk_so_w, o: tsk_so_o, inning: "Texas Super Kings Inning 1" }];
        matchTskSo.status = `TSK: ${tsk_so_r}/${tsk_so_w} (${tsk_so_o} overs). Faf du Plessis ${tsk_so_fScore}* (${tsk_so_fBalls}). Seattle Orcas opted to bowl.`;
      } else {
        tsk_so_is_so_chasing = true;
      }
    } else {
      const target = tsk_so_r + 1;
      if (so_o_chase < 20.0 && so_r_chase < target && so_w_chase < 10) {
        so_o_chase = incrementOver(so_o_chase);
        const runs = getRuns();
        so_r_chase += runs;
        if (Math.random() < 0.04 && so_w_chase < 10) {
          so_w_chase += 1;
        }
        matchTskSo.score = [
          { r: tsk_so_r, w: tsk_so_w, o: tsk_so_o, inning: "Texas Super Kings Inning 1" },
          { r: so_r_chase, w: so_w_chase, o: so_o_chase, inning: "Seattle Orcas Inning 1" }
        ];
        const ballsRemaining = Math.round((20 - Math.floor(so_o_chase)) * 6 - ((so_o_chase - Math.floor(so_o_chase)) * 10));
        matchTskSo.status = `Seattle Orcas need ${target - so_r_chase} runs from ${ballsRemaining} balls. SO: ${so_r_chase}/${so_w_chase} (${so_o_chase} overs).`;
      } else {
        matchTskSo.matchEnded = true;
        if (so_r_chase >= target) {
          matchTskSo.status = `Seattle Orcas won by ${10 - so_w_chase} wickets! SO: ${so_r_chase}/${so_w_chase} (${so_o_chase} overs), TSK: ${tsk_so_r}/${tsk_so_w} (${tsk_so_o} overs).`;
        } else {
          matchTskSo.status = `Texas Super Kings won by ${tsk_so_r - so_r_chase} runs! TSK: ${tsk_so_r}/${tsk_so_w} (${tsk_so_o} overs), SO: ${so_r_chase}/${so_w_chase} (${so_o_chase} overs).`;
        }
      }
    }
  }
}

// Update live matches every 8 seconds
setInterval(runCricketSimulation, 8000);

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined in the environment.");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// Helper function to parse score string (e.g. "108/10 (13.2)") into MatchScore object
function parseScoreString(scoreStr: string, teamName: string) {
  if (!scoreStr) return null;
  // Match runs/wickets (overs) e.g., "108/10 (13.2)"
  const fullMatch = scoreStr.match(/(\d+)\/(\d+)\s*\((\d+(?:\.\d+)?)\)/);
  if (fullMatch) {
    return {
      r: parseInt(fullMatch[1], 10),
      w: parseInt(fullMatch[2], 10),
      o: parseFloat(fullMatch[3]),
      inning: `${teamName} Inning 1`
    };
  }
  // Match runs/wickets only e.g., "108/10"
  const runsWickets = scoreStr.match(/(\d+)\/(\d+)/);
  if (runsWickets) {
    return {
      r: parseInt(runsWickets[1], 10),
      w: parseInt(runsWickets[2], 10),
      o: 0,
      inning: `${teamName} Inning 1`
    };
  }
  // Match runs (overs) e.g., "108 (13.2)"
  const runsOvers = scoreStr.match(/(\d+)\s*\((\d+(?:\.\d+)?)\)/);
  if (runsOvers) {
    return {
      r: parseInt(runsOvers[1], 10),
      w: 0,
      o: parseFloat(runsOvers[2]),
      inning: `${teamName} Inning 1`
    };
  }
  // Match just runs e.g., "108"
  const runsOnly = scoreStr.match(/^(\d+)$/);
  if (runsOnly) {
    return {
      r: parseInt(runsOnly[1], 10),
      w: 0,
      o: 0,
      inning: `${teamName} Inning 1`
    };
  }
  return null;
}

// Normalize cricScore endpoint items to the client-facing Match format
function normalizeCricScore(item: any) {
  const score = [];
  if (item.t1s) {
    const s1 = parseScoreString(item.t1s, item.t1);
    if (s1) score.push(s1);
  }
  if (item.t2s) {
    const s2 = parseScoreString(item.t2s, item.t2);
    if (s2) score.push(s2);
  }

  const t1Clean = item.t1.replace(/\s*\[.*?\]/g, "").trim();
  const t2Clean = item.t2.replace(/\s*\[.*?\]/g, "").trim();

  const t1Short = item.t1.match(/\[(.*?)\]/)?.[1] || t1Clean.substring(0, 3).toUpperCase();
  const t2Short = item.t2.match(/\[(.*?)\]/)?.[1] || t2Clean.substring(0, 3).toUpperCase();

  return {
    id: item.id,
    name: `${t1Clean} vs ${t2Clean}${item.series ? `, ${item.series}` : ""}`,
    matchType: item.matchType || "t20",
    status: item.status || "Match status unavailable",
    venue: item.series || "International Cricket Ground",
    date: item.dateTimeGMT ? item.dateTimeGMT.split("T")[0] : new Date().toISOString().split("T")[0],
    dateTimeGMT: item.dateTimeGMT || new Date().toISOString(),
    teams: [t1Clean, t2Clean],
    teamInfo: [
      { name: t1Clean, shortname: t1Short, img: item.t1img || "https://h.cricapi.com/img/icon512.png" },
      { name: t2Clean, shortname: t2Short, img: item.t2img || "https://h.cricapi.com/img/icon512.png" }
    ],
    score: score.length > 0 ? score : undefined,
    series_id: item.series || "cric-score-series",
    fantasyEnabled: false,
    bbbEnabled: false,
    hasSquad: false,
    matchStarted: item.ms === "live" || item.ms === "result" || !!(item.t1s || item.t2s),
    matchEnded: item.ms === "result"
  };
}

// API Routes



const localMockPlayerDetails: Record<string, any> = {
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

// Player Search Endpoint
app.get("/api/players", async (req, res) => {
  const search = (req.query.search as string || "").trim();
  const apiKey = process.env.cric_score || process.env.CRIC_SCORE || process.env.Current_matches || process.env.current_matches || process.env.CRICKET_API_KEY;

  if (!search) {
    return res.json({ status: "success", data: [] });
  }

  if (!apiKey) {
    const filtered = mockPlayers.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.country.toLowerCase().includes(search.toLowerCase()));
    return res.json({ status: "success", data: filtered, source: "mock" });
  }

  try {
    const response = await fetch(`https://api.cricapi.com/v1/players?apikey=${apiKey}&search=${encodeURIComponent(search)}`);
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const result = await response.json();
    if (result.status === "success" && Array.isArray(result.data)) {
      return res.json({ status: "success", data: result.data, source: "live" });
    }
    const filtered = mockPlayers.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.country.toLowerCase().includes(search.toLowerCase()));
    return res.json({ status: "success", data: filtered, source: "mock_fallback" });
  } catch (err: any) {
    console.log("[CricAPI Info] Problem searching players:", err.message);
    const filtered = mockPlayers.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.country.toLowerCase().includes(search.toLowerCase()));
    return res.json({ status: "success", data: filtered, source: "mock_fallback" });
  }
});

// Player Details Endpoint
app.get("/api/players/info", async (req, res) => {
  const id = req.query.id as string || "";
  const apiKey = process.env.cric_score || process.env.CRIC_SCORE || process.env.Current_matches || process.env.current_matches || process.env.CRICKET_API_KEY;

  if (!id) {
    return res.status(400).json({ error: "Player ID is required" });
  }

  if (mockPlayerDetails[id] || !apiKey) {
    const details = mockPlayerDetails[id] || mockPlayerDetails["c61d247d-7f77-452c-b495-2813a9cd0ac4"];
    return res.json({ status: "success", data: details, source: "mock" });
  }

  try {
    const response = await fetch(`https://api.cricapi.com/v1/players_info?apikey=${apiKey}&id=${id}`);
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const result = await response.json();
    if (result.status === "success" && result.data) {
      return res.json({ status: "success", data: result.data, source: "live" });
    }
    const details = mockPlayerDetails[id] || mockPlayerDetails["c61d247d-7f77-452c-b495-2813a9cd0ac4"];
    return res.json({ status: "success", data: details, source: "mock_fallback" });
  } catch (err: any) {
    console.log("[CricAPI Info] Problem fetching player details:", err.message);
    const details = mockPlayerDetails[id] || mockPlayerDetails["c61d247d-7f77-452c-b495-2813a9cd0ac4"];
    return res.json({ status: "success", data: details, source: "mock_fallback" });
  }
});

const mockSeriesInfo: Record<string, any> = {
  "ipl-2026-series": {
    id: "ipl-2026-series",
    name: "Indian Premier League 2026 (IPL)",
    startdate: "2026-03-22",
    enddate: "2026-05-26",
    odi: 0,
    t20: 74,
    test: 0,
    squads: 10,
    matches: 74
  },
  "ind-aus-2026-series": {
    id: "ind-aus-2026-series",
    name: "India Tour of Australia 2026",
    startdate: "2026-11-22",
    enddate: "2027-01-07",
    odi: 3,
    t20: 3,
    test: 5,
    squads: 2,
    matches: 11
  },
  "pak-nz-2026-series": {
    id: "pak-nz-2026-series",
    name: "Pakistan Tour of New Zealand 2026",
    startdate: "2026-01-12",
    enddate: "2026-01-25",
    odi: 3,
    t20: 5,
    test: 0,
    squads: 2,
    matches: 8
  },
  "ashes-2026-series": {
    id: "ashes-2026-series",
    name: "The Ashes Series 2026",
    startdate: "2026-06-15",
    enddate: "2026-07-31",
    odi: 0,
    t20: 0,
    test: 5,
    squads: 2,
    matches: 5
  },
  "ind-eng-test-2026-series": {
    id: "ind-eng-test-2026-series",
    name: "India Tour of England 2026",
    startdate: "2026-07-01",
    enddate: "2026-08-15",
    odi: 0,
    t20: 0,
    test: 5,
    squads: 2,
    matches: 5
  },
  "vitality-blast-2026": {
    id: "vitality-blast-2026",
    name: "Vitality Blast T20 2026",
    startdate: "2026-05-20",
    enddate: "2026-07-15",
    odi: 0,
    t20: 126,
    test: 0,
    squads: 18,
    matches: 126
  },
  "mlc-2026": {
    id: "mlc-2026",
    name: "Major League Cricket 2026 (MLC)",
    startdate: "2026-07-01",
    enddate: "2026-07-28",
    odi: 0,
    t20: 21,
    test: 0,
    squads: 6,
    matches: 21
  },
  "pak-sa-2026-series": {
    id: "pak-sa-2026-series",
    name: "South Africa Tour of Pakistan 2026",
    startdate: "2026-10-10",
    enddate: "2026-11-05",
    odi: 3,
    t20: 3,
    test: 2,
    squads: 2,
    matches: 8
  },
  "ban-afg-2026-series": {
    id: "ban-afg-2026-series",
    name: "Afghanistan Tour of Bangladesh 2026",
    startdate: "2026-06-15",
    enddate: "2026-07-05",
    odi: 3,
    t20: 3,
    test: 0,
    squads: 2,
    matches: 6
  },
  "tri-series-2026": {
    id: "tri-series-2026",
    name: "T20I Tri-Series 2026",
    startdate: "2026-07-01",
    enddate: "2026-07-10",
    odi: 0,
    t20: 7,
    test: 0,
    squads: 3,
    matches: 7
  },
  "bbl-2026": {
    id: "bbl-2026",
    name: "Big Bash League 2026 (BBL)",
    startdate: "2026-12-10",
    enddate: "2027-01-28",
    odi: 0,
    t20: 44,
    test: 0,
    squads: 8,
    matches: 44
  },
  "t20-wc-2024": {
    id: "t20-wc-2024",
    name: "ICC Men's T20 World Cup 2024",
    startdate: "2024-06-01",
    enddate: "2024-06-29",
    odi: 0,
    t20: 55,
    test: 0,
    squads: 20,
    matches: 55
  },
  "odi-wc-2023": {
    id: "odi-wc-2023",
    name: "ICC Men's Cricket World Cup 2023",
    startdate: "2023-10-05",
    enddate: "2023-11-19",
    odi: 48,
    t20: 0,
    test: 0,
    squads: 10,
    matches: 48
  },
  "odi-wc-2019": {
    id: "odi-wc-2019",
    name: "ICC Cricket World Cup 2019",
    startdate: "2019-05-30",
    enddate: "2019-07-14",
    odi: 48,
    t20: 0,
    test: 0,
    squads: 10,
    matches: 48
  },
  "ipl-2023-series": {
    id: "ipl-2023-series",
    name: "Indian Premier League 2023 (IPL)",
    startdate: "2023-03-31",
    enddate: "2023-05-29",
    odi: 0,
    t20: 74,
    test: 0,
    squads: 10,
    matches: 74
  },
  "ipl-2024-series": {
    id: "ipl-2024-series",
    name: "Indian Premier League 2024 (IPL)",
    startdate: "2024-03-22",
    enddate: "2024-05-26",
    odi: 0,
    t20: 74,
    test: 0,
    squads: 10,
    matches: 74
  }
};

// Series Info Endpoint
app.get(["/api/series_info", "/api/serie_info"], async (req, res) => {
  const id = (req.query.id as string || "").trim();
  const apiKey = process.env.cric_score || process.env.CRIC_SCORE || process.env.Current_matches || process.env.current_matches || process.env.CRICKET_API_KEY;

  if (!id) {
    return res.status(400).json({ error: "Series ID is required" });
  }

  const fallback = mockSeriesInfo[id] || mockSeriesInfo["ipl-2026-series"];

  if (!apiKey) {
    return res.json({ status: "success", data: { info: fallback }, source: "mock" });
  }

  try {
    const response = await fetch(`https://api.cricapi.com/v1/series_info?apikey=${apiKey}&id=${id}`);
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const result = await response.json();
    if (result.status === "success" && result.data) {
      return res.json({ status: "success", data: result.data, source: "live" });
    }
    return res.json({ status: "success", data: { info: fallback }, source: "mock_fallback" });
  } catch (err: any) {
    console.log("[CricAPI Info] Problem fetching series details:", err.message);
    return res.json({ status: "success", data: { info: fallback }, source: "mock_fallback" });
  }
});

// Get live matches
app.get("/api/matches", async (req, res) => {
  // Check the API key from environment variables
  const apiKey = process.env.cric_score || process.env.CRIC_SCORE || process.env.Current_matches || process.env.current_matches || process.env.CRICKET_API_KEY;

  if (!apiKey) {
    console.log("No CricketData API key found. Using rich mock data.");
    return res.json({
      status: "success",
      data: mockMatches,
      source: "mock",
      message: "Mock data active: Set 'cric_score' or 'Current_matches' variable in settings for live API scores."
    });
  }

  let currentMatchesList: any[] = [];
  let cricScoreMatchesList: any[] = [];

  try {
    const [currRes, scoreRes] = await Promise.allSettled([
      fetch(`https://api.cricapi.com/v1/currentMatches?apikey=${apiKey}`),
      fetch(`https://api.cricapi.com/v1/cricScore?apikey=${apiKey}`)
    ]);

    if (currRes.status === "fulfilled" && currRes.value.ok) {
      try {
        const currData = await currRes.value.json();
        if (currData.status === "success" && Array.isArray(currData.data)) {
          currentMatchesList = currData.data;
        } else if (currData.reason) {
          console.log("[CricAPI Info] currentMatches returned status details:", currData.reason);
        }
      } catch (err: any) {
        console.log("[CricAPI Info] Could not parse currentMatches JSON:", err.message);
      }
    }

    if (scoreRes.status === "fulfilled" && scoreRes.value.ok) {
      try {
        const scoreData = await scoreRes.value.json();
        if (scoreData.status === "success" && Array.isArray(scoreData.data)) {
          cricScoreMatchesList = scoreData.data;
        } else if (scoreData.reason) {
          console.log("[CricAPI Info] cricScore returned status details:", scoreData.reason);
        }
      } catch (err: any) {
        console.log("[CricAPI Info] Could not parse cricScore JSON:", err.message);
      }
    }

    if (currentMatchesList.length === 0 && cricScoreMatchesList.length === 0) {
      console.log("Both live cricket endpoints returned no data. Using mock fallback.");
      return res.json({
        status: "success",
        data: mockMatches,
        source: "mock_fallback",
        message: "No live data returned from APIs. Utilizing high-fidelity mock matches."
      });
    }

    const mergedMatchesMap = new Map<string, any>();

    // 1. Populate map with normalized cricScore items (they have great image/live score info)
    for (const item of cricScoreMatchesList) {
      if (item && item.id) {
        mergedMatchesMap.set(item.id, normalizeCricScore(item));
      }
    }

    // 2. Overlay currentMatches items (they have more detailed metadata like venues, squads, and fantasy flags)
    for (const match of currentMatchesList) {
      if (match && match.id) {
        const existing = mergedMatchesMap.get(match.id);
        if (existing) {
          // Keep rich currentMatches fields like venue, date, squad/fantasy flags
          // But prioritize scores or team names from whichever looks more complete
          const merged = {
            ...existing,
            ...match,
            teamInfo: (match.teamInfo || []).map((ti: any, idx: number) => {
              const extTi = existing.teamInfo?.[idx];
              return {
                name: ti.name || extTi?.name || "",
                shortname: ti.shortname || extTi?.shortname || "",
                img: ti.img && !ti.img.includes("icon512.png") ? ti.img : (extTi?.img || ti.img)
              };
            }),
            score: (match.score && match.score.length > 0) ? match.score : existing.score
          };
          mergedMatchesMap.set(match.id, merged);
        } else {
          mergedMatchesMap.set(match.id, match);
        }
      }
    }

    const mergedData = Array.from(mergedMatchesMap.values());

    return res.json({
      status: "success",
      data: mergedData,
      source: "live"
    });

  } catch (error: any) {
    console.log("[CricAPI Info] Problem fetching live matches from CricAPI:", error.message);
    return res.json({
      status: "success",
      data: mockMatches,
      source: "mock_fallback",
      message: `Could not fetch live matches: ${error.message}. Showing fallback data.`
    });
  }
});

// GET dynamic, automatically updating cricket news
app.get("/api/news", async (req, res) => {
  const apiKey = process.env.cric_score || process.env.CRIC_SCORE || process.env.Current_matches || process.env.current_matches || process.env.CRICKET_API_KEY;
  let matchesList = mockMatches;

  if (apiKey) {
    try {
      const response = await fetch(`https://api.cricapi.com/v1/currentMatches?apikey=${apiKey}`);
      if (response.ok) {
        const currData = await response.json();
        if (currData.status === "success" && Array.isArray(currData.data)) {
          matchesList = currData.data;
        }
      }
    } catch (err) {
      console.log("[CricAPI News Feed] Problem fetching matches for news:", err);
    }
  }

  // Generate dynamic live articles from matches
  const dynamicArticles: any[] = [];
  matchesList.forEach((match, index) => {
    if (match.matchStarted && !match.matchEnded) {
      const teams = match.teams || [];
      if (teams.length >= 2) {
        const scoreText = match.status || "";
        const venue = match.venue || "";
        let headline = `${teams[0]} vs ${teams[1]}: High-octane clash unfolds at ${venue.split(',')[0]}`;
        let summary = `The battle intensifies as ${teams[0]} and ${teams[1]} face off. Current status: ${scoreText}. Fans are treated to top-tier cricketing action under the stadium floodlights.`;
        let tag = "Live Match";

        if (match.series_id === "ipl-2026-series" || match.name?.toLowerCase().includes("ipl")) {
          tag = "IPL 2026";
        } else if (match.series_id === "ind-aus-2026-series" || match.name?.toLowerCase().includes("india vs australia")) {
          tag = "Ind vs Aus";
        } else if (match.series_id === "pak-nz-2026-series" || match.name?.toLowerCase().includes("pakistan")) {
          tag = "Pak vs NZ";
        }

        if (scoreText.includes("Virat Kohli")) {
          headline = `Kohli masterclass in progress: Unbeaten knock anchors innings at ${venue.split(',')[0]}`;
          summary = `Indian batting icon Virat Kohli is leading from the front. ${scoreText} The stadium is roaring with every boundary as the opposition searches for answers.`;
        } else if (scoreText.includes("runs to win") || scoreText.includes("need")) {
          headline = `Thrilling finish loading! Intense run chase underway between ${teams[0]} and ${teams[1]}`;
          summary = `We are heading for a nail-biting conclusion. ${scoreText} Spinners are getting extra grip from the surface, turning the match on its head.`;
        }

        dynamicArticles.push({
          id: `dynamic-match-${match.id}-${index}`,
          title: headline,
          summary: summary,
          source: "CricMob Arena Live",
          time: "Just now",
          tag: tag,
          url: "#",
          isLive: true
        });
      }
    }
  });

  // Base list of premium articles
  const baseArticles = [
    {
      id: "news-static-1",
      title: "Maharaja Trophy T20: High-voltage drama in KSCA Hubli ground as Shivamogga Yodhas edge out Gulbarga Mystics by 1 run",
      summary: "A thrilling final-over clash saw the Shivamogga Yodhas emerge victorious by a hair’s breadth under the VJD Method after rain interrupted play.",
      source: "KSCA Sports Desk",
      time: "15 minutes ago",
      tag: "Maharaja Trophy",
      url: "#"
    },
    {
      id: "news-static-2",
      title: "ICC Women’s T20 World Cup: England face South Africa in blockbuster 2nd Semi-Final clash at Kennington Oval",
      summary: "England Women won the toss and elected to bat first against a formidable South African bowling attack in this highly anticipated knockout encounter.",
      source: "CricGlobe",
      time: "45 minutes ago",
      tag: "T20 World Cup",
      url: "#"
    },
    {
      id: "news-static-3",
      title: "Major League Cricket: Washington Freedom secure playoff spot after comfortable 6-wicket win over Knight Riders",
      summary: "An outstanding bowling spell followed by a solid half-century partnership sealed a top playoff seed for the Washington Freedom at Pomona.",
      source: "MLC Media",
      time: "2 hours ago",
      tag: "MLC Playoffs",
      url: "#"
    },
    {
      id: "news-static-4",
      title: "IPL 2027 Mega-Auction: Franchises finalize retention lists; massive structural rule shifts announced",
      summary: "In an effort to level the playing field, the BCCI has announced key changes to retention limits and RTM structures ahead of the upcoming mega-auction.",
      source: "InsideCricket",
      time: "4 hours ago",
      tag: "IPL Retention",
      url: "#"
    },
    {
      id: "news-static-5",
      title: "Exclusive: Mitchell Starc doubtful for opening Test of Border-Gavaskar Trophy due to hamstring strain",
      summary: "Australia's premier fast bowler suffered a minor tweak in his hamstring during yesterday's training session. Cricket Australia is monitoring his recovery.",
      source: "Fox Cricket",
      time: "6 hours ago",
      tag: "Injury Update",
      url: "#"
    },
    {
      id: "news-static-6",
      title: "Jasprit Bumrah opens up about his lethal yorker technique: 'It is about consistency, not just raw pace'",
      summary: "The Indian speedster shares insights into how he perfects his toe-crushing yorkers and manages his workload across all three formats.",
      source: "CricMob Exclusive",
      time: "8 hours ago",
      tag: "Interviews",
      url: "#"
    },
    {
      id: "news-static-7",
      title: "Vitality Blast: Surrey seal quarter-final berth after dominant run-chase against Somerset at Taunton",
      summary: "Surrey's openers put on an exhibition of explosive hitting, chasing down a daunting target of 195 in just 16.3 overs with wickets to spare.",
      source: "Sky Sports Cricket",
      time: "12 hours ago",
      tag: "Vitality Blast",
      url: "#"
    },
    {
      id: "news-static-8",
      title: "BCCI announces enhanced daily match fees for domestic cricketers; pay gap narrowed further",
      summary: "In a massive boost for domestic cricket, male and female players will receive an increased daily allowance and matched infrastructure support.",
      source: "BCCI Bulletin",
      time: "1 day ago",
      tag: "Domestic Cricket",
      url: "#"
    },
    {
      id: "news-static-9",
      title: "Legends League Cricket: Sachin Tendulkar confirmed to captain India Maharajas in upcoming tournament in Doha",
      summary: "The Master Blaster is set to return to the 22 yards to lead a stellar lineup of retired cricket legends in a competitive T20 league next month.",
      source: "Legends Sports",
      time: "1 day ago",
      tag: "Legends League",
      url: "#"
    },
    {
      id: "news-static-10",
      title: "The Ashes 2026: Ben Stokes plays down captaincy pressure, promises 'more ultra-aggressive brand of cricket'",
      summary: "The England skipper speaks to reporters at Lord's, indicating that the team will not back down from their Bazball approach despite criticism.",
      source: "CricGlobe",
      time: "2 days ago",
      tag: "The Ashes",
      url: "#"
    }
  ];

  // Rotate simulated breaking news every few minutes for real-time fidelity
  const simulatedBreakingNews = [
    {
      id: "news-breaking-1",
      title: "BREAKING: Babar Azam steps down as Pakistan white-ball captain ahead of upcoming ODI series",
      summary: "Babar Azam has announced his decision to resign from the captaincy to focus on his individual batting form and red-ball cricket commitments.",
      source: "PCB Press Office",
      time: "Just now",
      tag: "Breaking News",
      url: "#",
      isBreaking: true
    },
    {
      id: "news-breaking-2",
      title: "BREAKING: Lord's selected as host venue for ICC World Test Championship Final 2027",
      summary: "The International Cricket Council has confirmed that the iconic Lord's Cricket Ground will host the final showdown of the next WTC cycle.",
      source: "ICC Media Release",
      time: "Just now",
      tag: "WTC 2027",
      url: "#",
      isBreaking: true
    },
    {
      id: "news-breaking-3",
      title: "URGENT: Rashid Khan ruled out of upcoming T20I bilateral series due to minor lower back surgery",
      summary: "Afghanistan's superstar spinner Rashid Khan is set to undergo a minor back operation and will rest for 4-6 weeks to ensure full fitness.",
      source: "ACB Medical Team",
      time: "Just now",
      tag: "Player Alert",
      url: "#",
      isBreaking: true
    }
  ];

  const currentMinute = new Date().getMinutes();
  const breakingIndex = currentMinute % (simulatedBreakingNews.length + 1);

  const breakingItems = [];
  if (breakingIndex > 0 && breakingIndex <= simulatedBreakingNews.length) {
    const item = { ...simulatedBreakingNews[breakingIndex - 1] };
    const seconds = new Date().getSeconds();
    item.time = seconds < 15 ? 'Just now' : `${seconds}s ago`;
    breakingItems.push(item);
  }

  const allArticles = [...breakingItems, ...dynamicArticles, ...baseArticles];

  return res.json({
    status: "success",
    data: allArticles,
    timestamp: Date.now()
  });
});

// AI cricket commentator chat / commentary endpoint
app.post("/api/commentary", async (req, res) => {
  const { matchName, status, venue, scores, history, message } = req.body;

  try {
    const ai = getGeminiClient();

    // Create a rich context about the match
    const matchContext = `
You are 'CricBot', an expert, enthusiastic, and incredibly witty professional cricket commentator.
The user is asking you questions during a live match.

Active Match Details:
- Match: ${matchName}
- Status/Current State: ${status}
- Venue: ${venue}
- Current Scorelines: ${JSON.stringify(scores || "Not available yet")}

Instructions:
1. Speak in a real professional, high-energy stadium-commentator voice.
2. Mix in cricket terminology like "yorker", "googly", "long-on", "silly point", "maximum!", "into the crowd!", "howzat!".
3. Provide deep tactical insights or make hilarious observations based on the current score or the match state.
4. Keep the commentary highly engaging, short, and dynamic.
5. Do not write markdown titles or system prefixes in your response, just speak directly as the commentator.
6. Address the user's input directly in character.
`;

    const chatHistory = (history || []).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Add current prompt
    chatHistory.push({
      role: "user",
      parts: [{ text: `${matchContext}\n\nUser Question: ${message}` }]
    });

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: chatHistory
    });

    const responseText = result.text || "Splendid play! The batsman is checking his stance and the bowler looks ready. What a match we have on our hands!";
    return res.json({ reply: responseText });
  } catch (error: any) {
    console.error("Gemini API error:", error.message);
    
    // Friendly fallback in character in case GEMINI_API_KEY is missing
    const isKeyMissing = error.message.includes("GEMINI_API_KEY");
    const fallbackCommentary = isKeyMissing
      ? "🎙️ *The commentator leans into the microphone:* 'A magnificent shot over long-on! (Note: Set the GEMINI_API_KEY environment variable in settings to enable full interactive AI stadium commentary. I am running in local backup commentator mode right now!)'"
      : `🎙️ *Commentator static:* 'What a brilliant ball, but we seem to have a brief rain delay! (Error: ${error.message})'`;

    return res.json({ reply: fallbackCommentary });
  }
});

// Configure Vite or Static files serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CricMob full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
