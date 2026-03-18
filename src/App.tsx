import React from 'react';
import { 
  Leaf,
  Info,
  MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';

// --- Types & Interfaces ---
interface Product {
  id: number;
  name: string;
  tagline: string;
  benefits: string;
  price: number;
  color: string;
  textColor: string;
  emoji: string;
  ingredients: string[];
}

interface LogoProps {
  className?: string;
}

// --- Configuration ---
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Green Harvest',
    tagline: 'Liver Support | Alkalizing',
    benefits: 'Rich in chlorophyll to detoxify the liver and balance body pH levels.',
    price: 180,
    color: 'bg-[#f0f9f1]',
    textColor: 'text-green-900',
    emoji: '🥒',
    ingredients: ['Bottle Gourd', 'Cucumber', 'Red Apple']
  },
  {
    id: 2,
    name: 'Citrus Reset',
    tagline: 'Immunity | Vitamin C',
    benefits: 'High Vitamin C content to strengthen the immune system and brighten skin.',
    price: 160,
    color: 'bg-[#fff7ed]',
    textColor: 'text-orange-900',
    emoji: '🍊',
    ingredients: ['Orange', 'Carrot', 'Ginger']
  },
  {
    id: 3,
    name: 'Beet Vitality',
    tagline: 'Energy | Blood Flow',
    benefits: 'Natural nitrates help improve blood circulation and athletic stamina.',
    price: 210,
    color: 'bg-[#fff1f2]',
    textColor: 'text-rose-900',
    emoji: '🍎',
    ingredients: ['Beetroot', 'Lemon', 'Apple']
  },
  {
    id: 4,
    name: 'Pink Dragon',
    tagline: 'Glow | Anti-Oxidant',
    benefits: 'Packed with magnesium and antioxidants for healthy heart and glowing skin.',
    price: 240,
    color: 'bg-[#fdf2f8]',
    textColor: 'text-pink-900',
    emoji: '🌸',
    ingredients: ['Dragon Fruit', 'Apple', 'Mint']
  },
  {
    id: 6,
    name: 'Ginger Shot',
    tagline: 'Metabolism | Digestion',
    benefits: 'Anti-inflammatory properties that kickstart metabolism and settle the stomach.',
    price: 70,
    color: 'bg-[#fefce8]',
    textColor: 'text-yellow-900',
    emoji: '🫚',
    ingredients: ['Ginger', 'Lemon', 'Honey']
  },
  {
    id: 7,
    name: 'Watermelon Zest',
    tagline: 'Cooling | Rehydrating',
    benefits: 'Lycopene-rich hydration that helps muscle recovery after workouts.',
    price: 130,
    color: 'bg-[#fff1f1]',
    textColor: 'text-red-900',
    emoji: '🍉',
    ingredients: ['Watermelon', 'Lime', 'Black Salt']
  },
  {
    id: 8,
    name: 'Mango Magic',
    tagline: 'Seasonal | Rich',
    benefits: 'Natural enzymes for gut health and high Vitamin A for eye health.',
    price: 190,
    color: 'bg-[#fffbeb]',
    textColor: 'text-amber-900',
    emoji: '🥭',
    ingredients: ['Alphonso Mango', 'Orange', 'Mint']
  },
  {
    id: 9,
    name: 'Golden Root',
    tagline: 'Anti-inflammatory | Warm',
    benefits: 'Curcumin from turmeric provides powerful anti-inflammatory and brain-boosting benefits.',
    price: 160,
    color: 'bg-[#fff9db]',
    textColor: 'text-orange-900',
    emoji: '🏺',
    ingredients: ['Fresh Turmeric', 'Carrot', 'Black Pepper']
  },
  {
    id: 10,
    name: 'Berry Fusion',
    tagline: 'Antioxidant | Heart Health',
    price: 260,
    benefits: 'Anthocyanins in berries help protect the heart and improve cognitive function.',
    color: 'bg-[#f5f3ff]',
    textColor: 'text-indigo-900',
    emoji: '🍓',
    ingredients: ['Mixed Berries', 'Red Apple', 'Lemon']
  },
  {
    id: 11,
    name: 'Paradise Punch',
    tagline: 'Tropical | Digestion',
    benefits: 'Contains bromelain from pineapple to aid digestion and reduce bloating.',
    price: 150,
    color: 'bg-[#ecfdf5]',
    textColor: 'text-emerald-900',
    emoji: '🍍',
    ingredients: ['Pineapple', 'Cucumber', 'Mint']
  }
];

