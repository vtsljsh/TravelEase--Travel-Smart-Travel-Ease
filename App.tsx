
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Plane, MapPin, Calendar, Star, X, Phone, 
  Instagram, Facebook, Twitter, Menu, 
  Plus, Minus, Check, ArrowRight, Award, 
  Send, Users, Shield, MessageCircle, Bot, Loader2, Mail, Sparkles, Clock, Zap, Flame, Ticket, Briefcase, TrendingUp, TrendingDown, Activity
} from 'lucide-react';
import { IMAGES, BRAND, DESTINATIONS_LIST, PACKAGES, BLOGS, SUCCESS_STORIES, GROUP_PACKAGES, PEAK_SEASONS } from './constants';
import { TravelPackage, CustomTripItem, TravelerDetails, ChatMessage, BlogPost, CarHireDetails, GroupPackage, DynamicPrice, MarketTrend } from './types';
import { sendMessageToGemini, startChatSession, generateImage, getDestinationMarketTrends } from './services/geminiService';

// --- Components ---

interface SectionTitleProps {
  subtitle: string;
  title: string;
  centered?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ subtitle, title, centered = true }) => (
  <header className={`${centered ? "text-center" : "text-left"} mb-16 relative z-10`}>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-block"
    >
        <span className="text-amber-400 text-xs font-bold uppercase tracking-[0.4em] block mb-4">
        {subtitle}
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight">
        {title}
        </h2>
        <div className={`w-24 h-1 bg-gradient-to-r from-amber-400 to-transparent mt-6 ${centered ? "mx-auto" : ""}`}></div>
    </motion.div>
  </header>
);

interface FeatureCardProps {
  icon: any;
  title: string;
  desc: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, desc }) => (
  <motion.article 
    whileHover={{ y: -10 }} 
    className="bg-neutral-900/40 backdrop-blur-sm p-8 border border-white/5 hover:border-amber-400/30 transition-all duration-500 group relative overflow-hidden rounded-xl"
  >
    <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
      <Icon className="w-32 h-32 text-amber-400" />
    </div>
    <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-transparent rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-400 transition-colors relative z-10 border border-amber-400/20">
      <Icon className="text-amber-400 group-hover:text-black w-6 h-6" />
    </div>
    <h4 className="font-serif text-xl text-white mb-3 relative z-10">{title}</h4>
    <p className="text-white/60 text-sm leading-relaxed relative z-10">{desc}</p>
  </motion.article>
);

