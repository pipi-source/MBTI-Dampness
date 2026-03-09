/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  MoreHorizontal, 
  ArrowRight, 
  Droplets, 
  Leaf, 
  Sun, 
  Mountain, 
  Home, 
  ClipboardList, 
  User, 
  History, 
  ShoppingBag, 
  Share2, 
  Sparkles,
  ChevronRight,
  Anchor,
  Heart,
  Eye,
  Wrench,
  Palette,
  FlaskConical,
  Zap,
  CloudRain,
  Lightbulb,
  Users,
  Star,
  Crown,
  MessageSquare,
} from 'lucide-react';

// --- Types ---

type Screen = 'home' | 'quiz' | 'result';

interface Question {
  id: number;
  phase: string;
  text: string;
  illustration: string;
  options: {
    id: string;
    text: string;
    subtext: string;
    mbti: string;
    tScore: number;
  }[];
}

// --- Mock Data ---

const QUESTIONS: Question[] = [
  {
    id: 1,
    phase: 'PHASE 01',
    text: '週末早晨醒來，你的第一個念頭是？',
    illustration: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=800&auto=format&fit=crop',
    options: [
      { id: 'A', text: '彈射起步', subtext: '立刻規劃今日特種兵行程', mbti: 'J', tScore: 1 },
      { id: 'B', text: '與床合體', subtext: '身體像塊吸飽水的海綿', mbti: 'P', tScore: 3 },
      { id: 'C', text: '油光滿面', subtext: '感覺臉上可以煎蛋了', mbti: 'S', tScore: 2 },
      { id: 'D', text: '靈魂出竅', subtext: '思考我是誰？我在哪？', mbti: 'N', tScore: 2 },
    ]
  },
  {
    id: 2,
    phase: 'PHASE 02',
    text: '朋友形容你走路的速度通常是？',
    illustration: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop',
    options: [
      { id: 'A', text: '自帶BGM的風', subtext: '走路帶風，趕著去拯救世界', mbti: 'E', tScore: 1 },
      { id: 'B', text: '慢動作重播', subtext: '走兩步就想找地方坐下喘氣', mbti: 'I', tScore: 3 },
      { id: 'C', text: '千斤頂附身', subtext: '腳步沉重，每一步都在蓋章', mbti: 'S', tScore: 4 },
      { id: 'D', text: '飄忽的幽靈', subtext: '忽快忽慢，讓人捉摸不透', mbti: 'N', tScore: 2 },
    ]
  },
  {
    id: 3,
    phase: 'PHASE 03',
    text: '面對壓力時，你的身體最常出現哪種反應？',
    illustration: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop',
    options: [
      { id: 'A', text: '肚子在打鼓', subtext: '脹氣到懷疑人生', mbti: 'Si', tScore: 3 },
      { id: 'B', text: '火山爆發', subtext: '爆痘出油，臉部警報響起', mbti: 'Se', tScore: 4 },
      { id: 'C', text: '發酵的麵團', subtext: '水腫到感覺自己大了一號', mbti: 'Fi', tScore: 5 },
      { id: 'D', text: '生鏽的機器人', subtext: '肩頸僵硬，轉頭都有卡嗒聲', mbti: 'Te', tScore: 2 },
    ]
  },
  {
    id: 4,
    phase: 'PHASE 04',
    text: '你選擇飲料的原則是？',
    illustration: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=800&auto=format&fit=crop',
    options: [
      { id: 'A', text: '冰塊才是本體', subtext: '無冰不歡，靈魂需要降溫', mbti: 'S', tScore: 4 },
      { id: 'B', text: '隨機盲盒', subtext: '看心情，今天想被什麼驚艷', mbti: 'N', tScore: 2 },
      { id: 'C', text: '保溫杯戰士', subtext: '養生第一，熱飲才是王道', mbti: 'J', tScore: 1 },
      { id: 'D', text: '複製貼上', subtext: '懶得思考，跟著大家點準沒錯', mbti: 'P', tScore: 3 },
    ]
  },
  {
    id: 5,
    phase: 'PHASE 05',
    text: '你運動的主要動力是？',
    illustration: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
    options: [
      { id: 'A', text: '為了下一頓火鍋', subtext: '吃得理直氣壯，動得心安理得', mbti: 'SP', tScore: 4 },
      { id: 'B', text: '數據狂魔', subtext: '精確到每一卡的嚴格訓練', mbti: 'J', tScore: 1 },
      { id: 'C', text: '氣氛組組長', subtext: '朋友在我就在，一人絕對不動', mbti: 'FJ', tScore: 3 },
      { id: 'D', text: '三分鐘熱度', subtext: '想到就動，累了就地躺平', mbti: 'FP', tScore: 5 },
    ]
  },
  {
    id: 6,
    phase: 'PHASE 06',
    text: '雨天對你的心情影響是？',
    illustration: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=800&auto=format&fit=crop',
    options: [
      { id: 'A', text: '原地爆炸', subtext: '濕答答的，做什麼都想發火', mbti: 'T', tScore: 2 },
      { id: 'B', text: '憂鬱文青', subtext: '聽著雨聲，思考人生的B面', mbti: 'F', tScore: 3 },
      { id: 'C', text: '吸水海綿', subtext: '感覺身體重了十斤，只想冬眠', mbti: 'S', tScore: 4 },
      { id: 'D', text: '腦洞大開', subtext: '雨天是靈感噴發的最佳時機', mbti: 'N', tScore: 2 },
    ]
  },
];

