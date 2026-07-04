import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Lock, UserPlus, LogOut, Edit3, Save, Trophy, Star, 
  FileText, Plus, Trash2, Check, UserCheck, Flame, Calendar, Award, Sparkles,
  MessageSquare, Send, Users, Search, UserMinus, ShieldAlert, Eye, RefreshCw, BarChart3
} from 'lucide-react';
import { UserProfile, UserPrediction, Player, Match } from '../types';

interface ProfileSectionProps {
  onLoginStateChange?: (profile: UserProfile | null) => void;
  matches?: Match[];
}

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Hvem scoret den aller første dobbelt-centuryen i One Day International (ODI) cricket for menn?",
    options: ["Virat Kohli", "Sachin Tendulkar", "Chris Gayle", "Viv Richards"],
    answerIndex: 1,
    explanation: "Sachin Tendulkar scoret 200* mot Sør-Afrika i Gwalior i 2010 og skrev historie."
  },
  {
    id: 2,
    question: "Hvor mange baller kastes i en standard 'over' i cricket?",
    options: ["4 baller", "5 baller", "6 baller", "8 baller"],
    answerIndex: 2,
    explanation: "En standard over består av nøyaktig 6 gyldige kast (leveranser) fra en bowler."
  },
  {
    id: 3,
    question: "Hva står forkortelsen 'LBW' for i cricketreglene?",
    options: ["Leg Before Wicket", "Leg Beyond Width", "Line Boundary Warning", "Left Batter Wing"],
    answerIndex: 0,
    explanation: "LBW betyr 'Leg Before Wicket' og oppstår når ballen hindres av beinet i å treffe gjerdet."
  },
  {
    id: 4,
    question: "Hvilken bane blir ofte kalt for 'The Home of Cricket'?",
    options: ["The Oval", "Melbourne Cricket Ground", "Narendra Modi Ground", "Lord's Cricket Ground"],
    answerIndex: 3,
    explanation: "Lord's Cricket Ground i London ble grunnlagt i 1814 og bærer denne ærefulle tittelen."
  },
  {
    id: 5,
    question: "Hvem har tatt flest wickets i Test-cricket historien?",
    options: ["Shane Warne", "Muttiah Muralitharan", "James Anderson", "Anil Kumble"],
    answerIndex: 1,
    explanation: "Sri Lankas legendariske spinner Muttiah Muralitharan troner på topp med hele 800 Test-wickets."
  },
  {
    id: 6,
    question: "Hvilket land vant det aller første offisielle T20-verdensmesterskapet (ICC World T20) i 2007?",
    options: ["Pakistan", "Australia", "India", "West Indies"],
    answerIndex: 2,
    explanation: "India slo Pakistan i en utrolig spennende finale i Johannesburg i september 2007."
  },
  {
    id: 7,
    question: "Hva får motstanderlaget i moderne T20-cricket dersom en bowler kaster en 'No Ball'?",
    options: ["Ingen runs", "Det gis 1 run og en 'Free Hit' på neste ball", "2 runs", "Automatisk ut"],
    answerIndex: 1,
    explanation: "No ball belønnes med 1 ekstra run, og slagspilleren kan ikke bli ut (bortsett fra run-out) på neste kast ('Free Hit')."
  },
  {
    id: 8,
    question: "Hvilken legendarisk spiller er kjent som 'Universe Boss' i T20-verdenen?",
    options: ["AB de Villiers", "Chris Gayle", "Glenn Maxwell", "Kieron Pollard"],
    answerIndex: 1,
    explanation: "Chris Gayle krones med kallenavnet 'Universe Boss' for sine eksplosive slag og utallige rekorder."
  },
  {
    id: 9,
    question: "Hvor mange dommere (umpires) er aktive ute på banen under en cricketkamp?",
    options: ["1 dommer", "2 dommere", "3 dommere", "4 dommere"],
    answerIndex: 1,
    explanation: "Det er alltid 2 dommere aktive ute på banen under spill (en bak bowlerens gjerde, og en ved square-leg)."
  },
  {
    id: 10,
    question: "Hvor mange poeng får laget dersom en ball slås direkte over sidelinjen uten å berøre bakken?",
    options: ["4 runs", "5 runs", "6 runs", "10 runs"],
    answerIndex: 2,
    explanation: "Slag over tauet (boundary) uten sprett kalles en 'Sixer' og gir laget hele 6 runs."
  }
];

export const getQuizBadge = (score: number) => {
  if (score < 20) return "Rookie";
  if (score < 50) return "Amatør";
  if (score < 100) return "Ekspert";
  if (score < 200) return "Analytiker";
  return "Cricket-legende";
};

export const PRESET_AI_FRIENDS = [
  {
    username: "Lars_Cricket",
    favoriteTeam: "England",
    avatarColor: "from-blue-500 to-indigo-600",
    bio: "Norwegian cricket enthusiast and tactics nerd. Loves Test cricket and The Ashes!",
    isOnline: true,
    isAI: true,
    responses: [
      "Hey there! What an incredible shot that was in the last match! Do you think they can keep their strike rate up?",
      "Did you know that a cricket ball weighs between 155.9 and 163 grams? Heavy stuff!",
      "Totally agree! Spin bowling on this pitch will be absolutely key.",
      "Oh my! What an incredible performance by the opening batsman!",
      "I am really looking forward to the next T20 match. Runs are going to fly!"
    ]
  },
  {
    username: "Sunil_Spin",
    favoriteTeam: "India",
    avatarColor: "from-amber-500 to-orange-600",
    bio: "Spin bowler at heart. Kohli is the absolute King 👑 Let's discuss spin tactics!",
    isOnline: true,
    isAI: true,
    responses: [
      "Namaste, my friend! Virat Kohli is in absolutely amazing form lately, isn't he?",
      "What an incredible spin delivery! It spun almost 45 degrees off the pitch!",
      "Haha, yes! Cricket is more than just a sport, it's religion and pure passion.",
      "I think India has the best batting line-up in this tournament.",
      "T20 is fun, but nothing beats the tension and drama of a proper 5-day Test match!"
    ]
  },
  {
    username: "Emily_Stats",
    favoriteTeam: "Australia",
    avatarColor: "from-rose-500 to-pink-600",
    bio: "Data Analyst. I love analyzing strike rates, bowling averages and run-rates 📊",
    isOnline: true,
    isAI: true,
    responses: [
      "Hey! Did you know the highest strike rate in an over ever was set last year?",
      "I've looked at the data models, and the probability of victory for the chasing team is exactly 62% right now.",
      "Statistics never lie! His strike rate in the powerplay is absolutely superior.",
      "Hey! Have you checked out the over-simulator in the match details? Pretty cool analysis!",
      "Let's hope for some quick wickets here, otherwise the run rate will become too high to chase."
    ]
  }
];