interface DestinationCardProps {
  dest: string;
  image: string;
  index: number;
  onClick: () => void;
  isGenerating: boolean;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ dest, image, index, onClick, isGenerating }) => {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ delay: index * 0.1 }} 
      onClick={onClick}
      className="group relative h-[400px] cursor-pointer overflow-hidden rounded-2xl shadow-2xl border border-white/5"
    >
      <div className="w-full h-full overflow-hidden">
        <motion.img 
          src={image} 
          alt={dest} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
      
      <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="font-serif text-4xl text-white mb-2">{dest}</h3>
        <div className="flex items-center gap-2 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            <span className="text-xs uppercase tracking-widest font-bold">Explore</span>
            <ArrowRight size={14} />
        </div>
      </div>

      {isGenerating && (
        <div className="absolute top-4 right-4 bg-black/60 p-2 rounded-full pointer-events-none z-20 backdrop-blur-md border border-white/10">
          <Loader2 className="animate-spin text-amber-400" size={20} />
        </div>
      )}
    </motion.article>
  );
};

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => (
  <motion.div 
    initial={{ opacity: 1 }} 
    animate={{ opacity: 0 }} 
    transition={{ duration: 1, delay: 1.5 }} 
    onAnimationComplete={onComplete} 
    className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
  >
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      transition={{ duration: 1 }} 
      className="flex flex-col items-center gap-6 mb-8"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-amber-400/20 blur-xl rounded-full"></div>
        <Plane className="text-amber-400 h-16 w-16 rotate-[-45deg] relative z-10" />
      </div>
      <span className="font-serif text-5xl text-white font-bold tracking-wide">
        {BRAND.name}<span className="text-amber-400">.</span>
      </span>
    </motion.div>
    <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }} 
        animate={{ width: "100%" }} 
        transition={{ duration: 1.5, ease: "easeInOut" }} 
        className="h-full bg-gradient-to-r from-amber-600 to-amber-400" 
      />
    </div>
    <p className="text-white/30 text-xs mt-4 uppercase tracking-widest animate-pulse">Curating your experience...</p>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('home');
  const [activeDestination, setActiveDestination] = useState('All');
  const [activeTag, setActiveTag] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<TravelPackage | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  
  // Custom Trip State
  const [customTrip, setCustomTrip] = useState<CustomTripItem[]>([]);
  const [travelParty, setTravelParty] = useState({ adults: 2, children: 0 });
  const [tripType, setTripType] = useState('classic');
  const [customerDetails, setCustomerDetails] = useState<TravelerDetails>({ name: '', phone: '', email: '', comment: '' });
  const [formErrors, setFormErrors] = useState<Partial<TravelerDetails>>({});
  const [requestStatus, setRequestStatus] = useState('idle');

  // Car Hire State
  const [carHireDetails, setCarHireDetails] = useState<CarHireDetails>({ 
    fromLocation: '', toLocation: '', date: '', time: '', passengers: 2, carClass: 'Sedan', name: '', phone: '', email: '' 
  });
  const [carHireStatus, setCarHireStatus] = useState('idle');

  // Group Tours State
  const [groupInquiry, setGroupInquiry] = useState({ name: '', phone: '', destination: 'Manali', groupSize: '4' });
  const [groupStatus, setGroupStatus] = useState('idle');

  // Dynamic Content State - Initialized immediately from constants
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(BLOGS);
  const [destImages, setDestImages] = useState<Record<string, string>>(IMAGES);
  
  const [packageImages, setPackageImages] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    // Pre-load all static images to avoid flickering
    [...PACKAGES, ...GROUP_PACKAGES].forEach(pkg => {
        if (pkg.image && pkg.image !== "") {
            initial[pkg.id] = pkg.image;
        }
    });
    return initial;
  });
  
  const [generatingId, setGeneratingId] = useState<string | number | null>(null);

  // Dynamic Pricing State
  const [dynamicPrices, setDynamicPrices] = useState<Record<string, DynamicPrice>>({});
  const [marketTrends, setMarketTrends] = useState<Record<string, MarketTrend>>({});

  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Namaste! I am Anya, your travel assistant. How can I help you plan your budget-friendly luxury trip today?" }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Parallax Logic
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacityHero = useTransform(scrollY, [0, 500], [1, 0]);
  const scaleHero = useTransform(scrollY, [0, 1000], [1.1, 1]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    startChatSession(); // Init Gemini
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Scroll Restoration ---
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, activeDestination]);

  // Pricing Engine: Calculate local factors + Fetch AI Trends
  useEffect(() => {
    // 1. Calculate Local Factors (Deterministic)
    const newPrices: Record<string, DynamicPrice> = {};
    const today = new Date();
    const currentMonth = today.getMonth();
    const isWeekend = today.getDay() === 0 || today.getDay() === 6; // Sunday or Saturday

    const allPackages = [...PACKAGES, ...GROUP_PACKAGES];

    allPackages.forEach(pkg => {
        let multiplier = 1.0;
        let factors = [];

        // Seasonality Check
        const peakMonths = PEAK_SEASONS[pkg.destination];
        if (peakMonths && peakMonths.includes(currentMonth)) {
            multiplier += 0.15; // +15% for peak season
            factors.push("Peak Season");
        }

        // Weekend Check (Simulated for booking "soon")
        if (isWeekend) {
            multiplier += 0.05; // +5% weekend surge
            factors.push("Weekend Surge");
        }

        // Apply AI Market Trend if available
        const trend = marketTrends[pkg.destination];
        if (trend) {
            multiplier = multiplier * trend.multiplier; // Compound the AI multiplier
            factors.push(trend.reason); // e.g., "Music Festival"
        }

        const finalPrice = Math.round(pkg.price * multiplier);
        const trendDirection = finalPrice > pkg.price ? 'up' : (finalPrice < pkg.price ? 'down' : 'stable');

        newPrices[pkg.id] = {
            original: pkg.price,
            current: finalPrice,
            factors: factors,
            trend: trendDirection
        };
    });

    setDynamicPrices(newPrices);

  }, [marketTrends]); // Recalculate when AI trends update

  // Fetch AI Trends when destination changes
  useEffect(() => {
      if (activeDestination !== 'All' && !marketTrends[activeDestination]) {
          // Fetch trend for this specific destination if not already cached
          getDestinationMarketTrends(activeDestination).then(trend => {
              if (trend) {
                  setMarketTrends(prev => ({...prev, [activeDestination]: trend}));
              }
          });
      }
  }, [activeDestination]);


  // AI Generation Effect (Only runs if images are missing)
  useEffect(() => {
    const generateAssets = async () => {
      // 1. Destinations
      for (const dest of DESTINATIONS_LIST) {
        if (!destImages[dest] || destImages[dest] === "") {
          setGeneratingId(`dest-${dest}`);
          let prompt = `${dest} iconic tourist landmark India. High-end travel photography, scenic, golden hour.`;
          
          if (dest === 'Gujarat') {
             prompt = "Rann of Kutch, white salt desert, Gujarat, India. Vast white landscape, blue sky, cinematic travel photography, 8k resolution. No water, no beach.";
          } else if (dest === 'Kashmir') {
             prompt = "Dal Lake Srinagar Kashmir, shikara boats, snow capped mountains, professional travel photography, 8k";
          }

          const generatedImage = await generateImage(prompt);
          if (generatedImage) setDestImages(prev => ({...prev, [dest]: generatedImage}));
          setGeneratingId(null);
        }
      }
      
      // 2. Packages (Fallback only)
      const allPackages = [...PACKAGES, ...GROUP_PACKAGES];
      for (const pkg of allPackages) {
        if (!packageImages[pkg.id] && (!pkg.image || pkg.image === "")) {
          // Fallback Generation only if absolutely necessary
          await new Promise(resolve => setTimeout(resolve, 1000)); 
          
          let context = "";
          if ('tags' in pkg) context += (pkg as TravelPackage).tags.join(" ");
          if ('inclusions' in pkg) context += (pkg as GroupPackage).inclusions.join(" ");

          const prompt = `Professional travel photography for a tour package titled "${pkg.title}" in ${pkg.destination}. 
          Key elements to feature: ${context}.
          Scene description: Capturing the specific essence of ${pkg.title}. 
          Style: National Geographic, 8k, vibrant, high contrast, luxury travel. 
          Important: Ensure this image is unique and specifically related to the title "${pkg.title}", distinct from generic ${pkg.destination} images.`;

          const img = await generateImage(prompt);
          if (img) setPackageImages(prev => ({...prev, [pkg.id]: img}));
        }
      }
    };
    generateAssets();
  }, [destImages, packageImages]); // Dependencies updated

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages]);

  const handleDestinationClick = (dest: string) => { 
    setActiveDestination(dest); 
    setView('packages');
  };

  const addToCustomTrip = (dest: string) => { 
    if (!customTrip.find(i => i.dest === dest)) setCustomTrip([...customTrip, { dest, nights: 3 }]); 
  };
  
  const updateNights = (dest: string, delta: number) => { 
    setCustomTrip(customTrip.map(item => item.dest === dest ? { ...item, nights: Math.max(1, item.nights + delta) } : item)); 
  };
  
  const updateParty = (type: 'adults' | 'children', delta: number) => { 
    setTravelParty(prev => ({ ...prev, [type]: Math.max(0, prev[type] + delta) })); 
  };

  // Validation Logic
  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === 'email') {
      if (!value) error = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(value)) error = "Invalid email address";
    } else if (name === 'phone') {
      if (!value) error = "Phone number is required";
      else if (!/^\d{10,12}$/.test(value.replace(/[^0-9]/g, ''))) error = "Valid 10-12 digit number required";
    } else if (name === 'name') {
      if (!value.trim()) error = "Name is required";
    }
    return error;
  };
  
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { 
    const { name, value } = e.target;
    setCustomerDetails({...customerDetails, [name]: value}); 
    const error = validateField(name, value);
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<TravelerDetails> = {};
    let isValid = true;
    ['name', 'email', 'phone'].forEach(field => {
      const error = validateField(field, (customerDetails as any)[field]);
      if (error) { errors[field as keyof TravelerDetails] = error; isValid = false; }
    });
    setFormErrors(errors);
    if (!isValid) return;

    setRequestStatus('submitting');
    console.log(`Sending email to ${BRAND.email} with details:`, customerDetails, customTrip);
    
    setTimeout(() => {
      setRequestStatus('success');
      setTimeout(() => {
        setCustomTrip([]);
        setCustomerDetails({ name: '', phone: '', email: '', comment: '' });
        setRequestStatus('idle');
        setView('home');
      }, 4000);
    }, 1500);
  };

  const handleCarHireChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setCarHireDetails({ ...carHireDetails, [e.target.name]: e.target.value });
  };

  const handleCarHireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCarHireStatus('submitting');
    console.log(`Sending Car Hire Request to ${BRAND.email}:`, carHireDetails);
    setTimeout(() => {
        setCarHireStatus('success');
        setTimeout(() => {
            setCarHireStatus('idle');
            setCarHireDetails({ fromLocation: '', toLocation: '', date: '', time: '', passengers: 2, carClass: 'Sedan', name: '', phone: '', email: '' });
        }, 3000);
    }, 1500);
  };

  const handleGroupInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGroupStatus('submitting');
    console.log(`Sending Group Request to ${BRAND.email}:`, groupInquiry);
    setTimeout(() => {
        setGroupStatus('success');
        setTimeout(() => {
            setGroupStatus('idle');
            setGroupInquiry({ name: '', phone: '', destination: 'Manali', groupSize: '4' });
        }, 3000);
    }, 1500);
  }

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput("");
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsChatLoading(true);
    const aiResponse = await sendMessageToGemini(userMsg);
    setChatMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsChatLoading(false);
  };

  const handleGenerateImage = async (blog: BlogPost) => {
    setGeneratingId(`blog-${blog.id}`);
    const prompt = `${blog.title}. ${blog.excerpt}`;
    const base64Image = await generateImage(prompt);
    if (base64Image) {
      setBlogPosts(prev => prev.map(p => p.id === blog.id ? { ...p, image: base64Image } : p));
      if (selectedBlog?.id === blog.id) setSelectedBlog(prev => prev ? { ...prev, image: base64Image } : null);
    }
    setGeneratingId(null);
  };

  // Filter Logic
  const filteredPackages = PACKAGES.filter(pkg => {
    const destMatch = activeDestination === 'All' || pkg.destination === activeDestination;
    return destMatch;
  });

  const availableTags = ['All', ...Array.from(new Set(filteredPackages.flatMap(p => p.tags)))];

  const displayedPackages = filteredPackages.filter(pkg => {
    const tagMatch = activeTag === 'All' || pkg.tags.includes(activeTag);
    return tagMatch;
  });

  if (loading) return <Loader onComplete={() => setLoading(false)} />;

  return (
    <div className="bg-neutral-950 min-h-screen text-gray-300 font-sans selection:bg-amber-400 selection:text-black overflow-x-hidden">
      
      {/* FLOATING CONCIERGE */}
      <motion.button 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-[100] bg-gradient-to-r from-amber-400 to-amber-600 text-black p-4 rounded-full shadow-lg hover:shadow-amber-400/20 transition-all flex items-center justify-center border border-white/20 backdrop-blur-md"
        onClick={() => setIsChatOpen(!isChatOpen)}
      >
        {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 50, scale: 0.9 }} 
            className="fixed bottom-24 right-4 md:right-8 z-[100] w-[90vw] md:w-96 h-[500px] bg-neutral-900/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 p-4 border-b border-white/10 flex items-center gap-3">
              <div className="bg-amber-400/10 p-2 rounded-full ring-1 ring-amber-400/30"><Bot className="text-amber-400" /></div>
              <div><h4 className="font-serif text-white text-lg">Travel Assistant</h4><p className="text-[10px] uppercase tracking-widest text-white/50">Online • Sales Support</p></div>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-hide">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-amber-400 text-black rounded-tr-none' : 'bg-neutral-800/80 text-white border border-white/5 rounded-tl-none'}`}>{msg.text}</div>
                </div>
              ))}
              {isChatLoading && <div className="flex justify-start"><div className="bg-neutral-800/80 p-3 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin text-amber-400" /><span className="text-xs text-white/50">Typing...</span></div></div>}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleChatSubmit} className="p-4 bg-neutral-900 border-t border-white/10 flex gap-2">
              <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type your message..." className="flex-1 bg-neutral-950 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:border-amber-400 outline-none transition-colors" />
              <button type="submit" className="bg-amber-400 text-black p-2 rounded-lg hover:bg-white transition-colors"><Send size={18} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAV */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-lg py-4 border-b border-white/5 shadow-2xl' : 'py-8 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
          <div onClick={() => setView('home')} className="flex items-center gap-2 cursor-pointer group">
            <div className="relative">
                <Plane className="text-amber-400 h-8 w-8 rotate-[-45deg] group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-amber-400/50 blur-lg rounded-full opacity-50"></div>
            </div>
            <span className="font-serif text-2xl text-white font-bold tracking-wide">{BRAND.name}<span className="text-amber-400">.</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {['Home', 'Destinations', 'Packages', 'Group Tours', 'Customize', 'Car Hire', 'About', 'Blog'].map((item) => (
              <button 
                key={item} 
                onClick={() => { 
                  setView(item.replace(' ', '').toLowerCase()); 
                  if (item === 'Packages') setActiveDestination('All'); 
                  setIsMenuOpen(false);
                }} 
                className={`text-[10px] uppercase tracking-[0.2em] font-medium hover:text-amber-400 transition-all relative group py-2 ${view === item.replace(' ', '').toLowerCase() ? 'text-amber-400' : 'text-white'}`}
              >
                {item}
                <span className={`absolute bottom-0 left-0 w-full h-px bg-amber-400 transform origin-left transition-transform duration-300 ${view === item.replace(' ', '').toLowerCase() ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </button>
            ))}
          </div>
          <button className="lg:hidden text-white p-2 z-50 hover:text-amber-400 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "100vh", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden fixed top-0 left-0 w-full bg-neutral-950/95 backdrop-blur-xl z-[49] border-t border-white/10 flex flex-col pt-24">
              <div className="flex flex-col items-center justify-center gap-8">
                {['Home', 'Destinations', 'Packages', 'Group Tours', 'Customize', 'Car Hire', 'About', 'Blog'].map((item) => (
                  <button key={item} onClick={() => { setView(item.replace(' ', '').toLowerCase()); setIsMenuOpen(false); }} className="text-3xl font-serif text-white hover:text-amber-400 transition-colors">{item}</button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence mode='wait'>
        {view === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* HERO PARALLAX */}
            <div className="relative h-screen w-full overflow-hidden">
              <motion.div style={{ y: yHero, scale: scaleHero }} className="absolute inset-0 z-0">
                <img src={IMAGES.Hero} alt="Hero" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
                <div className="absolute inset-0 bg-black/20" />
              </motion.div>
              <motion.div style={{ opacity: opacityHero }} className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
                <div className="border-l-2 border-amber-400 pl-6 md:pl-8 text-left max-w-4xl">
                  <motion.h1 
                    initial={{ opacity: 0, x: -50 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ duration: 1, delay: 0.5 }}
                    className="font-serif text-6xl md:text-8xl lg:text-9xl text-white mb-6 leading-[0.9] drop-shadow-2xl"
                  >
                    Curating <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">Eternity</span>
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ duration: 1, delay: 1 }}
                    className="font-sans text-gray-300 tracking-[0.2em] uppercase text-xs md:text-sm font-light max-w-lg leading-loose"
                  >
                    {BRAND.tagline}
                  </motion.p>
                </div>
                
                <motion.div 
                    initial={{ opacity: 0, y: 50 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="mt-16 flex flex-col md:flex-row gap-6"
                >
                    <button onClick={() => { setView('destinations'); window.scrollTo({ top: window.innerHeight, behavior: 'smooth' }); }} className="group relative px-10 py-4 overflow-hidden rounded-full bg-amber-400 text-black shadow-lg shadow-amber-400/20">
                        <div className="absolute inset-0 w-3 bg-white transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
                        <span className="relative text-xs font-bold uppercase tracking-widest flex items-center gap-2">Explore Collections <ArrowRight size={14}/></span>
                    </button>
                    <button onClick={() => setView('customize')} className="group px-10 py-4 rounded-full border border-white/20 text-white hover:bg-white/5 backdrop-blur-sm transition-all">
                        <span className="text-xs font-bold uppercase tracking-widest">Design Your Trip</span>
                    </button>
                </motion.div>
              </motion.div>
              
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-white/50 mx-auto mb-2"></div>
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
              </div>
            </div>
            
            {/* WHY US */}
            <section className="py-24 px-6 bg-neutral-950 relative z-10">
              <div className="container mx-auto">
                <SectionTitle subtitle="Why Choose Us" title="Affordable Luxury Redefined" centered={true} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <FeatureCard icon={Award} title="Curated for Value" desc="We blend premium experiences with smart pricing. Luxury doesn't have to be expensive. We negotiate the best rates." />
                  <FeatureCard icon={Users} title="Expert Support" desc="Our team is available to assist you. Real people, real solutions, just a call away for any on-trip assistance." />
                  <FeatureCard icon={Shield} title="Seamless Experience" desc="From car hire to hotel bookings, we handle the logistics so you enjoy the journey without any stress." />
                </div>
              </div>
            </section>

            {/* DESTINATIONS PREVIEW */}
            <div className="pt-10 pb-20 px-6 bg-neutral-950 relative z-10">
              <div className="container mx-auto">
                <SectionTitle subtitle="The World Awaits" title="Trending Destinations" centered={false} />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
                  {DESTINATIONS_LIST.slice(0, 7).map((dest, i) => {
                    const isLarge = i === 0 || i === 4; const isTall = i === 2;
                    return (
                      <motion.div key={dest} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.1 }} onClick={() => handleDestinationClick(dest)} className={`group relative overflow-hidden cursor-pointer rounded-2xl shadow-2xl border border-white/5 ${isLarge ? 'md:col-span-2 md:row-span-1' : ''} ${isTall ? 'md:row-span-2' : ''} ${!isLarge && !isTall ? 'md:col-span-1' : ''}`}>
                        <img src={destImages[dest] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"} alt={dest} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                            <h3 className="font-serif text-3xl md:text-4xl text-white leading-none mb-2 translate-y-2 group-hover:translate-y-0 transition-transform">{dest}</h3>
                            <div className="h-0.5 w-0 group-hover:w-16 bg-amber-400 transition-all duration-500"></div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* SUCCESS STORIES */}
            <div className="py-24 bg-neutral-900/30 px-6 border-t border-white/5 relative z-10">
              <div className="container mx-auto max-w-6xl">
                <SectionTitle subtitle="Success Stories" title="Happy Travelers" centered={true} />
                <div className="grid md:grid-cols-3 gap-8">
                  {SUCCESS_STORIES.map((story) => (
                    <div key={story.id} className="bg-neutral-950 p-8 rounded-2xl border border-white/5 hover:border-amber-400/20 transition-colors">
                      <div className="flex items-center gap-4 mb-6">
                         <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber-400/20"><img src={story.image} className="w-full h-full object-cover" alt="" /></div>
                         <div><h5 className="text-white font-serif text-lg">{story.name}</h5><span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest">{story.location}</span></div>
                      </div>
                      <p className="text-white/60 italic leading-relaxed text-sm">"{story.story}"</p>
                      <div className="flex mt-6 text-amber-400 gap-1"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'grouptours' && (
          <motion.div key="group" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-20 px-6 bg-neutral-950 min-h-screen">
             <div className="container mx-auto">
               <div className="text-center mb-16 relative">
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-block relative">
                   <div className="absolute -inset-10 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
                   <h2 className="font-serif text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-purple-400 to-amber-400 relative z-10">Flash Group Deals</h2>
                 </motion.div>
                 <p className="text-white/60 mt-4 max-w-2xl mx-auto">Join the most energetic travel community. Curated experiences at prices that break the market, not your bank.</p>
               </div>

               <div className="grid lg:grid-cols-4 gap-8">
                 {/* Inquiry Form */}
                 <div className="lg:col-span-1 order-2 lg:order-1">
                   <div className="sticky top-32 bg-neutral-900/80 border border-purple-500/20 p-6 rounded-2xl backdrop-blur-md shadow-2xl">
                     <h3 className="font-serif text-2xl text-white mb-2 flex items-center gap-2"><Flame className="text-purple-400 fill-purple-400" size={20} /> Quick Quote</h3>
                     <p className="text-xs text-white/50 mb-6">Get a custom group rate instantly.</p>
                     
                     {groupStatus === 'success' ? (
                       <div className="text-center py-8">
                         <Check className="mx-auto text-green-400 mb-4" size={48} />
                         <p className="text-white">Received! We'll call you shortly.</p>
                       </div>
                     ) : (
                       <form onSubmit={handleGroupInquirySubmit} className="space-y-4">
                         <input type="text" placeholder="Your Name" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-purple-400 outline-none" onChange={(e) => setGroupInquiry({...groupInquiry, name: e.target.value})} value={groupInquiry.name} />
                         <input type="tel" placeholder="Phone Number" required className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-purple-400 outline-none" onChange={(e) => setGroupInquiry({...groupInquiry, phone: e.target.value})} value={groupInquiry.phone} />
                         <select className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-purple-400 outline-none" onChange={(e) => setGroupInquiry({...groupInquiry, destination: e.target.value})} value={groupInquiry.destination}>
                           {GROUP_PACKAGES.map(p => <option key={p.id} value={p.destination}>{p.destination}</option>)}
                         </select>
                         <input type="number" placeholder="Group Size" min="1" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-purple-400 outline-none" onChange={(e) => setGroupInquiry({...groupInquiry, groupSize: e.target.value})} value={groupInquiry.groupSize} />
                         <button type="submit" disabled={groupStatus === 'submitting'} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center gap-2">{groupStatus === 'submitting' ? <Loader2 className="animate-spin" /> : 'Get Best Price'}</button>
                       </form>
                     )}
                   </div>
                 </div>

                 {/* Packages Grid */}
                 <div className="lg:col-span-3 order-1 lg:order-2 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {GROUP_PACKAGES.map((pkg) => {
                     const pricing = dynamicPrices[pkg.id] || { current: pkg.price, original: pkg.originalPrice, factors: [], trend: 'stable' };
                     return (
                     <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-neutral-900 rounded-xl overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all group shadow-lg">
                       <div className="relative h-48 overflow-hidden">
                         <img src={packageImages[pkg.id] || destImages[pkg.destination] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" alt={pkg.title} />
                         
                         {/* Dynamic Savings Tag */}
                         {pricing.current < pkg.originalPrice && (
                            <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase">
                                Save {Math.round(((pkg.originalPrice - pricing.current) / pkg.originalPrice) * 100)}%
                            </div>
                         )}
                         
                         {pkg.id.includes('11') || pkg.id.includes('12') ? <div className="absolute top-2 left-2 bg-amber-400 text-black text-[10px] font-bold px-2 py-1 rounded-sm uppercase flex items-center gap-1"><Ticket size={10} /> Casino Special</div> : null}
                         
                         {/* Factor Badge */}
                         {pricing.factors.length > 0 && (
                             <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap">
                                 {pricing.factors.map(f => (
                                     <span key={f} className="bg-black/70 backdrop-blur-md text-white border border-purple-500/30 text-[9px] font-bold px-2 py-1 rounded-sm uppercase flex items-center gap-1">
                                         <Activity size={8} className="text-purple-400"/> {f}
                                     </span>
                                 ))}
                             </div>
                         )}
                       </div>
                       <div className="p-5">
                         <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-serif text-white leading-tight">{pkg.title}</h3>
                         </div>
                         <div className="flex gap-2 text-[10px] text-white/50 mb-4 items-center">
                            <Clock size={10} /> {pkg.duration} • <Calendar size={10} /> {pkg.nextDate}
                         </div>
                         <ul className="text-xs text-white/70 space-y-1 mb-4 border-t border-white/10 pt-3">
                           {pkg.inclusions.slice(0, 3).map((inc, i) => (
                             <li key={i} className="flex items-center gap-2"><Check size={10} className="text-green-400" /> {inc}</li>
                           ))}
                         </ul>
                         <div className="flex justify-between items-end">
                           <div>
                             <p className="text-xs text-white/40 line-through">₹{pkg.originalPrice}</p>
                             <div className="flex items-center gap-1">
                                 <p className="text-xl font-serif text-purple-400 font-bold animate-pulse">₹{pricing.current.toLocaleString()}</p>
                                 <span className="text-[10px] font-sans font-normal text-white/50">/pp</span>
                                 {pricing.trend === 'up' && <TrendingUp size={12} className="text-red-400" />}
                                 {pricing.trend === 'down' && <TrendingDown size={12} className="text-green-400" />}
                             </div>
                           </div>
                           <button onClick={() => { setGroupInquiry({...groupInquiry, destination: pkg.destination}); window.scrollTo({top: 300, behavior: 'smooth'}); }} className="bg-white/10 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">Book</button>
                         </div>
                       </div>
                     </motion.div>
                   )})}
                 </div>
               </div>
             </div>
          </motion.div>
        )}

        {view === 'packages' && (
          <motion.div key="pkg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-20 px-6 bg-neutral-950 min-h-screen">
            <div className="container mx-auto">
              <SectionTitle subtitle="Curated For You" title={activeDestination === 'All' ? "All Packages" : `Best of ${activeDestination}`} />
              
              {/* FILTER TAGS */}
              <div className="flex flex-col items-center mb-12 space-y-6">
                 <span className="text-white/40 text-[10px] uppercase tracking-[0.2em]">Filter by Interest</span>
                 <div className="flex flex-wrap justify-center gap-4 bg-neutral-900/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                   {availableTags.map(tag => (
                     <button key={tag} onClick={() => setActiveTag(tag)} className={`px-6 py-2 text-[10px] uppercase tracking-widest border transition-all rounded-full ${activeTag === tag ? 'bg-amber-400 border-amber-400 text-black font-bold shadow-lg shadow-amber-400/20 scale-105' : 'border-white/10 text-white/50 hover:border-white/40 hover:text-white hover:bg-white/5'}`}>
                       {tag}
                     </button>
                   ))}
                 </div>
              </div>

              {activeDestination !== 'All' && (
                <div className="flex justify-center mb-12">
                  <button onClick={() => setActiveDestination('All')} className="flex items-center gap-2 text-amber-400 hover:text-white transition-colors uppercase text-xs tracking-widest bg-white/5 px-4 py-2 rounded-full"><X size={16} /> Show All Packages</button>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedPackages.length > 0 ? displayedPackages.map((pkg) => {
                  const pricing = dynamicPrices[pkg.id] || { current: pkg.price, original: pkg.price, factors: [], trend: 'stable' };
                  return (
                  <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-neutral-900 group hover:-translate-y-2 transition-transform duration-500 border border-white/5 hover:border-amber-400/30 rounded-2xl overflow-hidden shadow-xl">
                    <div className="h-64 overflow-hidden relative">
                      <img src={packageImages[pkg.id] || destImages[pkg.destination] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 flex gap-2 flex-wrap">{pkg.tags.map(tag => <span key={tag} className="bg-black/60 backdrop-blur-sm text-amber-400 border border-amber-400/20 text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded-sm">{tag}</span>)}</div>
                      
                      {/* Pricing Factors Badge */}
                      {pricing.factors.length > 0 && (
                          <div className="absolute bottom-4 right-4 flex flex-col items-end gap-1">
                              {pricing.factors.map(f => (
                                  <span key={f} className="bg-amber-400 text-black text-[9px] font-bold px-2 py-1 uppercase rounded-sm flex items-center gap-1 shadow-lg">
                                      <TrendingUp size={10} /> {f}
                                  </span>
                              ))}
                          </div>
                      )}
                    </div>
                    <div className="p-6 relative">
                      <div className="flex justify-between items-start mb-4">
                        <div><span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest block mb-1">{pkg.destination}</span><h3 className="font-serif text-xl text-white line-clamp-1 group-hover:text-amber-400 transition-colors">{pkg.title}</h3></div>
                      </div>
                      <div className="flex items-center justify-between gap-2 mb-6 border-y border-white/5 py-4">
                        <div className="flex items-center gap-2 text-white/70"><Calendar size={14} className="text-amber-400" /><span className="text-xs">{pkg.duration}</span></div>
                        <div className="flex items-center gap-2 text-white/70"><Star size={14} className="text-amber-400" /><span className="text-xs">{pkg.rating}</span></div>
                        <div className="text-right">
                            <span className="font-serif text-xl text-amber-400 flex items-center gap-1">
                                ₹{pricing.current.toLocaleString()} 
                                {pricing.trend === 'up' && <TrendingUp size={14} className="text-red-500" />}
                            </span>
                            {pricing.current !== pkg.price && <span className="text-xs text-white/30 line-through">₹{pkg.price.toLocaleString()}</span>}
                        </div>
                      </div>
                      <button onClick={() => setSelectedPkg(pkg)} className="w-full py-3 border border-white/10 text-white hover:bg-amber-400 hover:text-black hover:border-amber-400 transition-all duration-300 uppercase tracking-widest text-[10px] font-bold flex items-center justify-center gap-2 rounded-sm group/btn">View Details <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" /></button>
                    </div>
                  </motion.div>
                )}) : (
                  <div className="col-span-full text-center py-20 text-white/50"><p>No packages found matching your criteria.</p></div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* ... Rest of existing views (about, customize, carhire, destinations, blog, footer) ... */}
        {view === 'customize' && (
          <motion.div key="cust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-20 px-6 min-h-screen bg-neutral-950">
            <div className="container mx-auto">
              <SectionTitle subtitle="Be The Architect" title="Design Your Holiday" />
              <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                  <div className="bg-neutral-900 p-8 md:p-12 relative overflow-hidden rounded-2xl border border-white/5">
                    <span className="absolute top-0 right-0 text-[8rem] font-serif text-white/5 leading-none -mt-4 -mr-4 select-none">1</span>
                    <h3 className="font-serif text-3xl text-white mb-8 relative z-10">Select Destinations</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                      {DESTINATIONS_LIST.map(dest => {
                        const isSelected = customTrip.find(i => i.dest === dest);
                        return (
                          <div key={dest} onClick={() => isSelected ? setCustomTrip(customTrip.filter(i => i.dest !== dest)) : addToCustomTrip(dest)} className={`h-32 relative cursor-pointer group transition-all duration-300 rounded-lg overflow-hidden ${isSelected ? 'ring-2 ring-amber-400 scale-95' : 'opacity-60 hover:opacity-100'}`}>
                            <img src={destImages[dest] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"} className="w-full h-full object-cover" alt={dest} />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><span className="text-white font-serif text-lg">{dest}</span></div>
                            {isSelected && <div className="absolute top-2 right-2 bg-amber-400 text-black rounded-full p-1"><Check size={12} /></div>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <AnimatePresence>
                    {customTrip.length > 0 && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="bg-neutral-900 p-8 md:p-12 relative overflow-hidden rounded-2xl border border-white/5">
                        <span className="absolute top-0 right-0 text-[8rem] font-serif text-white/5 leading-none -mt-4 -mr-4 select-none">2</span>
                        <h3 className="font-serif text-3xl text-white mb-8 relative z-10">Trip Details</h3>
                        <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-white/10 relative z-10">
                          <div><label className="text-white/50 text-xs uppercase tracking-widest block mb-3">Adults</label><div className="flex items-center gap-4 bg-neutral-950 px-4 py-3 rounded-full border border-white/10 w-fit"><button onClick={() => updateParty('adults', -1)} className="text-white/50 hover:text-white"><Minus size={16} /></button><span className="text-amber-400 font-mono w-8 text-center">{travelParty.adults}</span><button onClick={() => updateParty('adults', 1)} className="text-white/50 hover:text-white"><Plus size={16} /></button></div></div>
                          <div><label className="text-white/50 text-xs uppercase tracking-widest block mb-3">Children</label><div className="flex items-center gap-4 bg-neutral-950 px-4 py-3 rounded-full border border-white/10 w-fit"><button onClick={() => updateParty('children', -1)} className="text-white/50 hover:text-white"><Minus size={16} /></button><span className="text-amber-400 font-mono w-8 text-center">{travelParty.children}</span><button onClick={() => updateParty('children', 1)} className="text-white/50 hover:text-white"><Plus size={16} /></button></div></div>
                        </div>
                        <div className="space-y-6 relative z-10">
                          <h4 className="text-white font-serif text-xl mb-4">Stay Duration</h4>
                          {customTrip.map((item) => (
                            <div key={item.dest} className="flex items-center justify-between border-b border-white/5 pb-6 last:border-0">
                              <div className="flex items-center gap-6"><span className="text-amber-400 font-serif text-2xl">0</span><div><h4 className="text-white text-xl font-serif">{item.dest}</h4><p className="text-white/50 text-xs uppercase tracking-widest mt-1">Nights Required</p></div></div>
                              <div className="flex items-center gap-4 bg-neutral-950 px-4 py-2 rounded-full border border-white/10"><button onClick={() => updateNights(item.dest, -1)} className="text-white/50 hover:text-white"><Minus size={16} /></button><span className="text-amber-400 font-mono w-8 text-center">{item.nights}</span><button onClick={() => updateNights(item.dest, 1)} className="text-white/50 hover:text-white"><Plus size={16} /></button></div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="lg:col-span-1">
                  <div className="sticky top-32 bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-xl">
                    <h3 className="font-serif text-2xl text-white mb-6">Concierge Request</h3>
                    {requestStatus !== 'success' ? (
                      <form onSubmit={handleSubmitRequest} className="space-y-6">
                        <div>
                          <label className="text-white/50 text-xs uppercase tracking-widest block mb-3">Travel Style</label>
                          <div className="grid grid-cols-3 gap-2">{['Budget', 'Mid', 'Luxury'].map(type => (<button key={type} type="button" onClick={() => setTripType(type.toLowerCase())} className={`py-3 text-[10px] font-bold uppercase tracking-wider border transition-all rounded-sm ${tripType === type.toLowerCase() ? 'bg-amber-400 border-amber-400 text-black' : 'border-white/20 text-white/50 hover:border-white'}`}>{type}</button>))}</div>
                        </div>
                        <div className="bg-neutral-950/50 p-4 border border-white/5 rounded-sm">
                          <div className="flex justify-between text-white mb-1"><span className="text-sm text-white/60">Travelers</span><span className="text-sm">{travelParty.adults} Adults, {travelParty.children} Kids</span></div>
                          <div className="flex justify-between text-white"><span className="text-sm text-white/60">Total Nights</span><span className="text-sm">{customTrip.reduce((a, b) => a + b.nights, 0)} Nights</span></div>
                        </div>
                        <div className="space-y-4">
                          <div><input type="text" name="name" placeholder="Full Name" value={customerDetails.name} onChange={handleFormChange} className={`w-full bg-neutral-950 border ${formErrors.name ? 'border-red-500' : 'border-white/10'} text-white p-4 text-sm focus:border-amber-400 outline-none transition-colors rounded-sm`} /></div>
                          <div className="grid grid-cols-2 gap-4">
                            <div><input type="tel" name="phone" placeholder="Phone" value={customerDetails.phone} onChange={handleFormChange} className={`w-full bg-neutral-950 border ${formErrors.phone ? 'border-red-500' : 'border-white/10'} text-white p-4 text-sm focus:border-amber-400 outline-none rounded-sm`} /></div>
                            <div><input type="email" name="email" placeholder="Email *" value={customerDetails.email} onChange={handleFormChange} className={`w-full bg-neutral-950 border ${formErrors.email ? 'border-red-500' : 'border-white/10'} text-white p-4 text-sm focus:border-amber-400 outline-none rounded-sm`} /></div>
                          </div>
                          <textarea name="comment" rows={3} placeholder="Special requests..." value={customerDetails.comment} onChange={handleFormChange} className="w-full bg-neutral-950 border border-white/10 text-white p-4 text-sm focus:border-amber-400 outline-none resize-none rounded-sm"></textarea>
                        </div>
                        <button type="submit" disabled={customTrip.length === 0 || requestStatus === 'submitting'} className="w-full bg-amber-400 text-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 rounded-sm shadow-lg">{requestStatus === 'submitting' ? 'Processing...' : 'Submit Request'} <Send size={16} /></button>
                      </form>
                    ) : (
                      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-neutral-950 p-8 text-center border border-amber-400/30 rounded-lg">
                        <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-400"><Check size={32} /></div>
                        <h4 className="font-serif text-2xl text-white mb-2">Request Sent!</h4>
                        <p className="text-white/60 text-sm">We've emailed your details to {BRAND.email}. An expert will call you shortly.</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ... Rest of components ... */}
      </AnimatePresence>
      <footer className="bg-black py-20 px-6 border-t border-white/5">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-white">{BRAND.name}.</h3>
              <p className="text-white/50 text-sm leading-relaxed">Luxury experiences at prices you'll love. The smart way to travel.</p>
              <div className="flex gap-4"><Instagram size={20} className="text-white/50 hover:text-amber-400 cursor-pointer" /><Facebook size={20} className="text-white/50 hover:text-amber-400 cursor-pointer" /><Twitter size={20} className="text-white/50 hover:text-amber-400 cursor-pointer" /></div>
            </div>
            <div><h4 className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">Explore</h4><ul className="space-y-4 text-sm text-white/60">{DESTINATIONS_LIST.slice(0,5).map(d => <li key={d} className="hover:text-white cursor-pointer" onClick={() => handleDestinationClick(d)}>{d}</li>)}</ul></div>
            <div><h4 className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">Company</h4><ul className="space-y-4 text-sm text-white/60"><li className="hover:text-white cursor-pointer" onClick={() => setView('about')}>About Us</li><li className="hover:text-white cursor-pointer">Careers</li><li className="hover:text-white cursor-pointer">Press</li></ul></div>
            <div><h4 className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">Contact Us</h4><ul className="space-y-4 text-sm text-white/60"><li className="flex items-center gap-3"><Phone size={16} className="text-amber-400" /> {BRAND.phone}</li><li className="flex items-center gap-3"><Mail size={16} className="text-amber-400" /> {BRAND.email}</li><li className="flex items-center gap-3"><MapPin size={16} className="text-amber-400" /> Mumbai • Delhi • Dubai • Ahmedabad</li></ul></div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 uppercase tracking-widest"><p>&copy; 2025 {BRAND.name}. All rights reserved.</p></div>
        </div>
      </footer>

      {/* Package Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedPkg(null)} />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="relative w-full max-w-4xl bg-neutral-900 max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-white/10">
              <div className="sticky top-0 z-10 flex justify-between items-center p-6 bg-neutral-900/95 backdrop-blur-md border-b border-white/5">
                <h3 className="font-serif text-2xl text-white">{selectedPkg.title}</h3>
                <button onClick={() => setSelectedPkg(null)} className="p-2 hover:bg-white/10 rounded-full text-white"><X /></button>
              </div>
              <div className="p-0">
                <img src={packageImages[selectedPkg.id] || destImages[selectedPkg.destination] || IMAGES.Goa} className="w-full h-64 md:h-80 object-cover" alt="" />
                <div className="p-8">
                  <div className="flex flex-wrap gap-4 mb-8">{selectedPkg.tags.map(t => <span key={t} className="px-3 py-1 border border-amber-400 text-amber-400 text-xs uppercase tracking-wider rounded-full">{t}</span>)}</div>
                  <div className="space-y-8 border-l border-white/10 ml-4 pl-8 relative">
                    {selectedPkg.itinerary.map((day, idx) => (<div key={idx} className="relative"><span className="absolute -left-[41px] top-0 w-6 h-6 bg-amber-400 text-black rounded-full flex items-center justify-center text-xs font-bold font-mono">{day.day}</span><h4 className="text-white text-lg font-serif mb-2">{day.title}</h4><p className="text-white/60 text-sm leading-relaxed">{day.desc}</p></div>))}
                  </div>
                </div>
              </div>
              <div className="sticky bottom-0 p-6 bg-neutral-950 border-t border-white/5 flex justify-between items-center">
                <div><span className="text-white/50 text-xs uppercase tracking-wider">Best Price</span><div className="text-amber-400 font-serif text-2xl">₹{dynamicPrices[selectedPkg.id]?.current.toLocaleString() || selectedPkg.price.toLocaleString()}</div></div>
                <button onClick={() => { setSelectedPkg(null); setView('customize'); }} className="bg-white text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-amber-400 transition-colors rounded-sm">Book This</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blog Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4">
            <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setSelectedBlog(null)} />
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="relative w-full max-w-3xl bg-neutral-900 h-full md:h-[90vh] overflow-y-auto md:rounded-xl shadow-2xl border border-white/10 flex flex-col">
               <div className="relative h-72 md:h-96 shrink-0">
                  <img src={selectedBlog.image} className="w-full h-full object-cover" alt={selectedBlog.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
                  <button onClick={() => setSelectedBlog(null)} className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-colors backdrop-blur-sm"><X size={20} /></button>
               </div>
               <div className="p-8 md:p-12 flex-1">
                 <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight mb-8">{selectedBlog.title}</h2>
                 <div className="prose prose-invert prose-lg max-w-none">
                    <p className="font-serif text-xl leading-relaxed text-white/90 mb-8">{selectedBlog.content}</p>
                 </div>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