const PERSONALITY_GROUPS = [
  {
    name: '智謀大師',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    types: [
      { id: 'INTJ', label: '冰封之湖', icon: <Mountain className="w-3.5 h-3.5" /> },
      { id: 'INTP', label: '雲霧思想家', icon: <FlaskConical className="w-3.5 h-3.5" /> },
      { id: 'ENTJ', label: '雄偉瀑布', icon: <Crown className="w-3.5 h-3.5" /> },
      { id: 'ENTP', label: '旋轉漩渦', icon: <Lightbulb className="w-3.5 h-3.5" /> },
    ]
  },
  {
    name: '療癒詩人',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    types: [
      { id: 'INFJ', label: '深邃之井', icon: <Eye className="w-3.5 h-3.5" /> },
      { id: 'INFP', label: '濕氣詩人', icon: <Droplets className="w-3.5 h-3.5" /> },
      { id: 'ENFJ', label: '指引燈塔', icon: <Star className="w-3.5 h-3.5" /> },
      { id: 'ENFP', label: '熱帶雨露', icon: <CloudRain className="w-3.5 h-3.5" /> },
    ]
  },
  {
    name: '秩序衛士',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    types: [
      { id: 'ISTJ', label: '穩固之錨', icon: <Anchor className="w-3.5 h-3.5" /> },
      { id: 'ISFJ', label: '溫柔之霧', icon: <Heart className="w-3.5 h-3.5" /> },
      { id: 'ESTJ', label: '堅固水壩', icon: <Leaf className="w-3.5 h-3.5" /> },
      { id: 'ESFJ', label: '溫暖洋流', icon: <Users className="w-3.5 h-3.5" /> },
    ]
  },
  {
    name: '自由靈魂',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    types: [
      { id: 'ISTP', label: '流動工匠', icon: <Wrench className="w-3.5 h-3.5" /> },
      { id: 'ISFP', label: '漣漪藝術家', icon: <Palette className="w-3.5 h-3.5" /> },
      { id: 'ESTP', label: '湍急之溪', icon: <Zap className="w-3.5 h-3.5" /> },
      { id: 'ESFP', label: '閃耀噴泉', icon: <Sun className="w-3.5 h-3.5" /> },
    ]
  }
];

// --- Components ---

const BottomNav = ({ activeTab, onTabChange }: { activeTab: string; onTabChange?: (tab: string) => void }) => (
  <nav className="fixed bottom-0 w-full glass-card border-t border-white/40 px-8 pb-10 pt-4 flex items-center justify-between z-50">
    <button 
      onClick={() => onTabChange?.('home')}
      className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${activeTab === 'home' ? 'text-primary' : 'text-slate-400'}`}
    >
      <Home className="w-6 h-6" />
      <span className="text-[9px] font-black uppercase tracking-widest">首頁</span>
    </button>
    <button className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${activeTab === 'quizzes' ? 'text-primary' : 'text-slate-400'}`}>
      <ClipboardList className="w-6 h-6" />
      <span className="text-[9px] font-black uppercase tracking-widest">測驗</span>
    </button>
    <button className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${activeTab === 'history' ? 'text-primary' : 'text-slate-400'}`}>
      <History className="w-6 h-6" />
      <span className="text-[9px] font-black uppercase tracking-widest">紀錄</span>
    </button>
    <button className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${activeTab === 'profile' ? 'text-primary' : 'text-slate-400'}`}>
      <User className="w-6 h-6" />
      <span className="text-[9px] font-black uppercase tracking-widest">個人</span>
    </button>
  </nav>
);

