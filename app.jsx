import React, { useState, useEffect, useRef } from 'react';
import { 
  Scissors, BookOpen, Wrench, Camera, ShieldCheck, Search, PlusCircle, 
  MapPin, Clock, Star, User, X, MessageSquare, ShieldAlert, DollarSign, 
  Layers, CheckCircle, TrendingUp, Info, ChevronRight, Calendar, Send, 
  Briefcase, Bell, Menu, Check
} from 'lucide-react';

// --- MOCK DATA ---

const INITIAL_SERVICES = [
  {
    id: 1,
    title: "Fresh Fades & Lineups - Friley RM 204",
    provider: "Marcus T.",
    category: "Barbers",
    price: "20",
    rating: 4.9,
    reviews: 24,
    location: "Friley Hall",
    description: "Specializing in tapers, fades, and beard trims. 3 years experience. Clean tools and professional setup.",
    availability: [
      { day: "MON", slots: ["4:00 PM", "4:30 PM", "5:00 PM"] },
      { day: "WED", slots: ["6:00 PM", "6:30 PM"] },
      { day: "FRI", slots: ["1:00 PM", "1:30 PM"] }
    ],
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=400&h=300",
    verified: true
  },
  {
    id: 2,
    title: "Calc II & Physics 221 Exam Prep",
    provider: "Sarah L.",
    category: "Tutors",
    price: "15",
    rating: 5.0,
    reviews: 12,
    location: "Parks Library",
    description: "Engineering junior with a 4.0 GPA. I have practice exams for Butler's Calc II class. Let's get that A!",
    availability: [
      { day: "TUE", slots: ["6:00 PM", "7:00 PM"] },
      { day: "THU", slots: ["6:00 PM", "7:00 PM"] }
    ],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=400&h=300",
    verified: true
  },
  {
    id: 3,
    title: "Express iPhone Screen Repair",
    provider: "Alex K.",
    category: "Repairs",
    price: "55",
    rating: 4.7,
    reviews: 38,
    location: "Helser Hall",
    description: "I fix cracked screens in 30 mins. Parts in stock for iPhone 12 through 15.",
    availability: [
      { day: "MON", slots: ["12:00 PM"] },
      { day: "FRI", slots: ["12:00 PM"] }
    ],
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400&h=300",
    verified: true
  }
];

const INITIAL_REQUESTS = [
  {
    id: 101,
    title: "Need a barber for a last-minute cut",
    poster: "Jake R.",
    category: "Barbers",
    budget: "30",
    location: "Freddy Court",
    description: "Got an interview tomorrow morning. Need someone who can come over tonight.",
    postedAt: "2h ago"
  },
  {
    id: 102,
    title: "Need help moving a couch",
    poster: "Freddy C.",
    category: "Other",
    budget: "25",
    location: "Willow Hall",
    description: "Just moving a sofa to the 3rd floor. Should take 10 mins.",
    postedAt: "5h ago"
  }
];

const CATEGORIES = [
  { name: "Barbers", icon: Scissors },
  { name: "Tutors", icon: BookOpen },
  { name: "Repairs", icon: Wrench },
  { name: "Photography", icon: Camera },
  { name: "Other", icon: Layers },
];

