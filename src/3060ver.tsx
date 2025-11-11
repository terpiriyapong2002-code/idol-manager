/* eslint-disable no-var */
/* eslint-disable */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Star, Music, Heart, TrendingUp, Users, Award, Calendar, DollarSign, Save, 
  Upload, Building, Tv, Gift, Trophy, Sparkles, AlertCircle, Zap, Globe, 
  Film, Plane, GraduationCap, Shirt, BarChart3, Bell, X, Edit, Plus, Shuffle, 
  User, Check, ChevronDown, ChevronUp, ShoppingBag, Mic, Hand, Brain, Package,
  Minimize2, Maximize2, Trash2, MapPin, Smile, LogIn, CalendarCheck, Home
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, setLogLevel } from 'firebase/firestore';

// ✅ Fix missing globals for local development
declare const __app_id: string | undefined;
declare const __firebase_config: string | undefined;
declare const __initial_auth_token: string | undefined;

const App = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [startUsername, setStartUsername] = useState('');
  const [startGroupName, setStartGroupName] = useState('');

  const [groupName, setGroupName] = useState('');
  const [money, setMoney] = useState(50000);
  const [week, setWeek] = useState(1);
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [message, setMessage] = useState('');
  const [totalFans, setTotalFans] = useState(1000);
  const [currentTab, setCurrentTab] = useState('members');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [songs, setSongs] = useState([]);
  const [teams, setTeams] = useState([]);
  const [allSetlists, setAllSetlists] = useState([
    { id: 1, name: "A1 'Party ga Hajimaru yo'", theme: 'classic', difficulty: 100 },
    { id: 2, name: "K2 'Aitakatta'", theme: 'classic', difficulty: 120 },
    { id: 3, name: "H3 'Mokugekisha'", theme: 'dance', difficulty: 150 },
    { id: 4, name: "B4 'Idol no Yoake'", theme: 'vocal', difficulty: 140 },
  ]);
  const [buildings, setBuildings] = useState({ theater: false, practiceRooms: { vocal: 0, dance: 0, variety: 0 } });
  // Removed initial sister group data
  const [sisterGroups, setSisterGroups] = useState([]); 
  const [rivalGroups, setRivalGroups] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [hallOfFame, setHallOfFame] = useState([]);
  const [events, setEvents] = useState([]);
  const [sponsorships, setSponsorships] = useState([]);
  const [showModal, setShowModal] = useState(null);
  const [difficulty, setDifficulty] = useState('local');
  const [internationalMarkets, setInternationalMarkets] = useState({ asia: false, west: false });
  const [outfits, setOutfits] = useState([]);
  const [tours, setTours] = useState([]);
  const [activeTour, setActiveTour] = useState(null);
  const [musicVideos, setMusicVideos] = useState([]);
  const [varietyShows, setVarietyShows] = useState([]);
  const [photoBooks, setPhotoBooks] = useState([]);
  const [documentaries, setDocumentaries] = useState([]);
  const [collaborations, setCollaborations] = useState([]);
  const [scandals, setScandals] = useState([]);
  const [relationshipView, setRelationshipView] = useState(false);
  const [statistics, setStatistics] = useState({ totalRevenue: 0, totalConcerts: 0, totalSongs: 0, revenueHistory: [] });
  const [modalData, setModalData] = useState(null);
  const [selectedSisterGroup, setSelectedSisterGroup] = useState(null);
  const [selectedTheaterTeam, setSelectedTheaterTeam] = useState(null);
  const [username, setUsername] = useState('Guest');
  
  const [memberView, setMemberView] = useState('list'); 
  const [merchInventory, setMerchInventory] = useState({ photos: 0, towels: 0, lightsticks: 0 });
  const [merchPrices] = useState({ photos: 1500, towels: 2500, lightsticks: 3500 });
  const [merchProdCost] = useState({ photos: 500, towels: 1000, lightsticks: 1500 });
  const [activeTrainingCamp, setActiveTrainingCamp] = useState(null); 

  // Venue Data
  const [venues, setVenues] = useState([
    { id: 1, name: 'Local Theater (Own)', capacity: 250, cost: 0, maintenance: 5000 },
    { id: 2, name: 'Small Hall', capacity: 1000, cost: 50000, maintenance: 10000 },
    { id: 3, name: 'City Arena', capacity: 5000, cost: 250000, maintenance: 30000 },
    { id: 4, name: 'Dome', capacity: 50000, cost: 5000000, maintenance: 100000 },
  ]);

  // --- FIREBASE/STATE PERSISTENCE ---
  const [db, setDb] = useState(null);
  const [auth, setAuth] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  
  const SAVE_COLLECTION = "game_data";
  const SAVE_DOC_ID = "save_slot";

  useEffect(() => {
    const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
    const firebaseConfig = {};

    if (Object.keys(firebaseConfig).length > 0) {
      const app = initializeApp(firebaseConfig);
      const firestore = getFirestore(app);
      const firebaseAuth = getAuth(app);
      setDb(firestore);
      setAuth(firebaseAuth);

      const unsubscribe = onAuthStateChanged(firebaseAuth, async (user) => {
        if (user) {
          setUserId(user.uid);
        } else {
          const token = null;
          try {
            if (token) {
              const userCredential = await signInWithCustomToken(firebaseAuth, token);
              setUserId(userCredential.user.uid);
            } else {
              const userCredential = await signInAnonymously(firebaseAuth);
              setUserId(userCredential.user.uid);
            }
          } catch (e) {
            console.error("Auth failed, signing in anonymously as fallback:", e);
            const userCredential = await signInAnonymously(firebaseAuth);
            setUserId(userCredential.user.uid);
          }
        }
        setIsAuthReady(true);
      });
      return () => unsubscribe();
    } else {
      setIsAuthReady(true);
      setUserId('test-user-' + Math.random().toString(36).substring(2, 9));
      console.log("Firebase config not found. Running in local test mode.");
    }
  }, []);
  
  const getSavePath = useCallback(() => {
      if (!userId || !db) return null;
      return doc(db, `users/${userId}/${SAVE_COLLECTION}/${SAVE_DOC_ID}`);
  }, [userId, db]);

  const saveGame = async (gameUsername) => {
    if (!db || !userId) return setMessage("System not ready. Try again in a moment.");
    
    // Package all essential game states
    const gameState = {
        groupName, money, week, members: JSON.stringify(members), totalFans, songs: JSON.stringify(songs), teams: JSON.stringify(teams), allSetlists: JSON.stringify(allSetlists), buildings: JSON.stringify(buildings), sisterGroups: JSON.stringify(sisterGroups), rivalGroups: JSON.stringify(rivalGroups), 
        achievements: JSON.stringify(achievements), hallOfFame: JSON.stringify(hallOfFame), events: JSON.stringify(events), sponsorships: JSON.stringify(sponsorships), difficulty, internationalMarkets: JSON.stringify(internationalMarkets), outfits: JSON.stringify(outfits), tours: JSON.stringify(tours), activeTour: JSON.stringify(activeTour), 
        musicVideos: JSON.stringify(musicVideos), varietyShows: JSON.stringify(varietyShows), photoBooks: JSON.stringify(photoBooks), documentaries: JSON.stringify(documentaries), collaborations: JSON.stringify(collaborations), scandals: JSON.stringify(scandals), statistics: JSON.stringify(statistics), merchInventory: JSON.stringify(merchInventory), 
        activeTrainingCamp: JSON.stringify(activeTrainingCamp), username: gameUsername, venues: JSON.stringify(venues) 
    };

    try {
        const path = getSavePath();
        if (!path) throw new Error("Could not determine save path.");
        
        await setDoc(path, gameState);
        setMessage(`Game saved successfully for user: ${gameUsername}!`);
        setShowModal(null);
        setUsername(gameUsername); 
    } catch (e) {
        console.error("Error saving game:", e);
        setMessage(`Error saving game: ${e.message}.`);
    }
  };

  const loadGame = async (gameUsername) => {
    if (!db || !userId) return setMessage("System not ready. Try again in a moment.");
    
    try {
        const path = getSavePath();
        if (!path) throw new Error("Could not determine load path.");
        
        const docSnap = await getDoc(path);

        if (docSnap.exists()) {
            const data = docSnap.data();
            
            // Restore state (parse JSON strings for complex objects)
            setGroupName(data.groupName || '');
            setMoney(data.money || 0);
            setWeek(data.week || 1);
            setMembers(data.members ? JSON.parse(data.members) : []);
            setTotalFans(data.totalFans || 0);
            setSongs(data.songs ? JSON.parse(data.songs) : []);
            setTeams(data.teams ? JSON.parse(data.teams) : []);
            setAllSetlists(data.allSetlists ? JSON.parse(data.allSetlists) : []);
            setBuildings(data.buildings ? JSON.parse(data.buildings) : { theater: false, practiceRooms: { vocal: 0, dance: 0, variety: 0 } });
            setSisterGroups(data.sisterGroups ? JSON.parse(data.sisterGroups) : []);
            setRivalGroups(data.rivalGroups ? JSON.parse(data.rivalGroups) : []);
            setStatistics(data.statistics ? JSON.parse(data.statistics) : { totalRevenue: 0, totalConcerts: 0, totalSongs: 0, revenueHistory: [] });
            setMerchInventory(data.merchInventory ? JSON.parse(data.merchInventory) : { photos: 0, towels: 0, lightsticks: 0 });
            setActiveTour(data.activeTour ? JSON.parse(data.activeTour) : null);
            setActiveTrainingCamp(data.activeTrainingCamp ? JSON.parse(data.activeTrainingCamp) : null);
            setUsername(data.username || gameUsername);
            setVenues(data.venues ? JSON.parse(data.venues) : [
                { id: 1, name: 'Local Theater (Own)', capacity: 250, cost: 0, maintenance: 5000 },
                { id: 2, name: 'Small Hall', capacity: 1000, cost: 50000, maintenance: 10000 },
                { id: 3, name: 'City Arena', capacity: 5000, cost: 250000, maintenance: 30000 },
                { id: 4, name: 'Dome', capacity: 50000, cost: 5000000, maintenance: 100000 },
            ]); 
            
            setGameStarted(true);
            setMessage(`Game loaded successfully for user: ${data.username || gameUsername}!`);
            setShowModal(null);
        } else {
            setMessage(`No save file found for user: ${gameUsername}.`);
        }
    } catch (e) {
        console.error("Error loading game:", e);
        const errorMessage = e instanceof Error ? e.message : String(e);
        setMessage(`Error loading game: ${errorMessage}.`);
    }
  };
  
  // --- END FIREBASE/STATE PERSISTENCE ---

  // --- MEMBER/GROUP UTILITIES ---

  const getAllAvailableMembers = (includeSisterGroups = false) => {
    let all = [...members];
    if (includeSisterGroups) {
        (sisterGroups || []).forEach(sg => { 
            if (sg.members) {
                (sg.members || []).forEach(m => { 
                    all.push({
                        ...m, 
                        id: `sg-${sg.id}-${m.id}`, 
                        name: `${m.name} (${sg.name})`,
                        homeGroup: sg.name, 
                        isSister: true,
                        groupId: sg.id 
                    });
                });
            }
        });
    }
    return all.filter(m => m.isAvailable);
  };
  
  const getMemberById = (memberId) => {
    if (typeof memberId === 'number' || !String(memberId).startsWith('sg-')) {
        return members.find(m => m.id === memberId);
    }
    const parts = String(memberId).split('-'); 
    const sgId = parseInt(parts[1]);
    const mId = parseInt(parts[2]);
    const sg = (sisterGroups || []).find(g => g.id === sgId);
    const member = (sg?.members || []).find(m => m.id === mId);
    if (member && sg) {
        // Return a unified member object with the composite ID
        return {
            ...member,
            id: memberId, 
            name: `${member.name} (${sg.name})`,
            isSister: true,
            groupId: sgId
        };
    }
    return null;
  };
  
  // Universal function to update a member's state (main or SG)
    const updateMemberState = (memberId: number | string, updateFn: (m: any) => any): void => {
      if (typeof memberId === 'number' || !String(memberId).startsWith('sg-')) {
          // Main Group Member update
          setMembers(prev => prev.map(m => m.id === memberId ? updateFn(m) : m));
      } else {
          // Sister Group Member update
          const parts = String(memberId).split('-');
          const sgId = parseInt(parts[1]);
          const mId = parseInt(parts[2]);
  
          setSisterGroups(prev => prev.map(sg => {
              if (sg.id === sgId) {
                  return {
                      ...sg,
                      members: (sg.members || []).map(m => m.id === mId ? updateFn(m) : m)
                  };
              }
              return sg;
          }));
      }
    };

  const generateMembers = () => {
    const firstNames = ['Yui', 'Sakura', 'Miku', 'Haruka', 'Rina', 'Nana', 'Akari', 'Yuki', 'Aoi', 'Hana', 'Karin', 'Miyu', 'Saki', 'Hinata', 'Riko', 'Ayaka'];
    const lastNames = ['Tanaka', 'Sato', 'Suzuki', 'Takahashi', 'Watanabe', 'Yamamoto', 'Kobayashi', 'Nakamura'];
    return Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      name: `${firstNames[i]} ${lastNames[i % 4]}`,
      nickname: firstNames[i] + '-chan',
      singing: Math.floor(Math.random() * 30) + 20,
      dancing: Math.floor(Math.random() * 30) + 20,
      variety: Math.floor(Math.random() * 30) + 20,
      stamina: 100,
      morale: 80,
      fans: Math.floor(Math.random() * 200) + 100,
      position: i === 0 ? 'center' : i < 3 ? 'front' : 'back',
      talent: ['vocal', 'dance', 'variety'][i % 3],
      personality: ['cheerful', 'shy', 'confident'][i % 3],
      relationships: {},
      birthday: { month: (i % 12) + 1, day: (i * 3) + 1 },
      equippedOutfit: null,
      socialFollowers: Math.floor(Math.random() * 5000) + 1000,
      scandals: 0,
      age: 16 + i,
      yearsActive: 0,
      graduated: false,
      homeGroup: 'main', 
      kenninGroups: [], 
      singlesParticipation: [],
      songsParticipation: [],
      centerHistory: [],
      isAvailable: true 
    }));
  };

  const generateRandomName = () => {
    const firstNames = ['Yui', 'Sakura', 'Miku', 'Haruka', 'Rina', 'Nana', 'Akari', 'Yuki', 'Aoi', 'Hana', 'Karin', 'Miyu', 'Saki', 'Hinata', 'Riko', 'Ayaka', 'Mei', 'Eri', 'Mio', 'Yuna'];
    const lastNames = ['Tanaka', 'Sato', 'Suzuki', 'Takahashi', 'Watanabe', 'Yamamoto', 'Kobayashi', 'Nakamura', 'Ito', 'Kato', 'Yoshida', 'Yamada'];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    return `${firstName} ${lastName}`;
  };
  
  const generateRandomGroupName = () => {
    const prefixes = ['Star', 'Dream', 'Future', 'Cherry', 'Rainbow', 'Crystal', 'Galaxy', 'Sakura', 'Shining'];
    const suffixes = ['48', 'N46', 'Key', 'Girls', 'Project', 'Idols', 'Stars', 'Z'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    setStartGroupName(`${prefix}${suffix}`);
  };

  // Renamed 'Home' to 'Group' in UI
  const getMemberGroupStatus = (member) => {
    let parts = [];
    if (!member.isAvailable) {
        parts.push("On Assignment");
    } else if (member.homeGroup && member.homeGroup !== 'main') {
      parts.push(`Group: ${member.homeGroup}`);
    } else {
      parts.push(`Group: ${groupName}`);
    }
    if (member.kenninGroups?.length > 0) {
      parts.push(`Kennin: ${member.kenninGroups.join(', ')}`);
    }
    return parts.join(' | ');
  };

  // --- CORE GAME LOGIC ---

  const startGame = () => {
    if (startGroupName.trim() && startUsername.trim()) {
      const newMembers = generateMembers();
      setMembers(newMembers);
      setGroupName(startGroupName);
      setUsername(startUsername);
      setRivalGroups([
        { id: 1, name: 'Starlight48', fans: 5000, power: 300 },
        { id: 2, name: 'Dream Girls', fans: 4000, power: 250 }
      ]);
      setGameStarted(true);
      setMessage(`Welcome to ${startGroupName}, Producer ${startUsername}!`);
      newMembers.forEach(m => {
        newMembers.forEach(other => {
          if (other.id !== m.id) {
            m.relationships[other.id] = { level: 50 + Math.floor(Math.random() * 30), type: 'friend' };
          }
        });
      });
      setShowModal(null);
      // Initialize selected sister group if any exist
      if (sisterGroups.length > 0) {
        setSelectedSisterGroup(sisterGroups[0].id);
      }
    }
  };

  const addNotification = (title, content) => {
    setNotifications(prev => [{ id: Date.now(), title, content, week }, ...prev].slice(0, 20));
  };

  // Helper for practice room lookup
  const getRoomType = (skill) => {
    if (skill === 'singing') return 'vocal';
    if (skill === 'dancing') return 'dance';
    if (skill === 'variety') return 'variety';
    return null;
  };
  
  // Training buttons to correctly improve stats and drain cost/stamina (Uses updateMemberState)
  const trainMember = (memberId, skill) => {
    if (money < 500) return setMessage('Not enough money!');
    const member = getMemberById(memberId);
    if (!member || !member.isAvailable) return setMessage(member ? `${member.name} is unavailable.` : 'Member not found.');
    
    const room = getRoomType(skill);
    if (!room) return setMessage('Invalid skill.');

    const improvement = 5 + (buildings.practiceRooms[room] || 0) * 2; // +5 base, +2 per room level
    
    updateMemberState(memberId, m => ({ 
        ...m, 
        [skill]: Math.min(100, (m[skill] || 0) + improvement), 
        stamina: Math.max(0, (m.stamina || 0) - 15) 
    }));
    
    setMoney(prev => prev - 500);
    setMessage(`Training completed! ${member.name}'s ${skill} increased by ${improvement}.`);
  };

  // Rest buttons to correctly update stats (Uses updateMemberState)
  const restMember = (memberId) => {
    const member = getMemberById(memberId);
    if (!member || !member.isAvailable) return setMessage(member ? `${member.name} is unavailable.` : 'Member not found.');
    
    updateMemberState(memberId, m => ({ 
        ...m, 
        stamina: Math.min(100, (m.stamina || 0) + 30), 
        morale: Math.min(100, (m.morale || 0) + 10) 
    }));
    setMessage(`${member.name} is rested.`);
  };

  const restAllTired = () => {
    // Only applies to main group members for mass actions
    setMembers(prev => prev.map(m => (m.stamina < 50 && m.isAvailable) ? { ...m, stamina: Math.min(100, m.stamina + 30) } : m));
    setMessage('All tired, available main group members rested!');
  };

  const buildTheater = () => {
    const cost = 100000;
    if (money < cost) return setMessage('Need ¥100,000 to build the theater!');
    setMoney(prev => prev - cost);
    setBuildings(prev => ({ ...prev, theater: true }));
    setMessage('Theater built! You can now create teams and hold theater shows.');
  };

  const upgradePracticeRoom = (type) => {
    const roomType = type === 'vocal' ? 'vocal' : type;
    const currentLevel = buildings.practiceRooms[type];
    const cost = 25000 + currentLevel * 15000;
    if (money < cost) return setMessage(`Need ¥${cost.toLocaleString()} to upgrade the ${type} room (Lvl ${currentLevel + 1})!`);
    if (currentLevel >= 5) return setMessage('Maximum room level (5) reached.');

    setMoney(prev => prev - cost);
    setBuildings(prev => ({ 
      ...prev, 
      practiceRooms: { ...prev.practiceRooms, [type]: currentLevel + 1 } 
    }));
    setMessage(`Upgraded ${type} room to level ${currentLevel + 1}! Training in ${roomType} is now easier.`);
  };

  const startTour = () => {
    const cost = 30000;
    if (!buildings.theater) return setMessage("You need a theater to organize tours.");
    if (members.length < 5) return setMessage("Need at least 5 members for a tour.");
    if (money < cost) return setMessage(`Tours cost ¥${cost.toLocaleString()}.`);
    
    setMoney(prev => prev - cost);
    setActiveTour({ name: `${groupName} National Tour`, weeksLeft: 4, cities: 4, revenue: 0 });
    setMessage("Tour started! It will run for 4 weeks. Use 'Advance Tour' to progress the tour.");
  };

  // Tour Functionality Review
  const progressTour = () => {
    if (!activeTour) return;

    const tour = activeTour;
    const membersAvailable = members.filter(m => m.isAvailable).length;
    
    const performance = members.reduce((sum, m) => sum + ((m.singing || 0) + (m.dancing || 0)), 0) / 2;
    const weekRevenue = Math.floor(performance * membersAvailable * 5);
    const fanGain = Math.floor(performance * membersAvailable / 100);

    setMoney(prev => (prev || 0) + weekRevenue);
    setTotalFans(prev => (prev || 0) + fanGain);
    
    // Stamina drain
    setMembers(prev => prev.map(m => m.isAvailable ? { 
        ...m, 
        stamina: Math.max(0, (m.stamina || 0) - 40), 
        morale: Math.max(0, (m.morale || 0) - 10) 
    } : m));

    const weeksRemaining = tour.weeksLeft - 1;

    if (weeksRemaining <= 0) {
      setMessage(`Tour concluded! Total Revenue: ¥${(tour.revenue + weekRevenue).toLocaleString()}.`);
      setActiveTour(null);
    } else {
      setActiveTour(prev => ({ 
        ...prev, 
        weeksLeft: weeksRemaining, 
        revenue: (prev.revenue || 0) + weekRevenue 
      }));
      setMessage(`Tour week ${tour.weeksLeft} finished. Revenue: ¥${weekRevenue.toLocaleString()}. Remaining: ${weeksRemaining} weeks.`);
    }
  };

  const createTeam = () => {
    if (!buildings.theater) return setMessage("Build the theater first to create teams!");
    setShowModal('createTeam');
  };

  const editTeam = (teamId) => {
    const team = (teams || []).find(t => t.id === teamId);
    if (!team) return setMessage("Team not found.");
    setModalData(team);
    setShowModal('editTeam');
  };

  const deleteTeam = (teamId) => {
    const team = (teams || []).find(t => t.id === teamId);
    if (!team) return;
    setTeams(prev => prev.filter(t => t.id !== teamId));
    if (selectedTheaterTeam === teamId) setSelectedTheaterTeam(null);
    setMessage(`Team ${team.name} disbanded!`);
  };
  
  const startTheaterShowPrep = () => {
    if (!buildings.theater) return setMessage("You must build a theater first!");
    
    // Validate selected team
    if (selectedTheaterTeam) {
        const team = (teams || []).find(t => t.id === selectedTheaterTeam);
        if (!team) {
            setSelectedTheaterTeam(null);
            return setMessage("Selected team no longer exists. Please select 'All Members' or a new team.");
        }
        if (team.members.length === 0) return setMessage(`${team.name} has no members!`);
        if (!team.currentSetlistId) return setMessage(`${team.name} needs a setlist!`);
    } else if (members.filter(m => m.isAvailable).length === 0) {
        return setMessage("No members are available to perform.");
    }

    setShowModal('theaterShowPrep');
  };

  const startLargeConcertPrep = () => {
    if (songs.length === 0) return setMessage("You need to release at least one single to create a concert setlist!");
    if (members.filter(m => m.isAvailable).length === 0) return setMessage("No members are available to perform.");
    setShowModal('largeConcertPrep');
  };
  
  // Graduate member uses universal update logic
  const graduateMember = (memberId) => {
    const member = getMemberById(memberId);
    if (!member) return;

    if (member.isSister) {
        const parts = String(memberId).split('-');
        const sgId = parseInt(parts[1]);
        
        setSisterGroups(prev => prev.map(sg => {
            if (sg.id === sgId) {
                // Filter out the member by their actual internal ID (mId)
                const mId = parseInt(String(memberId).split('-')[2]);
                return { ...sg, members: sg.members.filter(m => m.id !== mId) };
            }
            return sg;
        }));
    } else {
        setMembers(prev => prev.filter(m => m.id !== memberId));
    }

    setHallOfFame(prev => [...(prev || []), { name: member.name, years: member.yearsActive, group: member.homeGroup, week }]);
    setMessage(`${member.name} has graduated!`);
    setSelectedMember(null);
  };
  
  // Refactored from holdConcert -> holdTheaterShow
  const holdTheaterShow = (concertTheme) => {
    setShowModal(null);
    const availableMembers = members.filter(m => m.isAvailable);
    
    const team = (teams || []).find(t => t.id === selectedTheaterTeam);
    const setlist = (allSetlists || []).find(s => s.id === team?.currentSetlistId);
    
    const performingMembers = team 
      ? availableMembers.filter(m => team.members.includes(m.id))
      : availableMembers;

    if (performingMembers.length === 0) {
      return setMessage(team ? `${team.name} has no available members!` : 'No available members in the group!');
    }

    const avgStamina = performingMembers.reduce((sum, m) => sum + (m.stamina || 0), 0) / performingMembers.length;
    if (avgStamina < 30) return setMessage('Performing members are too tired!');
    
    let themeBonus = 1.0;
    if (setlist && setlist.theme === concertTheme) {
        themeBonus = 1.5; 
    } else if (setlist) {
        themeBonus = 0.8; 
    }

    const performance = performingMembers.reduce((sum, m) => sum + ((m.singing || 0) + (m.dancing || 0)) * ((m.stamina || 0) / 100), 0) * themeBonus;
    const newFans = Math.floor(performance / 10);
    const ticketRevenue = Math.floor(performance * 50 * (buildings.theater ? 1 : 0.5)); // Less revenue if no theater

    let merchRevenue = 0;
    let merchSold = { photos: 0, towels: 0, lightsticks: 0 };
    const fanDemand = Math.floor(totalFans / 200); // Lower fan demand for theater

    Object.keys(merchInventory).forEach(item => {
        const toSell = Math.min(merchInventory[item], fanDemand + Math.floor(Math.random() * fanDemand));
        merchRevenue += toSell * merchPrices[item];
        merchSold[item] = toSell;
    });
    setMerchInventory(prev => ({
        photos: (prev.photos || 0) - merchSold.photos,
        towels: (prev.towels || 0) - merchSold.towels,
        lightsticks: (prev.lightsticks || 0) - merchSold.lightsticks,
    }));

    const totalRevenue = ticketRevenue + merchRevenue;
    setMembers(prev => prev.map(m => ({ 
      ...m, 
      stamina: performingMembers.find(pm => pm.id === m.id) ? Math.max(0, (m.stamina || 0) - 20) : (m.stamina || 0), // less stamina drain for theater
      fans: performingMembers.find(pm => pm.id === m.id) ? (m.fans || 0) + Math.floor(newFans / performingMembers.length) : (m.fans || 0) 
    })));
    setTotalFans(prev => (prev || 0) + newFans);
    setMoney(prev => (prev || 0) + totalRevenue);
    setStatistics(prev => ({ ...prev, totalRevenue: (prev.totalRevenue || 0) + totalRevenue, totalConcerts: (prev.totalConcerts || 0) + 1 }));
    
    let concertMessage = `Theater Show success! ${team ? team.name : 'All members'} performed!`;
    if (themeBonus > 1) concertMessage += " (Theme Bonus!)";
    if (themeBonus < 1) concertMessage += " (Theme Mismatch!)";
    concertMessage += ` +${newFans} fans. Tickets: ¥${ticketRevenue.toLocaleString()}. Merch: ¥${merchRevenue.toLocaleString()}.`;
    setMessage(concertMessage);
  };
  
  // NEW: Sister Group Show Logic
  const holdSisterGroupShow = (sgId) => {
    const sg = sisterGroups.find(g => g.id === sgId);
    if (!sg) return;

    const performingMembers = sg.members.filter(m => m.isAvailable);
    if (performingMembers.length < 3) return setMessage(`${sg.name} needs at least 3 available members for a show.`);

    const cost = 10000;
    if (money < cost) return setMessage(`Show costs ¥${cost.toLocaleString()}.`);

    // Basic performance calculation based on SG members
    const performance = performingMembers.reduce((sum, m) => sum + ((m.singing || 0) + (m.dancing || 0)), 0) / 2;
    const ticketRevenue = Math.floor(performance * 25);
    const profit = ticketRevenue - cost;
    const fanGain = Math.floor(performance / 50);

    setMoney(prev => prev + profit);
    setSisterGroups(prev => prev.map(g => g.id === sgId ? { 
        ...g, 
        fans: g.fans + fanGain, 
        // Stamina drain for performing SG members
        members: g.members.map(m => m.isAvailable ? { ...m, stamina: Math.max(0, m.stamina - 20) } : m) 
    } : g));
    
    setMessage(`${sg.name} held a show. Profit: ¥${profit.toLocaleString()}. +${fanGain} fans to ${sg.name}.`);
  }
  
  const holdLargeConcert = (venueId, setlistSongIds) => {
    setShowModal(null);
    const venue = venues.find(v => v.id === venueId);
    if (!venue) return setMessage('Invalid venue selected.');
    
    const concertCost = venue.cost + venue.maintenance;
    if (money < concertCost) return setMessage(`Need ¥${concertCost.toLocaleString()} to book and maintain the venue!`);

    const availableMembers = members.filter(m => m.isAvailable);
    if (availableMembers.length === 0) return setMessage('No members are available to perform.');
    
    const avgStamina = availableMembers.reduce((sum, m) => sum + (m.stamina || 0), 0) / availableMembers.length;
    if (avgStamina < 40) return setMessage('Performing members are too tired (requires > 40 stamina average)!');
    
    // Performance calculation based on all available members
    const groupSkill = availableMembers.reduce((sum, m) => sum + m.singing + m.dancing, 0) / (availableMembers.length * 200); // Max 1.0
    
    // Fan attendance based on popularity vs venue size
    const attendanceRatio = Math.min(1.0, totalFans / (venue.capacity * 2)); // If fans are double capacity, max out attendance.
    const ticketsSold = Math.floor(venue.capacity * (0.5 + attendanceRatio * 0.5)); // Base 50% fill + up to 50% based on popularity

    // Revenue calculation
    const ticketPrice = 7500;
    const ticketRevenue = ticketsSold * ticketPrice;
    
    // Performance quality factor (influences merch sales and fan gain)
    const qualityFactor = 0.8 + groupSkill * 0.4; // 0.8 to 1.2
    
    let merchRevenue = 0;
    let merchSold = { photos: 0, towels: 0, lightsticks: 0 };
    const fanDemand = Math.floor(ticketsSold / 5);

    Object.keys(merchInventory).forEach(item => {
        const toSell = Math.min(merchInventory[item], Math.floor(fanDemand * qualityFactor));
        merchRevenue += toSell * merchPrices[item];
        merchSold[item] = toSell;
    });
    setMerchInventory(prev => ({
        photos: (prev.photos || 0) - merchSold.photos,
        towels: (prev.towels || 0) - merchSold.towels,
        lightsticks: (prev.lightsticks || 0) - merchSold.lightsticks,
    }));

    const totalRevenue = ticketRevenue + merchRevenue;
    const profit = totalRevenue - concertCost;
    
    const newFans = Math.floor(ticketsSold * qualityFactor / 10);
    
    // Stamina drain is higher for large concert
    setMembers(prev => prev.map(m => ({ 
      ...m, 
      stamina: m.isAvailable ? Math.max(0, (m.stamina || 0) - 45) : (m.stamina || 0),
      fans: m.isAvailable ? (m.fans || 0) + Math.floor(newFans / availableMembers.length) : (m.fans || 0) 
    })));
    
    setTotalFans(prev => (prev || 0) + newFans);
    setMoney(prev => (prev || 0) + profit);
    setStatistics(prev => ({ ...prev, totalRevenue: (prev.totalRevenue || 0) + totalRevenue, totalConcerts: (prev.totalConcerts || 0) + 1 }));
    
    let concertMessage = `Large Concert at ${venue.name} successful! Tickets Sold: ${ticketsSold.toLocaleString()}/${venue.capacity.toLocaleString()}.`;
    concertMessage += ` Profit: ¥${profit.toLocaleString()}. +${newFans} fans.`;
    setMessage(concertMessage);
  };

  const holdElection = () => {
    if (money < 5000) return setMessage('Elections cost ¥5,000!');
    const sorted = [...members].sort((a, b) => (b.fans || 0) - (a.fans || 0));
    setMembers(sorted.map((m, i) => ({ 
        ...m, 
        position: i === 0 
            ? 'center' 
            : i < 3 
                ? 'front' 
                : i < 7
                    ? 'middle'
                    : i < 16
                        ? 'back'
                        : 'under'
    })));
    setMoney(prev => prev - 5000);
    addNotification('Election', `New center: ${sorted[0]?.name || 'Unknown'}!`);
    setMessage(`New center: ${sorted[0]?.name || 'Unknown'}!`);
  };

  const createSong = () => {
    // Pass only primitive data to modal
    setModalData({ targetGroupId: 'main' }); 
    setShowModal('createSong');
  };
  
  // Custom Setlist Creation
  const createCustomSetlist = () => {
    setShowModal('customSetlist');
  };

  const confirmCreateSetlist = (data) => {
      const newId = Math.max(...(allSetlists || []).map(sl => sl.id), 0) + 1;
      const newSetlist = {
          id: newId,
          name: data.name,
          theme: data.theme,
          difficulty: parseInt(data.difficulty),
      };
      setAllSetlists(prev => [...prev, newSetlist]);
      setMessage(`Custom Setlist "${data.name}" created!`);
      setShowModal(null);
  };

  const confirmCreateSong = (songData) => {
    const cost = 10000;
    if (money < cost) return setMessage('Songs cost ¥10,000!');

    if (!songData.tracks[0] || songData.tracks[0].members.length === 0) {
      return setMessage('The title track must have at least one member!');
    }
    
    const isSisterSong = songData.targetGroupId !== 'main';
    const targetGroupName = songData.targetGroupId;

    const targetGroup = isSisterSong 
      ? sisterGroups.find(sg => sg.name === targetGroupName) 
      : { members: members, name: groupName, songs: songs, id: 'main' };

    if (!targetGroup) return setMessage('Target group not found.');

    const titleTrack = songData.tracks[0];
    const allSelectableMembers = getAllAvailableMembers(true);
    const senbatsuMemberIds = titleTrack.members;
    
    const avgSkill = senbatsuMemberIds.reduce((sum, memberId) => {
      const member = allSelectableMembers.find(m => m.id === memberId || m.id === parseInt(memberId));
      return sum + (member ? ((member.singing || 0) + (member.dancing || 0)) / 2 : 0);
    }, 0) / (senbatsuMemberIds.length || 1);

    const sales = Math.floor(avgSkill * 1000);
    const revenue = sales * 15;
    const newFans = Math.floor(sales / 10);

    const newSong = {
      id: (targetGroup.songs?.length || 0) + 1 + (isSisterSong ? 0 : sisterGroups.reduce((acc, sg) => acc + (sg.songs?.length || 0), 0)),
      name: songData.songName,
      tracks: songData.tracks,
      sales,
      revenue,
      hasVideo: false,
      targetGroup: targetGroupName,
      releaseWeek: week,
      totalTracks: songData.tracks.length,
      salesHistory: [{ week, sales }], 
      trackCountHistory: [{ week, count: songData.tracks.length }] 
    };

    // Universal update function, defined here to use local variables like songData/newSong
    const updateMemberHistory = (m, sg = null) => {
        // sg is the sister group object if provided, otherwise null (main group member)
        
        // Determine the member's ID used in the senbatsu list (composite ID for SG members)
        const memberId = sg ? `sg-${sg.id}-${m.id}` : m.id; 
        const currentGroupName = sg ? sg.name : groupName; // Used for history entry

        // If this member is not in *any* track of this single, return them unchanged.
        if (!songData.tracks.some(track => (track.members || []).includes(memberId))) {
            return m;
        }

        const participatedTracks = songData.tracks.filter(track => (track.members || []).includes(memberId));
        let newCenterHistoryEntries = [];

        participatedTracks.forEach(track => {
            if (track.center === memberId) {
                newCenterHistoryEntries.push({ 
                    week, 
                    singleName: songData.songName, 
                    songName: track.name, 
                    group: currentGroupName, 
                });
            }
        });

        const isTitleTrack = participatedTracks.some(t => t.type === 'title'); 
        const isTitleCenter = titleTrack.center === memberId; 
        
        const newHistory = {
            ...m,
            singlesParticipation: [...(m.singlesParticipation || []), { 
                singleId: newSong.id, 
                singleName: songData.songName, 
                tracks: participatedTracks.map(t => t.name),
                week,
                isCenter: isTitleCenter, 
                isTitleTrackSenbatsu: isTitleTrack,
                group: currentGroupName
            }],
            songsParticipation: [...(m.songsParticipation || []), ...participatedTracks.map(t => ({
                songName: t.name,
                singleName: songData.songName,
                week,
                type: t.type, // IMPORTANT: 'title' or 'b-side'
                isCenter: t.center === memberId
            }))],
            centerHistory: [...(m.centerHistory || []), ...newCenterHistoryEntries]
        };
        return newHistory;
    };


    if (isSisterSong) {
      // Update the specific Sister Group's state
      setSisterGroups(prev => (prev || []).map(sg => {
        if (sg.name === targetGroupName) {
          return { 
            ...sg, 
            songs: [...(sg.songs || []), newSong], 
            fans: (sg.fans || 0) + newFans,
            // Pass the whole SG object to updateMemberHistory for composite ID construction
            members: (sg.members || []).map(m => updateMemberHistory(m, sg)) 
          };
        }
        return sg;
      }));
    } else {
      // Update Main Group
      setSongs(prev => [...(prev || []), newSong]);
      setTotalFans(prev => (prev || 0) + newFans);
      
      // Update Main Group Members
      setMembers(prev => (prev || []).map(m => updateMemberHistory(m)));

      // Update sister group members participating in the main single (Kennin/Guest)
      setSisterGroups(prev => (prev || []).map(sg => {
        // If any of this SG's members are in the senbatsu list (checked by composite ID)
        if (sg.members.some(m => songData.tracks.some(track => (track.members || []).includes(`sg-${sg.id}-${m.id}`)))) {
            return {
                ...sg,
                // Pass the whole SG object for composite ID resolution within updateMemberHistory
                members: (sg.members || []).map(m => updateMemberHistory(m, sg))
            };
        }
        return sg;
      }));
    }

    setMoney(prev => (prev || 0) - cost + revenue);
    setMessage(`Song "${songData.songName}" released by ${targetGroupName}! ${songData.tracks.length} tracks, +${newFans} fans, ¥${revenue.toLocaleString()} revenue!`);
    setShowModal(null);
  };

  const recruitMember = () => {
    if (money < 20000 || members.length >= 50) return setMessage('Cost ¥20K, max 50 members!');
    const newId = Math.max(...members.map(m => m.id), 0) + 1;
    const newName = generateRandomName(); 
    const newMember = {
      id: newId, 
      name: newName, 
      nickname: newName.split(' ')[0] + '-chan', 
      singing: 20, dancing: 20, variety: 20, stamina: 100, morale: 90,
      fans: 50, position: 'under', talent: 'vocal', personality: 'cheerful',
      relationships: {}, birthday: { month: 1, day: 1 }, equippedOutfit: null,
      socialFollowers: 500, scandals: 0, age: 16, yearsActive: 0, graduated: false,
      homeGroup: 'main', kenninGroups: [],
      singlesParticipation: [], songsParticipation: [], centerHistory: [], isAvailable: true 
    };
    setMembers(prev => [...(prev || []), newMember]);
    setMoney(prev => prev - 20000);
    setMessage(`${newMember.name} recruited!`);
  };
  
  // Sister Group Recruitment
  const recruitSisterGroupMember = (sgId) => {
    const cost = 10000;
    const sg = sisterGroups.find(g => g.id === sgId);
    if (money < cost) return setMessage(`Cost ¥10K, not enough money!`);
    if (!sg) return setMessage('Sister Group not found.');
    if (sg.members.length >= 30) return setMessage(`${sg.name} roster is full (max 30).`);

    const newId = Math.max(...(sg.members || []).map(m => m.id), 0) + 1;
    const newName = generateRandomName(); 
    const newMember = {
        id: newId, name: newName, nickname: newName.split(' ')[0] + '-chan', 
        singing: Math.floor(Math.random() * 15) + 10, dancing: Math.floor(Math.random() * 15) + 10, 
        variety: Math.floor(Math.random() * 10) + 5, stamina: 100, morale: 90,
        fans: 50, position: 'back', talent: 'vocal', personality: 'cheerful',
        relationships: {}, birthday: { month: 1, day: 1 }, equippedOutfit: null,
        socialFollowers: 500, scandals: 0, age: 16, yearsActive: 0, graduated: false,
        homeGroup: sg.name, 
        kenninGroups: [],
        singlesParticipation: [], songsParticipation: [], centerHistory: [], isAvailable: true 
    };
    
    setSisterGroups(prev => prev.map(group => 
        group.id === sgId ? { ...group, members: [...(group.members || []), newMember] } : group
    ));
    setMoney(prev => prev - cost);
    setMessage(`${newMember.name} recruited into ${sg.name} for ¥${cost.toLocaleString()}.`);
  };
  
  const handleDisbandSisterGroup = (sgId, independent = false) => {
    const sg = sisterGroups.find(g => g.id === sgId);
    if (!sg) return;

    // Remove members from main group if they were kennin
    setMembers(prev => prev.map(m => ({
        ...m,
        kenninGroups: (m.kenninGroups || []).filter(gName => gName !== sg.name)
    })));

    setSisterGroups(prev => prev.filter(g => g.id !== sgId));

    if (independent) {
        addNotification('Independence', `${sg.name} has gone independent!`);
        setMessage(`${sg.name} has gone independent and is now a rival group.`);
        // Optionally add them to rival groups here for future expansion
    } else {
        addNotification('Disbandment', `${sg.name} has been disbanded.`);
        setMessage(`${sg.name} has been disbanded. All members are now free agents.`);
    }
    
    if (selectedSisterGroup === sgId) setSelectedSisterGroup(null);
    setShowModal(null);
  };


  const produceMerch = (item, amount) => {
    const cost = merchProdCost[item] * amount;
    if (money < cost) return setMessage(`Not enough money! Cost: ¥${cost.toLocaleString()}`);
    
    setMoney(prev => prev - cost);
    setMerchInventory(prev => ({
        ...prev,
        [item]: (prev[item] || 0) + amount
    }));
    setMessage(`Produced ${amount} ${item}.`);
  };
  
  const startHandshakeEvent = () => {
    const cost = 50000;
    if (money < cost) return setMessage(`Handshake events cost ¥${cost.toLocaleString()}!`);
    
    setMoney(prev => prev - cost);
    const fanGain = Math.floor((totalFans || 0) * 0.1); 
    setTotalFans(prev => (prev || 0) + fanGain);
    
    setMembers(prev => (prev || []).map(m => m.isAvailable ? {
        ...m,
        stamina: Math.max(0, (m.stamina || 0) - 40),
        morale: Math.max(0, (m.morale || 0) - 25)
    } : m));
    
    setMessage(`Handshake event success! +${fanGain} fans, but members are exhausted.`);
  };
  
  const startTrainingCamp = (memberId, skill) => {
    const cost = 75000;
    if (money < cost) return setMessage(`Special camp costs ¥${cost.toLocaleString()}!`);
    const member = getMemberById(memberId);
    if (!member || !member.isAvailable) return setMessage(member ? `${member.name} is already on assignment.` : 'Member not found.');
    
    setMoney(prev => prev - cost);
    
    updateMemberState(memberId, m => ({ ...m, isAvailable: false }));
    
    // Store original member ID/type in state
    setActiveTrainingCamp({ memberId, skill, weeksLeft: 2 });
    setMessage(`${member.name} has left for a 2-week special ${skill} camp.`);
    setShowModal(null);
  };
  
  const handleTrainingCampReturn = () => {
    const member = getMemberById(activeTrainingCamp.memberId);
    const skill = activeTrainingCamp.skill;

    updateMemberState(activeTrainingCamp.memberId, m => ({ 
        ...m, 
        isAvailable: true,
        [skill]: Math.min(100, (m[skill] || 0) + 15) 
    }));
    
    const campMessage = `${member?.name || 'A member'} has returned from ${skill} camp with a huge skill boost!`;
    setActiveTrainingCamp(null);
    return campMessage;
  };
  
  const startMediaJob = (memberId, strategy) => {
    const member = getMemberById(memberId);
    if (!member || !member.isAvailable) return setMessage(member ? `${member.name} is unavailable.` : 'Member not found.');
    
    const cost = 1000;
    if (money < cost) return setMessage(`Media appearances cost ¥${cost.toLocaleString()}.`);
    
    setMoney(prev => prev - cost);
    
    updateMemberState(memberId, m => ({ ...m, stamina: Math.max(0, (m.stamina || 0) - 10) }));
    
    let successChance = (member.variety || 0) / 100;
    if (strategy === 'safe') successChance += 0.2;
    if (strategy === 'risky') successChance -= 0.1;
    
    const roll = Math.random();
    
    if (roll < successChance) {
        let fanGain = 500 + Math.floor((member.variety || 0) * 10);
        if (strategy === 'risky') fanGain *= 2;
        if (strategy === 'safe') fanGain *= 0.5;
        
        updateMemberState(memberId, m => ({ ...m, socialFollowers: (m.socialFollowers || 0) + fanGain }));
        setMessage(`Success! ${member.name}'s media job gained ${fanGain} followers.`);
    } else {
        let fanLoss = 100;
        if (strategy === 'risky') fanLoss = 1000;
        
        updateMemberState(memberId, m => ({ ...m, socialFollowers: Math.max(0, (m.socialFollowers || 0) - fanLoss) }));
        setMessage(`Failure! ${member.name}'s media job was poorly received. Lost ${fanLoss} followers.`);
    }
    setShowModal(null);
  };
  
  // Group Media Job
  const startGroupMediaJob = (jobType) => {
    const cost = 20000;
    if (money < cost) return setMessage(`This job costs ¥${cost.toLocaleString()}.`);
    const availableMembers = members.filter(m => m.isAvailable).length;
    
    let requiredMembers = 0;
    let fanBoostMultiplier = 1;
    let successMessage = 'Success! ';
    
    switch (jobType) {
        case 'music_show':
            fanBoostMultiplier = 1.5;
            requiredMembers = 7;
            successMessage += 'Performance was well-received on the music show.';
            break;
        case 'awards_show':
            fanBoostMultiplier = 3; 
            requiredMembers = 16;
            successMessage += 'Group appearance at the Awards Show generated major buzz.';
            break;
        case 'variety_program':
            fanBoostMultiplier = 1;
            requiredMembers = 5;
            successMessage += 'Group variety appearance was a hit!';
            break;
        default:
             return setMessage('Invalid job type.');
    }
    
    if (availableMembers < requiredMembers) {
        return setMessage(`Job requires ${requiredMembers} available members. Only ${availableMembers} available.`);
    }

    setMoney(prev => prev - cost);
    
    const avgSkill = members.filter(m => m.isAvailable).reduce((sum, m) => sum + (m.variety || 0), 0) / availableMembers;
    const baseSuccess = avgSkill / 100;

    setMembers(prev => (prev || []).map(m => m.isAvailable ? {
        ...m,
        stamina: Math.max(0, (m.stamina || 0) - 20),
        morale: Math.max(0, (m.morale || 0) - 15)
    } : m));

    if (Math.random() < baseSuccess) {
        const fanGain = Math.floor((totalFans || 0) * 0.05 * fanBoostMultiplier);
        setTotalFans(prev => (prev || 0) + fanGain);
        setMessage(`${successMessage} +${fanGain.toLocaleString()} new fans!`);
    } else {
        const fanLoss = Math.floor((totalFans || 0) * 0.01);
        setTotalFans(prev => Math.max(100, (prev || 0) - fanLoss));
        setMessage('Failure! The group appearance was criticized. Lost fans and morale.');
    }
    setShowModal(null);
};


  const nextWeek = () => {
    if (activeTour) return progressTour();
    
    // Random Scandal Check (5% chance per week)
    const scandalRoll = Math.random();
    if (scandalRoll < 0.05 && members.length > 0) { 
        const target = members[Math.floor(Math.random() * members.length)];
        const scandalType = ['Paparazzi Date', 'Social Media Gaffe', 'Bad Behavior'][Math.floor(Math.random() * 3)];
        setModalData({ member: target, type: scandalType });
        setShowModal('scandal');
        return; // Pause the game for the event
    }

    const baseIncome = Math.floor((totalFans || 0) * 2);
    // Sister group income calculation (assuming a small weekly income for now)
    const sisterIncome = (sisterGroups || []).reduce((s, g) => s + (g.income || 0), 0);
    const varietyIncome = (varietyShows || []).reduce((s, v) => s + (v.income || 0), 0);
    const income = baseIncome + sisterIncome + varietyIncome;
    
    setMoney(prev => (prev || 0) + income);
    setTotalFans(prev => Math.floor((prev || 0) * 1.02));
    setWeek(prev => (prev || 0) + 1);

    let campMessage = '';
    if (activeTrainingCamp) {
        if (activeTrainingCamp.weeksLeft <= 1) {
            campMessage = handleTrainingCampReturn(); // Returns message and clears camp state
        } else {
            setActiveTrainingCamp(prev => ({ ...prev, weeksLeft: prev.weeksLeft - 1 }));
            campMessage = `Training camp for ${getMemberById(activeTrainingCamp.memberId)?.name || 'a member'} continues for ${activeTrainingCamp.weeksLeft - 1} more week(s).`;
        }
    }
    
    // Rest/Age progression for main group
    setMembers(prev => (prev || []).map(m => m.isAvailable ? { 
        ...m, 
        stamina: Math.min(100, (m.stamina || 0) + 20), 
        morale: Math.min(100, (m.morale || 0) + 5), 
        yearsActive: Math.floor((week + 1) / 52) 
    } : m));

    // Rest/Age progression for sister groups
    setSisterGroups(prev => (prev || []).map(sg => ({
        ...sg,
        members: (sg.members || []).map(m => m.isAvailable ? {
            ...m,
            stamina: Math.min(100, (m.stamina || 0) + 20), 
            morale: Math.min(100, (m.morale || 0) + 5), 
            yearsActive: Math.floor((week + 1) / 52) 
        } : m)
    })));
    
    setMessage(`Week ${week + 1}: +¥${income.toLocaleString()}. ${campMessage}`);
  };

  const getMemberRank = (member) => [...(members || [])].sort((a, b) => (b.fans || 0) - (a.fans || 0)).findIndex(m => m.id === member.id) + 1;
  
  // Sister Group Creation function
  const confirmCreateSisterGroup = (groupData) => {
    const cost = 250000;
    if (money < cost) return setMessage(`Need ¥${cost.toLocaleString()} to establish a new sister group.`);

    const newId = Math.max(...(sisterGroups || []).map(sg => sg.id), 0) + 1;
    
    // Recruit 5 initial low-level members
    const initialMembers = Array.from({ length: 5 }, (_, i) => {
        const name = generateRandomName();
        return {
            id: i + 1,
            name: name,
            nickname: name.split(' ')[0],
            singing: 15, dancing: 15, variety: 10, stamina: 100, morale: 80,
            fans: 50, position: i === 0 ? 'center' : 'back',
            homeGroup: groupData.groupName, // Set home group name
            isAvailable: true,
            songsParticipation: [], 
            singlesParticipation: [],
            centerHistory: [],
            kenninGroups: [],
            age: 15 + i,
            yearsActive: 0,
            socialFollowers: 300
        };
    });

    const newSisterGroup = {
        id: newId,
        name: groupData.groupName,
        location: groupData.location,
        fans: 500, 
        power: 50, 
        members: initialMembers,
        songs: [],
        income: 1000, 
    };
    
    setSisterGroups(prev => [...(prev || []), newSisterGroup]);
    setMoney(prev => prev - cost);
    setMessage(`Successfully established ${groupData.groupName} in ${groupData.location}!`);
    setShowModal(null);
    setSelectedSisterGroup(newId);
};


  // --- MODAL COMPONENTS ---

  const MemberSelectionList = ({ members, selectedIds, toggleMember, disabled = false }) => (
    <div className="max-h-40 overflow-y-auto border p-2 rounded bg-gray-50">
      {(members || []).map(member => (
        <div 
          key={member.id} 
          className={`p-1 text-sm flex justify-between items-center cursor-pointer rounded ${selectedIds.includes(member.id) ? 'bg-blue-200' : 'hover:bg-gray-100'} ${member.isSister ? 'italic text-gray-700' : ''}`} 
          onClick={() => !disabled && toggleMember(member.id)}
        >
          <span>{member.name} {member.isSister ? `(${member.homeGroup})` : ''}</span>
          {selectedIds.includes(member.id) ? <Check size={16} className="text-blue-600" /> : <Plus size={16} className="text-gray-400" />}
        </div>
      ))}
    </div>
  );

  const ModalWrapper = ({ title, children, maxWidth = 'max-w-md' }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-lg p-6 w-full ${maxWidth} max-h-[90vh] overflow-y-auto shadow-2xl`}>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold">{title}</h3>
          <button onClick={() => setShowModal(null)} className="text-gray-500 hover:text-gray-800"><X size={24} /></button>
        </div>
        {children}
      </div>
    </div>
  );
  
  // Custom Setlist Modal
  const CustomSetlistModal = () => {
      const [name, setName] = useState('');
      const [theme, setTheme] = useState('classic');
      const [difficulty, setDifficulty] = useState(100);

      const themes = [
          { id: 'classic', name: 'Classic Idol' },
          { id: 'vocal', name: 'Vocal Focus' },
          { id: 'dance', name: 'Dance Focus' },
          { id: 'cool', name: 'Cool/Edgy' },
      ];

      const handleConfirm = () => {
          if (!name.trim() || difficulty < 50) {
              return setMessage("Setlist needs a name and difficulty (min 50).");
          }
          confirmCreateSetlist({ name: name.trim(), theme, difficulty });
      };

      return (
          <ModalWrapper title={<span className="flex items-center"><Plus size={20} className="mr-2"/> Create Custom Setlist</span>}>
              <p className="text-sm text-gray-600 mb-4">Design a new theater show setlist for your teams.</p>
              
              <h4 className="font-semibold mb-1">Setlist Name</h4>
              <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 border rounded mb-3"
                  placeholder="e.g., 'B5 Boku no Taiyou'"
              />
              
              <h4 className="font-semibold mb-1">Theme/Concept</h4>
              <select 
                  value={theme} 
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full p-2 border rounded mb-3"
              >
                  {themes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>

              <h4 className="font-semibold mb-1">Difficulty Score ({difficulty})</h4>
              <p className="text-xs text-gray-500 mb-2">Higher difficulty increases performance potential but requires stronger teams (Min 50).</p>
              <input 
                  type="range" 
                  min="50" 
                  max="500" 
                  step="10"
                  value={difficulty} 
                  onChange={(e) => setDifficulty(parseInt(e.target.value))}
                  className="w-full"
              />

              <div className="flex justify-end gap-2 mt-4">
                  <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
                  <button onClick={handleConfirm} disabled={!name.trim()} className="p-2 bg-green-500 text-white rounded disabled:bg-gray-400">
                      Create Setlist
                  </button>
              </div>
          </ModalWrapper>
      );
  };
  
  // Scandal Modal
  const ScandalModal = () => {
    const { member, type } = modalData;
    if (!member) return null;

    const handleChoice = (choice) => {
        let messageText = '';
        let fanChange = 0;
        let moraleChange = 0;
        
        switch (choice) {
            case 'apologize':
                fanChange = -Math.floor((member.fans || 0) * 0.05);
                moraleChange = -15;
                updateMemberState(member.id, m => ({ ...m, fans: Math.max(100, (m.fans || 0) + fanChange), morale: Math.max(10, (m.morale || 0) + moraleChange), scandals: (m.scandals || 0) + 1 }));
                setTotalFans(prev => Math.max(1000, (prev || 0) + fanChange));
                messageText = `${member.name} sincerely apologized. Fan loss minimized, but morale is low. (-5% fans)`;
                break;
            case 'deny':
                const success = Math.random() > 0.6; // 40% chance of success
                fanChange = success ? -Math.floor((member.fans || 0) * 0.01) : -Math.floor((member.fans || 0) * 0.20);
                moraleChange = success ? 0 : -10;
                updateMemberState(member.id, m => ({ ...m, fans: Math.max(100, (m.fans || 0) + fanChange), morale: Math.max(10, (m.morale || 0) + moraleChange), scandals: (m.scandals || 0) + 1 }));
                setTotalFans(prev => Math.max(1000, (prev || 0) + fanChange));
                messageText = success 
                    ? `Denial worked! Minor fan dip. (-1% fans)`
                    : `The media exposed the truth! Major fan backlash. (-20% fans)`;
                break;
            case 'ignore':
                fanChange = -Math.floor((member.fans || 0) * 0.10);
                moraleChange = -5;
                updateMemberState(member.id, m => ({ ...m, fans: Math.max(100, (m.fans || 0) + fanChange), morale: Math.max(10, (m.morale || 0) + moraleChange), scandals: (m.scandals || 0) + 1 }));
                setTotalFans(prev => Math.max(1000, (prev || 0) + fanChange));
                messageText = `The scandal was ignored. It will linger in the public eye. (-10% fans)`;
                break;
        }
        addNotification('SCANDAL ALERT', `${member.name} involved in ${type}. Result: ${messageText}`);
        setMessage(messageText);
        setShowModal(null);
    };

    return (
        <ModalWrapper title={<span className="flex items-center text-red-600"><AlertCircle size={24} className="mr-2"/> SCANDAL ALERT!</span>} maxWidth="max-w-xl">
            <h4 className="text-xl font-bold mb-4">Member: {member.name}</h4>
            <p className="mb-4 text-gray-700">A serious issue has come to light: <span className="font-semibold italic text-red-500">"{type}"</span>. This requires immediate management action. Your decision will affect her fans and morale, and the group's reputation.</p>
            
            <h5 className="font-semibold mb-2">Choose your action:</h5>
            <div className="grid grid-cols-1 gap-3">
                <button 
                    onClick={() => handleChoice('apologize')} 
                    className="p-3 bg-red-100 text-red-800 rounded font-bold border-l-4 border-red-500 hover:bg-red-200 transition-colors"
                >
                    1. Public Apology & Punishment (Minimizes fan loss, but heavy morale hit.)
                </button>
                <button 
                    onClick={() => handleChoice('deny')} 
                    className="p-3 bg-blue-100 text-blue-800 rounded font-bold border-l-4 border-blue-500 hover:bg-blue-200 transition-colors"
                >
                    2. Strong Denial (High risk: if proven false, major fan loss; if successful, minor fan loss.)
                </button>
                <button 
                    onClick={() => handleChoice('ignore')} 
                    className="p-3 bg-gray-100 text-gray-800 rounded font-bold border-l-4 border-gray-500 hover:bg-gray-200 transition-colors"
                >
                    3. Ignore It (Moderate fan loss guaranteed, low morale hit.)
                </button>
            </div>
            <p className="text-xs text-red-500 mt-4">The game will resume after you make a decision.</p>
        </ModalWrapper>
    );
  };

  const CreateSongModal = () => { 
    // We only pass the targetGroupId string, reducing state complexity
    const { targetGroupId } = modalData; 
    
    const allGroups = [{ id: 'main', name: groupName, isSister: false }, ...(sisterGroups || []).map(sg => ({ id: sg.id, name: sg.name, isSister: true }))];
    const [targetGroup, setTargetGroup] = useState(targetGroupId || allGroups[0].name);

    const isSisterSong = targetGroup !== 'main';
    const currentGroupData = allGroups.find(g => g.name === targetGroup || (g.id === 'main' && targetGroup === 'main'));
    
    // Correctly filter members based on target group
    let selectableMembers = [];
    if (currentGroupData?.id === 'main') {
        // Main Group's selectable members: All available main members PLUS all available SG members
        const mainMembers = members.filter(m => m.homeGroup === 'main' && m.isAvailable);
        const sgMembers = getAllAvailableMembers(true).filter(m => m.isSister); // This retrieves SG members with composite IDs
        selectableMembers = [...mainMembers, ...sgMembers]; // FIX: Combine them to allow SG members in main single
    } else {
        // Sister Group's selectable members: Only their own members + main group members kennin into them
        const sg = sisterGroups.find(s => s.name === targetGroup);
        if (sg) {
            selectableMembers = (sg.members || []).map(m => ({
                ...m,
                id: `sg-${sg.id}-${m.id}`,
                name: `${m.name} (${sg.name})`,
                homeGroup: sg.name,
                isSister: true,
                groupId: sg.id
            })).filter(m => m.isAvailable);
            
            // Allow kennin members from main group to participate in SG single
            const mainGroupKennin = members.filter(m => (m.kenninGroups || []).includes(targetGroup) && m.isAvailable)
                .map(m => ({ ...m, isKennin: true }));
            selectableMembers = [...selectableMembers, ...mainGroupKennin];
        }
    }
    

    const [songName, setSongName] = useState('');
    const [tracks, setTracks] = useState([
        { name: 'Title Track', type: 'title', members: [], center: null },
        { name: 'B-Side 1', type: 'b-side', members: [], center: null }
    ]);
    const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);

    const updateTrackName = (index, newName) => {
      setTracks(prev => (prev || []).map((track, i) => i === index ? { ...track, name: newName } : track));
    };

    const toggleMember = (memberId) => {
        setTracks(prev => (prev || []).map((track, index) => {
            if (index === selectedTrackIndex) {
                const newMembers = (track.members || []).includes(memberId)
                    ? (track.members || []).filter(id => id !== memberId)
                    : [...(track.members || []), memberId];
                
                let newCenter = track.center;
                if (!(newMembers || []).includes(track.center)) {
                    newCenter = null; 
                }

                return { ...track, members: newMembers, center: newCenter };
            }
            return track;
        }));
    };
    
    const setCenter = (memberId) => {
        setTracks(prev => (prev || []).map((track, index) => {
            if (index === selectedTrackIndex) {
                return { ...track, center: track.center === memberId ? null : memberId };
            }
            return track;
        }));
    };
    
    const addTrack = () => {
        setTracks(prev => [
            ...(prev || []),
            { 
                name: `B-Side ${prev.length}`, 
                type: 'b-side', 
                members: [], 
                center: null 
            }
        ]);
        setSelectedTrackIndex((tracks || []).length); 
    };

    const currentTrack = (tracks || [])[selectedTrackIndex];
    // Filter the selectable members list to only show those currently in the senbatsu
    const selectableSenbatsu = selectableMembers.filter(m => (currentTrack?.members || []).includes(m.id));

    const handleConfirm = () => {
        if (!songName.trim()) return setMessage("Please name the single.");
        
        const validatedTracks = (tracks || []).map(track => ({
            ...track,
            members: (track.members || []).filter(id => getMemberById(id))
        }));
        
        confirmCreateSong({
            songName: songName.trim(),
            tracks: validatedTracks,
            targetGroupId: targetGroup
        });
    };

    return (
      <ModalWrapper title={<span className="flex items-center"><Music size={24} className="mr-2"/> Create New Single</span>} maxWidth="max-w-3xl">
          <h4 className="font-semibold mb-1">Target Group for Release</h4>
          <select 
            value={targetGroup}
            onChange={(e) => { 
                setTargetGroup(e.target.value); 
                // Reset tracks when switching groups to prevent ID confusion
                setTracks([{ name: 'Title Track', type: 'title', members: [], center: null }, { name: 'B-Side 1', type: 'b-side', members: [], center: null }]);
            }}
            className="w-full p-2 border rounded mb-3"
          >
            <option value="main">{groupName} (Main Group)</option>
            {(sisterGroups || []).map(sg => (
                <option key={sg.id} value={sg.name}>{sg.name} (Sister Group)</option>
            ))}
          </select>
          
          <input
            type="text"
            value={songName}
            onChange={(e) => setSongName(e.target.value)}
            className="w-full p-2 border rounded mb-4 text-lg"
            placeholder="Enter Single Name (e.g., Flying Get)"
          />

          <div className="grid grid-cols-3 gap-4 mb-4">
            {/* Track Selector & Naming */}
            <div className="col-span-1 border-r pr-3">
                <h4 className="font-semibold mb-2">Tracks ({(tracks || []).length})</h4>
                <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
                    {(tracks || []).map((track, index) => (
                        <div key={index} className={`p-2 border rounded cursor-pointer ${selectedTrackIndex === index ? 'bg-blue-500 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>
                            <div className='flex justify-between items-center mb-1'>
                                <span className="font-medium text-sm">{track.type === 'title' ? 'Title Track' : `B-Side ${index + 1}`}</span>
                                <span className={`text-xs ml-2 px-1 rounded ${track.type === 'title' ? 'bg-red-400 text-white' : 'bg-green-400 text-white'}`}>
                                    {track.type.toUpperCase()}
                                </span>
                            </div>
                            <input
                                type="text"
                                value={track.name}
                                onChange={(e) => updateTrackName(index, e.target.value)}
                                onClick={(e) => e.stopPropagation()} 
                                className={`w-full p-1 border rounded text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 ${selectedTrackIndex !== index && 'bg-gray-200'}`}
                                placeholder={`Name of ${track.type} track`}
                            />
                            <button 
                                onClick={() => setSelectedTrackIndex(index)}
                                className="w-full mt-2 p-1 text-sm bg-blue-300 text-blue-900 rounded"
                            >
                                Select Members
                            </button>
                        </div>
                    ))}
                </div>
                <button onClick={addTrack} className="w-full mt-2 p-1 bg-gray-200 text-gray-700 rounded text-sm flex items-center justify-center">
                    <Plus size={16} className="mr-1"/> Add B-Side Track
                </button>
            </div>

            {/* Member Selection */}
            <div className="col-span-2">
                <h4 className="font-semibold mb-2">Senbatsu Selection for: <span className="text-blue-600">{currentTrack?.name || 'Track'}</span></h4>
                <p className="text-sm text-gray-500 mb-2">Select members. Main group singles can include Sister Group members.</p>
                
                <MemberSelectionList 
                    members={selectableMembers} 
                    selectedIds={currentTrack?.members || []} 
                    toggleMember={toggleMember} 
                />

                {/* Center Selection */}
                <div className="mt-4">
                    <h5 className="font-semibold text-md mb-2">Center Selection</h5>
                    <select 
                        value={currentTrack?.center || ''}
                        onChange={(e) => setCenter(e.target.value)}
                        className="w-full p-2 border rounded"
                    >
                        <option value="">-- Select Center (Optional) --</option>
                        {selectableSenbatsu.map(m => (
                            <option key={m.id} value={m.id}>
                                {m.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
            <button onClick={handleConfirm} disabled={!songName.trim() || (tracks || []).some(t => (t.members || []).length === 0)} className="p-2 bg-green-500 text-white rounded disabled:bg-gray-400">
              Release Single (¥10,000)
            </button>
          </div>
      </ModalWrapper>
    );
  };
  
  const SingleDetailsModal = () => { 
    const single = modalData;
    if (!single) return null;
    
    // Helper map to resolve member IDs (including SG) to names
    const memberMap = getAllAvailableMembers(true).reduce((map, m) => {
        map[m.id] = m.name;
        // Need to also handle the pure integer ID for main members (when loading from file/previous state)
        if (!m.isSister) {
            map[m.id] = m.name;
        }
        return map;
    }, {});

    return (
        <ModalWrapper title={`${single.name} Single`} maxWidth="max-w-2xl">
            <p className="text-gray-600 mb-4">Released by: {single.targetGroup === 'main' ? groupName : single.targetGroup} | Week {single.releaseWeek} | Total Sales: {single.sales.toLocaleString()} | Revenue: ¥{single.revenue.toLocaleString()}</p>

            <h4 className="font-semibold text-lg mb-3 border-t pt-3 flex items-center"><Music size={18} className="mr-2"/> Track Listing ({single.totalTracks})</h4>
            <div className="space-y-3">
                {(single.tracks || []).map((track, index) => (
                    <div key={index} className="p-3 border rounded bg-white shadow-sm">
                        <div className="flex justify-between items-center">
                            <span className="font-bold">{track.name}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${track.type === 'title' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>{track.type.toUpperCase()}</span>
                        </div>
                        <p className="text-sm mt-1">
                            Center: <span className="font-medium">{memberMap[track.center] || 'N/A'}</span>
                        </p>
                        <p className="text-sm text-gray-700 mt-1">
                            Senbatsu ({(track.members || []).length}): ({(track.members || []).map(id => memberMap[id]).join(', ')})
                        </p>
                    </div>
                ))}
            </div>
        </ModalWrapper>
    );
  };

  const TheaterShowPrepModal = () => { 
    const [theme, setTheme] = useState('classic');
    
    const team = (teams || []).find(t => t.id === selectedTheaterTeam);
    const setlist = (allSetlists || []).find(s => s.id === team?.currentSetlistId);
    
    const teamDisplay = selectedTheaterTeam
        ? (team?.name || 'Unknown Team')
        : 'All Members';

    return (
      <ModalWrapper title={<span className="flex items-center"><Building size={20} className="mr-2"/> Theater Show Prep</span>}>
          <p className="text-sm font-semibold mb-3">Performing: <span className="text-blue-600">{teamDisplay}</span></p>
          {setlist && <p className="text-sm text-gray-600 mb-2">Using Setlist: <span className='font-medium'>{setlist.name} (Theme: {setlist.theme})</span></p>}
          <p className="text-sm text-gray-600 mb-3">Choose a theme. Matching it to the setlist provides a bonus!</p>
          <select 
            value={theme} 
            onChange={e => setTheme(e.target.value)} 
            className="w-full p-2 border rounded mb-4"
          >
            <option value="classic">Classic Idol</option>
            <option value="vocal">Vocal Focus</option>
            <option value="dance">Dance Focus</option>
            <option value="cool">Cool/Edgy</option>
          </select>
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
            <button onClick={() => holdTheaterShow(theme)} className="p-2 bg-green-500 text-white rounded">Start Theater Show</button>
          </div>
      </ModalWrapper>
    );
  };

  const LargeConcertModal = () => {
    // Exclude Local Theater from large venue options
    const largeVenues = venues.filter(v => v.id !== 1); 
    const [selectedVenueId, setSelectedVenueId] = useState(largeVenues[0]?.id || null); 
    const [selectedSongIds, setSelectedSongIds] = useState([]);
    
    const selectedVenue = largeVenues.find(v => v.id === selectedVenueId);
    const availableSongs = songs.filter(s => s.targetGroup === 'main');
    const concertCost = selectedVenue ? selectedVenue.cost + selectedVenue.maintenance : 0;

    const toggleSong = (songId) => {
        setSelectedSongIds(prev =>
            prev.includes(songId)
                ? prev.filter(id => id !== songId)
                : [...prev, songId]
        );
    };

    const handleConfirm = () => {
        if (!selectedVenueId || selectedSongIds.length === 0) {
            return setMessage("You must select a venue and at least one song for the setlist.");
        }
        if (money < concertCost) {
             return setMessage(`Insufficient funds! Concert costs ¥${concertCost.toLocaleString()}.`);
        }
        holdLargeConcert(selectedVenueId, selectedSongIds);
    };

    return (
        <ModalWrapper title={<span className="flex items-center"><CalendarCheck size={24} className="mr-2"/> Book Large Concert</span>} maxWidth="max-w-3xl">
            <p className="text-sm text-gray-600 mb-4">Plan a large concert using your released singles as the setlist.</p>

            <h4 className="font-semibold mb-2">1. Select Venue</h4>
            <select 
                value={selectedVenueId || ''} 
                onChange={(e) => setSelectedVenueId(parseInt(e.target.value))}
                className="w-full p-2 border rounded mb-4"
            >
                <option value="" disabled>-- Select Venue Size --</option>
                {largeVenues.map(v => ( 
                    <option key={v.id} value={v.id}>
                        {v.name} (Cap: {v.capacity.toLocaleString()})
                    </option>
                ))}
            </select>
            {selectedVenue && (
                <div className="p-3 bg-yellow-50 text-sm rounded mb-4">
                    <p>Booking Cost: **¥{selectedVenue.cost.toLocaleString()}**</p>
                    <p>Maintenance Cost: **¥{selectedVenue.maintenance.toLocaleString()}** (Total Cost: **¥{concertCost.toLocaleString()}**)</p>
                </div>
            )}
            
            <h4 className="font-semibold mb-2">2. Build Setlist (Select Main Group Singles)</h4>
            <div className="max-h-40 overflow-y-auto border p-2 rounded bg-gray-50 mb-4">
                {availableSongs.length === 0 && <p className='text-gray-500'>Release a single first!</p>}
                {availableSongs.map(song => (
                    <div 
                        key={song.id} 
                        className={`p-2 text-sm flex justify-between items-center cursor-pointer rounded ${selectedSongIds.includes(song.id) ? 'bg-blue-200' : 'hover:bg-gray-100'}`} 
                        onClick={() => toggleSong(song.id)}
                    >
                        <span>{song.name} <span className='text-xs text-gray-500'>(Sales: {song.sales.toLocaleString()})</span></span>
                        {selectedSongIds.includes(song.id) ? <Check size={16} className="text-blue-600" /> : <Plus size={16} className="text-gray-400" />}
                    </div>
                ))}
            </div>
            
            <div className="flex justify-end gap-2 mt-4">
                <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
                <button onClick={handleConfirm} disabled={!selectedVenueId || selectedSongIds.length === 0 || money < concertCost} className="p-2 bg-red-500 text-white rounded disabled:bg-gray-400">
                    Book Concert (¥{concertCost.toLocaleString()})
                </button>
            </div>
        </ModalWrapper>
    );
  };

  const SisterGroupDisbandModal = () => {
    const sg = modalData;
    if (!sg) return null;

    return (
      <ModalWrapper title={<span className="flex items-center text-red-600"><AlertCircle size={20} className="mr-2"/> Manage {sg.name}</span>} maxWidth="max-w-xl">
        <p className="mb-4 text-gray-700">Decide the future of {sg.name}. This action is permanent.</p>
        
        <div className="grid grid-cols-1 gap-4">
            <button 
                onClick={() => handleDisbandSisterGroup(sg.id, false)} 
                className="p-3 bg-red-100 text-red-800 rounded font-bold border-l-4 border-red-500 hover:bg-red-200 transition-colors"
            >
                1. Disband Group
                <p className='text-xs font-normal mt-1'>The group stops all operations. All members become free agents.</p>
            </button>
            <button 
                onClick={() => handleDisbandSisterGroup(sg.id, true)} 
                className="p-3 bg-blue-100 text-blue-800 rounded font-bold border-l-4 border-blue-500 hover:bg-blue-200 transition-colors"
            >
                2. Go Independent
                <p className='text-xs font-normal mt-1'>The group becomes a rival group, retaining their fans and roster.</p>
            </button>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
        </div>
      </ModalWrapper>
    );
  };
  
  const RenameMemberModal = () => {
    const member = modalData;
    const [newName, setNewName] = useState(member.name);
    
    const handleRename = () => {
      if (!newName.trim()) return setMessage("Name cannot be empty.");
      
      updateMemberState(member.id, m => ({ ...m, name: newName.trim() }));
      
      // Update the selected member data in the sidebar if they were renamed
      setSelectedMember(prev => prev && prev.id === member.id ? { ...prev, name: newName.trim() } : null);
      setMessage(`${member.name} renamed to ${newName.trim()}.`);
      setShowModal(null);
    };

    return (
      <ModalWrapper title={<span className="flex items-center"><Edit size={20} className="mr-2"/> Rename Member</span>}>
        <p className="mb-3">Current Name: <span className="font-bold">{member.name}</span></p>
        <input 
          type="text" 
          value={newName} 
          onChange={(e) => setNewName(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="Enter new name"
        />
        <div className="flex justify-end gap-2">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleRename} className="p-2 bg-blue-500 text-white rounded">Rename</button>
        </div>
      </ModalWrapper>
    );
  };
  
  // UPDATED: Move Member Modal with Kennin support
  const MoveMemberModal = () => {
    const member = modalData;
    const allGroups = [{ id: 'main', name: groupName }, ...(sisterGroups || []).map(sg => ({ id: sg.id, name: sg.name }))];
    
    const [newHomeGroup, setNewHomeGroup] = useState(member.homeGroup);
    const [kenninStatus, setKenninStatus] = useState(member.kenninGroups || []);

    const toggleKennin = (groupName) => {
        if (groupName === newHomeGroup && groupName !== 'main') {
            setMessage("A group cannot be both the Group and a Kennin Group.");
            return;
        }
        setKenninStatus(prev => 
            (prev || []).includes(groupName) 
                ? (prev || []).filter(g => g !== groupName) 
                : [...(prev || []), groupName]
        );
    };

    const handleHomeChange = (e) => {
        const selectedGroup = e.target.value;
        setNewHomeGroup(selectedGroup);
        // Automatically remove new home group from kennin list
        setKenninStatus(prev => (prev || []).filter(g => g !== selectedGroup));
    };

    const handleMove = () => {
        // Only main group members can be moved/kennin
        if (member.isSister) {
            return setMessage("Sister group member transfers are not supported yet.");
        }
        
        setMembers(prev => (prev || []).map(m => {
            if (m.id === member.id) {
                return { 
                    ...m, 
                    homeGroup: newHomeGroup, 
                    kenninGroups: (kenninStatus || []).filter(g => g !== newHomeGroup && g !== 'main')
                };
            }
            return m;
        }));
        
        setMessage(`${member.name}'s status updated (Group: ${newHomeGroup}, Kennin: ${(kenninStatus || []).length}).`);
        setSelectedMember(null);
        setShowModal(null);
    };

    return (
        <ModalWrapper title={<span className="flex items-center"><Plane size={20} className="mr-2"/> Manage Placement</span>}>
            <p className="mb-3">Member: <span className="font-bold">{member.name}</span></p>
            
            <h4 className="font-semibold mb-1 mt-3">Group (Transfer)</h4>
            <p className="text-xs text-gray-500 mb-2">This is the member's primary group/base. (Only available for Main Group members)</p>
            <select 
                value={newHomeGroup} 
                onChange={handleHomeChange}
                className="w-full p-2 border rounded mb-4"
                disabled={member.isSister}
            >
                {allGroups.map(group => (
                    <option key={group.id} value={group.name === groupName ? 'main' : group.name}>
                        {group.name}
                    </option>
                ))}
            </select>

            <h4 className="font-semibold mb-1 mt-3">Kennin Status (Concurrent)</h4>
            <p className="text-xs text-gray-500 mb-2">Assign secondary/concurrent memberships (cannot be the primary group).</p>
            <div className="space-y-2 max-h-40 overflow-y-auto p-2 border rounded">
                {(sisterGroups || []).map(sg => (
                    <div key={sg.id} className="flex items-center justify-between">
                        <label className={`cursor-pointer ${sg.name === newHomeGroup || member.isSister ? 'text-gray-400' : 'text-gray-700'}`}>
                            <input
                                type="checkbox"
                                checked={(kenninStatus || []).includes(sg.name)}
                                onChange={() => toggleKennin(sg.name)}
                                disabled={sg.name === newHomeGroup || member.isSister}
                                className="mr-2"
                            />
                            {sg.name}
                        </label>
                    </div>
                ))}
            </div>

            <div className="flex justify-end gap-2 mt-4">
                <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
                <button onClick={handleMove} className="p-2 bg-blue-500 text-white rounded" disabled={member.isSister}>Confirm Update</button>
            </div>
        </ModalWrapper>
    );
  };
  
  const CreateTeamModal = () => { 
    const [teamName, setTeamName] = useState('');
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [selectedSetlistId, setSelectedSetlistId] = useState('');

    const toggleMember = (memberId) => {
        setSelectedMembers(prev => 
            (prev || []).includes(memberId) 
                ? (prev || []).filter(id => id !== memberId) 
                : [...(prev || []), memberId]
        );
    };

    const handleCreateTeam = () => {
        if (!teamName.trim() || (selectedMembers || []).length === 0 || !selectedSetlistId) {
            return setMessage("Team needs a name, members, and a setlist.");
        }
        
        const newId = Math.max(...(teams || []).map(t => t.id), 0) + 1;
        const newTeam = {
            id: newId,
            name: teamName.trim(),
            members: selectedMembers,
            currentSetlistId: parseInt(selectedSetlistId),
            createdWeek: week,
        };
        
        setTeams(prev => [...(prev || []), newTeam]);
        setMessage(`Team ${teamName.trim()} created with ${(selectedMembers || []).length} members!`);
        setShowModal(null);
    };

    return (
        <ModalWrapper title={<span className="flex items-center"><Users size={20} className="mr-2"/> Create New Team</span>}>
            <input 
                type="text" 
                value={teamName} 
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full p-2 border rounded mb-3"
                placeholder="Team Name (e.g., Team A)"
            />
            <h4 className="font-semibold mb-2">Select Members</h4>
            <MemberSelectionList 
                members={members.filter(m => m.homeGroup === 'main')} 
                selectedIds={selectedMembers} 
                toggleMember={toggleMember} 
            />
            <h4 className="font-semibold mt-3 mb-2">Select Setlist</h4>
            <select 
                value={selectedSetlistId} 
                onChange={(e) => setSelectedSetlistId(e.target.value)}
                className="w-full p-2 border rounded mb-4"
            >
                <option value="">-- Choose Setlist --</option>
                {(allSetlists || []).map(sl => (
                    <option key={sl.id} value={sl.id}>
                        {sl.name} (Theme: {sl.theme}, Diff: {sl.difficulty})
                    </option>
                ))}
            </select>
            <div className="flex justify-end gap-2">
                <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
                <button onClick={handleCreateTeam} className="p-2 bg-green-500 text-white rounded" disabled={!teamName.trim() || (selectedMembers || []).length === 0 || !selectedSetlistId}>
                    Create Team
                </button>
            </div>
        </ModalWrapper>
    );
  };

  const EditTeamModal = () => { 
    const team = modalData;
    const [teamName, setTeamName] = useState(team.name);
    const [selectedMembers, setSelectedMembers] = useState(team.members);
    const [selectedSetlistId, setSelectedSetlistId] = useState(team.currentSetlistId);

    const toggleMember = (memberId) => {
        setSelectedMembers(prev => 
            (prev || []).includes(memberId) 
                ? (prev || []).filter(id => id !== memberId) 
                : [...(prev || []), memberId]
        );
    };

    const handleSaveTeam = () => {
        if (!teamName.trim() || (selectedMembers || []).length === 0 || !selectedSetlistId) {
            return setMessage("Team needs a name, members, and a setlist.");
        }
        
        setTeams(prev => (prev || []).map(t => 
            t.id === team.id 
                ? { ...t, name: teamName.trim(), members: selectedMembers, currentSetlistId: parseInt(selectedSetlistId) }
                : t
        ));
        
        setMessage(`Team ${teamName.trim()} updated.`);
        setShowModal(null);
    };

    return (
        <ModalWrapper title={<span className="flex items-center"><Edit size={20} className="mr-2"/> Edit Team: {team.name}</span>}>
            <input 
                type="text" 
                value={teamName} 
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full p-2 border rounded mb-3"
                placeholder="Team Name"
            />
            <h4 className="font-semibold mb-2">Select Members</h4>
            <MemberSelectionList 
                members={members.filter(m => m.homeGroup === 'main')}
                selectedIds={selectedMembers} 
                toggleMember={toggleMember} 
            />
            <h4 className="font-semibold mt-3 mb-2">Select Setlist</h4>
            <select 
                value={selectedSetlistId} 
                onChange={(e) => setSelectedSetlistId(e.target.value)}
                className="w-full p-2 border rounded mb-4"
            >
                <option value="">-- Choose Setlist --</option>
                {(allSetlists || []).map(sl => (
                    <option key={sl.id} value={sl.id}>
                        {sl.name} (Theme: {sl.theme}, Diff: {sl.difficulty})
                    </option>
                ))}
            </select>
            <div className="flex justify-between items-center mt-4">
                <button onClick={() => { deleteTeam(team.id); setShowModal(null); }} className="p-2 bg-red-500 text-white rounded flex items-center">
                    <Trash2 size={16} className="mr-1"/> Disband Team
                </button>
                <div className="flex gap-2">
                    <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
                    <button onClick={handleSaveTeam} className="p-2 bg-green-500 text-white rounded" disabled={!teamName.trim() || (selectedMembers || []).length === 0 || !selectedSetlistId}>
                        Save Changes
                    </button>
                </div>
            </div>
        </ModalWrapper>
    );
  };
  
  const SaveGameModal = () => { 
    const [saveUsername, setSaveUsername] = useState(username);
    return (
      <ModalWrapper title={<span className="flex items-center"><Save size={20} className="mr-2"/> Save Game</span>}>
        <p className="mb-4 text-sm text-gray-600">Enter a username to save your progress. This will overwrite any existing save data under this name.</p>
        <input
          type="text"
          value={saveUsername}
          onChange={(e) => setSaveUsername(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="Enter Username"
        />
        <p className='text-xs text-red-500 mb-4'>Your data is saved to your private user slot: <span className='font-mono text-gray-700'>{userId || 'Authenticating...'}</span></p>
        <div className="flex justify-end gap-2">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={() => saveGame(saveUsername)} disabled={!saveUsername.trim() || !isAuthReady} className="p-2 bg-blue-500 text-white rounded disabled:bg-gray-400">
            Save Progress
          </button>
        </div>
      </ModalWrapper>
    );
  };

  const LoadGameModal = () => { 
    const [loadUsername, setLoadUsername] = useState(startUsername || username);
    return (
      <ModalWrapper title={<span className="flex items-center"><Upload size={20} className="mr-2"/> Load Game</span>}>
        <p className="mb-4 text-sm text-gray-600">Enter the username you saved with to load your progress.</p>
        <input
          type="text"
          value={loadUsername}
          onChange={(e) => setLoadUsername(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="Enter Username"
        />
        <div className="flex justify-end gap-2">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={() => loadGame(loadUsername)} disabled={!loadUsername.trim() || !isAuthReady} className="p-2 bg-green-500 text-white rounded disabled:bg-gray-400">
            Load Progress
          </button>
        </div>
      </ModalWrapper>
    );
  };
  
  const MediaJobModal = () => { 
    const [memberId, setMemberId] = useState('');
    const [strategy, setStrategy] = useState('safe');
    // Only main group members can be selected for individual jobs currently
    const availableMembers = members.filter(m => m.isAvailable);

    return (
      <ModalWrapper title={<span className="flex items-center"><Mic size={20} className="mr-2"/> Individual Media Job</span>}>
        <p className="text-sm text-gray-600 mb-3">Send a member to a variety/media job to gain followers.</p>
        
        <h4 className="font-semibold mb-2">Select Member (Variety Skill helps!)</h4>
        <select 
          value={memberId} 
          onChange={(e) => setMemberId(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="">-- Select Member --</option>
          {(availableMembers || []).map(m => (
            <option key={m.id} value={m.id}>
              {m.name} (Variety: {m.variety})
            </option>
          ))}
        </select>
        
        <h4 className="font-semibold mb-2">Select Strategy (Affects risk/reward)</h4>
        <select 
          value={strategy} 
          onChange={(e) => setStrategy(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="safe">Safe (Low gain, low loss)</option>
          <option value="normal">Normal (Standard risk/reward)</option>
          <option value="risky">Risky (High gain, high loss)</option>
        </select>
        
        <div className="flex justify-end gap-2">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={() => startMediaJob(memberId, strategy)} disabled={!memberId} className="p-2 bg-blue-500 text-white rounded disabled:bg-gray-400">
            Send to Job (¥1,000)
          </button>
        </div>
      </ModalWrapper>
    );
  };
  
  const TrainingCampModal = () => { 
    const [memberId, setMemberId] = useState('');
    const [skill, setSkill] = useState('singing');
    
    // Allow training camp for all members (main and SG)
    const availableMembers = getAllAvailableMembers(true); 

    return (
      <ModalWrapper title={<span className="flex items-center"><Brain size={20} className="mr-2"/> Special Training Camp</span>}>
        <p className="text-sm text-gray-600 mb-3">Send one member away for 2 weeks. They will be unavailable but return with a +15 boost to the chosen skill.</p>
        
        <h4 className="font-semibold mb-2">Select Member</h4>
        <select 
          value={memberId} 
          onChange={(e) => setMemberId(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="">-- Select Member --</option>
          {(availableMembers || []).map(m => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        
        <h4 className="font-semibold mb-2">Select Skill to Boost</h4>
        <select 
          value={skill} 
          onChange={(e) => setSkill(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="singing">Singing</option>
          <option value="dancing">Dancing</option>
          <option value="variety">Variety</option>
        </select>
        
        <div className="flex justify-end gap-2">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={() => startTrainingCamp(memberId, skill)} disabled={!memberId} className="p-2 bg-purple-500 text-white rounded disabled:bg-gray-400">
            Start Camp (¥75,000)
          </button>
        </div>
      </ModalWrapper>
    );
  };
  
  // Create Sister Group Modal
  const CreateSisterGroupModal = () => {
    const [groupNameInput, setGroupNameInput] = useState('');
    const [locationInput, setLocationInput] = useState('');
    const cost = 250000;

    const handleSubmit = () => {
        if (!groupNameInput.trim() || !locationInput.trim()) {
            return setMessage("Group Name and Location are required.");
        }
        confirmCreateSisterGroup({ 
            groupName: groupNameInput.trim(), 
            location: locationInput.trim() 
        });
    };

    return (
      <ModalWrapper title={<span className="flex items-center"><Globe size={20} className="mr-2"/> Establish Sister Group</span>}>
        <p className="text-sm text-gray-600 mb-3">Establishing a new sister group costs ¥{cost.toLocaleString()} and attracts new talent.</p>
        
        <h4 className="font-semibold mb-1">Group Name</h4>
        <input 
          type="text" 
          value={groupNameInput} 
          onChange={(e) => setGroupNameInput(e.target.value)}
          className="w-full p-2 border rounded mb-3"
          placeholder="e.g., Nagoya Stars"
        />
        
        <h4 className="font-semibold mb-1">Location</h4>
        <input 
          type="text" 
          value={locationInput} 
          onChange={(e) => setLocationInput(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="e.g., Nagoya"
        />
        
        <div className="flex justify-end gap-2">
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleSubmit} disabled={!groupNameInput.trim() || !locationInput.trim() || money < cost} className="p-2 bg-red-500 text-white rounded disabled:bg-gray-400">
            Establish (¥{cost.toLocaleString()})
          </button>
        </div>
      </ModalWrapper>
    );
  };
  
  // Group Media Job Modal
  const GroupMediaModal = () => {
    const cost = 20000;
    const [jobType, setJobType] = useState('music_show');

    return (
        <ModalWrapper title={<span className="flex items-center"><Tv size={20} className="mr-2"/> Group Media Job</span>}>
            <p className="text-sm text-gray-600 mb-4">Send the group to a major media appearance. Success depends on skill and popularity.</p>
            
            <h4 className="font-semibold mb-2">Select Media Appearance (¥{cost.toLocaleString()})</h4>
            <div className="space-y-2">
                <label className="flex items-center p-3 border rounded cursor-pointer bg-blue-50 hover:bg-blue-100">
                    <input 
                        type="radio" 
                        name="groupJob" 
                        value="music_show" 
                        checked={jobType === 'music_show'}
                        onChange={() => setJobType('music_show')}
                        className="mr-2"
                    />
                    <span className='font-semibold'>Music Show (e.g., CDTV, M Countdown)</span>
                    <span className='text-xs text-blue-600 ml-auto'>(Requires 7 members)</span>
                </label>
                <label className="flex items-center p-3 border rounded cursor-pointer bg-red-50 hover:bg-red-100">
                    <input 
                        type="radio" 
                        name="groupJob" 
                        value="awards_show" 
                        checked={jobType === 'awards_show'}
                        onChange={() => setJobType('awards_show')}
                        className="mr-2"
                    />
                    <span className='font-semibold'>Awards Show Appearance</span>
                    <span className='text-xs text-red-600 ml-auto'>(Requires 16 members, High Impact)</span>
                </label>
                <label className="flex items-center p-3 border rounded cursor-pointer bg-green-50 hover:bg-green-100">
                    <input 
                        type="radio" 
                        name="groupJob" 
                        value="variety_program" 
                        checked={jobType === 'variety_program'}
                        onChange={() => setJobType('variety_program')}
                        className="mr-2"
                    />
                    <span className='font-semibold'>Variety Program Guest Slot</span>
                    <span className='text-xs text-green-600 ml-auto'>(Requires 5 members)</span>
                </label>
            </div>
            
            <div className="flex justify-end gap-2 mt-4">
                <button onClick={() => setShowModal(null)} className="p-2 bg-gray-300 rounded">Cancel</button>
                <button onClick={() => startGroupMediaJob(jobType)} disabled={money < cost} className="p-2 bg-blue-500 text-white rounded disabled:bg-gray-400">
                    Start Job (¥{cost.toLocaleString()})
                </button>
            </div>
        </ModalWrapper>
    );
  };


  // --- MEMBER DETAILS COMPONENTS ---

  const MemberParticipationHistory = ({ member }) => { 
    
    const songHistory = (member.songsParticipation || []);
    const centerHistory = (member.centerHistory || []);
    
    const titleTracks = songHistory.filter(s => s.type === 'title');
    const bSideTracks = songHistory.filter(s => s.type === 'b-side');

    return (
        <div className="mt-4 border-t pt-4">
            <h4 className="font-semibold mb-2 flex items-center"><Music size={16} className="mr-2"/> Participation History</h4>
            
            {/* Center History */}
            <p className="text-sm font-medium text-gray-700 mt-3 flex items-center"><Star size={14} className='mr-1 text-yellow-500'/> Center Positions ({centerHistory.length}):</p>
            <div className="max-h-24 overflow-y-auto text-xs space-y-1 mb-2 p-1 border rounded bg-yellow-50">
                {centerHistory.length === 0 && <p className="text-gray-500 italic p-1">No center history recorded.</p>}
                {centerHistory.slice(-5).reverse().map((entry, index) => (
                    // FIX: Ensure key uses index or unique identifier if history items lack unique IDs
                    <div key={index} className="p-1 rounded bg-yellow-100 border border-yellow-300">
                        <p className="font-bold text-yellow-800">{entry.songName}</p>
                        <p className="text-gray-600">Single: {entry.singleName} (Group: {entry.group})</p>
                    </div>
                ))}
            </div>

            {/* Title Tracks Participation */}
            <p className="text-sm font-medium text-gray-700 mt-3 flex items-center"><Music size={14} className='mr-1 text-red-500'/> Title Track Senbatsu ({titleTracks.length}):</p>
            <div className="max-h-24 overflow-y-auto text-xs space-y-2 mb-2 p-1 border rounded">
                {titleTracks.length === 0 && <p className="text-gray-500 italic p-1">No title track history.</p>}
                {titleTracks.slice(-5).reverse().map((song, index) => (
                    <div key={index} className="p-2 rounded bg-red-50 border">
                        <p className="font-bold">{song.songName} <span className="text-gray-500 font-normal">(Wk {song.week})</span></p>
                        <p className="text-gray-600">Single: {song.singleName} {song.isCenter && <span className="text-yellow-600 font-semibold text-xs ml-1">(Center)</span>}</p>
                    </div>
                ))}
            </div>

            {/* B-Side Tracks Participation */}
            <p className="text-sm font-medium text-gray-700 mt-3 flex items-center"><Music size={14} className='mr-1 text-green-500'/> B-Side Track Participation ({bSideTracks.length}):</p>
            <div className="max-h-24 overflow-y-auto text-xs space-y-2 mb-2 p-1 border rounded">
                {bSideTracks.length === 0 && <p className="text-gray-500 italic p-1">No B-side history.</p>}
                {bSideTracks.slice(-5).reverse().map((song, index) => (
                    <div key={index} className="p-2 rounded bg-green-50 border">
                        <p className="font-bold">{song.songName} <span className="text-gray-500 font-normal">(Wk {song.week})</span></p>
                        <p className="text-gray-600">Single: {song.singleName} {song.isCenter && <span className="text-yellow-600 font-semibold text-xs ml-1">(Center)</span>}</p>
                    </div>
                ))}
            </div>
        </div>
    );
  };
  
  // Pyramid Ranking Component (Updated with detailed 16-member tiering)
  const PyramidRanking = () => {
    const sortedMembers = [...(members || [])].sort((a, b) => (b.fans || 0) - (a.fans || 0));
    
    // Define tiers based on rank
    const tiers = {
        'Center (#1)': sortedMembers.slice(0, 1),
        'Front Row (#2-3)': sortedMembers.slice(1, 3),
        'Middle Row (#4-7)': sortedMembers.slice(3, 7),
        'Back Row (#8-16)': sortedMembers.slice(7, 16),
        'Under Girls (#17+)': sortedMembers.slice(16),
    };

    const tierColors = {
        'Center (#1)': 'bg-yellow-500 text-yellow-900',
        'Front Row (#2-3)': 'bg-red-400 text-white',
        'Middle Row (#4-7)': 'bg-indigo-400 text-white',
        'Back Row (#8-16)': 'bg-gray-400 text-white',
        'Under Girls (#17+)': 'bg-gray-300 text-gray-800',
    };

    const maxTierMembers = Math.max(1, ...Object.values(tiers).slice(0, 4).map(t => (t || []).length));
    const baseWidth = 300; 

    const renderTier = (tierName, tierMembers) => {
        if ((tierMembers || []).length === 0) return null;

        const memberCount = tierMembers.length;
        const widthPercentage = tierName === 'Under Girls (#17+)' 
            ? 1
            : (memberCount / maxTierMembers);
            
        const widthStyle = { 
            width: tierName === 'Under Girls (#17+)' ? '100%' : `${widthPercentage * 100}%`, 
            minWidth: '50px', 
            maxWidth: `${baseWidth + (tierName === 'Under Girls (#17+)' ? 100 : 0)}px` 
        };

        return (
            <div key={tierName} className="flex flex-col items-center mb-4 w-full">
              <div 
                  className={`p-1 rounded-t-lg shadow-lg text-xs font-bold w-full text-center ${tierColors[tierName]} transition-all duration-300`} 
                  style={widthStyle}
              >
                  {tierName} ({memberCount})
              </div>
              <div className="flex justify-center flex-wrap gap-1 p-2 bg-white w-full rounded-b-lg shadow-md border" style={widthStyle}>
                  {(tierMembers || []).map((m, index) => (
                      <div key={m.id} 
                           onClick={() => { setSelectedMember(m); setMemberView('list'); }}
                           className={`cursor-pointer text-center p-1 rounded-full text-xs font-medium border-2 hover:border-blue-500 transition-colors ${tierName === 'Center (#1)' ? 'bg-yellow-200 border-yellow-700' : 'bg-gray-100 border-gray-300'}`}
                           title={`${m.name} (#${getMemberRank(m)} | ${(m.fans || 0).toLocaleString()} fans)`}
                      >
                          {m.nickname || m.name.split(' ')[0]}
                      </div>
                  ))}
              </div>
            </div>
        );
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-xl flex flex-col items-center mx-auto max-w-full">
            <h3 className="text-xl font-bold mb-4 flex items-center"><Award size={20} className='mr-2'/> Idol Ranking Pyramid</h3>
            <p className="text-sm text-gray-500 mb-6 text-center">Hierarchy based on current fan count (Kami 16 are tiered).</p>
            
            <div className="flex flex-col items-center w-full">
                {/* Render Tiers: Order is critical for visual pyramid effect */}
                {renderTier('Under Girls (#17+)', tiers['Under Girls (#17+)'])}
                {renderTier('Back Row (#8-16)', tiers['Back Row (#8-16)'])}
                {renderTier('Middle Row (#4-7)', tiers['Middle Row (#4-7)'])}
                {renderTier('Front Row (#2-3)', tiers['Front Row (#2-3)'])}
                {renderTier('Center (#1)', tiers['Center (#1)'])}
            </div>
            
            {sortedMembers.length === 0 && <p className="text-gray-500">Recruit members to see the ranking pyramid!</p>}
        </div>
    );
  };
  
  // Sister Group Management Component (Full Management)
  const SisterGroupManagement = () => {
      const initialSGId = sisterGroups[0]?.id || null;
      const [currentSisterGroup, setCurrentSisterGroup] = useState(selectedSisterGroup || initialSGId);
      const selectedGroup = sisterGroups.find(sg => sg.id === currentSisterGroup);
      
      useEffect(() => {
        // Ensure that if the group array changes (e.g., due to disbanding) and the current ID is invalid, we reset or pick the first one.
        if (sisterGroups.length > 0 && (!currentSisterGroup || !selectedGroup)) {
            const newId = sisterGroups[0].id;
            setCurrentSisterGroup(newId);
            setSelectedSisterGroup(newId);
        } else if (sisterGroups.length === 0) {
             setCurrentSisterGroup(null);
             setSelectedSisterGroup(null);
        }
      }, [sisterGroups, currentSisterGroup, selectedGroup]);

      if (sisterGroups.length === 0) {
          return (
              <div className="p-4 bg-white rounded-lg shadow-md">
                  <h2 className="text-xl font-semibold mb-3 flex items-center"><Globe size={20} className="mr-2"/> Sister Groups</h2>
                  <p className='text-gray-500'>No sister groups established yet. Time to expand!</p>
                  <button onClick={() => setShowModal('createSisterGroup')} className="w-full p-2 bg-red-500 text-white rounded mt-4">
                    Establish Sister Group (¥250k)
                  </button>
              </div>
          );
      }
      
      const sisterMemberRank = (member, membersList) => {
          return [...(membersList || [])].sort((a, b) => (b.fans || 0) - (a.fans || 0)).findIndex(m => m.id === member.id) + 1;
      };
      
      // Handler for selecting an SG member for the main detail panel
      const handleSelectSGMember = (member, sgId) => {
        const sg = sisterGroups.find(g => g.id === sgId);
        setSelectedMember({
            ...member,
            // Construct the full composite ID for management
            id: `sg-${sgId}-${member.id}`,
            name: `${member.name} (${sg?.name || 'Unknown'})`, // Defensive access
            isSister: true,
            groupId: sgId
        });
        setCurrentTab('members');
      };
      
      const openDisbandModal = () => {
        if (selectedGroup) {
            setModalData(selectedGroup);
            setShowModal('sisterGroupDisband');
        }
      }

      return (
          <div className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-3 flex items-center"><Globe size={20} className="mr-2"/> Sister Group Management</h2>
              
              <select 
                  value={currentSisterGroup || ''}
                  onChange={(e) => {
                    const newId = parseInt(e.target.value);
                    setCurrentSisterGroup(newId);
                    setSelectedSisterGroup(newId); // Keep main state updated
                  }}
                  className="w-full p-2 border rounded mb-4 bg-gray-50"
              >
                  {(sisterGroups || []).map(sg => (
                      <option key={sg.id} value={sg.id}>{sg.name} ({sg.location})</option>
                  ))}
              </select>

              {selectedGroup && (
                  <div>
                      <div className='flex justify-between items-center mb-3 p-3 bg-blue-50 rounded-lg'>
                          <div>
                              <p className='font-bold text-lg'>{selectedGroup.name}</p>
                              <p className='text-sm text-gray-600'>Fans: {selectedGroup.fans.toLocaleString()} | Weekly Income: ¥{selectedGroup.income.toLocaleString()}</p>
                          </div>
                          <div className='flex gap-2'>
                              {/* NEW SG Theater Show Button */}
                              <button onClick={() => holdSisterGroupShow(selectedGroup.id)} className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-md shadow-sm">
                                Show (¥10k)
                              </button>
                              
                              <button onClick={() => recruitSisterGroupMember(selectedGroup.id)} className="px-3 py-1 bg-green-500 text-white text-sm rounded-md shadow-sm">
                                Recruit (¥10k)
                              </button>
                              <button onClick={openDisbandModal} className="px-3 py-1 bg-red-500 text-white text-sm rounded-md shadow-sm">
                                <Trash2 size={16} className='inline mr-1'/> Disband
                              </button>
                          </div>
                      </div>

                      <h4 className="font-semibold mb-2">Member Roster ({selectedGroup.members.length})</h4>
                      <div className="max-h-80 overflow-y-auto space-y-2">
                          {(selectedGroup.members || []).sort((a, b) => sisterMemberRank(a, selectedGroup.members) - sisterMemberRank(b, selectedGroup.members)).map(m => (
                              <div key={m.id} className="p-3 border rounded bg-gray-50 flex justify-between items-center">
                                  <div>
                                      <span className="font-bold">{m.name}</span>
                                      <p className="text-xs text-gray-600">
                                          Rank: #{sisterMemberRank(m, selectedGroup.members)} | Variety: {m.variety}
                                      </p>
                                  </div>
                                  <button onClick={() => handleSelectSGMember(m, selectedGroup.id)} className="p-1 bg-yellow-400 text-white rounded text-xs">
                                      View/Manage
                                  </button>
                              </div>
                          ))}
                      </div>
                  </div>
              )}
          </div>
      );
  };


  // --- STYLES/HELPERS (StatBar, TabButton are unchanged) ---
  const StatBar = ({ label, value, max = 100, color = 'bg-blue-500' }) => (
    <div className="mb-1">
      <div className="flex justify-between text-xs font-semibold mb-0.5">
        <span>{label}</span>
        <span>{value} / {max}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={color + " h-2 rounded-full"} style={{ width: `${((value || 0) / max) * 100}%` }}></div>
      </div>
    </div>
  );

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => {
        setCurrentTab(id);
        setSelectedMember(null); 
      }}
      className={`flex-1 p-3 text-sm font-medium flex flex-col items-center gap-1 ${currentTab === id ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </button>
  );

  // --- MAIN UI ---
  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center">
          <Star className="mx-auto text-yellow-400 mb-4" size={64} />
          <h1 className="text-3xl font-bold mb-6">Idol Management Sim</h1>
          <p className="text-gray-600 mb-4">Enter your Producer Name and Group Name to begin.</p>
          <input
            type="text"
            value={startUsername}
            onChange={(e) => setStartUsername(e.target.value)}
            className="w-full p-3 border rounded mb-3 text-center"
            placeholder="Producer Name (e.g., Aki-P)"
          />
          <div className="flex w-full gap-2">
            <input
              type="text"
              value={startGroupName}
              onChange={(e) => setStartGroupName(e.target.value)}
              className="flex-1 p-3 border rounded mb-4 text-center"
              placeholder="Group Name (e.g., AKB48)"
            />
            <button
                onClick={generateRandomGroupName}
                className="mb-4 p-3 bg-gray-400 text-white rounded hover:bg-gray-500 flex items-center justify-center"
                title="Generate Random Name"
            >
                <Shuffle size={20} />
            </button>
          </div>

          <button
            onClick={startGame}
            disabled={!startUsername.trim() || !startGroupName.trim()}
            className="w-full p-3 bg-blue-500 text-white rounded font-bold hover:bg-blue-600 transition-colors disabled:bg-gray-400"
          >
            Start New Production
          </button>
          <button
            onClick={() => setShowModal('loadGame')}
            disabled={!isAuthReady}
            className="w-full p-2 bg-gray-200 text-gray-700 rounded font-bold hover:bg-gray-300 transition-colors mt-3 disabled:bg-gray-400 disabled:text-gray-600 flex items-center justify-center gap-2"
          >
            {isAuthReady ? 'Load Game (via Username)' : <><LogIn size={16}/> Authenticating...</>}
          </button>
        </div>
        {showModal === 'loadGame' && <LoadGameModal />}
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100 font-sans">
      {/* --- Left Column (Main Content) --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header & Message Bar */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{groupName}</h1>
            <p className="text-sm text-gray-500">Producer: {username}</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setShowModal('saveGame')} disabled={!isAuthReady} className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 disabled:bg-gray-300 disabled:text-gray-500" title="Save Game (via Username)"><Save size={20} /></button>
            <button onClick={() => setShowModal('loadGame')} disabled={!isAuthReady} className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 disabled:bg-gray-300 disabled:text-gray-500" title="Load Game"><Upload size={20} /></button>
            <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200" title="Notifications">
              <Bell size={20} />
              {notifications.length > 0 && !showNotifications && <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>}
            </button>
          </div>
        </header>
        {message && <div className="p-3 bg-blue-100 text-blue-800 text-center text-sm">{message}</div>}
        {activeTour && <div className="p-2 bg-red-100 text-red-800 text-center text-sm font-bold flex items-center justify-center"><Plane size={16} className='mr-2'/> Active Tour: {activeTour.name} ({activeTour.weeksLeft} weeks left)</div>}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* ----- MEMBERS TAB (Updated with Ranking View) ----- */}
          {currentTab === 'members' && (
            <div>
              <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h2 className="text-xl font-semibold">Members ({members.length})</h2>
                <div className='flex gap-2'>
                    <button onClick={() => setMemberView('list')} className={`px-3 py-1 text-sm rounded-md shadow-sm ${memberView === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
                        <Users size={16} className='inline mr-1'/> List
                    </button>
                    <button onClick={() => setMemberView('ranking')} className={`px-3 py-1 text-sm rounded-md shadow-sm ${memberView === 'ranking' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
                        <Award size={16} className='inline mr-1'/> Ranking
                    </button>
                </div>
              </div>
              
              {memberView === 'list' ? (
                <>
                <div className="flex justify-end items-center mb-4">
                  <button onClick={restAllTired} className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-md shadow-sm mr-2">Rest Tired</button>
                  <button onClick={recruitMember} className="px-3 py-1 bg-green-500 text-white text-sm rounded-md shadow-sm">Recruit (¥20k)</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {(members || []).sort((a, b) => (b.fans || 0) - (a.fans || 0)).map(m => (
                      <div key={m.id} className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer ${!m.isAvailable ? 'opacity-60' : ''}`} onClick={() => setSelectedMember(m)}>
                        <div className="p-4">
                          <div className="flex justify-between items-center mb-2">
                            <h3 className="text-lg font-bold">{m.name}</h3>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${m.position === 'center' ? 'bg-yellow-200 text-yellow-800' : 'bg-gray-200 text-gray-700'}`}>
                              #{getMemberRank(m)} {m.position === 'center' ? 'Center' : m.position === 'front' ? 'Front Row' : m.position === 'middle' ? 'Middle Row' : m.position === 'back' ? 'Back Row' : 'Under Girl'}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mb-1">{getMemberGroupStatus(m)}</p>
                          <p className="text-sm text-gray-500 mb-3">{m.age} y.o. | Fans: {(m.fans || 0).toLocaleString()}</p>
                          
                          <StatBar label="Singing" value={m.singing} color="bg-blue-500" />
                          <StatBar label="Dancing" value={m.dancing} color="bg-green-500" />
                          <StatBar label="Variety" value={m.variety} color="bg-pink-500" />
                          <StatBar label="Stamina" value={m.stamina} color={m.stamina < 30 ? "bg-red-500" : "bg-gray-400"} />
                          <StatBar label="Morale" value={m.morale} color="bg-purple-500" />
                        </div>
                      </div>
                    ))}
                </div>
                </>
              ) : (
                <PyramidRanking />
              )}
            </div>
          )}

          {/* ----- SISTER GROUP TAB (NEW) ----- */}
          {currentTab === 'sisterGroup' && (
            <SisterGroupManagement />
          )}

          {/* ----- MANAGEMENT TAB ----- */}
          {currentTab === 'management' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Theater & Concerts (UPDATED) */}
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Star size={20} className="mr-2"/> Performance & Elections</h3>
                <div className="flex flex-col gap-2">
                  <h4 className='font-bold text-gray-700 mt-2 mb-1 flex items-center'><Home size={16} className='mr-1 text-red-500'/> Theater Shows:</h4>
                  <div className="flex items-center gap-2 mb-2">
                    <select 
                      value={selectedTheaterTeam || ''}
                      onChange={(e) => setSelectedTheaterTeam(e.target.value ? parseInt(e.target.value) : null)}
                      className="flex-1 p-2 border rounded"
                      disabled={!buildings.theater}
                    >
                      <option value="">All Available Members</option>
                      {(teams || []).map(team => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                      ))}
                    </select>
                  </div>
                  <button onClick={startTheaterShowPrep} className="w-full px-4 py-2 bg-green-500 text-white rounded disabled:bg-gray-400 font-bold" disabled={!buildings.theater || !!activeTour}>
                    <Users size={18} className='inline mr-1'/> Hold Theater Show
                  </button>

                  <h4 className='font-bold text-gray-700 mt-4 mb-1 flex items-center'><CalendarCheck size={16} className='mr-1 text-blue-500'/> Major Concerts:</h4>
                  <button onClick={startLargeConcertPrep} className="w-full p-2 bg-red-500 text-white rounded disabled:bg-gray-400 font-bold" disabled={!!activeTour}>
                    <CalendarCheck size={18} className='inline mr-1'/> Book Concert
                  </button>
                  
                  <h4 className='font-bold text-gray-700 mt-4 mb-1'>Strategic Actions:</h4>
                  <button onClick={holdElection} className="w-full p-2 bg-purple-500 text-white rounded font-bold">Hold Election (¥5k)</button>
                  <button onClick={startTour} className="w-full p-2 bg-red-800 text-white rounded" disabled={!!activeTour}>Start Tour (¥30k)</button>
                </div>
              </div>

              {/* Facilities */}
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Building size={20} className="mr-2"/> Facilities</h3>
                <div className="flex flex-col gap-2">
                  <button onClick={buildTheater} disabled={buildings.theater} className="w-full p-2 bg-gray-700 text-white rounded disabled:bg-gray-400">
                    {buildings.theater ? 'Theater Built' : 'Build Theater (¥100k)'}
                  </button>
                  <button onClick={() => upgradePracticeRoom('vocal')} className="w-full p-2 bg-blue-100 text-blue-700 rounded flex justify-between items-center">
                    <span>Upgrade Vocal Room (Lvl {buildings.practiceRooms.vocal})</span>
                    <span className='text-xs font-semibold'>¥{(25000 + buildings.practiceRooms.vocal * 15000).toLocaleString()}</span>
                  </button>
                  <button onClick={() => upgradePracticeRoom('dance')} className="w-full p-2 bg-green-100 text-green-700 rounded flex justify-between items-center">
                    <span>Upgrade Dance Room (Lvl {buildings.practiceRooms.dance})</span>
                    <span className='text-xs font-semibold'>¥{(25000 + buildings.practiceRooms.dance * 15000).toLocaleString()}</span>
                  </button>
                  <button onClick={() => upgradePracticeRoom('variety')} className="w-full p-2 bg-pink-100 text-pink-700 rounded flex justify-between items-center">
                    <span>Upgrade Variety Room (Lvl {buildings.practiceRooms.variety})</span>
                    <span className='text-xs font-semibold'>¥{(25000 + buildings.practiceRooms.variety * 15000).toLocaleString()}</span>
                  </button>
                </div>
              </div>

              {/* Teams & Setlists */}
              <div className="bg-white p-4 rounded-lg shadow-md col-span-1">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Users size={20} className="mr-2"/> Theater Teams & Setlists</h3>
                <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto mb-2">
                  {(teams || []).map(team => (
                    <div key={team.id} className="p-2 border rounded bg-gray-50 flex justify-between items-center">
                      <div>
                        <span className="font-bold">{team.name} ({team.members.length} members)</span>
                        <p className="text-xs text-gray-500">
                          Setlist: {(allSetlists || []).find(s => s.id === team.currentSetlistId)?.name || 'None'}
                        </p>
                      </div>
                      <button onClick={() => editTeam(team.id)} className="p-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"><Edit size={16}/></button>
                    </div>
                  ))}
                </div>
                <div className='flex gap-2 mt-2'>
                    <button onClick={createTeam} className="flex-1 p-2 bg-blue-500 text-white rounded" disabled={!buildings.theater}>
                      Create New Team
                    </button>
                    <button onClick={createCustomSetlist} className="flex-1 p-2 bg-indigo-500 text-white rounded" disabled={!buildings.theater}>
                      <Plus size={16} className='inline mr-1'/> Custom Setlist
                    </button>
                </div>
              </div>

              {/* Sister Groups (NEW) */}
              <div className="bg-white p-4 rounded-lg shadow-md col-span-1">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Globe size={20} className="mr-2"/> Group Expansion ({sisterGroups.length})</h3>
                <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto mb-2">
                    {(sisterGroups || []).map(sg => (
                        <div key={sg.id} className="p-2 border rounded bg-gray-50">
                            <span className="font-bold">{sg.name}</span>
                            <p className="text-xs text-gray-500 flex items-center"><MapPin size={12} className='mr-1'/>{sg.location} | Members: {(sg.members || []).length}</p>
                        </div>
                    ))}
                </div>
                <button onClick={() => setShowModal('createSisterGroup')} className="w-full p-2 bg-red-500 text-white rounded mt-2">
                  Establish Sister Group (¥250k)
                </button>
              </div>

            </div>
          )}

          {/* ----- DISCOGRAPHY TAB ----- */}
          {currentTab === 'discography' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:col-cols-3 gap-4">
                <div className="md:col-span-2 lg:col-span-3">
                    <h2 className="text-xl font-semibold mb-3">Discography ({groupName} - Main Group)</h2>
                    <button onClick={createSong} className="px-4 py-2 bg-blue-600 text-white rounded-md mb-4 flex items-center">
                        <Plus size={18} className="mr-1" /> Produce New Single
                    </button>
                    <div className="space-y-3">
                        {(songs || []).map(song => (
                            <div key={song.id} className="p-4 bg-white rounded shadow-md flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">{song.name} (Wk {song.releaseWeek})</h3>
                                    <p className="text-sm text-gray-600">Total Sales: {song.sales.toLocaleString()} | Tracks: {song.totalTracks}</p>
                                </div>
                                <button 
                                    onClick={() => {
                                        setModalData(song);
                                        setShowModal('singleDetails');
                                    }} 
                                    className="p-2 bg-blue-500 text-white rounded text-sm flex items-center"
                                >
                                    <ChevronDown size={16} /> Details
                                </button>
                            </div>
                        ))}
                        <h3 className="font-bold pt-4 border-t mt-4">Sister Group Singles</h3>
                        {(sisterGroups || []).map(sg => (
                            <div key={sg.id}>
                                <h4 className='font-semibold text-gray-700'>{sg.name} Singles:</h4>
                                {(sg.songs || []).map(song => (
                                    <div key={sg.id + '-' + song.id} className="p-3 ml-4 bg-gray-100 rounded shadow-sm flex justify-between items-center my-1">
                                        <div>
                                            <h5 className="font-bold text-sm">{song.name} (Wk {song.releaseWeek})</h5>
                                            <p className="text-xs text-gray-600">Sales: {song.sales.toLocaleString()} | Tracks: {song.totalTracks}</p>
                                        </div>
                                        <button 
                                            onClick={() => { setModalData(song); setShowModal('singleDetails'); }} 
                                            className="p-1 bg-gray-400 text-white rounded text-xs"
                                        >
                                            Details
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
             </div>
          )}


          {/* ----- ACTIVITIES TAB (Updated with Group Media) ----- */}
          {currentTab === 'activities' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Hand size={20} className="mr-2"/> Fan Events</h3>
                <div className="flex flex-col gap-2">
                  <button onClick={startHandshakeEvent} className="w-full p-3 bg-green-500 text-white rounded">
                    <div className="flex justify-center items-center gap-2"><Hand size={20} /> Hold Handshake Event</div>
                    <span className="text-xs">(¥50,000) - Boosts fans, drains all member stamina/morale.</span>
                  </button>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Zap size={20} className="mr-2"/> Media & Training</h3>
                <div className="flex flex-col gap-2">
                  <button onClick={() => setShowModal('groupMediaJob')} className="w-full p-3 bg-red-500 text-white rounded">
                    <div className="flex justify-center items-center gap-2"><Tv size={20} /> Group Media Appearance</div>
                    <span className="text-xs">(¥20,000) - High impact, high member requirement.</span>
                  </button>
                   <button onClick={() => setShowModal('mediaJob')} className="w-full p-3 bg-blue-500 text-white rounded">
                    <div className="flex justify-center items-center gap-2"><Mic size={20} /> Send Member to Media Job</div>
                    <span className="text-xs">(¥1,000) - Gain followers based on variety skill & strategy.</span>
                  </button>
                  <button onClick={() => setShowModal('trainingCamp')} className="w-full p-3 bg-purple-500 text-white rounded">
                    <div className="flex justify-center items-center gap-2"><Brain size={20} /> Special Training Camp</div>
                    <span className="text-xs">(¥75,000) - Send member away for 2 weeks for +15 skill.</span>
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* ----- MERCHANDISE TAB (Unchanged) ----- */}
          {currentTab === 'merch' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><ShoppingBag size={20} className="mr-2"/> Current Inventory</h3>
                <ul className="divide-y">
                    <li className="py-2 flex justify-between items-center">
                        <span><Package size={16} className="inline mr-2" />Photo Sets</span>
                        <span className="font-bold">{(merchInventory.photos || 0).toLocaleString()}</span>
                    </li>
                    <li className="py-2 flex justify-between items-center">
                        <span><Package size={16} className="inline mr-2" />Towels</span>
                        <span className="font-bold">{(merchInventory.towels || 0).toLocaleString()}</span>
                    </li>
                    <li className="py-2 flex justify-between items-center">
                        <span><Package size={16} className="inline mr-2" />Light Sticks</span>
                        <span className="font-bold">{(merchInventory.lightsticks || 0).toLocaleString()}</span>
                    </li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 flex items-center"><Plus size={20} className="mr-2"/> Produce Merchandise</h3>
                <div className="flex flex-col gap-2">
                    <button onClick={() => produceMerch('photos', 100)} className="w-full p-2 bg-gray-200 rounded">Produce 100 Photo Sets (¥{(merchProdCost.photos * 100).toLocaleString()})</button>
                    <button onClick={() => produceMerch('towels', 100)} className="w-full p-2 bg-gray-200 rounded">Produce 100 Towels (¥{(merchProdCost.towels * 100).toLocaleString()})</button>
                    <button onClick={() => produceMerch('lightsticks', 100)} className="w-full p-2 bg-gray-200 rounded">Produce 100 Light Sticks (¥{(merchProdCost.lightsticks * 100).toLocaleString()})</button>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Bottom Nav (Mobile) */}
        <nav className="md:hidden bg-white shadow-inner flex justify-around">
          <TabButton id="members" label="Members" icon={Users} />
          <TabButton id="discography" label="Songs" icon={Music} />
          <TabButton id="management" label="Manage" icon={Building} />
          <TabButton id="sisterGroup" label="SG" icon={Globe} />
          <TabButton id="activities" label="Activities" icon={Zap} />
        </nav>
      </div>

      {/* --- Right Column (Contextual) --- */}
      <aside className="w-full md:w-1/3 lg:w-1/4 bg-white border-l border-gray-200 flex flex-col">
        {/* Main Stats */}
        <div className="p-4 border-b">
          <h3 className="font-semibold text-lg mb-3">Group Status</h3>
          <div className="flex items-center mb-2">
            <DollarSign className="text-green-500 mr-2" size={20} />
            <span className="text-lg font-bold">¥{money.toLocaleString()}</span>
          </div>
          <div className="flex items-center mb-2">
            <Heart className="text-red-500 mr-2" size={20} />
            <span className="text-lg">{(totalFans || 0).toLocaleString()} Fans</span>
          </div>
          <div className="flex items-center">
            <Calendar className="text-blue-500 mr-2" size={20} />
            <span className="text-lg">Week {week}</span>
          </div>
          {/* FIX: Tour button logic review - if activeTour exists, call progressTour */}
          <button 
            onClick={activeTour ? progressTour : nextWeek} 
            className="w-full p-2 bg-blue-600 text-white rounded font-bold mt-4 hover:bg-blue-700 disabled:bg-gray-400"
          >
            {activeTour ? `Advance Tour (${activeTour.weeksLeft} Wk Left)` : 'Next Week'}
          </button>
        </div>

        {/* Member Detail Panel */}
        {selectedMember ? (
          <div className="flex-1 overflow-y-auto p-4">
            <button onClick={() => setSelectedMember(null)} className="text-sm text-blue-500 mb-2 flex items-center"><ChevronUp size={16}/> Back to all members</button>
            <h2 className="text-2xl font-bold mb-2">{selectedMember.name}</h2>
            <p className="text-sm text-gray-600 mb-1">{getMemberGroupStatus(selectedMember)}</p>
            <p className="text-gray-600 mb-4">{selectedMember.nickname} | {selectedMember.age} y.o.</p>
            
            <div className="mb-4">
              <StatBar label="Singing" value={selectedMember.singing} color="bg-blue-500" />
              <StatBar label="Dancing" value={selectedMember.dancing} color="bg-green-500" />
              <StatBar label="Variety" value={selectedMember.variety} color="bg-pink-500" />
              <StatBar label="Stamina" value={selectedMember.stamina} color={selectedMember.stamina < 30 ? "bg-red-500" : "bg-gray-400"} />
              <StatBar label="Morale" value={selectedMember.morale} color="bg-purple-500" />
              <p className="text-xs text-gray-500 mt-2">Social Followers: {(selectedMember.socialFollowers || 0).toLocaleString()}</p>
            </div>

            <h4 className="font-semibold mb-2">Actions</h4>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button onClick={() => trainMember(selectedMember.id, 'singing')} className="p-2 bg-blue-100 text-blue-700 rounded text-sm" disabled={!selectedMember.isAvailable}>Train Vocal (¥500)</button>
              <button onClick={() => trainMember(selectedMember.id, 'dancing')} className="p-2 bg-green-100 text-green-700 rounded text-sm" disabled={!selectedMember.isAvailable}>Train Dance (¥500)</button>
              <button onClick={() => trainMember(selectedMember.id, 'variety')} className="p-2 bg-pink-100 text-pink-700 rounded text-sm" disabled={!selectedMember.isAvailable}>Train Variety (¥500)</button>
              <button onClick={() => restMember(selectedMember.id)} className="p-2 bg-gray-200 text-gray-700 rounded text-sm" disabled={!selectedMember.isAvailable}>Rest</button>
            </div>
            
            <h4 className="font-semibold mb-2">Manage</h4>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button onClick={() => { setModalData(selectedMember); setShowModal('rename'); }} className="p-2 bg-gray-200 text-gray-700 rounded text-sm" disabled={selectedMember.isSister}>Rename</button>
              <button onClick={() => { setModalData(selectedMember); setShowModal('moveMember'); }} className="p-2 bg-gray-200 text-gray-700 rounded text-sm" disabled={selectedMember.isSister}>Move/Kennin</button>
              {/* FIX: Graduate now available for SG members too */}
              <button onClick={() => graduateMember(selectedMember.id)} className="p-2 bg-red-200 text-red-700 rounded text-sm" disabled={!selectedMember.isAvailable}>Graduate</button>
            </div>
            
            {/* Member Participation Tracking */}
            <MemberParticipationHistory member={selectedMember} />

          </div>
        ) : (
          /* Side Panel Tabs (Mobile nav replicated for desktop) */
          <div className="hidden md:flex flex-col">
            <nav className="flex border-b">
              <button className={`flex-1 p-3 text-sm font-medium ${currentTab === 'members' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setCurrentTab('members')}>Members</button>
              <button className={`flex-1 p-3 text-sm font-medium ${currentTab === 'management' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setCurrentTab('management')}>Manage</button>
              <button className={`flex-1 p-3 text-sm font-medium ${currentTab === 'activities' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setCurrentTab('activities')}>Activities</button>
              <button className={`flex-1 p-3 text-sm font-medium ${currentTab === 'discography' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setCurrentTab('discography')}>Songs</button>
              <button className={`flex-1 p-3 text-sm font-medium ${currentTab === 'sisterGroup' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`} onClick={() => setCurrentTab('sisterGroup')}>SG</button>
            </nav>
            <div className="p-4 text-center text-gray-500 flex-1 flex flex-col justify-center items-center">
              <User size={48} className="mx-auto mb-4" />
              <p>Select a member or navigate the tabs above.</p>
              <p className='text-xs mt-4 text-gray-400'>Producer ID: {userId || 'Authenticating...'}</p>
            </div>
          </div>
        )}

        {/* Notifications Panel */}
        {showNotifications && (
            <div className="p-4 border-t max-h-48 overflow-y-auto">
                <h4 className="font-semibold mb-2 flex items-center justify-between">Notifications ({notifications.length}) <button onClick={() => setNotifications([])} className='text-red-400'><Trash2 size={16}/></button></h4>
                <div className="space-y-2 text-sm">
                    {notifications.length === 0 && <p className='text-gray-500'>No new notifications.</p>}
                    {(notifications || []).map(n => (
                        <div key={n.id} className="p-2 bg-gray-100 rounded">
                            <span className="font-bold">{n.title}</span> - <span className='text-gray-700'>{n.content}</span>
                            <span className="text-xs text-gray-500 block">Week {n.week}</span>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </aside>

      {/* Modals */}
      {showModal === 'createSong' && <CreateSongModal />}
      {showModal === 'singleDetails' && <SingleDetailsModal />}
      {showModal === 'theaterShowPrep' && <TheaterShowPrepModal />} 
      {showModal === 'largeConcertPrep' && <LargeConcertModal />}    
      {showModal === 'rename' && modalData && <RenameMemberModal />}
      {showModal === 'moveMember' && modalData && <MoveMemberModal />}
      {showModal === 'createTeam' && <CreateTeamModal />}
      {showModal === 'editTeam' && modalData && <EditTeamModal />}
      {showModal === 'saveGame' && <SaveGameModal />}
      {showModal === 'loadGame' && <LoadGameModal />}
      {showModal === 'mediaJob' && <MediaJobModal />}
      {showModal === 'groupMediaJob' && <GroupMediaModal />}
      {showModal === 'trainingCamp' && <TrainingCampModal />}
      {showModal === 'createSisterGroup' && <CreateSisterGroupModal />}
      {showModal === 'customSetlist' && <CustomSetlistModal />}
      {showModal === 'scandal' && modalData && <ScandalModal />}
      {showModal === 'sisterGroupDisband' && modalData && <SisterGroupDisbandModal />}
      
    </div>
  );
};

export default App;