const PERSONALITY_DETAILS: Record<string, { title: string; quote: string; compatibleWith: string[]; element: string; color: string }> = {
  ISTJ: { title: '穩固之錨', quote: '我的世界不允許一滴多餘的水分，包括你的眼淚。', compatibleWith: ['ESFP', 'ESTP'], element: '岩石', color: 'text-slate-500' },
  ISFJ: { title: '溫柔之霧', quote: '溫柔是我的保護色，水腫是我的功德簿。', compatibleWith: ['ESFP', 'ESTP'], element: '晨霧', color: 'text-blue-400' },
  INFJ: { title: '深邃之井', quote: '我能預知未來的雨，也能看透你體內的積水。', compatibleWith: ['ENTP', 'ENFP'], element: '深泉', color: 'text-indigo-500' },
  INTJ: { title: '冰封之湖', quote: '我的邏輯無懈可擊，唯獨對濕氣束手無策。', compatibleWith: ['ENTP', 'ENFP'], element: '冰川', color: 'text-sky-600' },
  ISTP: { title: '流動工匠', quote: '別跟我談感情，除非你能幫我把除濕機修好。', compatibleWith: ['ESFJ', 'ESTJ'], element: '水銀', color: 'text-zinc-500' },
  ISFP: { title: '漣漪藝術家', quote: '我不是在流汗，我是在分泌藝術的靈感。', compatibleWith: ['ESFJ', 'ESTJ'], element: '雨滴', color: 'text-teal-400' },
  INFP: { title: '濕氣詩人', quote: '我是一朵憂鬱的雲，隨時準備為世界下一場雨。', compatibleWith: ['ENTJ', 'ENFJ'], element: '露珠', color: 'text-rose-400' },
  INTP: { title: '雲霧思想家', quote: '如果濕氣能發電，我現在就是全宇宙最強的發電機。', compatibleWith: ['ENTJ', 'ENFJ'], element: '雲海', color: 'text-violet-400' },
  ESTP: { title: '湍急之溪', quote: '濕氣追不上我的速度，但我追得上每一場熱鬧。', compatibleWith: ['ISFJ', 'ISTJ'], element: '激流', color: 'text-orange-500' },
  ESFP: { title: '閃耀噴泉', quote: '就算全身濕透，我也要跳出最華麗的舞步！', compatibleWith: ['ISFJ', 'ISTJ'], element: '噴泉', color: 'text-yellow-400' },
  ENFP: { title: '熱帶雨露', quote: '我的快樂是太陽，能曬乾這世上所有的陰霾。', compatibleWith: ['INTJ', 'INFJ'], element: '雨林', color: 'text-emerald-400' },
  ENTP: { title: '旋轉漩渦', quote: '既然濕氣躲不掉，不如我們一起進化成美人魚？', compatibleWith: ['INTJ', 'INFJ'], element: '漩渦', color: 'text-cyan-400' },
  ESTJ: { title: '堅固水壩', quote: '我的字典裡沒有「拖延」，只有「立刻排水」。', compatibleWith: ['ISFP', 'ISTP'], element: '大壩', color: 'text-blue-600' },
  ESFJ: { title: '溫暖洋流', quote: '你的濕氣就是我的濕氣，讓我們一起乾爽起來！', compatibleWith: ['ISFP', 'ISTP'], element: '洋流', color: 'text-pink-400' },
  ENFJ: { title: '指引燈塔', quote: '我是你的私人小太陽，專治各種不開心的潮濕。', compatibleWith: ['INTP', 'INFP'], element: '燈塔', color: 'text-amber-500' },
  ENTJ: { title: '雄偉瀑布', quote: '征服濕氣只是第一步，我的目標是星辰大海。', compatibleWith: ['INTP', 'INFP'], element: '瀑布', color: 'text-red-500' },
};