// --- Updated Logo Component ---
const Logo: React.FC<LogoProps> = ({ className = "" }) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <div className="relative">
      <svg viewBox="0 0 100 100" className="w-10 h-10 drop-shadow-md">
        {/* Juice Drop Base */}
        <path 
          d="M50 95C30 95 15 78 15 55C15 32 50 5 50 5C50 5 85 32 85 55C85 78 70 95 50 95Z" 
          fill="#1a3a32" 
        />
        {/* Highlight/Reflect */}
        <path 
          d="M40 50C40 40 45 35 45 35" 
          stroke="white" 
          strokeWidth="3" 
          strokeLinecap="round" 
          className="opacity-20"
        />
        {/* Integrated Leaf */}
        <path 
          d="M50 15C65 15 75 25 75 40C75 55 60 70 50 70C40 70 25 55 25 40C25 25 35 15 50 15Z" 
          fill="#4ade80" 
          className="animate-pulse"
        />
        <path 
          d="M50 15V70M50 30L35 45M50 40L65 55" 
          stroke="#1a3a32" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
      </svg>
    </div>
    <div className="flex flex-col -space-y-1">
      <span className="text-2xl font-black text-[#1a3a32] tracking-tighter uppercase leading-none">
        SIP
      </span>
      <span className="text-[11px] font-serif italic text-green-600 font-bold tracking-widest pl-0.5">
        chesey
      </span>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#1a1a1a] font-sans selection:bg-green-100">
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 px-6 h-20 flex justify-between items-center">
        <Logo />
      </nav>

      <section className="pt-40 pb-20 px-6 text-center max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-800 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-green-100">
            <span className="w-2 h-2 bg-green-500 rounded-full" /> Fresh • Raw • Cold Pressed
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
            Clean energy <br /><span className="text-green-800 italic font-serif lowercase">bottled.</span>
          </h1>
          <p className="text-gray-500 text-lg mb-12 max-w-md mx-auto leading-relaxed">
            Premium artisanal juices designed to revitalize your body and fuel your daily routine.
          </p>
          <a href="#menu" className="bg-[#1a3a32] text-white px-10 py-5 rounded-full font-bold shadow-xl hover:bg-green-900 transition-all active:scale-95 inline-block">View Menu</a>
        </motion.div>
      </section>

      <section id="menu" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto pb-32">
        {PRODUCTS.map((p) => (
          <div key={p.id} className={`${p.color} rounded-[3rem] p-10 flex flex-col items-center group relative overflow-hidden border border-white`}>
            {/* Info Icon and Tooltip */}
            <div className="absolute top-6 right-8 group/info">
              <Info className="w-5 h-5 text-black/20 group-hover/info:text-green-700 transition-colors cursor-help" />
              <div className="absolute top-full right-0 mt-2 w-48 p-3 bg-white rounded-2xl shadow-xl border border-gray-100 opacity-0 group-hover/info:opacity-100 transition-opacity pointer-events-none z-10">
                <p className="text-[10px] font-bold text-green-800 uppercase tracking-widest mb-1">Health Benefits</p>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  {p.benefits}
                </p>
              </div>
            </div>

            <div className="text-8xl mb-6 group-hover:scale-110 transition-transform duration-500">{p.emoji}</div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{p.name}</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6 text-center">{p.tagline}</p>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {p.ingredients.map(ing => <span key={ing} className="bg-white/60 px-3 py-1 rounded-full text-[10px] font-bold">{ing}</span>)}
            </div>
            <div className="mt-auto w-full flex items-center justify-center bg-white p-4 rounded-[2rem] shadow-sm">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-800">100% Natural</span>
            </div>
          </div>
        ))}
      </section>

      <footer className="py-20 px-6 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12 text-center md:text-left">
          <div className="space-y-4">
            <Logo className="inline-flex grayscale opacity-80" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
              Handcrafted Cold Pressed Juices
            </p>
          </div>
          
          <div className="space-y-4 max-w-sm">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-900 flex items-center justify-center md:justify-start gap-2">
              <MapPin className="w-3 h-3" /> Our Location
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              <span className="text-gray-900 font-black block text-sm mb-1 tracking-wide">Prajay Megapolis</span>
              <span className="text-green-800 font-bold block mb-1">Clubhouse Ground Floor</span>
              Fortune Fields, 13th Phase Rd, Kukatpally Housing Board Colony, K P H B Phase 9, Kukatpally, Hyderabad, Telangana 500085
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-900">Contact</h4>
            <p className="text-xs font-bold text-gray-600 tracking-wider">8328115683</p>
            <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 pt-4">
              © 2026 Sip Chesey • All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;