export default function ProfileSection({ onLoginStateChange, matches = [] }: ProfileSectionProps) {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Tab selection for personalized dashboard content
  const [colTab, setColTab] = useState<'favorites' | 'trivia' | 'friends' | 'admin'>('favorites');

  // Friends & Chat states
  const [friendsList, setFriendsList] = useState<any[]>([]);
  const [searchFriendTerm, setSearchFriendTerm] = useState('');
  const [friendSearchError, setFriendSearchError] = useState<string | null>(null);
  const [friendSearchSuccess, setFriendSearchSuccess] = useState<string | null>(null);
  const [activeFriendChat, setActiveFriendChat] = useState<any | null>(null);
  const [friendChatInput, setFriendChatInput] = useState('');
  const [allChats, setAllChats] = useState<{[key: string]: any[]}>({});
  const [isFriendTyping, setIsFriendTyping] = useState<boolean>(false);

  // CricQuiz states
  const [quizScore, setQuizScore] = useState<number>(0);
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [ansRevealed, setAnsRevealed] = useState<boolean>(false);
  const [quizStreak, setQuizStreak] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [quizFlash, setQuizFlash] = useState<{ type: 'correct' | 'wrong'; text: string } | null>(null);

  // Input states for Auth
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedTitle, setSelectedTitle] = useState('Tactical Analyst');
  const [selectedTeam, setSelectedTeam] = useState('India');
  const [selectedColor, setSelectedColor] = useState('from-emerald-500 to-teal-600');

  // Edit states
  const [isEditing, setIsEditing] = useState(false);
  const [editBio, setEditBio] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editTeam, setEditTeam] = useState('');

  // Predictions states
  const [predictions, setPredictions] = useState<UserPrediction[]>([]);
  const [newPrediction, setNewPrediction] = useState('');
  const [selectedMatchForPrediction, setSelectedMatchForPrediction] = useState('');

  // Favorite players loaded from local storage
  const [favPlayers, setFavPlayers] = useState<Player[]>([]);

  // Feedback states
  const [authError, setAuthError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const titles = [
    'Tactical Analyst',
    'Star All-Rounder',
    'King Keeper',
    'Precision Bowler',
    'Rapid Opener',
    'Strategic Captain'
  ];

  const teams = [
    { name: 'India', flag: '🇮🇳' },
    { name: 'Australia', flag: '🇦🇺' },
    { name: 'England', flag: '🏴󠁢󠁥󠁮󠁧󠁿' },
    { name: 'South Africa', flag: '🇿🇦' },
    { name: 'Pakistan', flag: '🇵🇰' },
    { name: 'New Zealand', flag: '🇳🇿' },
    { name: 'Sri Lanka', flag: '🇱🇰' },
    { name: 'West Indies', flag: '🌴' },
    { name: 'Bangladesh', flag: '🇧🇩' },
    { name: 'Afghanistan', flag: '🇦🇫' }
  ];

  const colors = [
    { value: 'from-emerald-500 to-teal-600', label: 'Emerald Green' },
    { value: 'from-blue-500 to-indigo-600', label: 'Royal Blue' },
    { value: 'from-rose-500 to-pink-600', label: 'Ruby Red' },
    { value: 'from-amber-500 to-orange-600', label: 'Amber Orange' },
    { value: 'from-purple-500 to-fuchsia-600', label: 'Amethyst Purple' }
  ];

  // Admin-specific state & metrics
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminStats, setAdminStats] = useState({
    pageViews: 0,
    uniqueVisitors: 0,
    totalUsers: 0
  });

  const refreshAdminData = () => {
    try {
      const views = parseInt(localStorage.getItem('cricmob_page_views') || '0', 10);
      const uniques = parseInt(localStorage.getItem('cricmob_unique_visitors') || '0', 10);
      const usersJson = localStorage.getItem('cricmob_users') || '{}';
      const users = JSON.parse(usersJson);
      const userList = Object.keys(users).map(key => ({
        username: users[key].profile.username,
        favoriteTeam: users[key].profile.favoriteTeam,
        title: users[key].profile.title,
        bio: users[key].profile.bio,
        avatarColor: users[key].profile.avatarColor,
        isAdmin: !!users[key].profile.isAdmin,
        password: users[key].password || '••••'
      }));
      setAdminUsers(userList);
      setAdminStats({
        pageViews: views,
        uniqueVisitors: uniques,
        totalUsers: userList.length
      });
    } catch (e) {
      console.error("Could not refresh admin metrics:", e);
    }
  };

  // Load active session on mount
  useEffect(() => {
    // Ensure cricketman99 is admin in user registry
    try {
      const usersJson = localStorage.getItem('cricmob_users') || '{}';
      const users = JSON.parse(usersJson);
      let updatedUsers = false;

      // Seed/make cricketman99 an admin
      if (users['cricketman99']) {
        if (!users['cricketman99'].profile.isAdmin) {
          users['cricketman99'].profile.isAdmin = true;
          updatedUsers = true;
        }
      } else {
        const cricketmanProfile: UserProfile = {
          username: 'cricketman99',
          favoriteTeam: 'India',
          title: 'Star All-Rounder',
          avatarColor: 'from-emerald-500 to-teal-600',
          bio: 'Head administrator of CricMob (Cricketman99)',
          savedPlayers: [],
          savedMatches: [],
          isAdmin: true
        };
        users['cricketman99'] = { password: 'cricket99', profile: cricketmanProfile };
        updatedUsers = true;
      }

      if (updatedUsers) {
        localStorage.setItem('cricmob_users', JSON.stringify(users));
      }
    } catch (e) {
      console.error("Could not seed or migrate cricketman99:", e);
    }

    refreshAdminData();
    const session = localStorage.getItem('cricmob_session');
    if (session) {
      try {
        let profile = JSON.parse(session) as UserProfile;
        
        // Ensure cricketman99 gets admin status in active session
        if (profile.username.toLowerCase() === 'cricketman99' && !profile.isAdmin) {
          profile.isAdmin = true;
          localStorage.setItem('cricmob_session', JSON.stringify(profile));
        }

        setCurrentUser(profile);
        setIsLoggedIn(true);
        setEditBio(profile.bio || '');
        setEditTitle(profile.title);
        setEditTeam(profile.favoriteTeam);
        if (profile.isAdmin) {
          setColTab('admin');
        }
        if (onLoginStateChange) onLoginStateChange(profile);
      } catch (err) {
        console.error('Could not load profile session:', err);
      }
    }

    // Load predictions
    const storedPredictions = localStorage.getItem('cricmob_predictions');
    if (storedPredictions) {
      try {
        setPredictions(JSON.parse(storedPredictions));
      } catch (e) {
        console.error(e);
      }
    }

    // Load favorited players list
    const storedFavs = localStorage.getItem('cricmob_fav_players');
    if (storedFavs) {
      try {
        setFavPlayers(JSON.parse(storedFavs));
      } catch (e) {
        console.error(e);
      }
    }

    // Load quiz score
    const storedScore = localStorage.getItem('cricmob_quiz_score');
    if (storedScore) {
      setQuizScore(parseInt(storedScore, 10));
    }
  }, []);

  // Sync admin data when colTab is set to admin
  useEffect(() => {
    if (colTab === 'admin') {
      refreshAdminData();
    }
  }, [colTab]);

  // Listen to storage events to keep favorites synced
  useEffect(() => {
    const syncFavorites = () => {
      const storedFavs = localStorage.getItem('cricmob_fav_players');
      if (storedFavs) {
        try {
          setFavPlayers(JSON.parse(storedFavs));
        } catch (e) {
          console.error(e);
        }
      }
    };

    window.addEventListener('storage', syncFavorites);
    // Poll localstorage periodically for in-app clicks on other tabs
    const interval = setInterval(syncFavorites, 1500);

    return () => {
      window.removeEventListener('storage', syncFavorites);
      clearInterval(interval);
    };
  }, []);

  // Load friends and chats for logged-in user
  useEffect(() => {
    if (!currentUser) {
      setFriendsList([]);
      setActiveFriendChat(null);
      return;
    }
    
    // Load friends
    const storedFriendsKey = `cricmob_friends_${currentUser.username.toLowerCase()}`;
    const storedFriends = localStorage.getItem(storedFriendsKey);
    let currentFriends = [];
    if (storedFriends) {
      try {
        currentFriends = JSON.parse(storedFriends);
      } catch (e) {
        console.error(e);
      }
    } else {
      // Initialize with Sunil and Lars as starter friends
      currentFriends = [
        {
          username: "Lars_Cricket",
          favoriteTeam: "England",
          avatarColor: "from-blue-500 to-indigo-600",
          bio: "Norwegian cricket enthusiast and tactics nerd. Loves Test cricket and The Ashes!",
          isOnline: true,
          isAI: true
        },
        {
          username: "Sunil_Spin",
          favoriteTeam: "India",
          avatarColor: "from-amber-500 to-orange-600",
          bio: "Spin bowler at heart. Kohli is the absolute King 👑 Let's discuss spin tactics!",
          isOnline: true,
          isAI: true
        }
      ];
      localStorage.setItem(storedFriendsKey, JSON.stringify(currentFriends));
    }
    setFriendsList(currentFriends);

    // Load chats
    const storedChatsKey = `cricmob_chats_${currentUser.username.toLowerCase()}`;
    const storedChats = localStorage.getItem(storedChatsKey);
    if (storedChats) {
      try {
        setAllChats(JSON.parse(storedChats));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Populate welcome message
      const initialChats: {[key: string]: any[]} = {
        "lars_cricket": [
          {
            id: "welcome_1",
            sender: "Lars_Cricket",
            receiver: currentUser.username,
            content: `Hi ${currentUser.username}! Welcome to CricMob. Ready for some great cricket conversation? Ask me anything or share your opinion on today's matches! 🏏🇬🇧`,
            timestamp: new Date().toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' })
          }
        ],
        "sunil_spin": [
          {
            id: "welcome_2",
            sender: "Sunil_Spin",
            receiver: currentUser.username,
            content: `Namaste ${currentUser.username}! Sunil here. Looking forward to chatting cricket with you! 🇮🇳🔥`,
            timestamp: new Date().toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' })
          }
        ]
      };
      setAllChats(initialChats);
      localStorage.setItem(storedChatsKey, JSON.stringify(initialChats));
    }
  }, [currentUser]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSuccessMsg(null);

    const trimmedUser = username.trim();
    if (!trimmedUser) {
      setAuthError('Username cannot be empty.');
      return;
    }
    if (password.length < 4) {
      setAuthError('Password must be at least 4 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }

    // Check if user already exists
    const usersJson = localStorage.getItem('cricmob_users') || '{}';
    const users = JSON.parse(usersJson);
    if (users[trimmedUser.toLowerCase()]) {
      setAuthError('Username is already taken.');
      return;
    }

    // Create profile
    const isUserAdmin = trimmedUser.toLowerCase() === 'admin' || trimmedUser.toLowerCase() === 'cricketman99';
    const newProfile: UserProfile = {
      username: trimmedUser,
      favoriteTeam: selectedTeam,
      title: selectedTitle,
      avatarColor: selectedColor,
      bio: isUserAdmin 
        ? (trimmedUser.toLowerCase() === 'cricketman99' ? 'Head administrator of CricMob (Cricketman99)' : 'Head administrator of CricMob')
        : 'A passionate cricket fan on CricMob!',
      savedPlayers: [],
      savedMatches: [],
      isAdmin: isUserAdmin
    };

    // Save credentials & profile
    users[trimmedUser.toLowerCase()] = { password, profile: newProfile };
    localStorage.setItem('cricmob_users', JSON.stringify(users));

    // Sign in automatically
    localStorage.setItem('cricmob_session', JSON.stringify(newProfile));
    setCurrentUser(newProfile);
    setIsLoggedIn(true);
    setEditBio(newProfile.bio || '');
    setEditTitle(newProfile.title);
    setEditTeam(newProfile.favoriteTeam);
    if (newProfile.isAdmin) {
      setColTab('admin');
    }
    setSuccessMsg(isUserAdmin ? 'Admin account created successfully! Welcome.' : 'Account created successfully! Welcome to CricMob.');

    if (onLoginStateChange) onLoginStateChange(newProfile);

    // Reset fields
    setUsername('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSuccessMsg(null);

    const trimmedUser = username.trim();
    if (!trimmedUser) {
      setAuthError('Please enter a username.');
      return;
    }

    const usersJson = localStorage.getItem('cricmob_users') || '{}';
    const users = JSON.parse(usersJson);

    // Auto-create admin account with password "admin" if logging in and "admin" user does not exist
    if (trimmedUser.toLowerCase() === 'admin' && password === 'admin' && !users['admin']) {
      const adminProfile: UserProfile = {
        username: 'Admin',
        favoriteTeam: 'England',
        title: 'Strategic Captain',
        avatarColor: 'from-purple-500 to-fuchsia-600',
        bio: 'Head administrator of CricMob',
        savedPlayers: [],
        savedMatches: [],
        isAdmin: true
      };
      users['admin'] = { password: 'admin', profile: adminProfile };
      localStorage.setItem('cricmob_users', JSON.stringify(users));
    }

    // Auto-create cricketman99 account if logging in and "cricketman99" user does not exist
    if (trimmedUser.toLowerCase() === 'cricketman99' && !users['cricketman99']) {
      const cricketmanProfile: UserProfile = {
        username: 'cricketman99',
        favoriteTeam: 'India',
        title: 'Star All-Rounder',
        avatarColor: 'from-emerald-500 to-teal-600',
        bio: 'Head administrator of CricMob (Cricketman99)',
        savedPlayers: [],
        savedMatches: [],
        isAdmin: true
      };
      users['cricketman99'] = { password: password || 'cricket99', profile: cricketmanProfile };
      localStorage.setItem('cricmob_users', JSON.stringify(users));
    }

    const userRecord = users[trimmedUser.toLowerCase()];

    if (!userRecord || userRecord.password !== password) {
      setAuthError('Invalid username or password.');
      return;
    }

    const profile = userRecord.profile as UserProfile;
    localStorage.setItem('cricmob_session', JSON.stringify(profile));
    setCurrentUser(profile);
    setIsLoggedIn(true);
    setEditBio(profile.bio || '');
    setEditTitle(profile.title);
    setEditTeam(profile.favoriteTeam);
    if (profile.isAdmin) {
      setColTab('admin');
    }
    setSuccessMsg(profile.isAdmin ? 'Welcome back, Administrator!' : 'Welcome back!');

    if (onLoginStateChange) onLoginStateChange(profile);

    // Reset fields
    setUsername('');
    setPassword('');
  };

  const handleLogout = () => {
    localStorage.removeItem('cricmob_session');
    setCurrentUser(null);
    setIsLoggedIn(false);
    setIsEditing(false);
    setSuccessMsg('You have successfully logged out.');
    if (onLoginStateChange) onLoginStateChange(null);
  };

  const handleSaveProfile = () => {
    if (!currentUser) return;

    const updatedProfile: UserProfile = {
      ...currentUser,
      bio: editBio,
      title: editTitle,
      favoriteTeam: editTeam
    };

    // Update session
    localStorage.setItem('cricmob_session', JSON.stringify(updatedProfile));

    // Update main user store
    const usersJson = localStorage.getItem('cricmob_users') || '{}';
    const users = JSON.parse(usersJson);
    const userKey = currentUser.username.toLowerCase();
    if (users[userKey]) {
      users[userKey].profile = updatedProfile;
      localStorage.setItem('cricmob_users', JSON.stringify(users));
    }

    setCurrentUser(updatedProfile);
    setIsEditing(false);
    setSuccessMsg('Your profile has been updated!');
    if (onLoginStateChange) onLoginStateChange(updatedProfile);
  };

  const handleAddPrediction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrediction.trim() || !currentUser) return;

    const newPred: UserPrediction = {
      id: Math.random().toString(36).substr(2, 9),
      matchName: selectedMatchForPrediction || 'General Match',
      predictionText: newPrediction.trim(),
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updated = [newPred, ...predictions];
    setPredictions(updated);
    localStorage.setItem('cricmob_predictions', JSON.stringify(updated));
    setNewPrediction('');
    setSuccessMsg('Your prediction has been saved and published to your profile!');
  };

  const handleDeletePrediction = (id: string) => {
    const updated = predictions.filter(p => p.id !== id);
    setPredictions(updated);
    localStorage.setItem('cricmob_predictions', JSON.stringify(updated));
  };

  const handleRemoveFavoritePlayer = (playerId: string) => {
    const updated = favPlayers.filter(p => p.id !== playerId);
    setFavPlayers(updated);
    localStorage.setItem('cricmob_fav_players', JSON.stringify(updated));
  };

  const handleSelectAnswer = (idx: number) => {
    if (ansRevealed) return;
    setSelectedAns(idx);
    setAnsRevealed(true);

    const questionObj = QUIZ_QUESTIONS[currentQuizIdx];
    const isCorrect = idx === questionObj.answerIndex;

    if (isCorrect) {
      const newScore = quizScore + 10;
      setQuizScore(newScore);
      localStorage.setItem('cricmob_quiz_score', newScore.toString());
      setQuizStreak(prev => prev + 1);
      setQuizFeedback(`Riktig svar! 🎉 ${questionObj.explanation}`);
      setQuizFlash({ type: 'correct', text: '+10 Poeng!' });
    } else {
      setQuizStreak(0);
      setQuizFeedback(`Feil svar. ❌ Det riktige svaret var "${questionObj.options[questionObj.answerIndex]}". ${questionObj.explanation}`);
      setQuizFlash({ type: 'wrong', text: 'Feil!' });
    }

    // Auto-clear flash after 2 seconds
    setTimeout(() => {
      setQuizFlash(null);
    }, 2000);
  };

  const handleNextQuestion = () => {
    setSelectedAns(null);
    setAnsRevealed(false);
    setQuizFeedback(null);
    if (currentQuizIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
    } else {
      setCurrentQuizIdx(0);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedAns(null);
    setAnsRevealed(false);
    setQuizFeedback(null);
    setQuizStreak(0);
    setQuizFlash(null);
  };

  const getTeamFlag = (teamName: string) => {
    const team = teams.find(t => t.name.toLowerCase() === teamName.toLowerCase());
    return team ? team.flag : '🏏';
  };

  const handleAddFriendByName = (targetUsername: string) => {
    if (!currentUser) return;
    const cleanTarget = targetUsername.trim();
    if (!cleanTarget) {
      setFriendSearchError("Please enter a username.");
      return;
    }
    if (cleanTarget.toLowerCase() === currentUser.username.toLowerCase()) {
      setFriendSearchError("You cannot add yourself as a friend!");
      return;
    }

    // Check if already a friend
    const alreadyFriend = friendsList.find(f => f.username.toLowerCase() === cleanTarget.toLowerCase());
    if (alreadyFriend) {
      setFriendSearchError(`${cleanTarget} is already on your friends list.`);
      return;
    }

    // Check if preset AI friend
    const presetAI = PRESET_AI_FRIENDS.find(f => f.username.toLowerCase() === cleanTarget.toLowerCase());
    let newFriendData = null;

    if (presetAI) {
      newFriendData = {
        username: presetAI.username,
        favoriteTeam: presetAI.favoriteTeam,
        avatarColor: presetAI.avatarColor,
        bio: presetAI.bio,
        isOnline: true,
        isAI: true
      };
    } else {
      // Check registered users
      const usersJson = localStorage.getItem('cricmob_users') || '{}';
      const users = JSON.parse(usersJson);
      
      // Let's look for user key (case-insensitive)
      const userKey = Object.keys(users).find(k => k.toLowerCase() === cleanTarget.toLowerCase());
      const userRecord = userKey ? users[userKey] : null;

      if (!userRecord) {
        setFriendSearchError(`Could not find user "${cleanTarget}". Check the spelling!`);
        return;
      }
      newFriendData = {
        username: userRecord.profile.username,
        favoriteTeam: userRecord.profile.favoriteTeam,
        avatarColor: userRecord.profile.avatarColor,
        bio: userRecord.profile.bio || 'CricMob Member',
        isOnline: Math.random() > 0.4,
        isAI: false
      };
    }

    if (newFriendData) {
      const updatedFriends = [...friendsList, newFriendData];
      setFriendsList(updatedFriends);
      const storedFriendsKey = `cricmob_friends_${currentUser.username.toLowerCase()}`;
      localStorage.setItem(storedFriendsKey, JSON.stringify(updatedFriends));

      // Initialize empty chat if not exists
      const chatKey = newFriendData.username.toLowerCase();
      if (!allChats[chatKey]) {
        const updatedChats = {
          ...allChats,
          [chatKey]: [
            {
              id: Math.random().toString(36).substr(2, 9),
              sender: newFriendData.username,
              receiver: currentUser.username,
              content: newFriendData.isAI 
                ? `Hey! Nice to be friends with you! 🏏` 
                : `Hey! Thanks for the friend request! Let's chat about cricket.`,
              timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            }
          ]
        };
        setAllChats(updatedChats);
        const storedChatsKey = `cricmob_chats_${currentUser.username.toLowerCase()}`;
        localStorage.setItem(storedChatsKey, JSON.stringify(updatedChats));
      }

      setFriendSearchError(null);
      setFriendSearchSuccess(`Added ${newFriendData.username} as a friend!`);
      setSearchFriendTerm('');
      setTimeout(() => setFriendSearchSuccess(null), 3000);
    }
  };

  const handleRemoveFriend = (friendUsername: string) => {
    if (!currentUser) return;
    const updated = friendsList.filter(f => f.username.toLowerCase() !== friendUsername.toLowerCase());
    setFriendsList(updated);
    const storedFriendsKey = `cricmob_friends_${currentUser.username.toLowerCase()}`;
    localStorage.setItem(storedFriendsKey, JSON.stringify(updated));

    if (activeFriendChat && activeFriendChat.username.toLowerCase() === friendUsername.toLowerCase()) {
      setActiveFriendChat(null);
    }
    setSuccessMsg(`Removed ${friendUsername} from your friends list.`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleSendFriendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentUser || !activeFriendChat || !friendChatInput.trim()) return;

    const messageText = friendChatInput.trim();
    const chatKey = activeFriendChat.username.toLowerCase();
    
    const newMsg = {
      id: Math.random().toString(36).substr(2, 9),
      sender: currentUser.username,
      receiver: activeFriendChat.username,
      content: messageText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...(allChats[chatKey] || []), newMsg];
    const updatedChats = {
      ...allChats,
      [chatKey]: updatedMessages
    };

    setAllChats(updatedChats);
    const storedChatsKey = `cricmob_chats_${currentUser.username.toLowerCase()}`;
    localStorage.setItem(storedChatsKey, JSON.stringify(updatedChats));
    setFriendChatInput('');

    // If friend is AI, trigger simulated typing & response
    if (activeFriendChat.isAI) {
      setIsFriendTyping(true);
      
      setTimeout(() => {
        setIsFriendTyping(false);
        const preset = PRESET_AI_FRIENDS.find(f => f.username.toLowerCase() === chatKey);
        const responses = preset ? preset.responses : [
          "That sounds exciting!",
          "Cricket is truly full of surprises.",
          "Interesting angle. Who do you think will win the final?"
        ];
        
        // Pick a random reply or select based on keywords
        let replyText = responses[Math.floor(Math.random() * responses.length)];
        
        // Keyword match simple rules
        const lowerMsg = messageText.toLowerCase();
        if (lowerMsg.includes("hei") || lowerMsg.includes("hello") || lowerMsg.includes("hallo") || lowerMsg.includes("morn") || lowerMsg.includes("hey") || lowerMsg.includes("hi")) {
          replyText = `Hey there! What are you up to today? Watching any exciting cricket matches? 🏏`;
        } else if ((lowerMsg.includes("who") || lowerMsg.includes("hvem")) && (lowerMsg.includes("win") || lowerMsg.includes("winner") || lowerMsg.includes("vinne") || lowerMsg.includes("vinner"))) {
          replyText = `It is incredibly close! But I think the team with the best spin bowling will edge it under these dry pitch conditions!`;
        } else if (lowerMsg.includes("kohli") || lowerMsg.includes("virat")) {
          replyText = `Virat Kohli is an absolute legend! His ability to control big chases under intense pressure is completely unique in cricket history.`;
        } else if (lowerMsg.includes("regn") || lowerMsg.includes("vær") || lowerMsg.includes("avlyst") || lowerMsg.includes("rain") || lowerMsg.includes("weather")) {
          replyText = `Ah, the classic, unpredictable cricket weather. Let's cross our fingers that we avoid the Duckworth-Lewis-Stern (DLS) method today! 🌧️`;
        } else if (lowerMsg.includes("test") || lowerMsg.includes("ashes")) {
          replyText = `Nothing beats the tactics, patience, and sheer drama of a genuine 5-day Test match! That is where cricket's soul and heart lies.`;
        } else if (lowerMsg.includes("t20") || lowerMsg.includes("ipl")) {
          replyText = `The T20 format is pure entertainment! Limitless runs, monster sixes, and nerve-wracking super overs! Who is your favorite big-hitter?`;
        }

        const replyMsg = {
          id: Math.random().toString(36).substr(2, 9),
          sender: activeFriendChat.username,
          receiver: currentUser.username,
          content: replyText,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };

        const finalMessages = [...updatedMessages, replyMsg];
        const finalChats = {
          ...allChats,
          [chatKey]: finalMessages
        };
        setAllChats(finalChats);
        localStorage.setItem(storedChatsKey, JSON.stringify(finalChats));
      }, 1500);
    } else {
      // Simulate non-AI friend replying with a casual message after 4 seconds
      setIsFriendTyping(true);
      setTimeout(() => {
        setIsFriendTyping(false);
        const replyMsg = {
          id: Math.random().toString(36).substr(2, 9),
          sender: activeFriendChat.username,
          receiver: currentUser.username,
          content: `Cool insights! I am actually analyzing the match stats right now. Let's see if they can restrict them in the powerplay! 🏏🚀`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        };
        const finalMessages = [...updatedMessages, replyMsg];
        const finalChats = {
          ...allChats,
          [chatKey]: finalMessages
        };
        setAllChats(finalChats);
        localStorage.setItem(storedChatsKey, JSON.stringify(finalChats));
      }, 3500);
    }
  };

  const handleDeleteUser = (usernameToDelete: string) => {
    if (!currentUser?.isAdmin) return;
    if (usernameToDelete.toLowerCase() === currentUser.username.toLowerCase()) {
      setAuthError("You cannot delete your own admin account!");
      setTimeout(() => setAuthError(null), 3000);
      return;
    }

    try {
      const usersJson = localStorage.getItem('cricmob_users') || '{}';
      const users = JSON.parse(usersJson);
      
      const key = Object.keys(users).find(k => k.toLowerCase() === usernameToDelete.toLowerCase());
      if (key) {
        delete users[key];
        localStorage.setItem('cricmob_users', JSON.stringify(users));
        setSuccessMsg(`User "${usernameToDelete}" was successfully deleted.`);
        setTimeout(() => setSuccessMsg(null), 3000);
        refreshAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleAdmin = (usernameToToggle: string) => {
    if (!currentUser?.isAdmin) return;
    if (usernameToToggle.toLowerCase() === currentUser.username.toLowerCase()) {
      setAuthError("You cannot revoke your own admin rights!");
      setTimeout(() => setAuthError(null), 3000);
      return;
    }

    try {
      const usersJson = localStorage.getItem('cricmob_users') || '{}';
      const users = JSON.parse(usersJson);
      
      const key = Object.keys(users).find(k => k.toLowerCase() === usernameToToggle.toLowerCase());
      if (key && users[key].profile) {
        const currentlyAdmin = !!users[key].profile.isAdmin;
        users[key].profile.isAdmin = !currentlyAdmin;
        localStorage.setItem('cricmob_users', JSON.stringify(users));
        setSuccessMsg(`Admin status of "${usernameToToggle}" updated to: ${!currentlyAdmin ? 'ADMIN' : 'USER'}`);
        setTimeout(() => setSuccessMsg(null), 3000);
        refreshAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSimulateTraffic = (type: 'views' | 'uniques' | 'reset') => {
    if (!currentUser?.isAdmin) return;
    
    try {
      if (type === 'views') {
        const views = parseInt(localStorage.getItem('cricmob_page_views') || '0', 10);
        localStorage.setItem('cricmob_page_views', (views + 10).toString());
        setSuccessMsg("Added 10 page views!");
      } else if (type === 'uniques') {
        const uniques = parseInt(localStorage.getItem('cricmob_unique_visitors') || '0', 10);
        localStorage.setItem('cricmob_unique_visitors', (uniques + 5).toString());
        setSuccessMsg("Added 5 unique visitors!");
      } else if (type === 'reset') {
        localStorage.setItem('cricmob_page_views', '1');
        localStorage.setItem('cricmob_unique_visitors', '1');
        setSuccessMsg("Traffic metrics have been reset.");
      }
      setTimeout(() => setSuccessMsg(null), 3000);
      refreshAdminData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 sm:p-6 space-y-6">
      
      {/* Alert Banner for Feedback */}
      <AnimatePresence>
        {(authError || successMsg) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3.5 rounded-xl text-xs border flex items-center justify-between gap-3 ${
              authError 
                ? 'bg-red-500/10 border-red-500/25 text-red-400' 
                : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
            }`}
          >
            <div className="flex items-center gap-2">
              {authError ? <span className="text-sm">⚠️</span> : <Check className="w-4 h-4 shrink-0" />}
              <span>{authError || successMsg}</span>
            </div>
            <button 
              onClick={() => { setAuthError(null); setSuccessMsg(null); }}
              className="text-slate-500 hover:text-slate-300 font-bold"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoggedIn ? (
        /* --- AUTHENTICATION SCREEN --- */
        <div className="max-w-md mx-auto py-8">
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-1">
              {authMode === 'login' ? <User className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
            </div>
            <h2 className="text-xl font-extrabold text-white tracking-tight">
              {authMode === 'login' ? 'Log in to your profile' : 'Create your CricMob profile'}
            </h2>
            <p className="text-xs text-slate-400">
              {authMode === 'login' 
                ? 'Enter your username and password to open your dashboard.' 
                : 'Get access to save your favorite players and publish predictions.'}
            </p>
          </div>

          <form onSubmit={authMode === 'login' ? handleLogin : handleRegister} className="space-y-4 bg-slate-950 p-6 rounded-2xl border border-slate-900 shadow-xl">
            {/* Username */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Username</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Enter username..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="Min. 4 characters..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            {/* Additional Registration Fields */}
            {authMode === 'register' && (
              <>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type="password"
                      placeholder="Confirm your password..."
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  {/* Select Title */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Player Title</label>
                    <select
                      value={selectedTitle}
                      onChange={(e) => setSelectedTitle(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                    >
                      {titles.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Favorite Team */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Favorite Team</label>
                    <select
                      value={selectedTeam}
                      onChange={(e) => setSelectedTeam(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
                    >
                      {teams.map(t => (
                        <option key={t.name} value={t.name}>{t.flag} {t.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Theme/Color Selection */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Avatar Color Theme</label>
                  <div className="flex gap-2">
                    {colors.map(c => (
                      <button
                        type="button"
                        key={c.value}
                        onClick={() => setSelectedColor(c.value)}
                        className={`w-6 h-6 rounded-full bg-gradient-to-br ${c.value} border-2 transition-transform hover:scale-110 flex items-center justify-center cursor-pointer ${
                          selectedColor === c.value ? 'border-white scale-105' : 'border-transparent'
                        }`}
                        title={c.label}
                      >
                        {selectedColor === c.value && <Check className="w-3.5 h-3.5 text-slate-950 font-black" />}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Action button */}
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm tracking-wide transition-all cursor-pointer shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2"
            >
              {authMode === 'login' ? (
                <>
                  <UserCheck className="w-4 h-4" />
                  Log In
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Create Profile & Start
                </>
              )}
            </button>
          </form>

          {/* Toggle auth mode */}
          <div className="text-center mt-5 text-xs">
            <span className="text-slate-500">
              {authMode === 'login' ? 'New to CricMob? ' : 'Already have a profile? '}
            </span>
            <button
              onClick={() => {
                setAuthError(null);
                setAuthMode(authMode === 'login' ? 'register' : 'login');
              }}
              className="text-emerald-400 hover:text-emerald-300 font-bold hover:underline cursor-pointer"
            >
              {authMode === 'login' ? 'Create one here' : 'Log in here'}
            </button>
          </div>
        </div>
      ) : (
        /* --- PERSONALIZED DASHBOARD --- */
        currentUser && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Profile Card & Settings */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Profile Card */}
              <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 relative overflow-hidden shadow-xl">
                {/* Background ambient lighting */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${currentUser.avatarColor} opacity-5 blur-2xl rounded-full`} />
                
                <div className="flex flex-col items-center text-center space-y-3 pt-3">
                  {/* Custom Avatar */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentUser.avatarColor} flex items-center justify-center text-3xl font-black text-slate-950 shadow-lg relative border border-white/5`}>
                    {currentUser.username.substring(0, 2).toUpperCase()}
                    <div className="absolute -bottom-1 -right-1 bg-slate-950 border border-slate-800 p-1.5 rounded-lg text-xs leading-none">
                      {getTeamFlag(currentUser.favoriteTeam)}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-white">{currentUser.username}</h3>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 text-[10px] font-bold font-mono tracking-wider">
                        <Award className="w-3.5 h-3.5" />
                        {currentUser.title}
                      </div>
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/15 text-[10px] font-bold font-mono tracking-wider">
                        <Trophy className="w-3 h-3" />
                        {getQuizBadge(quizScore)}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs pt-2">
                    "{currentUser.bio || 'No status written yet.'}"
                  </p>
                </div>

                {/* Mini meta metrics */}
                <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-slate-900/80 text-center">
                  <div className="bg-slate-900/30 p-2 py-2.5 rounded-xl border border-slate-900">
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Fav Team</span>
                    <span className="text-[11px] font-bold text-slate-200 mt-0.5 block truncate">
                      {getTeamFlag(currentUser.favoriteTeam)} {currentUser.favoriteTeam}
                    </span>
                  </div>
                  <div className="bg-slate-900/30 p-2 py-2.5 rounded-xl border border-slate-900">
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Predictions</span>
                    <span className="text-[11px] font-bold text-slate-200 mt-0.5 block">
                      {predictions.length} active
                    </span>
                  </div>
                  <div className="bg-slate-900/30 p-2 py-2.5 rounded-xl border border-slate-900">
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Quiz Score</span>
                    <span className="text-[11px] font-bold text-amber-400 mt-0.5 block font-mono">
                      🏆 {quizScore}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  {!isEditing ? (
                    <button
                      onClick={() => {
                        setEditBio(currentUser.bio || '');
                        setEditTitle(currentUser.title);
                        setEditTeam(currentUser.favoriteTeam);
                        setIsEditing(true);
                      }}
                      className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 font-bold py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Profile
                    </button>
                  ) : (
                    <div className="space-y-3 bg-slate-900/40 p-4 rounded-xl border border-slate-900 mt-4">
                      {/* Edit Title */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">Title</label>
                        <select
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300"
                        >
                          {titles.map(t => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>

                      {/* Edit Fav Team */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">Favorite Team</label>
                        <select
                          value={editTeam}
                          onChange={(e) => setEditTeam(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300"
                        >
                          {teams.map(t => (
                            <option key={t.name} value={t.name}>{t.flag} {t.name}</option>
                          ))}
                        </select>
                      </div>

                      {/* Edit Bio */}
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">Status/Bio</label>
                        <textarea
                          rows={2}
                          placeholder="Tell us a bit about yourself..."
                          value={editBio}
                          onChange={(e) => setEditBio(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-emerald-500 resize-none"
                        />
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={handleSaveProfile}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-1.5 px-3 rounded-lg text-xs cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Save className="w-3 h-3" /> Save
                        </button>
                        <button
                          onClick={() => setIsEditing(false)}
                          className="flex-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 font-medium py-1.5 px-3 rounded-lg text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleLogout}
                    className="w-full bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 text-red-400 font-medium py-2 px-4 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Log out
                  </button>
                </div>
              </div>

            </div>

            {/* Middle & Right Column: Favorittspillere and Predictions */}
            <div className="lg:col-span-2 space-y-6">

              {/* Tab Selector */}
              <div className="flex bg-slate-950 border border-slate-900 rounded-xl p-1 gap-1">
                <button
                  onClick={() => setColTab('favorites')}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    colTab === 'favorites'
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  Min Dashboard
                </button>
                <button
                  onClick={() => setColTab('trivia')}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    colTab === 'trivia'
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  CricQuiz Trivia Arena
                </button>
                <button
                  onClick={() => setColTab('friends')}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    colTab === 'friends'
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Friends & Chat
                </button>
                {currentUser?.isAdmin && (
                  <button
                    onClick={() => setColTab('admin')}
                    className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      colTab === 'admin'
                        ? 'bg-purple-650 text-white shadow-md shadow-purple-500/10'
                        : 'text-purple-400 hover:text-purple-300 hover:bg-purple-950/20'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Admin Panel
                  </button>
                )}
              </div>

              {colTab === 'trivia' ? (
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 sm:p-6 space-y-6 shadow-xl relative overflow-hidden">
                  {/* Background radial glow */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

                  {/* Header info */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900 pb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest font-mono flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Spill & Vinn Poeng
                      </span>
                      <h4 className="text-base font-black text-white">CricQuiz Trivia Arena</h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-xl text-center">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Spørsmål</span>
                        <span className="text-xs font-extrabold text-slate-200 font-mono">{currentQuizIdx + 1} / {QUIZ_QUESTIONS.length}</span>
                      </div>
                      {quizStreak > 0 && (
                        <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-xl text-center flex items-center gap-1">
                          <span className="text-xs">🔥</span>
                          <div>
                            <span className="text-[8px] text-amber-500 font-bold uppercase tracking-wider block leading-none">Streak</span>
                            <span className="text-xs font-extrabold text-amber-400 font-mono">{quizStreak}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Question Card */}
                  <div className="space-y-4 relative">
                    <h5 className="text-sm sm:text-base font-bold text-slate-200 leading-snug">
                      {QUIZ_QUESTIONS[currentQuizIdx].question}
                    </h5>

                    {/* Option Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {QUIZ_QUESTIONS[currentQuizIdx].options.map((option, idx) => {
                        const isSelected = selectedAns === idx;
                        const isCorrectAnswer = idx === QUIZ_QUESTIONS[currentQuizIdx].answerIndex;
                        
                        let btnStyle = "bg-slate-900 hover:bg-slate-850 text-slate-300 border-slate-800";
                        if (ansRevealed) {
                          if (isCorrectAnswer) {
                            btnStyle = "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-bold";
                          } else if (isSelected) {
                            btnStyle = "bg-red-500/10 text-red-400 border-red-500/30 font-bold";
                          } else {
                            btnStyle = "bg-slate-950 text-slate-600 border-slate-900/60 cursor-not-allowed";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectAnswer(idx)}
                            disabled={ansRevealed}
                            className={`p-3.5 sm:p-4 rounded-xl text-xs text-left border cursor-pointer transition-all flex items-center justify-between gap-2 leading-relaxed ${btnStyle}`}
                          >
                            <span>{option}</span>
                            {ansRevealed && isCorrectAnswer && (
                              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                            {ansRevealed && isSelected && !isCorrectAnswer && (
                              <span className="text-red-400 text-xs font-bold shrink-0">×</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback Explanation */}
                    <AnimatePresence>
                      {quizFeedback && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className={`p-4 rounded-xl text-xs border ${
                            selectedAns === QUIZ_QUESTIONS[currentQuizIdx].answerIndex
                              ? 'bg-emerald-500/5 border-emerald-500/15 text-emerald-400'
                              : 'bg-red-500/5 border-red-500/15 text-slate-300'
                          }`}
                        >
                          <p className="leading-relaxed font-medium">
                            {quizFeedback}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Next Button */}
                    {ansRevealed && (
                      <div className="flex items-center justify-between gap-4 pt-2">
                        <button
                          onClick={handleResetQuiz}
                          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 rounded-xl text-xs font-bold border border-slate-850 cursor-pointer"
                        >
                          Start på nytt
                        </button>
                        <button
                          onClick={handleNextQuestion}
                          className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1 transition-all"
                        >
                          <span>{currentQuizIdx === QUIZ_QUESTIONS.length - 1 ? 'Neste (Start om)' : 'Neste spørsmål'}</span>
                          <span className="font-mono">→</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Inline absolute flash alert */}
                  <AnimatePresence>
                    {quizFlash && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 flex items-center justify-center bg-slate-950/95 z-20 rounded-2xl"
                      >
                        <div className="text-center space-y-2">
                          <span className={`text-4xl block ${quizFlash.type === 'correct' ? 'scale-110 animate-bounce' : ''}`}>
                            {quizFlash.type === 'correct' ? '🎉' : '💡'}
                          </span>
                          <h5 className={`text-lg font-black ${quizFlash.type === 'correct' ? 'text-emerald-400' : 'text-slate-400'}`}>
                            {quizFlash.text}
                          </h5>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : colTab === 'admin' ? (
                <div className="space-y-6 animate-fade-in">
                  {/* Admin Header Info */}
                  <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-purple-500/5 blur-3xl rounded-full pointer-events-none" />
                    
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900 pb-4">
                      <div className="space-y-1">
                        <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest font-mono flex items-center gap-1">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          System Administration
                        </span>
                        <h4 className="text-base font-black text-white">CricMob Analytics & Admin Dashboard</h4>
                      </div>
                      
                      <button
                        onClick={refreshAdminData}
                        className="bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold p-2 rounded-xl text-xs flex items-center gap-1 transition-colors border border-slate-800 cursor-pointer"
                        title="Refresh Admin Data"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-purple-400" />
                        Sync Data
                      </button>
                    </div>

                    {/* Stats Metrics Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Metric 1 */}
                      <div className="bg-slate-900/50 border border-slate-850 p-4 rounded-xl flex items-center justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider font-mono">Total Page Views</span>
                          <span className="text-xl sm:text-2xl font-black text-white block font-mono">{adminStats.pageViews}</span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                          <BarChart3 className="w-5 h-5 text-purple-400" />
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div className="bg-slate-900/50 border border-slate-850 p-4 rounded-xl flex items-center justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider font-mono">Unique Visitors</span>
                          <span className="text-xl sm:text-2xl font-black text-emerald-400 block font-mono">{adminStats.uniqueVisitors}</span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                          <Eye className="w-5 h-5 text-emerald-400" />
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div className="bg-slate-900/50 border border-slate-850 p-4 rounded-xl flex items-center justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider font-mono">Registered Accounts</span>
                          <span className="text-xl sm:text-2xl font-black text-amber-400 block font-mono">{adminStats.totalUsers}</span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                          <Users className="w-5 h-5 text-amber-400" />
                        </div>
                      </div>
                    </div>

                    {/* Simulation Controls Row */}
                    <div className="bg-slate-900/30 border border-slate-900 p-3 sm:p-4 rounded-xl space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-slate-400 block">Traffic Simulator Control</span>
                          <p className="text-[10px] text-slate-500 leading-normal">Test the system by adding simulated visits or resetting the visitor statistics.</p>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1 sm:pt-0">
                          <button
                            onClick={() => handleSimulateTraffic('views')}
                            className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-1.5 px-3 rounded-lg text-[10px] transition-all cursor-pointer"
                          >
                            +10 Views
                          </button>
                          <button
                            onClick={() => handleSimulateTraffic('uniques')}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-1.5 px-3 rounded-lg text-[10px] transition-all cursor-pointer"
                          >
                            +5 Visitors
                          </button>
                          <button
                            onClick={() => {
                              if (confirm("Are you sure you want to reset traffic analytics counters back to 1?")) {
                                handleSimulateTraffic('reset');
                              }
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 py-1.5 px-3 rounded-lg text-[10px] transition-all cursor-pointer"
                          >
                            Reset Counters
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Registered Users Section */}
                  <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl">
                    <div className="flex items-center justify-between gap-3 border-b border-slate-900 pb-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-purple-400" />
                        User Registry ({adminUsers.length} accounts)
                      </h4>
                      <span className="text-[10px] text-slate-500 bg-slate-900 border border-slate-850 px-2 py-0.5 rounded-md font-mono">
                        Active Database
                      </span>
                    </div>

                    <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1 scrollbar-none">
                      {adminUsers.map((usr) => {
                        const isSelf = usr.username.toLowerCase() === currentUser?.username.toLowerCase();
                        return (
                          <div
                            key={usr.username}
                            className="bg-slate-900/20 border border-slate-900 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-slate-900/30"
                          >
                            {/* Left Side: Avatar, Name & Metadata */}
                            <div className="flex items-start gap-3">
                              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${usr.avatarColor || 'from-emerald-500 to-teal-600'} flex items-center justify-center font-black text-slate-950 shrink-0`}>
                                {usr.username.charAt(0).toUpperCase()}
                              </div>
                              
                              <div className="space-y-1">
                                <div className="flex items-center flex-wrap gap-2">
                                  <span className="font-extrabold text-sm text-slate-200">{usr.username}</span>
                                  {isSelf && (
                                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono font-bold uppercase leading-none">
                                      YOU
                                    </span>
                                  )}
                                  {usr.isAdmin && (
                                    <span className="text-[8px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-1.5 py-0.5 rounded font-mono font-bold uppercase leading-none">
                                      ADMIN
                                    </span>
                                  )}
                                </div>
                                
                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                  <span className="text-[10px] text-slate-500 font-semibold">{usr.title || 'CricMob Fan'}</span>
                                  <span className="text-slate-700">•</span>
                                  <span className="text-[10px] text-slate-500">
                                    Fav: {teams.find(t => t.name.toLowerCase() === (usr.favoriteTeam || '').toLowerCase())?.flag || '🏏'} {usr.favoriteTeam || 'Global'}
                                  </span>
                                </div>
                                
                                <p className="text-[11px] text-slate-500 leading-snug italic max-w-md">
                                  "{usr.bio || 'No bio written yet.'}"
                                </p>
                                
                                <div className="pt-1">
                                  <span className="font-mono text-[10px] text-slate-600 bg-slate-950 border border-slate-900/50 px-2 py-0.5 rounded-md">
                                    Creds: {usr.password}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Right Side: Administrative Actions */}
                            <div className="flex items-center gap-2 border-t border-slate-900/60 pt-3 md:pt-0 md:border-0 shrink-0">
                              <button
                                onClick={() => handleToggleAdmin(usr.username)}
                                disabled={isSelf}
                                className={`flex-1 md:flex-none text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                                  usr.isAdmin
                                    ? 'bg-purple-500/10 border-purple-500/25 text-purple-400 hover:bg-purple-500/20'
                                    : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-400 hover:text-slate-200'
                                } ${isSelf ? 'opacity-40 cursor-not-allowed' : ''}`}
                                title={usr.isAdmin ? "Revoke Admin Privileges" : "Grant Admin Privileges"}
                              >
                                {usr.isAdmin ? 'Demote' : 'Promote Admin'}
                              </button>
                              
                              <button
                                onClick={() => {
                                  if (confirm(`Are you absolutely sure you want to delete the user "${usr.username}" permanently? All profile records will be lost.`)) {
                                    handleDeleteUser(usr.username);
                                  }
                                }}
                                disabled={isSelf}
                                className={`flex-1 md:flex-none bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 text-red-400 hover:text-red-300 hover:border-red-500/20 text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                  isSelf ? 'opacity-40 cursor-not-allowed' : ''
                                }`}
                              >
                                <Trash2 className="w-3 h-3" />
                                Delete
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : colTab === 'friends' ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left Column: Friends List & Add Friends (5/12 cols) */}
                  <div className="md:col-span-5 space-y-4">
                    {/* Add Friend Card */}
                    <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 space-y-3 shadow-xl">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                          <UserPlus className="w-4 h-4 text-emerald-400" />
                          Find & Add Friends
                        </h4>
                        <p className="text-[10px] text-slate-500 leading-snug">
                          Search for other CricMob users or our AI experts (e.g. <strong className="text-slate-400">Emily_Stats</strong>)
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-600" />
                          <input
                            type="text"
                            placeholder="Search username..."
                            value={searchFriendTerm}
                            onChange={(e) => setSearchFriendTerm(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleAddFriendByName(searchFriendTerm);
                              }
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                        <button
                          onClick={() => handleAddFriendByName(searchFriendTerm)}
                          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                        >
                          Search
                        </button>
                      </div>

                      {/* Search feedback messages */}
                      {friendSearchError && (
                        <p className="text-[10px] text-red-400 font-medium font-mono leading-none bg-red-500/5 p-2 rounded-lg border border-red-500/10">
                          ⚠️ {friendSearchError}
                        </p>
                      )}
                      {friendSearchSuccess && (
                        <p className="text-[10px] text-emerald-400 font-medium font-mono leading-none bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                          ✓ {friendSearchSuccess}
                        </p>
                      )}

                      {/* Suggestions */}
                      <div className="pt-2 space-y-1.5 border-t border-slate-900/60">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block font-mono">
                          Recommended Experts:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {PRESET_AI_FRIENDS.filter(
                            ai => !friendsList.some(f => f.username.toLowerCase() === ai.username.toLowerCase())
                          ).map((ai, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleAddFriendByName(ai.username)}
                              className="text-[10px] font-bold bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800/80 rounded-lg px-2 py-1 flex items-center gap-1 cursor-pointer transition-all"
                            >
                              <span>{getTeamFlag(ai.favoriteTeam)}</span>
                              <span>{ai.username}</span>
                              <Plus className="w-2.5 h-2.5 text-emerald-400" />
                            </button>
                          ))}
                          {PRESET_AI_FRIENDS.filter(
                            ai => !friendsList.some(f => f.username.toLowerCase() === ai.username.toLowerCase())
                          ).length === 0 && (
                            <span className="text-[9px] text-slate-600 font-mono italic">You are friends with all our experts! 🎉</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Friends List Card */}
                    <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 space-y-3 shadow-xl max-h-[350px] overflow-y-auto scrollbar-none">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-emerald-400" />
                        My Friends ({friendsList.length})
                      </h4>

                      {friendsList.length === 0 ? (
                        <div className="py-8 text-center text-slate-500">
                          <p className="text-xs leading-relaxed">
                            Your friends list is empty. Search for friends above or add our recommended experts!
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {friendsList.map((friend) => {
                            const isSelected = activeFriendChat && activeFriendChat.username.toLowerCase() === friend.username.toLowerCase();
                            return (
                              <div
                                key={friend.username}
                                className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition-all ${
                                  isSelected
                                    ? 'bg-emerald-500/10 border-emerald-500/20'
                                    : 'bg-slate-900/40 border-slate-900 hover:border-slate-800'
                                }`}
                              >
                                <button
                                  onClick={() => setActiveFriendChat(friend)}
                                  className="flex-1 text-left flex items-start gap-2.5 cursor-pointer min-w-0"
                                >
                                  {/* Avatar circle */}
                                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${friend.avatarColor} shrink-0 flex items-center justify-center text-slate-950 font-black text-xs relative`}>
                                    {friend.username.substring(0, 2).toUpperCase()}
                                    {/* Online indicator */}
                                    <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-slate-950 ${
                                      friend.isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'
                                    }`} />
                                  </div>

                                  <div className="leading-tight min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-bold text-xs text-slate-200 block truncate">
                                        {friend.username}
                                      </span>
                                      <span className="text-[10px] shrink-0" title={friend.favoriteTeam}>
                                        {getTeamFlag(friend.favoriteTeam)}
                                      </span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 truncate pt-0.5 max-w-[130px]">
                                      {friend.bio}
                                    </p>
                                  </div>
                                </button>

                                <button
                                  onClick={() => handleRemoveFriend(friend.username)}
                                  className="text-slate-600 hover:text-red-400 p-1.5 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer shrink-0"
                                  title="Remove friend"
                                >
                                  <UserMinus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Chat Window (7/12 cols) */}
                  <div className="md:col-span-7">
                    {activeFriendChat ? (
                      <div className="bg-slate-950 border border-slate-900 rounded-2xl shadow-xl flex flex-col h-[480px] overflow-hidden relative">
                        {/* Chat Header */}
                        <div className="p-4 border-b border-slate-900 bg-slate-950 flex items-center justify-between gap-3 z-10">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${activeFriendChat.avatarColor} flex items-center justify-center text-slate-950 font-black text-sm relative shrink-0`}>
                              {activeFriendChat.username.substring(0, 2).toUpperCase()}
                              <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-slate-950 ${
                                activeFriendChat.isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'
                              }`} />
                            </div>
                            <div className="leading-tight">
                              <div className="flex items-center gap-1.5">
                                <span className="font-black text-sm text-white">{activeFriendChat.username}</span>
                                <span className="text-xs" title={activeFriendChat.favoriteTeam}>{getTeamFlag(activeFriendChat.favoriteTeam)}</span>
                                {activeFriendChat.isAI && (
                                  <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono font-bold uppercase tracking-wider">Expert</span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{activeFriendChat.bio}</p>
                            </div>
                          </div>
                        </div>

                        {/* Messages Panel */}
                        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/40 scrollbar-none flex flex-col-reverse">
                          <div className="space-y-3">
                            {/* Typing indicator */}
                            {isFriendTyping && (
                              <div className="flex items-start gap-2.5">
                                <div className={`w-6 h-6 rounded bg-gradient-to-br ${activeFriendChat.avatarColor} flex items-center justify-center text-[8px] font-black text-slate-950 shrink-0`}>
                                  {activeFriendChat.username.substring(0, 2).toUpperCase()}
                                </div>
                                <div className="bg-slate-900 border border-slate-850 px-3 py-2 rounded-2xl rounded-tl-none">
                                  <div className="flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Actual Message List */}
                            {((allChats[activeFriendChat.username.toLowerCase()] || [])).map((msg: any) => {
                              const isOutgoing = msg.sender.toLowerCase() === currentUser.username.toLowerCase();
                              return (
                                <div
                                  key={msg.id}
                                  className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'} items-end gap-2`}
                                >
                                  {!isOutgoing && (
                                    <div className={`w-6 h-6 rounded bg-gradient-to-br ${activeFriendChat.avatarColor} flex items-center justify-center text-[8px] font-black text-slate-950 shrink-0`}>
                                      {activeFriendChat.username.substring(0, 2).toUpperCase()}
                                    </div>
                                  )}
                                  <div className="max-w-[80%] space-y-1">
                                    <div className={`px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                                      isOutgoing
                                        ? 'bg-emerald-500 text-slate-950 rounded-br-none font-medium'
                                        : 'bg-slate-900 text-slate-200 border border-slate-850 rounded-bl-none'
                                    }`}>
                                      <p>{msg.content}</p>
                                    </div>
                                    <span className={`text-[8px] text-slate-600 block ${isOutgoing ? 'text-right' : 'text-left'} font-mono`}>
                                      {msg.timestamp}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}

                            {/* Fallback if conversation is completely empty */}
                            {(!allChats[activeFriendChat.username.toLowerCase()] || allChats[activeFriendChat.username.toLowerCase()].length === 0) && (
                              <div className="py-12 text-center text-slate-600 space-y-2">
                                <MessageSquare className="w-8 h-8 mx-auto text-slate-800" />
                                <p className="text-xs">Send your first message to start the cricket talk with {activeFriendChat.username}!</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Input Area */}
                        <form
                          onSubmit={handleSendFriendMessage}
                          className="p-3 border-t border-slate-900 bg-slate-950 flex gap-2 items-center z-10"
                        >
                          <input
                            type="text"
                            placeholder={`Send a message to ${activeFriendChat.username}...`}
                            value={friendChatInput}
                            onChange={(e) => setFriendChatInput(e.target.value)}
                            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                          />
                          <button
                            type="submit"
                            disabled={!friendChatInput.trim()}
                            className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 p-2.5 rounded-xl transition-all cursor-pointer flex shrink-0 animate-pulse-slow"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </form>
                      </div>
                    ) : (
                      <div className="bg-slate-950 border border-slate-900 rounded-2xl shadow-xl h-[480px] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
                        
                        <div className="space-y-4 max-w-sm relative">
                          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 mx-auto">
                            <MessageSquare className="w-7 h-7 text-emerald-400" />
                          </div>
                          <div className="space-y-2">
                            <h5 className="text-base font-black text-white">No Active Conversation</h5>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              Select a cricket friend from the list on the left to start chatting, or search for friends and experts above to discuss today's matches, players, and tactics!
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  {/* Saved Favorite Players */}
                  <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow-xl">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-emerald-400 fill-emerald-500/20" />
                  My Favorite Players ({favPlayers.length})
                </h4>

                {favPlayers.length === 0 ? (
                  <div className="py-8 text-center bg-slate-900/10 rounded-xl border border-slate-900/50 p-4">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      You haven't added any favorite players yet! Go to <strong className="text-slate-300">"Players Directory"</strong>, find your favorites, and click the Star icon to save them here.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto scrollbar-none pr-1">
                    {favPlayers.map((player) => (
                      <div 
                        key={player.id} 
                        className="bg-slate-900/40 border border-slate-900 rounded-xl p-3 flex items-center justify-between gap-3 group"
                      >
                        <div className="leading-tight">
                          <span className="font-bold text-xs sm:text-sm text-slate-200 block">
                            {player.name}
                          </span>
                          <span className="text-[10px] text-slate-500">
                            {player.country}
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemoveFavoritePlayer(player.id)}
                          className="text-slate-500 hover:text-red-400 p-1.5 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                          title="Remove from favorites"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Match Predictions Sandbox */}
              <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 shadow-xl">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  My Match Predictions & Notes
                </h4>

                {/* Prediction Form */}
                <form onSubmit={handleAddPrediction} className="space-y-3 bg-slate-900/30 p-3 rounded-xl border border-slate-900/60">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block font-mono">Select Match / Event</span>
                      <select
                        value={selectedMatchForPrediction}
                        onChange={(e) => setSelectedMatchForPrediction(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-2 text-xs text-slate-300"
                      >
                        <option value="">-- Select an active match --</option>
                        {matches.map(m => (
                          <option key={m.id} value={m.name}>{m.name}</option>
                        ))}
                        <option value="Generelt Tips">General Tip / Comment</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block font-mono">Your prediction or note</span>
                    <input
                      type="text"
                      placeholder="E.g. 'Virat Kohli will score over 50 runs in this T20 match!'"
                      value={newPrediction}
                      onChange={(e) => setNewPrediction(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>

                  <div className="text-right">
                    <button
                      type="submit"
                      className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-1.5 px-4 rounded-lg text-xs tracking-wide transition-all cursor-pointer flex inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Save prediction
                    </button>
                  </div>
                </form>

                {/* List of Predictions */}
                <div className="space-y-2.5 max-h-[300px] overflow-y-auto scrollbar-none pr-1">
                  {predictions.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500">
                      No predictions written yet. Write your first expert tip above!
                    </div>
                  ) : (
                    predictions.map((pred) => (
                      <div key={pred.id} className="p-3.5 bg-slate-900/20 border border-slate-900 rounded-xl relative group">
                        <div className="flex items-center justify-between gap-4 mb-1.5">
                          <span className="text-[10px] font-bold text-emerald-400 font-mono tracking-wide uppercase bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded">
                            {pred.matchName}
                          </span>
                          <span className="text-[9px] text-slate-500 font-mono">{pred.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-300 pr-8 leading-relaxed font-sans">{pred.predictionText}</p>
                        
                        <button
                          onClick={() => handleDeletePrediction(pred.id)}
                          className="absolute top-3.5 right-3.5 text-slate-600 hover:text-red-400 p-1 rounded hover:bg-slate-900 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                          title="Delete this prediction"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}

            </div>
          </div>
        )
      )}

    </div>
  );
}