const DAMPNESS_LEVELS = [
  {
    min: 0,
    max: 12,
    level: '乾爽星人',
    analysis: '你的身體像剛烘乾的棉被，輕盈又蓬鬆。雖然偶爾會有一絲疲憊，但整體流動性極佳，簡直是行走的除濕機！',
    advice: '繼續保持！多喝溫開水，少碰冰飲。偶爾拉個伸或做瑜伽，讓你的「除濕超能力」一直在線。',
    color: 'text-emerald-500'
  },
  {
    min: 13,
    max: 20,
    level: '微濕海綿',
    analysis: '你開始感覺到「濕氣」的引力了。早起時臉部微腫，思緒偶爾像隔著一層磨砂玻璃。身體在小聲提醒你：該排水啦！',
    advice: '飲食清淡點，告別甜食與油炸誘惑。去慢跑或跳個舞，讓汗水帶走那些沉重的負擔。紅豆薏仁水是你的好盟友。',
    color: 'text-amber-500'
  },
  {
    min: 21,
    max: 100,
    level: '深海潛水員',
    analysis: '濕氣已經把你包圍了！身體重得像灌了鉛，精神萎靡，皮膚也開始鬧脾氣。你現在處於「停滯」狀態，急需一場身體大掃除。',
    advice: '別再猶豫，找專業中醫聊聊吧！嚴格禁止生冷飲食與冰品。加強室內除濕，每天出一身汗，把體內的「積水」統統排出去！',
    color: 'text-rose-500'
  }
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timer, setTimer] = useState(60);
  const [mbtiScores, setMbtiScores] = useState<Record<string, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
  });
  const [totalTScore, setTotalTScore] = useState(0);
  const [history, setHistory] = useState<{ mbtiScores: Record<string, number>; totalTScore: number }[]>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (screen === 'quiz') {
      interval = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [screen]);

  const handleStartQuiz = () => {
    setScreen('quiz');
    setCurrentQuestionIndex(0);
    setTimer(60);
    setMbtiScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
    setTotalTScore(0);
    setHistory([]);
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      const prevIndex = currentQuestionIndex - 1;
      const prevHistory = history[prevIndex];
      if (prevHistory) {
        setMbtiScores(prevHistory.mbtiScores);
        setTotalTScore(prevHistory.totalTScore);
      }
      setCurrentQuestionIndex(prevIndex);
      setHistory(prev => prev.slice(0, -1));
    } else {
      setScreen('home');
    }
  };

  const handleAnswer = (mbti: string, tScore: number) => {
    // Save current state to history before updating
    setHistory(prev => [...prev, { mbtiScores: { ...mbtiScores }, totalTScore }]);

    // Update MBTI scores based on the mapping
    const newScores = { ...mbtiScores };
    const letters = mbti.split('');
    letters.forEach(l => {
      if (newScores[l] !== undefined) newScores[l]++;
    });
    
    // Special handling for cognitive functions if needed, but simple letter count is usually enough for a quiz
    // Mapping Si -> S, J; Se -> S, P; Fi -> F, P; Te -> T, J; SP -> S, P; FJ -> F, J; FP -> F, P
    if (mbti === 'Si') { newScores.S++; newScores.J++; }
    else if (mbti === 'Se') { newScores.S++; newScores.P++; }
    else if (mbti === 'Fi') { newScores.F++; newScores.P++; }
    else if (mbti === 'Te') { newScores.T++; newScores.J++; }
    else if (mbti === 'SP') { newScores.S++; newScores.P++; }
    else if (mbti === 'FJ') { newScores.F++; newScores.J++; }
    else if (mbti === 'FP') { newScores.F++; newScores.P++; }

    setMbtiScores(newScores);
    setTotalTScore(prev => prev + tScore);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setScreen('result');
    }
  };

  const calculateMbtiType = () => {
    const type = [
      mbtiScores.E >= mbtiScores.I ? 'E' : 'I',
      mbtiScores.S >= mbtiScores.N ? 'S' : 'N',
      mbtiScores.T >= mbtiScores.F ? 'T' : 'F',
      mbtiScores.J >= mbtiScores.P ? 'J' : 'P',
    ].join('');
    return type;
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            {/* Header */}
            <header className="flex items-center p-4 pb-2 justify-between sticky top-0 z-20">
              <button className="text-slate-600 p-2 rounded-full hover:bg-white/20">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h2 className="text-slate-800 text-sm font-medium tracking-widest uppercase flex-1 text-center pr-10 opacity-60">中醫體質分析</h2>
            </header>

            {/* Hero Section */}
            <div className="relative flex flex-col items-center justify-center pt-12 pb-8 px-6 text-center overflow-hidden">
              <div className="water-glow-circle top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="relative z-10 flex flex-col items-center gap-4">
                <span className="text-primary font-medium tracking-[0.2em] text-xs uppercase bg-white/40 px-4 py-1.5 rounded-full border border-white/60">體質測驗</span>
                <div className="flex flex-col gap-2">
                  <h1 className="text-slate-800 text-[36px] font-bold leading-tight tracking-tight">你是哪種<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">「濕重人格」</span>？</h1>
                  <p className="text-slate-500 text-lg font-medium">揭開身體積水的秘密，找回輕盈的自己</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-8 px-6 py-4 pb-40 relative z-10">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3 h-3" />
                  已有 12,480+ 人完成測試
                </div>
                <p className="text-slate-600 text-[16px] font-medium leading-relaxed max-w-[320px] mx-auto">
                  為什麼總是覺得累、睡不飽？或許是你的「濕氣」在作怪！結合現代 MBTI 與古老中醫智慧，1分鐘測出你的隱藏體質。
                </p>
              </div>

              {/* MBTI Groups - Enhanced Layout */}
              <div className="space-y-8">
                <div className="text-center">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-[0.3em]">探索 16 種體質人格</h3>
                </div>
                {PERSONALITY_GROUPS.map((group) => (
                  <div key={group.name} className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-5 rounded-full ${group.color.replace('text', 'bg')}`}></div>
                        <h3 className={`text-sm font-black uppercase tracking-widest ${group.color}`}>{group.name}</h3>
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold">4 TYPES</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {group.types.map((type) => (
                        <div key={type.id} className="glass-card p-4 rounded-2xl flex items-center gap-3 hover:scale-[1.02] transition-all cursor-default group iridescent-border">
                          <div className={`size-10 rounded-xl bg-white/60 flex items-center justify-center shadow-sm group-hover:rotate-12 transition-transform ${group.color}`}>
                            {type.icon}
                          </div>
                          <div className="flex flex-col">
                            <p className="text-xs font-black text-slate-800 leading-none mb-1">{type.id}</p>
                            <p className="text-[10px] text-slate-500 font-bold leading-none truncate">{type.label}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Extended Content Section 1 */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                  <h3 className="text-lg font-bold text-slate-800">為什麼要測量「濕氣」？</h3>
                </div>
                <div className="glass-card p-5 rounded-2xl space-y-4 iridescent-border">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    在中醫理論中，「濕」被稱為「萬病之源」。它不僅影響生理代謝，更會潛移默化地改變一個人的思考模式與情緒反應。
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest">生理層面</p>
                      <p className="text-xs text-slate-500">水腫、疲勞、皮膚油膩</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest">心理層面</p>
                      <p className="text-xs text-slate-500">思緒混亂、行動力下降</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Extended Content Section 2 */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                  <h3 className="text-lg font-bold text-slate-800">測驗包含什麼？</h3>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-4 p-4 glass-card rounded-2xl iridescent-border">
                    <div className="size-10 rounded-xl bg-soft-blue flex items-center justify-center text-blue-500 shadow-inner">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">6 題深度心理分析</p>
                      <p className="text-[10px] text-slate-500">結合 MBTI 與中醫診斷邏輯</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 glass-card rounded-2xl iridescent-border">
                    <div className="size-10 rounded-xl bg-soft-purple flex items-center justify-center text-purple-500 shadow-inner">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">專屬體質調養建議</p>
                      <p className="text-[10px] text-slate-500">從飲食到生活習慣的全面指南</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pb-12">
                <button 
                  onClick={handleStartQuiz}
                  className="pearlescent-button text-primary w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 group shadow-xl shadow-primary/10"
                >
                  馬上開始測試
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center justify-center gap-4 mt-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  <span>1 分鐘</span>
                  <span className="size-1 bg-slate-300 rounded-full"></span>
                  <span>6 題測驗</span>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Button */}
            <div className="fixed bottom-24 left-0 right-0 px-8 z-40 pointer-events-none">
              <motion.div 
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="pointer-events-auto"
              >
                <button 
                  onClick={handleStartQuiz}
                  className="w-full bg-primary text-white py-4 rounded-full font-bold shadow-xl shadow-primary/30 flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  馬上開始測驗
                  <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            </div>
            <BottomNav activeTab="home" onTabChange={(tab) => tab === 'home' && setScreen('home')} />
          </motion.div>
        )}

        {screen === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col px-6 pb-12"
          >
            <header className="flex items-center justify-between py-6">
              <button onClick={handleBack} className="size-10 flex items-center justify-center rounded-full glass-card">
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <h2 className="font-display text-xl font-medium tracking-wide text-center flex-1">深層濕氣分析</h2>
              <button className="size-10 flex items-center justify-center rounded-full glass-card">
                <MoreHorizontal className="w-5 h-5 text-slate-600" />
              </button>
            </header>

            <div className="mt-4 mb-10">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">{currentQuestion.phase.replace('PHASE', '階段')}</span>
                  <h3 className="text-3xl font-display font-medium mt-1">{currentQuestion.text}</h3>
                </div>
                <p className="text-xs font-medium text-slate-400">
                  {currentQuestionIndex + 1} <span className="opacity-40">/ {QUESTIONS.length}</span>
                </p>
              </div>
              <div className="h-[6px] w-full bg-white/30 rounded-full overflow-hidden backdrop-blur-sm border border-white/20">
                <div 
                  className="h-full liquid-progress rounded-full transition-all duration-700 ease-out" 
                  style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-center gap-6 mb-8">
              <div className="flex flex-col items-center glass-card px-8 py-3 rounded-2xl iridescent-border">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-display font-medium text-slate-700">{Math.floor(timer / 60).toString().padStart(2, '0')}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">分</span>
                </div>
              </div>
              <div className="flex flex-col items-center glass-card px-8 py-3 rounded-2xl iridescent-border">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-display font-medium text-slate-700">{(timer % 60).toString().padStart(2, '0')}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">秒</span>
                </div>
              </div>
            </div>

            {/* Question Illustration */}
            <div className="mb-8 px-2">
              <div className="aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl iridescent-border relative group bg-white/50">
                <img 
                  src={currentQuestion.illustration} 
                  alt="Question Illustration" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 relative z-10"
                  referrerPolicy="no-referrer"
                  key={currentQuestion.id}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none z-20"></div>
                {/* Fallback pattern if image fails */}
                <div className="absolute inset-0 flex items-center justify-center -z-0 opacity-20">
                  <Sparkles className="w-12 h-12 text-primary" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {currentQuestion.options.map((option) => (
                <button 
                  key={option.id}
                  onClick={() => handleAnswer(option.mbti, option.tScore)}
                  className="flex items-center p-6 rounded-2xl glass-card iridescent-border text-left transition-all active:scale-[0.98] group relative overflow-hidden"
                >
                  <div className="size-10 rounded-full border border-white/80 flex items-center justify-center mr-5 shadow-sm bg-white/50 group-hover:bg-white transition-colors">
                    <span className="font-display text-lg text-slate-600 font-semibold">{option.id}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-xl text-slate-800 font-medium">{option.text}</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{option.subtext}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-12 mb-12 text-center px-8">
              <p className="text-[10px] text-slate-400 italic tracking-wide leading-relaxed">
                此分析源於水的純淨與體內流動的平衡。
              </p>
            </div>
          </motion.div>
        )}

        {screen === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            <header className="flex items-center p-6 sticky top-0 z-50">
              <button onClick={() => setScreen('home')} className="size-10 flex items-center justify-center rounded-full glass-card">
                <ArrowLeft className="w-6 h-6 text-slate-600" />
              </button>
              <h2 className="text-base font-bold tracking-[0.2em] flex-1 text-center uppercase text-slate-500 font-jakarta">人格鑑定結果</h2>
              <button className="size-10 flex items-center justify-center rounded-full glass-card">
                <MoreHorizontal className="w-6 h-6 text-slate-600" />
              </button>
            </header>

            <main className="flex-1 px-6 py-4 pb-32">
              {/* Result Card - Instagrammable */}
              <div className="glass-card rounded-[2.5rem] p-8 relative overflow-hidden iridescent-border shadow-2xl">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                  <Sparkles className="size-32" />
                </div>
                
                <div className="flex justify-between items-start mb-10 relative z-10">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] bg-primary/10 px-3 py-1 rounded-full">鑑定報告</span>
                      <span className="text-sm font-black text-primary/40 tracking-widest">{calculateMbtiType()}</span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                      {PERSONALITY_DETAILS[calculateMbtiType()]?.title || '濕氣探索者'}
                    </h2>
                  </div>
                  <div className="relative size-20 flex items-center justify-center">
                    <svg className="absolute inset-0 size-full -rotate-90">
                      <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="6" className="text-slate-100" />
                      <circle
                        cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="6"
                        strokeDasharray={2 * Math.PI * 36}
                        strokeDashoffset={2 * Math.PI * 36 * (1 - totalTScore / 30)}
                        strokeLinecap="round"
                        className="text-primary transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="flex flex-col items-center">
                      <span className="text-xl font-black text-primary leading-none">{totalTScore}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">濕度指數</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center mb-10">
                  <div className="relative mb-8">
                    <div className="absolute -inset-8 rounded-full opacity-30 blur-2xl bg-gradient-to-tr from-primary via-accent to-soft-purple animate-pulse"></div>
                    <div className="w-48 h-48 rounded-full p-1.5 bg-gradient-to-tr from-white to-white/20 shadow-2xl relative z-10">
                      <div 
                        className="w-full h-full rounded-full bg-center bg-cover border-4 border-white/90 bg-white shadow-inner" 
                        style={{ backgroundImage: `url('https://api.dicebear.com/7.x/adventurer/svg?seed=${calculateMbtiType()}')` }}
                      ></div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-white text-primary p-3 rounded-full shadow-2xl border border-white/80 z-20">
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] font-black uppercase tracking-widest">元素</span>
                        <span className={`text-xs font-black ${PERSONALITY_DETAILS[calculateMbtiType()]?.color}`}>
                          {PERSONALITY_DETAILS[calculateMbtiType()]?.element}
                        </span>
                      </div>
                    </div>
                    <div className="absolute top-1/2 -left-4 -translate-y-1/2 bg-white text-primary p-3 rounded-full shadow-2xl border border-white/80 z-20">
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] font-black uppercase tracking-widest">售價</span>
                        <span className="text-xs font-black">$398</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center space-y-6 max-w-xs">
                    <div className="relative">
                      <span className="absolute -top-4 -left-2 text-4xl text-primary/20 font-serif">“</span>
                      <p className="text-xl font-serif italic font-medium leading-relaxed text-slate-700 px-6">
                        {PERSONALITY_DETAILS[calculateMbtiType()]?.quote || '探索體內流動的平衡。'}
                      </p>
                      <span className="absolute -bottom-6 -right-2 text-4xl text-primary/20 font-serif">”</span>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-2 pt-4">
                      {(() => {
                        const level = DAMPNESS_LEVELS.find(l => totalTScore >= l.min && totalTScore <= l.max) || DAMPNESS_LEVELS[0];
                        return [level.level, '體質鑑定', 'MBTI解構'].map((tag) => (
                          <span key={tag} className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-black tracking-widest text-primary/70 uppercase">
                            #{tag}
                          </span>
                        ));
                      })()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-100/50">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black tracking-[0.2em] uppercase opacity-40 text-slate-500">鑑定日期</p>
                    <p className="text-xs font-black tracking-wide text-slate-700">{new Date().toLocaleDateString()}</p>
                  </div>
                  <div className="flex justify-end items-center gap-2">
                    <div className="px-2.5 py-1.5 rounded-lg border border-slate-100 text-[9px] font-black bg-slate-50/50 text-slate-400 tracking-tighter">AI VERIFIED</div>
                    <div className="px-2.5 py-1.5 rounded-lg border border-slate-100 text-[9px] font-black bg-slate-50/50 text-slate-400 tracking-tighter">TCM LAB</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6">
                {/* Radar Chart Visual */}
                <div className="glass-card rounded-[2rem] p-6 iridescent-border">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="size-2 rounded-full bg-primary"></div>
                    <h4 className="text-xs font-black text-slate-800 tracking-widest uppercase">體質雷達分析</h4>
                  </div>
                  <div className="flex justify-center py-4">
                    <div className="relative size-48">
                      <svg viewBox="0 0 100 100" className="size-full">
                        <polygon points="50,10 90,40 75,90 25,90 10,40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                        <polygon points="50,25 80,45 70,80 30,80 20,45" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                        <polygon 
                          points={`50,${10 + (30-totalTScore)} 90,40 75,90 25,90 10,40`} 
                          fill="rgba(142, 148, 242, 0.2)" 
                          stroke="#8E94F2" 
                          strokeWidth="2" 
                        />
                      </svg>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-[8px] font-black text-slate-400">濕氣</div>
                      <div className="absolute top-1/3 right-0 translate-x-4 text-[8px] font-black text-slate-400">代謝</div>
                      <div className="absolute bottom-0 right-1/4 translate-y-2 text-[8px] font-black text-slate-400">情緒</div>
                      <div className="absolute bottom-0 left-1/4 translate-y-2 text-[8px] font-black text-slate-400">活力</div>
                      <div className="absolute top-1/3 left-0 -translate-x-4 text-[8px] font-black text-slate-400">睡眠</div>
                    </div>
                  </div>
                </div>

                <section className="glass-card rounded-3xl p-6 space-y-4 iridescent-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-2 rounded-full bg-pink-400"></div>
                      <h4 className="text-xs font-bold text-slate-800 tracking-wider uppercase">靈魂契合夥伴</h4>
                    </div>
                    <Users className="w-4 h-4 text-slate-300" />
                  </div>
                  <div className="flex gap-3">
                    {PERSONALITY_DETAILS[calculateMbtiType()]?.compatibleWith.map((typeId) => {
                      const typeInfo = PERSONALITY_DETAILS[typeId];
                      return (
                        <div key={typeId} className="flex-1 bg-white/40 p-3 rounded-2xl flex flex-col items-center text-center border border-white/60 hover:bg-white/60 transition-colors cursor-pointer group">
                          <div className="size-12 rounded-full bg-white flex items-center justify-center mb-2 shadow-sm overflow-hidden group-hover:scale-110 transition-transform">
                            <img 
                              src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${typeId}`} 
                              alt={typeId}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-[10px] font-bold text-slate-800">{typeId}</p>
                          <p className="text-[8px] text-slate-400 font-medium">{typeInfo?.title}</p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="glass-card rounded-3xl p-6 space-y-4 iridescent-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-2 rounded-full bg-primary"></div>
                      <h4 className="text-xs font-bold text-slate-800 tracking-wider uppercase">智能調養建議</h4>
                    </div>
                    <Lightbulb className="w-4 h-4 text-slate-300" />
                  </div>
                  
                  {(() => {
                    const level = DAMPNESS_LEVELS.find(l => totalTScore >= l.min && totalTScore <= l.max) || DAMPNESS_LEVELS[0];
                    return (
                      <div className="space-y-4">
                        <div className="p-3 rounded-2xl bg-slate-50/50 border border-slate-100">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">當前狀態</span>
                            <span className={`text-xs font-bold ${level.color}`}>{level.level}</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">{level.analysis}</p>
                        </div>
                        <div className="space-y-1.5">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">專家處方</p>
                          <p className="text-xs text-slate-600 leading-relaxed">{level.advice}</p>
                        </div>
                      </div>
                    );
                  })()}
                </section>
              </div>

              <section className="pb-8">
                <div className="glass-card rounded-[2.5rem] p-6 relative overflow-hidden iridescent-border group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <ShoppingBag className="size-20 -rotate-12" />
                  </div>
                  <div className="relative z-10 flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <FlaskConical className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">智能配藥推薦</span>
                        <h4 className="text-sm font-bold text-slate-800">Nutri Plus 祛濕快</h4>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between bg-white/40 p-4 rounded-2xl border border-white/60">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">售價</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-primary">$398</span>
                          <span className="text-xs text-slate-400 line-through font-medium">$498</span>
                        </div>
                      </div>
                      <button className="pearlescent-button text-primary font-bold px-6 py-3 rounded-xl flex items-center gap-2 text-xs uppercase tracking-[0.1em] shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
                        立即領取
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <div className="flex justify-center mt-8">
                <button className="glass-card text-slate-600 rounded-full px-8 py-4 font-bold flex items-center gap-3 text-xs uppercase tracking-[0.2em] hover:bg-white/60 transition-colors">
                  <Share2 className="w-4 h-4" />
                  分享鑑定結果
                </button>
              </div>
            </main>

            <BottomNav activeTab="profile" onTabChange={(tab) => tab === 'home' && setScreen('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
