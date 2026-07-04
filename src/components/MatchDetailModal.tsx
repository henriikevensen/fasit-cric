import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Cpu, Trophy, Calendar, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Match, ChatMessage } from '../types';

interface MatchDetailModalProps {
  match: Match | null;
  onClose: () => void;
}

export default function MatchDetailModal({ match, onClose }: MatchDetailModalProps) {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [seriesInfo, setSeriesInfo] = useState<any | null>(null);
  const [isLoadingSeries, setIsLoadingSeries] = useState(false);

  // Column 2 Tab Selection: 'chat' | 'simulator'
  const [col2Tab, setCol2Tab] = useState<'chat' | 'simulator'>('chat');

  // --- LIVE MATCH SIMULATOR STATES ---
  const [simMatchLength, setSimMatchLength] = useState<number>(5); // default 5 overs
  const [simOvers, setSimOvers] = useState<number>(0);
  const [simBalls, setSimBalls] = useState<number>(0);
  const [simRuns, setSimRuns] = useState<number>(0);
  const [simWickets, setSimWickets] = useState<number>(0);
  const [simInning, setSimInning] = useState<number>(1);
  const [simTarget, setSimTarget] = useState<number | null>(null);
  const [simFinished, setSimFinished] = useState<boolean>(false);
  const [simTimeline, setSimTimeline] = useState<any[]>([]);
  const [simIsAuto, setSimIsAuto] = useState<boolean>(false);
  const [simFlash, setSimFlash] = useState<{ type: 'four' | 'six' | 'wicket' | 'dot' | 'run'; text: string } | null>(null);

  const battingTeamName = simInning === 1 ? (match.teams?.[0] || 'Innings 1') : (match.teams?.[1] || 'Innings 2');
  const bowlingTeamName = simInning === 1 ? (match.teams?.[1] || 'Innings 2') : (match.teams?.[0] || 'Innings 1');

  const getTeamSquad = (teamName: string) => {
    const lower = teamName.toLowerCase();
    if (lower.includes('ind')) {
      return ['Virat Kohli', 'Rohit Sharma', 'Shubman Gill', 'KL Rahul', 'Ravindra Jadeja', 'Hardik Pandya', 'Rishabh Pant', 'Jasprit Bumrah', 'Mohammed Shami', 'Mohammed Siraj', 'Yuzvendra Chahal'];
    }
    if (lower.includes('aus')) {
      return ['Steve Smith', 'Travis Head', 'Glenn Maxwell', 'Mitchell Marsh', 'Marnus Labuschagne', 'Alex Carey', 'Marcus Stoinis', 'Pat Cummins', 'Mitchell Starc', 'Josh Hazlewood', 'Adam Zampa'];
    }
    if (lower.includes('eng')) {
      return ['Joe Root', 'Ben Stokes', 'Harry Brook', 'Jos Buttler', 'Jonny Bairstow', 'Liam Livingstone', 'Sam Curran', 'Mark Wood', 'Adil Rashid', 'Jofra Archer', 'Reece Topley'];
    }
    if (lower.includes('pak')) {
      return ['Babar Azam', 'Mohammad Rizwan', 'Fakhar Zaman', 'Saim Ayub', 'Iftikhar Ahmed', 'Imad Wasim', 'Shadab Khan', 'Shaheen Afridi', 'Naseem Shah', 'Haris Rauf', 'Abrar Ahmed'];
    }
    if (lower.includes('rsa') || lower.includes('south africa') || lower.includes('afrika')) {
      return ['Quinton de Kock', 'Reeza Hendricks', 'Aiden Markram', 'Heinrich Klaasen', 'David Miller', 'Tristan Stubbs', 'Marco Jansen', 'Kagiso Rabada', 'Gerald Coetzee', 'Keshav Maharaj', 'Anrich Nortje'];
    }
    if (lower.includes('nz') || lower.includes('new zealand') || lower.includes('zealand')) {
      return ['Devon Conway', 'Finn Allen', 'Kane Williamson', 'Daryl Mitchell', 'Glenn Phillips', 'Mark Chapman', 'Mitchell Santner', 'Trent Boult', 'Tim Southee', 'Matt Henry', 'Lockie Ferguson'];
    }
    if (lower.includes('wi') || lower.includes('west indies') || lower.includes('indier')) {
      return ['Brandon King', 'Johnson Charles', 'Nicholas Pooran', 'Shai Hope', 'Rovman Powell', 'Sherfane Rutherford', 'Andre Russell', 'Romario Shepherd', 'Alzarri Joseph', 'Gudakesh Motie', 'Shamar Joseph'];
    }
    return [
      `${teamName} Opener A`, `${teamName} Opener B`, `${teamName} Batsman C`, `${teamName} All-rounder D`,
      `${teamName} Keeper E`, `${teamName} Finisher F`, `${teamName} Bowler G`, `${teamName} Bowler H`,
      `${teamName} Bowler I`, `${teamName} Bowler J`, `${teamName} Bowler K`
    ];
  };

  const [battingSquad, setBattingSquad] = useState<string[]>([]);
  const [bowlingSquad, setBowlingSquad] = useState<string[]>([]);

  const [simBatsmen, setSimBatsmen] = useState<any[]>([]);
  const [simBowler, setSimBowler] = useState<any | null>(null);
  const [nextBatsmanIndex, setNextBatsmanIndex] = useState<number>(2);

  const initSimulator = (inningNum: number, targetScore: number | null = null) => {
    const batTeam = inningNum === 1 ? (match.teams?.[0] || 'Team A') : (match.teams?.[1] || 'Team B');
    const bowlTeam = inningNum === 1 ? (match.teams?.[1] || 'Team B') : (match.teams?.[0] || 'Team A');

    const batList = getTeamSquad(batTeam);
    const bowlList = getTeamSquad(bowlTeam);

    setBattingSquad(batList);
    setBowlingSquad(bowlList);

    setSimOvers(0);
    setSimBalls(0);
    setSimRuns(0);
    setSimWickets(0);
    setSimInning(inningNum);
    setSimTarget(targetScore);
    setSimFinished(false);
    setNextBatsmanIndex(2);

    setSimBatsmen([
      { name: batList[0], runs: 0, balls: 0, fours: 0, sixes: 0, active: true },
      { name: batList[1], runs: 0, balls: 0, fours: 0, sixes: 0, active: false }
    ]);

    setSimBowler({
      name: bowlList[8] || bowlList[bowlList.length - 1],
      overs: 0,
      balls: 0,
      maidens: 0,
      runs: 0,
      wickets: 0
    });

    if (inningNum === 1) {
      setSimTimeline([]);
    }
  };

  useEffect(() => {
    if (col2Tab === 'simulator' && simBatsmen.length === 0) {
      initSimulator(1, null);
    }
  }, [col2Tab]);

  const generateSimCommentary = (batsman: string, bowler: string, outcome: string | number) => {
    const bowlerSurname = bowler.split(' ').pop() || bowler;
    const batsmanSurname = batsman.split(' ').pop() || batsman;

    const sixComments = [
      `CRACK! Det er enormt! ${batsmanSurname} går nedover banen og hamrer ${bowlerSurname} dypt opp på tribunen! For et gigantisk slag!`,
      `RETT PÅ TRIBUNE! Et rent slag fra ${batsmanSurname}. Ballen flyr høyt over hodet på bowleren for en kjempeseks!`,
      `SENSASJONELT! ${batsmanSurname} leser lengden tidlig og sender ballen over mid-wicket-linjen. Spektakulær kraft!`,
      `Den går ut av stadion! ${batsmanSurname} utnytter farten perfekt, og vipper den over gjerdet for en fantastisk sekser!`
    ];

    const fourComments = [
      `NYDELIG! ${batsmanSurname} spiller en sublim cover drive. Ballen skyter gjennom forsvaret og raser av gårde til boundary!`,
      `ETT SPRETTE OG FIRE! Kort ball fra ${bowlerSurname}, ${batsmanSurname} står oppreist og drar den vakkert bak square leg.`,
      `Kant... og det blir runs! Ballen flyr forbi slip-feltet og triller over tauet for en grense. Viktige poeng!`,
      `Utrolige håndledd! ${batsmanSurname} pisker denne raske leveransen gjennom mid-on med presisjon. Ingen sjanse for utespillerne.`
    ];

    const wicketComments = [
      `UT! RENT BOWLET! ${bowlerSurname} sender av gårde en dødelig, tåknusende yorker! ${batsmanSurname} er for sen med gjerdet, og gjerdestolpene kastes i været!`,
      `UT! FANGT I DYPET! ${batsmanSurname} prøver å klarere gjerdet på long-on, men treffer ikke rent. Utespilleren rygger og gjør en strålende, rolig fangst!`,
      `UT! LBW! ${bowlerSurname} pitcher på god lengde og ballen svinger skarpt inn. ${batsmanSurname} blir fanget på streken og truffet på leggbeskytteren. Dommerens finger går rett i været!`,
      `UT! Ytterkant... og fanget! En strålende tregere ball fra ${bowlerSurname} lurer ${batsmanSurname}, som lukker slagflaten for tidlig. Enkel fangst for mid-off!`
    ];

    const runComments = [
      `Spilt forsiktig ut på off-side, de sprinter kjapt over for en singel. Flott samarbeid.`,
      `Plassert pent i gapet på dyp mid-wicket. De snur kjapt og løper aggressivt for å sikre to komfortable runs.`,
      `Strålende plassering! Feid fint forbi short-fine leg, og de løper hardt for å stjele tre runs før utespilleren får kastet ballen tilbake.`
    ];

    const dotComments = [
      `God lengdelevering rett utenfor off-stump, forsvart trygt tilbake nedover banen.`,
      `LURT! ${bowlerSurname} får litt utoversving på ballen, som suser rett forbi det svingende gjerdet til ${batsmanSurname}. Klassebowling!`,
      `En skarp bouncer! ${batsmanSurname} dukker unna i siste sekund og lar den gå trygt gjennom til keeperen.`,
      `Yorker-lengde! Blokkeres trygt tilbake til bowleren med et kontant slag. Ingen run.`
    ];

    if (outcome === 6) return sixComments[Math.floor(Math.random() * sixComments.length)];
    if (outcome === 4) return fourComments[Math.floor(Math.random() * fourComments.length)];
    if (outcome === 'W') return wicketComments[Math.floor(Math.random() * wicketComments.length)];
    if (outcome === 0) return dotComments[Math.floor(Math.random() * dotComments.length)];
    return runComments[Math.floor(Math.random() * runComments.length)];
  };

  const handleInningEnd = (runs: number, wickets: number, overs: number, balls: number, finalBatsmen: any[], finalTimeline: any[]) => {
    setSimOvers(overs);
    setSimBalls(balls);
    setSimRuns(runs);
    setSimWickets(wickets);
    setSimBatsmen(finalBatsmen);
    setSimTimeline(finalTimeline);

    if (simInning === 1) {
      const targetScore = runs + 1;
      setSimTarget(targetScore);
      setSimFinished(true);
      setSimIsAuto(false);
    } else {
      setSimFinished(true);
      setSimIsAuto(false);
    }
  };

  const handleBowlBall = () => {
    if (simFinished) return;

    const activeIdx = simBatsmen.findIndex(b => b.active);
    const inactiveIdx = simBatsmen.findIndex(b => !b.active);
    if (activeIdx === -1 || inactiveIdx === -1) return;

    const currentBatsman = simBatsmen[activeIdx];

    const rand = Math.random();
    let outcome: string | number = 0;
    if (rand < 0.35) outcome = 0;
    else if (rand < 0.70) outcome = 1;
    else if (rand < 0.81) outcome = 2;
    else if (rand < 0.83) outcome = 3;
    else if (rand < 0.90) outcome = 4;
    else if (rand < 0.95) outcome = 6;
    else outcome = 'W';

    let nextOvers = simOvers;
    let nextBalls = simBalls + 1;
    let nextWickets = simWickets;
    let nextRuns = simRuns;

    let batsmanRuns = currentBatsman.runs;
    let batsmanBalls = currentBatsman.balls + 1;
    let batsmanFours = currentBatsman.fours;
    let batsmanSixes = currentBatsman.sixes;

    let bowlerWickets = simBowler.wickets;
    let bowlerRunsConceded = simBowler.runs;
    let bowlerBalls = simBowler.balls + 1;

    let flashType: 'four' | 'six' | 'wicket' | 'dot' | 'run' = 'run';
    let flashText = '';

    if (outcome === 'W') {
      nextWickets += 1;
      bowlerWickets += 1;
      flashType = 'wicket';
      flashText = `OUT! ${currentBatsman.name} er ute!`;
    } else {
      const runVal = outcome as number;
      nextRuns += runVal;
      batsmanRuns += runVal;
      bowlerRunsConceded += runVal;
      if (outcome === 4) {
        batsmanFours += 1;
        flashType = 'four';
        flashText = 'FIRE! Strålende boundary!';
      } else if (outcome === 6) {
        batsmanSixes += 1;
        flashType = 'six';
        flashText = 'SEKS! Kjempeslag over tauet!';
      } else if (outcome === 0) {
        flashType = 'dot';
        flashText = 'Prikkball.';
      } else {
        flashType = 'run';
        flashText = `${runVal} run${runVal > 1 ? 's' : ''}`;
      }
    }

    setSimFlash({ type: flashType, text: flashText });
    setTimeout(() => setSimFlash(null), 1200);

    const updatedBatsmen = [...simBatsmen];
    updatedBatsmen[activeIdx] = {
      ...currentBatsman,
      runs: batsmanRuns,
      balls: batsmanBalls,
      fours: batsmanFours,
      sixes: batsmanSixes
    };

    const overStr = `${nextOvers}.${nextBalls}`;
    const commentaryText = generateSimCommentary(currentBatsman.name, simBowler.name, outcome);

    const timelineItem = {
      over: overStr,
      batsman: currentBatsman.name,
      bowler: simBowler.name,
      outcome: outcome,
      commentary: commentaryText,
      totalScore: `${nextRuns}/${nextWickets}`
    };
    const nextTimeline = [timelineItem, ...simTimeline];
    setSimTimeline(nextTimeline);

    let shouldRotation = false;
    if (outcome === 'W') {
      if (nextWickets >= 10) {
        handleInningEnd(nextRuns, nextWickets, nextOvers, nextBalls, updatedBatsmen, nextTimeline);
        return;
      } else {
        if (nextBatsmanIndex < battingSquad.length) {
          const newBatsmanName = battingSquad[nextBatsmanIndex];
          updatedBatsmen[activeIdx] = {
            name: newBatsmanName,
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            active: true
          };
          setNextBatsmanIndex(prev => prev + 1);
        } else {
          handleInningEnd(nextRuns, nextWickets, nextOvers, nextBalls, updatedBatsmen, nextTimeline);
          return;
        }
      }
    } else {
      const runVal = outcome as number;
      if (runVal === 1 || runVal === 3) {
        shouldRotation = true;
      }
    }

    let bowlerOvers = simBowler.overs;
    if (nextBalls >= 6) {
      nextOvers += 1;
      nextBalls = 0;
      bowlerOvers += 1;
      bowlerBalls = 0;
      shouldRotation = !shouldRotation;
    }

    const nextBowlerStats = {
      ...simBowler,
      overs: bowlerOvers,
      balls: bowlerBalls,
      runs: bowlerRunsConceded,
      wickets: bowlerWickets
    };

    if (nextBalls === 0 && nextOvers < simMatchLength && nextWickets < 10) {
      const bowlersOnly = bowlingSquad.slice(5);
      const randomBowlerName = bowlersOnly[Math.floor(Math.random() * bowlersOnly.length)] || bowlingSquad[bowlingSquad.length - 1];
      setSimBowler({
        name: randomBowlerName,
        overs: 0,
        balls: 0,
        maidens: 0,
        runs: 0,
        wickets: 0
      });
    } else {
      setSimBowler(nextBowlerStats);
    }

    if (shouldRotation && nextWickets < 10) {
      updatedBatsmen[activeIdx].active = false;
      updatedBatsmen[inactiveIdx].active = true;
    }

    setSimBatsmen(updatedBatsmen);
    setSimOvers(nextOvers);
    setSimBalls(nextBalls);
    setSimRuns(nextRuns);
    setSimWickets(nextWickets);

    if (simInning === 2 && simTarget !== null) {
      if (nextRuns >= simTarget) {
        setSimFinished(true);
        setSimIsAuto(false);
      } else if (nextOvers >= simMatchLength || nextWickets >= 10) {
        setSimFinished(true);
        setSimIsAuto(false);
      }
    } else {
      if (nextOvers >= simMatchLength || nextWickets >= 10) {
        handleInningEnd(nextRuns, nextWickets, nextOvers, nextBalls, updatedBatsmen, nextTimeline);
      }
    }
  };

  useEffect(() => {
    let timer: any = null;
    if (simIsAuto && !simFinished) {
      timer = setInterval(() => {
        handleBowlBall();
      }, 1500);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [simIsAuto, simFinished, simOvers, simBalls, simRuns, simWickets, simInning, simBatsmen, simBowler]);

  // Fetch Series Information
  useEffect(() => {
    if (match.series_id) {
      setIsLoadingSeries(true);
      fetch(`/api/series_info?id=${encodeURIComponent(match.series_id)}`)
        .then((res) => {
          if (!res.ok) throw new Error("Network response was not ok");
          return res.json();
        })
        .then((resData) => {
          if (resData.status === "success" && resData.data && resData.data.info) {
            setSeriesInfo(resData.data.info);
          }
        })
        .catch((err) => console.warn("Failed to fetch series info:", err))
        .finally(() => setIsLoadingSeries(false));
    } else {
      setSeriesInfo(null);
    }
  }, [match.series_id]);

  // Initialize messages with a greeting from CricBot
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        content: `🎙️ *CricBot takes the microphone and welcomes you:* Welcome to the commentary box! 

I am ready to provide you with insights, tactical details, and stadium reports for this exciting match: **${match.name}**! 

Ask me anything about this match, or click one of the quick buttons below for rapid analysis.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [match.id]);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = customMessage || chatInput;
    if (!textToSend.trim()) return;

    // Clear input if sending from form
    if (!customMessage) setChatInput('');

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/commentary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          matchName: match.name,
          status: match.status,
          venue: match.venue,
          scores: match.score,
          history: messages.slice(-10), // send last 10 messages for context
          message: textToSend
        })
      });

      if (!response.ok) throw new Error('Failed to fetch AI commentary');

      const data = await response.json();
      
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: 'model',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.warn("AI Commentary server offline. Generating intelligent local reply...", err.message);
      
      // Simulate a small typing delay to make it feel natural
      setTimeout(() => {
        setIsTyping(false);
        
        const q = textToSend.toLowerCase();
        let replyContent = '';
        
        if (q.includes('preview') || q.includes('tactical') || q.includes('taktisk')) {
          replyContent = `🎙️ **CricBot Tactical Analysis (Offline mode):** 
For **${match.name}** at **${match.venue || 'the main venue'}**, we are witnessing an intriguing tactical contest! 

* **Key Matchup:** The opening bowlers must find their line and length early to induce errors during the powerplay.
* **Pitch & Outfield:** The track at **${match.venue}** historically favors the team batting first, but a lightning-fast outfield means no target is completely safe. 
* **Strategy:** Expect frequent pace changes and spinners drying up the angles to choke the run rate.`;
        } else if (q.includes('favored') || q.includes('win') || q.includes('vinner') || q.includes('predict') || q.includes('spå')) {
          replyContent = `🎙️ **CricBot Match Prediction (Offline mode):** 
The current match status is: *"${match.status}"*.

Based on recent trends and head-to-head metrics at **${match.venue}**, the team establishing the strongest middle-over partnerships will hold the upper hand. The game is likely to go down to the final 4 death overs, where composure and nailing yorkers will make all the difference!`;
        } else if (q.includes('pitch') || q.includes('stadium') || q.includes('bane') || q.includes('dynamic')) {
          replyContent = `🎙️ **CricBot Pitch Report (Offline mode):** 
The track here at **${match.venue || 'the stadium'}** offers true bounce and consistent pace, giving batsmen a superb platform to execute shots if they apply themselves early on. 

As the match progresses, dry patches might offer turn, giving spinners some assistance in the second innings. The captain winning the toss will need to assess overhead conditions carefully!`;
        } else if (q.includes('reaction') || q.includes('drama') || q.includes('kommentar')) {
          replyContent = `🎙️ **CricBot Commentary Stream (Offline mode):** 
*"WHAT A BALL! ABSOLUTELY UNBELIEVABLE! 😱 The crowd at **${match.venue}** is going wild! That ball has cleared the ropes for a colossal six! What a magnificent stroke by the batsman! Absolute world-class drama at its finest!"*`;
        } else {
          replyContent = `🎙️ **CricBot Expert Panel (Offline mode):** 
Thank you for your question regarding **${match.name}**! 

The current score status is: *"${match.status}"*. It's a high-stakes match with everything to play for. Feel free to use the quick buttons below to extract rapid insights on tactics, pitch dynamics, or win forecasts!`;
        }
        
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            role: 'model',
            content: replyContent,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 850);
    }
  };

  const quickPrompts = [
    "Provide a detailed tactical preview.",
    "Which team is favored and why?",
    "Explain the stadium pitch dynamic here.",
    "Give me a dramatic commentator reaction!"
  ];

  if (!match) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      {/* Modal Card */}
      <div 
        className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl shadow-emerald-500/5"
        id={`match-modal-${match.id}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest ${
              match.matchType === 't20' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
              match.matchType === 'odi' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
              'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            }`}>
              {match.matchType}
            </span>
            <span className="text-xs text-slate-500 font-mono">ID: {match.id.substring(0, 8)}</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            id="close-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Container (Split Grid) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-0">
          {/* Column 1: Match Scoreboard and details */}
          <div className="flex flex-col gap-5 justify-between">
            {/* Core Info */}
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl font-bold font-display leading-snug text-white">
                {match.name}
              </h2>

              <div className="space-y-2 text-xs sm:text-sm text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{match.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>{match.date} &nbsp;|&nbsp; GMT: {new Date(match.dateTimeGMT).toLocaleTimeString()}</span>
                </div>
              </div>
            </div>

            {/* Scoreboard Visualizer */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Innings Scoreboard</span>
                <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                  {match.matchStarted && !match.matchEnded ? (
                    <>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 live-pulse-dot" />
                      <span className="font-semibold uppercase tracking-wider">Live Active</span>
                    </>
                  ) : match.matchEnded ? (
                    <span className="text-slate-500 uppercase tracking-wider font-semibold">Match Completed</span>
                  ) : (
                    <span className="text-yellow-500 uppercase tracking-wider font-semibold">Not Started</span>
                  )}
                </div>
              </div>

              {/* Innings loop */}
              {match.score && match.score.length > 0 ? (
                <div className="space-y-3">
                  {match.score.map((scoreItem, idx) => {
                    return (
                      <div 
                        key={idx} 
                        className="flex items-center justify-between p-3 bg-slate-900/40 rounded-lg border border-slate-900 hover:border-slate-800 transition-all"
                      >
                        <div>
                          <div className="text-xs text-slate-500 font-semibold mb-0.5">{scoreItem.inning}</div>
                          <div className="font-semibold text-slate-200">
                            {scoreItem.inning.replace("Inning 1", "").replace("Inning 2", "").trim()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold font-mono text-emerald-400">
                            {scoreItem.r}/{scoreItem.w}
                          </div>
                          <div className="text-xs text-slate-500 font-medium">
                            {scoreItem.o} overs
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-6 text-center text-slate-500 text-sm">
                  Waiting for scorecards to generate. Matches usually update runs instantly once active.
                </div>
              )}

              {/* Status Banner */}
              <div className="mt-2 p-3 bg-slate-900 rounded-lg border border-slate-800">
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wide mb-0.5">Status Summary</div>
                <div className="text-sm font-semibold text-yellow-400">
                  {match.status}
                </div>
              </div>
            </div>

            {/* Series Info Card */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-4 space-y-3 shadow-inner">
              <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
                <Trophy className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Series Information (serie_info)</span>
              </div>
              
              {isLoadingSeries ? (
                <div className="flex items-center gap-2 justify-center py-4 text-xs text-slate-500 font-mono">
                  <div className="w-3.5 h-3.5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                  <span>Loading series details...</span>
                </div>
              ) : seriesInfo ? (
                <div className="space-y-3">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">{seriesInfo.name}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">Series ID: {seriesInfo.id}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-900/40 p-2 rounded-lg border border-slate-950">
                    <div>
                      <span className="text-slate-500 block font-medium">Start Date</span>
                      <span className="font-semibold text-slate-300 font-mono">{seriesInfo.startdate || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block font-medium">End Date</span>
                      <span className="font-semibold text-slate-300 font-mono">{seriesInfo.enddate || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] text-slate-400 font-mono">
                    <div className="px-2 py-0.5 bg-slate-900 rounded border border-slate-950">
                      Matches: <span className="text-emerald-400 font-bold">{seriesInfo.matches || 0}</span>
                    </div>
                    <div className="px-2 py-0.5 bg-slate-900 rounded border border-slate-950">
                      Squads: <span className="text-emerald-400 font-bold">{seriesInfo.squads || 0}</span>
                    </div>
                    {seriesInfo.test > 0 && (
                      <div className="px-2 py-0.5 bg-slate-900 rounded border border-slate-950">
                        Test: <span className="text-amber-500 font-bold">{seriesInfo.test}</span>
                      </div>
                    )}
                    {seriesInfo.odi > 0 && (
                      <div className="px-2 py-0.5 bg-slate-900 rounded border border-slate-950">
                        ODI: <span className="text-blue-500 font-bold">{seriesInfo.odi}</span>
                      </div>
                    )}
                    {seriesInfo.t20 > 0 && (
                      <div className="px-2 py-0.5 bg-slate-900 rounded border border-slate-950">
                        T20: <span className="text-indigo-400 font-bold">{seriesInfo.t20}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500 italic py-2">
                  No series information available for this fixture.
                </div>
              )}
            </div>

            {/* Quick Match Specs */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block font-semibold">Fantasy Points</span>
                <span className={`font-bold font-mono mt-1 block ${match.fantasyEnabled ? 'text-emerald-400' : 'text-slate-600'}`}>
                  {match.fantasyEnabled ? 'ENABLED' : 'DISABLED'}
                </span>
              </div>
              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block font-semibold">Ball-By-Ball (BBB)</span>
                <span className={`font-bold font-mono mt-1 block ${match.bbbEnabled ? 'text-emerald-400' : 'text-slate-600'}`}>
                  {match.bbbEnabled ? 'AVAILABLE' : 'UNAVAILABLE'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: AI Cricket Commentator Chat Platform & Live Simulator */}
          <div className="flex flex-col bg-slate-950 border border-slate-900 rounded-xl h-[550px] md:h-auto overflow-hidden">
            
            {/* Tab Header Selector */}
            <div className="bg-slate-950 border-b border-slate-900 flex flex-col sm:flex-row items-center justify-between p-1">
              <div className="flex w-full">
                <button
                  onClick={() => setCol2Tab('chat')}
                  className={`flex-1 py-3 text-xs font-black uppercase tracking-wider text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    col2Tab === 'chat'
                      ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                  id="tab-btn-chat"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  CricBot AI Chat
                </button>
                <button
                  onClick={() => {
                    setCol2Tab('simulator');
                  }}
                  className={`flex-1 py-3 text-xs font-black uppercase tracking-wider text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    col2Tab === 'simulator'
                      ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                  id="tab-btn-simulator"
                >
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Live Oversimulator
                </button>
              </div>
            </div>

            {/* Content Switcher */}
            {col2Tab === 'chat' ? (
              /* --- CHAT TAB CONTENT --- */
              <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                {/* Chat message display panel */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-sans min-h-[300px]">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id}
                      className={`flex flex-col max-w-[85%] ${
                        msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                      }`}
                    >
                      <span className="text-[10px] text-slate-500 font-semibold font-mono mb-1">
                        {msg.role === 'user' ? 'You' : '🎙️ CricBot'} &bull; {msg.timestamp}
                      </span>
                      <div 
                        className={`p-3 rounded-2xl leading-relaxed whitespace-pre-wrap break-words border ${
                          msg.role === 'user'
                            ? 'bg-slate-900 border-slate-800 text-slate-200'
                            : 'bg-emerald-950/20 border-emerald-900/60 text-emerald-200 shadow-sm'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex flex-col items-start max-w-[85%]">
                      <span className="text-[10px] text-slate-500 font-semibold font-mono mb-1">
                        🎙️ CricBot is typing commentary...
                      </span>
                      <div className="bg-emerald-950/10 border border-emerald-900/30 p-3 rounded-2xl flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick analysis suggestion pills */}
                <div className="px-3 py-2 bg-slate-950 border-t border-slate-900/80 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5 shrink-0">
                  {quickPrompts.map((promptText, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(promptText)}
                      disabled={isTyping}
                      className="px-2.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors shrink-0 disabled:opacity-40"
                      id={`quick-prompt-${i}`}
                    >
                      {promptText}
                    </button>
                  ))}
                </div>

                {/* Chat entry box */}
                <div className="p-3 border-t border-slate-900 bg-slate-950 shrink-0">
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      placeholder="Ask CricBot about wickets, players, tactics..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      disabled={isTyping}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                      id="chat-input-field"
                    />
                    <button
                      type="submit"
                      disabled={!chatInput.trim() || isTyping}
                      className="px-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 text-slate-950 hover:text-slate-950 font-bold rounded-lg flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
                      id="chat-submit-btn"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              /* --- SIMULATOR TAB CONTENT --- */
              <div className="flex-1 flex flex-col min-h-0 overflow-y-auto p-4 space-y-4">
                
                {/* Check if not started yet */}
                {simOvers === 0 && simBalls === 0 && simRuns === 0 && simWickets === 0 && !simIsAuto && !simFinished && simInning === 1 ? (
                  <div className="py-8 text-center space-y-5 max-w-sm mx-auto my-auto">
                    <div className="inline-flex p-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Cpu className="w-8 h-8 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-extrabold text-white">Start et Live-simulert over-oppgjør!</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Se hvordan denne kampen utspiller seg med ekte spiller-navn, kunstig intelligens og dramatiske ball-for-ball kommentarer.
                      </p>
                    </div>

                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3 text-left">
                      <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block font-mono">Velg lengde på kampen</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[1, 3, 5].map((overs) => (
                          <button
                            key={overs}
                            onClick={() => setSimMatchLength(overs)}
                            className={`py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                              simMatchLength === overs
                                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                                : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {overs} {overs === 1 ? 'Over' : 'Overs'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => initSimulator(1, null)}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-emerald-500/10 cursor-pointer flex items-center justify-center gap-2"
                      id="start-match-sim-btn"
                    >
                      🚀 Begynn over-simulering
                    </button>
                  </div>
                ) : (
                  /* --- ACTIVE SIMULATOR BOARD --- */
                  <div className="space-y-4 flex-1 flex flex-col min-h-0">
                    
                    {/* Scores Dashboard */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 relative overflow-hidden shadow-md">
                      {/* Ambient header line */}
                      <div className="flex items-center justify-between text-[10px] font-mono border-b border-slate-800 pb-2">
                        <span className="text-slate-500 uppercase tracking-widest font-black">
                          {simInning === 1 ? '1. Omgang (Batting)' : '2. Omgang (Chasing)'}
                        </span>
                        <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 live-pulse-dot" />
                          {battingTeamName}
                        </span>
                      </div>

                      {/* Large scores block */}
                      <div className="flex items-end justify-between py-1">
                        <div>
                          <div className="text-3xl font-black font-mono text-white flex items-baseline gap-1.5">
                            <span>{simRuns}/{simWickets}</span>
                            <span className="text-xs text-slate-500 font-normal">runs</span>
                          </div>
                          <div className="text-xs text-slate-400 font-semibold mt-0.5 font-sans">
                            {simOvers}.{simBalls} overs <span className="text-slate-500">av {simMatchLength} overs</span>
                          </div>
                        </div>

                        {simTarget !== null && (
                          <div className="text-right bg-slate-950 border border-slate-800 py-1.5 px-3 rounded-xl min-w-[120px]">
                            <span className="text-[9px] text-slate-500 block font-bold font-mono uppercase">Mål (Target)</span>
                            <span className="text-sm font-extrabold text-yellow-400 font-mono block">Chasing {simTarget}</span>
                            {simRuns < simTarget && !simFinished && (
                              <span className="text-[9px] text-emerald-400 block font-medium mt-0.5">
                                Trenger {simTarget - simRuns} runs på {(simMatchLength * 6) - (simOvers * 6 + simBalls)} baller
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Progress bar */}
                      <div className="space-y-1">
                        <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                          <div 
                            className="bg-emerald-500 h-full transition-all duration-300"
                            style={{ 
                              width: simTarget !== null 
                                ? `${Math.min(100, (simRuns / simTarget) * 100)}%` 
                                : `${((simOvers * 6 + simBalls) / (simMatchLength * 6)) * 100}%` 
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Active Players Stats Mini Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Active Batsmen Card */}
                      <div className="bg-slate-900/40 border border-slate-850 rounded-xl p-3 space-y-2">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono block">Slagspillere (Batsmen)</span>
                        <div className="space-y-1.5 text-xs font-sans">
                          {simBatsmen.map((b, idx) => (
                            <div key={idx} className={`flex items-center justify-between p-1.5 rounded-lg border ${
                              b.active 
                                ? 'bg-emerald-500/5 border-emerald-500/20 text-slate-100' 
                                : 'bg-transparent border-transparent text-slate-400'
                            }`}>
                              <span className="font-semibold flex items-center gap-1.5 truncate max-w-[110px]">
                                {b.active && <span className="text-[10px] text-emerald-400">🏏</span>}
                                {b.name}
                              </span>
                              <span className="font-mono font-bold shrink-0">
                                {b.runs} <span className="text-[10px] text-slate-500 font-normal">({b.balls})</span>
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bowler Stats Card */}
                      <div className="bg-slate-900/40 border border-slate-850 rounded-xl p-3 space-y-2 flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono block">Bowler (Kaster)</span>
                          {simBowler ? (
                            <div className="flex items-center justify-between p-1.5 rounded-lg text-xs mt-1 bg-slate-950/40 border border-slate-900">
                              <span className="font-semibold text-slate-300 truncate max-w-[120px]">{simBowler.name}</span>
                              <span className="font-mono font-bold text-emerald-400">
                                {simBowler.wickets}-{simBowler.runs} <span className="text-[10px] text-slate-500">({simBowler.overs}.{simBowler.balls})</span>
                              </span>
                            </div>
                          ) : (
                            <div className="text-[10px] text-slate-500 py-1">Klargjør bowler...</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Ball outcome overlay flash animation banner */}
                    <AnimatePresence>
                      {simFlash && (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          className={`p-3 rounded-xl border text-center text-xs font-extrabold tracking-wide uppercase shadow-lg ${
                            simFlash.type === 'six' 
                              ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-blue-500/5' 
                              : simFlash.type === 'four'
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-emerald-500/5'
                              : simFlash.type === 'wicket'
                              ? 'bg-red-500/15 border-red-500/40 text-red-400 shadow-red-500/5 animate-bounce'
                              : 'bg-slate-900 border-slate-800 text-slate-300'
                          }`}
                        >
                          {simFlash.text}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Simulation controls panel */}
                    <div className="space-y-2 shrink-0">
                      
                      {simFinished ? (
                        /* --- FINISHED PANEL --- */
                        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-center space-y-3.5">
                          {simInning === 1 ? (
                            <>
                              <div className="text-xs text-yellow-400 font-bold uppercase tracking-wider font-mono">1. Omgang Ferdig!</div>
                              <p className="text-xs text-slate-300">
                                {battingTeamName} scoret **{simRuns}/{simWickets}** på {simOvers}.{simBalls} overs. 
                                <br />
                                {bowlingTeamName} trenger **{simTarget} runs** på {simMatchLength} overs for å vinne!
                              </p>
                              <button
                                onClick={() => initSimulator(2, simTarget)}
                                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer flex items-center justify-center gap-1.5"
                                id="start-inning-2-btn"
                              >
                                Begynn 2. Omgang (Mål: {simTarget}) &raquo;
                              </button>
                            </>
                          ) : (
                            <>
                              <div className="text-sm font-extrabold text-white font-display uppercase tracking-wider flex items-center justify-center gap-1.5">
                                🏆 Kampen er Ferdig!
                              </div>
                              <p className="text-xs text-slate-300 font-sans">
                                {simTarget !== null && simRuns >= simTarget ? (
                                  <span className="text-emerald-400 font-bold block text-sm">
                                    🏏 {battingTeamName} vant kampen med {10 - simWickets} wickets!
                                  </span>
                                ) : simTarget !== null && simRuns === simTarget - 1 ? (
                                  <span className="text-amber-400 font-bold block text-sm">
                                    ⚡ Kampen endte uavgjort! (Tie)
                                  </span>
                                ) : (
                                  <span className="text-red-400 font-bold block text-sm">
                                    🔴 {bowlingTeamName} vant kampen med {simTarget !== null ? (simTarget - 1) - simRuns : 0} runs!
                                  </span>
                                )}
                              </p>
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                <button
                                  onClick={() => initSimulator(1, null)}
                                  className="py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 font-bold rounded-lg text-xs cursor-pointer"
                                >
                                  Spill på nytt
                                </button>
                                <button
                                  onClick={() => {
                                    setSimOvers(0); setSimBalls(0); setSimRuns(0); setSimWickets(0); setSimFinished(false);
                                  }}
                                  className="py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-semibold rounded-lg text-xs cursor-pointer"
                                >
                                  Endre lengde
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      ) : (
                        /* --- ACTIVE PLAY CONTROLS --- */
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={handleBowlBall}
                            disabled={simIsAuto}
                            className="py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs cursor-pointer transition-colors flex items-center justify-center gap-1 disabled:opacity-40"
                            title="Kast enkelt ball"
                            id="bowl-ball-btn"
                          >
                            🥎 Kast Ball
                          </button>
                          <button
                            onClick={() => setSimIsAuto(!simIsAuto)}
                            className={`py-2.5 font-bold rounded-xl text-xs cursor-pointer transition-all flex items-center justify-center gap-1 ${
                              simIsAuto 
                                ? 'bg-red-500/15 border border-red-500/20 text-red-400' 
                                : 'bg-slate-900 border border-slate-800 text-slate-200 hover:border-slate-700'
                            }`}
                            id="autoplay-sim-btn"
                          >
                            {simIsAuto ? '⏸ Stopp auto' : '▶ Autospill'}
                          </button>
                          <button
                            onClick={() => {
                              setSimIsAuto(false);
                              initSimulator(1, null);
                            }}
                            className="py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-400 hover:text-slate-200 font-bold rounded-xl text-xs cursor-pointer"
                            id="reset-sim-btn"
                          >
                            ↺ Nullstill
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Commentary timeline scroll box */}
                    <div className="flex-1 min-h-[180px] border border-slate-900 rounded-xl overflow-hidden flex flex-col bg-slate-950/50">
                      <div className="p-2.5 bg-slate-950 border-b border-slate-900 text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">
                        Ball-for-ball kommentarer ({simTimeline.length} baller spilt)
                      </div>
                      
                      <div className="flex-1 overflow-y-auto p-3 space-y-3 font-sans text-xs">
                        {simTimeline.length === 0 ? (
                          <div className="py-12 text-center text-[10px] text-slate-500 font-mono italic">
                            Kast den første ballen for å starte kommentar-strømmen.
                          </div>
                        ) : (
                          simTimeline.map((item, index) => {
                            const isWicket = item.outcome === 'W';
                            const isSix = item.outcome === 6;
                            const isFour = item.outcome === 4;

                            return (
                              <div key={index} className="p-3 bg-slate-950/60 border border-slate-900 rounded-lg flex items-start gap-2.5 transition-all">
                                {/* Ball over marker circular badge */}
                                <div className={`h-8 w-8 rounded-full flex flex-col items-center justify-center font-mono text-[9px] font-extrabold shrink-0 border ${
                                  isWicket 
                                    ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                                    : isSix 
                                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' 
                                    : isFour 
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                                    : 'bg-slate-900 border-slate-800 text-slate-400'
                                }`}>
                                  <div>{item.over}</div>
                                </div>

                                {/* Commentary details text */}
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-slate-200 text-[11px]">{item.batsman}</span>
                                    <span className="text-[10px] text-slate-500">vs {item.bowler}</span>
                                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold font-mono uppercase tracking-wide shrink-0 ${
                                      isWicket 
                                        ? 'bg-red-500/10 text-red-400' 
                                        : isSix 
                                        ? 'bg-blue-500/10 text-blue-400 font-black' 
                                        : isFour 
                                        ? 'bg-emerald-500/10 text-emerald-400 font-black' 
                                        : 'bg-slate-900 text-slate-400'
                                    }`}>
                                      {isWicket ? 'Wicket!' : item.outcome === 0 ? 'Prikk' : `${item.outcome} Run${item.outcome > 1 ? 's' : ''}`}
                                    </span>
                                  </div>
                                  <p className="text-slate-400 leading-relaxed font-sans font-medium text-[11px]">{item.commentary}</p>
                                  <div className="text-[9px] text-slate-500 font-mono font-semibold pt-0.5">Total: {item.totalScore}</div>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>

                  </div>
                )}

              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