const App = () => {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState('services'); 
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);
  
  // Modals
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  // Selection
  const [selectedGigForBooking, setSelectedGigForBooking] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  
  // Chat Persistence
  const [activeChatUser, setActiveChatUser] = useState(null);
  const [conversations, setConversations] = useState({});
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef(null);

  // Form States
  const [newGig, setNewGig] = useState({ title: '', price: '', category: 'Barbers', location: '', description: '', day: 'MON', time: '12:00 PM' });
  const [newRequest, setNewRequest] = useState({ title: '', budget: '', category: 'Barbers', location: '', description: '' });

  // --- LOGIC ---

  useEffect(() => {
    if (isChatOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [conversations, isChatOpen]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePostGig = (e) => {
    e.preventDefault();
    const gig = {
      ...newGig,
      id: Date.now(),
      provider: "You (Verified)",
      rating: 5.0,
      reviews: 0,
      verified: true,
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=400&h=300",
      availability: [{ day: newGig.day, slots: [newGig.time] }]
    };
    setServices([gig, ...services]);
    setIsPostModalOpen(false);
    setActiveTab('services');
    showNotification("Hustle is live!");
  };

  const handlePostRequest = (e) => {
    e.preventDefault();
    const req = { ...newRequest, id: Date.now(), poster: "You", postedAt: "Just now" };
    setRequests([req, ...requests]);
    setIsRequestModalOpen(false);
    setActiveTab('requests');
    showNotification("Request Posted to Job Board!");
  };

  const openBooking = (gig) => {
    setSelectedGigForBooking(gig);
    setSelectedTimeSlot(null);
    setIsBookingModalOpen(true);
  };

  const confirmBooking = () => {
    setIsBookingModalOpen(false);
    showNotification(`Booked ${selectedGigForBooking.provider} for ${selectedTimeSlot.day} @ ${selectedTimeSlot.time}`);
    setTimeout(() => {
      openChat(selectedGigForBooking.provider);
      addMessage(selectedGigForBooking.provider, "You", `Hey, I just booked your ${selectedTimeSlot.day} @ ${selectedTimeSlot.time} slot! See you then.`);
    }, 600);
  };

  const openChat = (user) => {
    setActiveChatUser(user);
    setIsChatOpen(true);
    if (!conversations[user]) {
      setConversations(prev => ({
        ...prev,
        [user]: [{ sender: user, text: `Hey! Thanks for reaching out. How can I help?`, time: "Now" }]
      }));
    }
  };

  const addMessage = (user, sender, text) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations(prev => ({
      ...prev,
      [user]: [...(prev[user] || []), { sender, text, time }]
    }));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    addMessage(activeChatUser, "You", chatInput);
    setChatInput("");
    setTimeout(() => {
      addMessage(activeChatUser, activeChatUser, "Sounds good. I'll be there on time!");
    }, 1200);
  };

  const filteredServices = services.filter(s => {
    const catMatch = selectedCategory === 'All' || s.category === selectedCategory;
    const searchMatch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  const filteredRequests = requests.filter(r => {
    const catMatch = selectedCategory === 'All' || r.category === selectedCategory;
    const searchMatch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 pb-20 no-scrollbar">
      
      {/* --- TOAST --- */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-8 py-3 rounded-2xl shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-10 duration-300">
          <CheckCircle className="text-[#F1BE48] w-5 h-5" />
          <span className="font-black text-xs uppercase tracking-wider">{notification}</span>
        </div>
      )}

      {/* --- NAV --- */}
      <nav className="bg-[#7C121C] text-white shadow-xl sticky top-0 z-50 border-b-4 border-[#F1BE48]">
        <div className="container mx-auto px-4 h-20 md:h-24 flex justify-between items-center">
          
          <div className="flex flex-col cursor-pointer" onClick={() => {setActiveTab('services'); setSelectedCategory('All');}}>
            <span className="text-2xl md:text-3xl font-black tracking-tighter italic uppercase leading-none">
              CY<span className="text-[#F1BE48]">HUSTLE</span>
            </span>
            <span className="text-[9px] font-black tracking-[0.3em] uppercase text-[#F1BE48] mt-1">Ames Student Marketplace</span>
          </div>

          <div className="flex-1 max-w-lg mx-6 relative hidden lg:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="w-full bg-white/10 text-white placeholder:text-white/30 pl-10 pr-4 py-2.5 rounded-xl border border-white/10 focus:bg-white focus:text-slate-900 transition-all outline-none text-sm"
            />
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => openChat("Inbox")} className="p-2 hover:bg-white/10 rounded-full relative">
              <MessageSquare className="w-6 h-6 text-[#F1BE48]" />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-[8px] font-black px-1.5 rounded-full border-2 border-[#7C121C]">2</span>
            </button>
            <button 
              onClick={() => setIsPostModalOpen(true)}
              className="bg-[#F1BE48] text-[#7C121C] px-5 py-3 rounded-xl font-black text-xs hover:bg-white transition-all shadow-[0_4px_0_0_#B98D22] active:translate-y-[2px] active:shadow-none uppercase italic"
            >
              Start Hustling
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* --- SIDEBAR --- */}
        <aside className="lg:w-72 space-y-6">
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 p-1.5 flex">
            <button 
              onClick={() => setActiveTab('services')}
              className={`flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'services' ? 'bg-[#7C121C] text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <Search size={14}/> Gigs
            </button>
            <button 
              onClick={() => setActiveTab('requests')}
              className={`flex-1 py-3 rounded-2xl flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'requests' ? 'bg-[#7C121C] text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <Briefcase size={14}/> Board
            </button>
          </div>

          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 p-6">
            <h2 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <TrendingUp size={12}/> Categories
            </h2>
            <div className="space-y-1.5">
              <button 
                onClick={() => setSelectedCategory('All')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black transition-all ${selectedCategory === 'All' ? 'bg-red-50 text-[#7C121C]' : 'hover:bg-slate-50 text-slate-500'}`}
              >
                <span>All Categories</span>
                {selectedCategory === 'All' && <Check size={14}/>}
              </button>
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black transition-all ${selectedCategory === cat.name ? 'bg-red-50 text-[#7C121C]' : 'hover:bg-slate-50 text-slate-500'}`}
                >
                  <div className="flex items-center gap-3">
                    <cat.icon size={14} /> {cat.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#7C121C] rounded-[2rem] p-6 text-white relative overflow-hidden shadow-lg">
            <h3 className="text-base font-black italic leading-tight mb-2">Safe Trade <span className="text-[#F1BE48]">Zones</span></h3>
            <p className="text-[10px] font-bold text-white/50 leading-relaxed mb-4">
              Use verified locations like Parks Library or the MU for safety.
            </p>
            <div className="flex items-center gap-2 text-[9px] font-black uppercase text-[#F1BE48]">
              <ShieldCheck size={14}/> ISU Verified
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT --- */}
        <main className="flex-1">
          <div className="mb-8">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase">
              {selectedCategory === 'All' ? activeTab : selectedCategory} <span className="text-[#7C121C]">Feed</span>
            </h1>
            <p className="text-slate-400 font-bold text-[10px] mt-1 uppercase tracking-[0.2em]">Verified Student Community • Ames, IA</p>
          </div>

          {activeTab === 'services' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
              {filteredServices.map((gig) => (
                <div key={gig.id} className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden hover:shadow-xl transition-all group flex flex-col h-full">
                  <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
                    <img src={gig.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-4 left-4 bg-[#7C121C] text-white px-4 py-2 rounded-xl text-base font-black italic shadow-lg">
                      ${gig.price}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2">
                        <User className="text-[#7C121C]" size={14}/>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{gig.provider}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500 font-black text-xs">
                        <Star size={14} fill="currentColor"/> {gig.rating}
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight mb-3 uppercase tracking-tighter group-hover:text-[#7C121C] transition-colors">{gig.title}</h3>
                    <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6 line-clamp-2">{gig.description}</p>
                    <div className="mt-auto flex gap-2">
                      <button onClick={() => openBooking(gig)} className="flex-1 bg-[#7C121C] text-white py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-900/10 active:scale-95 transition-all">
                        Book Now
                      </button>
                      <button onClick={() => openChat(gig.provider)} className="px-4 bg-slate-100 text-slate-500 py-3.5 rounded-xl hover:bg-slate-200 transition-colors">
                        <MessageSquare size={16}/>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4 animate-in slide-in-from-bottom-5 duration-500">
              {filteredRequests.map((req) => (
                <div key={req.id} className="bg-white border border-slate-200 rounded-[2rem] p-8 hover:shadow-lg transition-all flex flex-col md:flex-row gap-6 items-start md:items-center">
                   <div className="flex-1">
                      <div className="flex gap-2 mb-3">
                        <span className="bg-[#F1BE48]/20 text-[#7C121C] px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">{req.postedAt}</span>
                        <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5">
                          <MapPin size={10}/> {req.location}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-slate-900 mb-1 uppercase tracking-tighter">{req.title}</h3>
                      <p className="text-slate-500 text-xs font-medium">{req.description}</p>
                   </div>
                   <div className="flex flex-row md:flex-col items-center gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                      <div className="text-2xl font-black text-[#7C121C]">${req.budget}</div>
                      <button onClick={() => openChat(req.poster)} className="flex-1 md:w-36 bg-[#F1BE48] text-[#7C121C] py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all">
                        Accept Job
                      </button>
                   </div>
                </div>
              ))}
              <div onClick={() => setIsRequestModalOpen(true)} className="border-4 border-dashed border-slate-200 rounded-[2rem] p-10 text-center cursor-pointer hover:border-[#7C121C] group transition-all">
                <PlusCircle className="mx-auto mb-3 text-slate-200 group-hover:text-[#7C121C] transition-colors" size={32}/>
                <h3 className="font-black text-xs text-slate-300 group-hover:text-slate-400 uppercase tracking-widest leading-relaxed">Need help? <br/> Post a service request.</h3>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* --- MODAL: SCHEDULING --- */}
      {isBookingModalOpen && selectedGigForBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setIsBookingModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-black italic text-slate-900 uppercase tracking-tighter leading-none">Choose Time</h3>
                  <p className="text-slate-400 font-bold text-[10px] mt-2 uppercase tracking-widest">{selectedGigForBooking.provider}'s Schedule</p>
                </div>
                <div className="bg-[#7C121C] text-white px-4 py-2 rounded-xl font-black text-sm">
                  ${selectedGigForBooking.price}
                </div>
              </div>

              <div className="space-y-6 mb-8">
                {selectedGigForBooking.availability.map((dayGroup, idx) => (
                  <div key={idx} className="space-y-3">
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">{dayGroup.day}</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {dayGroup.slots.map((time, sIdx) => (
                        <button 
                          key={sIdx} 
                          onClick={() => setSelectedTimeSlot({ day: dayGroup.day, time })}
                          className={`py-3 rounded-xl font-black text-[10px] transition-all border-2 flex items-center justify-center gap-2 ${
                            selectedTimeSlot?.day === dayGroup.day && selectedTimeSlot?.time === time 
                            ? 'bg-[#7C121C] border-[#7C121C] text-white shadow-lg' 
                            : 'bg-slate-50 border-transparent hover:border-[#F1BE48] text-slate-600'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={confirmBooking}
                disabled={!selectedTimeSlot}
                className={`w-full py-4 rounded-xl font-black text-base transition-all uppercase italic tracking-tighter ${
                  selectedTimeSlot ? 'bg-[#7C121C] text-white shadow-xl' : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL: POST HUSTLE --- */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setIsPostModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
            <div className="bg-[#7C121C] p-8 flex justify-between items-center border-b-4 border-[#F1BE48]">
              <h2 className="text-white text-3xl font-black italic tracking-tighter uppercase">List a Gig</h2>
              <button onClick={() => setIsPostModalOpen(false)}><X className="text-white" size={24}/></button>
            </div>
            <form onSubmit={handlePostGig} className="p-8 space-y-4">
              <input required placeholder="Hustle Title" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none focus:border-[#F1BE48]" value={newGig.title} onChange={e => setNewGig({...newGig, title: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Price ($)" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none focus:border-[#F1BE48]" value={newGig.price} onChange={e => setNewGig({...newGig, price: e.target.value})} />
                <select className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none focus:border-[#F1BE48]" value={newGig.category} onChange={e => setNewGig({...newGig, category: e.target.value})}>
                  {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <select className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none focus:border-[#F1BE48]" value={newGig.day} onChange={e => setNewGig({...newGig, day: e.target.value})}>
                   {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => <option key={d}>{d}</option>)}
                 </select>
                 <input placeholder="Time (e.g. 4 PM)" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none focus:border-[#F1BE48]" value={newGig.time} onChange={e => setNewGig({...newGig, time: e.target.value})} />
              </div>
              <textarea required rows="2" placeholder="Describe your hustle..." className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs outline-none focus:border-[#F1BE48]" value={newGig.description} onChange={e => setNewGig({...newGig, description: e.target.value})} />
              <button type="submit" className="w-full bg-[#7C121C] text-white py-4 rounded-xl font-black text-base uppercase italic tracking-tighter shadow-xl">Launch Hustle 🚀</button>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: POST REQUEST --- */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setIsRequestModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-10 duration-300 border-t-8 border-[#F1BE48]">
            <div className="bg-[#7C121C] p-8 flex justify-between items-center">
              <h2 className="text-white text-3xl font-black italic tracking-tighter uppercase">Request Help</h2>
              <button onClick={() => setIsRequestModalOpen(false)}><X className="text-white" size={24}/></button>
            </div>
            <form onSubmit={handlePostRequest} className="p-8 space-y-4">
              <input required placeholder="What do you need?" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none" value={newRequest.title} onChange={e => setNewRequest({...newRequest, title: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Budget ($)" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none" value={newRequest.budget} onChange={e => setNewRequest({...newRequest, budget: e.target.value})} />
                <select className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none" value={newRequest.category} onChange={e => setNewRequest({...newRequest, category: e.target.value})}>
                  {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <input required placeholder="Location" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-black text-xs outline-none" value={newRequest.location} onChange={e => setNewRequest({...newRequest, location: e.target.value})} />
              <textarea required rows="2" placeholder="Details..." className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs outline-none" value={newRequest.description} onChange={e => setNewRequest({...newRequest, description: e.target.value})} />
              <button type="submit" className="w-full bg-[#7C121C] text-white py-4 rounded-xl font-black text-base uppercase italic tracking-tighter">Post to Board</button>
            </form>
          </div>
        </div>
      )}

      {/* --- COMPACT CHAT ENGINE --- */}
      {isChatOpen && activeChatUser && (
        <div className="fixed bottom-6 right-6 z-[150] w-80 h-[480px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)] border border-slate-200 overflow-hidden animate-in slide-in-from-right-5 duration-300 flex flex-col">
          <div className="bg-[#7C121C] p-4 flex justify-between items-center text-white border-b-4 border-[#F1BE48]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center font-black text-sm italic uppercase tracking-tighter border border-white/20">
                {activeChatUser[0]}
              </div>
              <div>
                <span className="font-black text-sm italic uppercase tracking-tight">{activeChatUser}</span>
                <div className="flex items-center gap-1.5 text-[8px] font-bold text-[#F1BE48] uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"/> Online
                </div>
              </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><X size={16}/></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 no-scrollbar">
            {conversations[activeChatUser]?.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] px-4 py-2.5 rounded-[1.25rem] text-[11px] font-bold shadow-sm animate-in zoom-in duration-200 ${msg.sender === 'You' ? 'bg-[#7C121C] text-white rounded-br-none' : 'bg-white border border-slate-100 rounded-bl-none text-slate-700'}`}>
                  {msg.text}
                </div>
                <span className="text-[8px] font-black text-slate-300 mt-1.5 uppercase tracking-tighter">
                  {msg.time}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={sendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              placeholder="Reply..." 
              className="flex-1 bg-slate-50 px-4 py-2.5 rounded-xl text-[10px] font-black outline-none focus:ring-2 focus:ring-[#F1BE48]/30 transition-all border border-transparent"
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
            />
            <button type="submit" className="bg-[#F1BE48] text-[#7C121C] p-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-white mt-24 py-16 rounded-t-[4rem]">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="flex flex-col gap-2">
             <span className="font-black text-3xl italic text-white uppercase tracking-tighter leading-none">CY<span className="text-[#F1BE48]">HUSTLE</span></span>
             <p className="text-white/30 font-bold text-[9px] uppercase tracking-[0.4em]">AMES, IA • EST. 2026</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <h4 className="text-[#F1BE48] font-black uppercase text-[10px] mb-2 tracking-widest underline decoration-2 underline-offset-4">Safety</h4>
              <button className="text-[11px] font-bold text-white/50 hover:text-white transition-colors text-left">Guidelines</button>
              <button className="text-[11px] font-bold text-white/50 hover:text-white transition-colors text-left">Reporting</button>
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-[#F1BE48] font-black uppercase text-[10px] mb-2 tracking-widest underline decoration-2 underline-offset-4">Legal</h4>
              <button className="text-[11px] font-bold text-white/50 hover:text-white transition-colors text-left">Terms</button>
              <button className="text-[11px] font-bold text-white/50 hover:text-white transition-colors text-left">Privacy</button>
            </div>
          </div>
          <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5">
             <h4 className="font-black text-[10px] uppercase tracking-widest text-[#F1BE48] mb-3 leading-none">Pappajohn Center</h4>
             <p className="text-[10px] text-white/40 leading-relaxed font-bold">
               A Side Hustle Challenge project aimed at connecting student skills with student needs.
             </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;