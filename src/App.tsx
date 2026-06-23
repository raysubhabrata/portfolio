import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Code2, Linkedin, Mail, Moon, Sun, Download, Shield, Target,
  Users, CheckCircle, GraduationCap, Phone, Briefcase,
  TrendingUp, Monitor, Smartphone, Cloud, BarChart3,
  Lock, Layers, Heart, Palette,
} from 'lucide-react';

function useInView(ref: React.RefObject<Element>) {
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsInView(true); observer.disconnect(); }
    }, { threshold: 0.15 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isInView;
}

function Counter({ end, suffix, duration }: { end: number; suffix: string; duration: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 80);
      return () => clearInterval(interval);
    }, delay);

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(cursorInterval);
    };
  }, [text, delay]);

  return (
    <span>
      {displayedText}
      <motion.span
        animate={{ opacity: showCursor ? 1 : 0 }}
        transition={{ duration: 0.1 }}
        className="text-sky-400 font-light"
      >
        |
      </motion.span>
    </span>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const toggleMode = () => setIsDarkMode(!isDarkMode);

  const personalInfo = {
    name: 'Subhabrata Ray',
    title: 'QA Manager | QA Team Lead',
    phone: '+91-9999638870',
    email: 'job.subhabrata@gmail.com',
    linkedin: 'linkedin.com/in/subhabrata-ray-b2a3121a',
    summary: 'Strategic and results-driven QA Lead with 6.8 years of experience building scalable test automation frameworks, managing cross-functional teams, and establishing robust CI/CD quality gates. Passionate about transforming QA from a testing phase into a continuous quality engineering culture.',
  };

  const keySkills = [
    { label: 'QA Leadership', icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'Automation (Selenium, Playwright)', icon: Code2, color: 'from-green-500 to-emerald-500' },
    { label: 'Python & JavaScript', icon: Palette, color: 'from-yellow-500 to-orange-500' },
    { label: 'CI/CD Integration', icon: Layers, color: 'from-purple-500 to-violet-500' },
    { label: 'Agile & Scrum', icon: Briefcase, color: 'from-pink-500 to-rose-500' },
    { label: 'API Testing', icon: Cloud, color: 'from-sky-500 to-blue-500' },
    { label: 'Mobile Testing', icon: Smartphone, color: 'from-indigo-500 to-violet-500' },
    { label: 'Performance Testing', icon: BarChart3, color: 'from-amber-500 to-orange-500' },
    { label: 'Security Testing', icon: Lock, color: 'from-red-500 to-pink-500' },
    { label: 'Risk-Based Testing', icon: Target, color: 'from-fuchsia-500 to-purple-500' },
    { label: 'KPI & Metrics', icon: TrendingUp, color: 'from-lime-500 to-green-500' },
    { label: 'Quality Governance', icon: Shield, color: 'from-teal-500 to-cyan-500' },
  ];

  const experiences = [
    { title: 'Senior Team Leader – Quality Assurance', company: 'Chetu India Pvt. Ltd., Noida', period: 'Jan 2024 – Present', highlights: ['Led 12-member QA team, driving automation-first strategy', 'Implemented Selenium (Python) automation, reduced manual testing by 35%', 'Reduced defect leakage by 28% via RCA-driven regression redesign', 'Boosted automation coverage by 42% through CI/CD integration'] },
    { title: 'Accomplished Team Leader – QA', company: 'Chetu India Pvt. Ltd., Noida', period: 'Jul 2023 – Jan 2024', highlights: ['Managed QA delivery with 100% release punctuality', 'Implemented risk-based testing, reduced cycle time by 20%', 'Optimized defect triage, reduced closure time by 32%'] },
    { title: 'Team Leader – QA', company: 'Chetu India Pvt. Ltd., Noida', period: 'Jan 2022 – Jul 2023', highlights: ['Managed QA lifecycle across multiple releases', 'Improved regression efficiency by 45% via automation', 'Streamlined QA–Dev collaboration reducing rework by 18%'] },
    { title: 'QA Engineer / Team Member', company: 'Chetu India Pvt. Ltd., Noida', period: 'Dec 2019 – Jan 2022', highlights: ['Performed functional, regression, API, and mobile testing', 'Worked in Agile (Scrum) teams with active sprint participation', 'Contributed to automation script development'] },
  ];

  const projects = [
    { title: 'Freedom Pay', tagline: 'Online Payment System', description: 'Led QA for financial payment processing with Playwright automation.', tags: ['Playwright', 'TypeScript', 'CI/CD'], gradient: 'from-emerald-500 to-teal-500', icon: Cloud },
    { title: 'TigerLRM', tagline: 'Lead Relationship Management', description: 'Led QA for multi-channel LRM platform with Selenium automation.', tags: ['Selenium', 'Python', 'CI/CD'], gradient: 'from-violet-500 to-purple-500', icon: Monitor },
  ];

  const stats = [
    { end: 6, suffix: '+', label: 'Years Experience', icon: Briefcase },
    { end: 18, suffix: '+', label: 'Team Members Led', icon: Users },
    { end: 42, suffix: '%', label: 'Automation Boost', icon: TrendingUp },
    { end: 28, suffix: '%', label: 'Defect Leakage ↓', icon: Shield },
  ];

  const education = [
    { degree: 'Master of Computer Application (MCA)', school: 'Silicon Institute of Technology, Bhubaneswar', year: '2015' },
    { degree: 'Bachelor of Computer Application (BCA)', school: 'S.V.M Autonomous College, Jagatsinghpur', year: '2012' },
  ];

  return (
    <div className={`min-h-screen relative transition-colors duration-500 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-20 left-10 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 ${isDarkMode ? 'bg-sky-500' : 'bg-purple-400'}`} />
        <div className={`absolute bottom-20 right-10 w-[400px] h-[400px] rounded-full blur-[100px] opacity-20 ${isDarkMode ? 'bg-violet-600' : 'bg-sky-400'}`} />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Progress Bar */}
      <motion.div style={{ scaleX: useSpring(scrollYProgress, { stiffness: 100, damping: 30 }), originX: 0 }}
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400" />

      {/* Navigation */}
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isDarkMode ? 'bg-slate-950/90 backdrop-blur-xl shadow-2xl shadow-black/20 py-2 border-b border-slate-800/50' : 'bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-200/50 py-2 border-b border-slate-200/50'}`}>
        <div className="max-w-7xl mx-auto px-5 flex justify-between items-center">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-xl overflow-hidden shadow-lg"
            >
              <img 
                src="/logo.png" 
                alt="SR Quality Solutions" 
                className="w-full h-full object-contain bg-white/10"
              />
            </motion.div>
            <span className={`hidden sm:block font-bold text-lg ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              SR Quality<span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent"> Solutions</span>
            </span>
          </motion.div>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={toggleMode}
            className={`p-2.5 rounded-xl transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-300' : 'bg-slate-200 text-slate-700'}`}>
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero */}
      <header className="relative min-h-screen flex items-center justify-center px-5 pt-20 overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20 blur-3xl"
              style={{
                width: `${150 + i * 40}px`,
                height: `${150 + i * 40}px`,
                left: `${(i * 17) % 100}%`,
                top: `${(i * 23) % 100}%`,
                background: i % 2 === 0 
                  ? 'linear-gradient(135deg, #0ea5e9, #8b5cf6)'
                  : 'linear-gradient(135deg, #ec4899, #06b6d4)',
              }}
              animate={{
                x: [0, 50, -30, 0],
                y: [0, -40, 30, 0],
                scale: [1, 1.2, 0.9, 1],
              }}
              transition={{
                duration: 15 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
        </div>

        {/* Floating decorative particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`p-${i}`}
              className={`absolute w-1 h-1 rounded-full ${isDarkMode ? 'bg-sky-300' : 'bg-sky-600'}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.5,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="text-center max-w-5xl mx-auto z-10 relative">
          
          {/* Floating status badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-6"
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-400"
            />
            <span className="text-sm text-emerald-400 font-medium">Open to opportunities</span>
          </motion.div>

          {/* Animated Profile Logo with Generated Image */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, type: 'spring', stiffness: 80 }}
            className="relative inline-block mb-8"
          >
            {/* Outermost animated ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-8 rounded-full border-2 border-dashed border-sky-400/30"
            />
            
            {/* Second animated ring (opposite rotation) */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-5 rounded-full border border-violet-400/40"
            />

            {/* Third ring with pulsing glow */}
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -inset-2 rounded-full blur-md bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400"
            />

            {/* Rotating gradient border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400 p-0.5"
            >
              <div className={`absolute inset-0 rounded-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`} />
            </motion.div>

            {/* Pulsing glow effect */}
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full blur-2xl bg-gradient-to-r from-sky-400 to-violet-500"
            />

            {/* Main Logo Container - SR Quality Solutions Logo */}
            <motion.div
              whileHover={{ scale: 1.08, rotate: 8 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`relative w-44 h-44 md:w-52 md:h-52 rounded-3xl flex items-center justify-center overflow-hidden border-[6px] shadow-2xl ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700' 
                  : 'bg-gradient-to-br from-white to-slate-100 border-slate-300'
              }`}
            >
              {/* SR Quality Solutions Logo */}
              <img 
                src="/logo.png" 
                alt="SR Quality Solutions Logo" 
                className="w-[85%] h-[85%] object-contain z-10"
              />

              {/* Animated inner border glow */}
              <motion.div
                animate={{ 
                  opacity: [0.4, 0.8, 0.4],
                  scale: [0.95, 1.05, 0.95]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-3 rounded-2xl border border-sky-400/60"
              />

              {/* Shimmer effect */}
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 z-20"
              />
            </motion.div>

            {/* Orbiting decorative icons */}
            <div className="absolute inset-0 w-52 h-52 md:w-60 md:h-60 pointer-events-none">
              {[
                { icon: '⚡', delay: 0, speed: 14 },
                { icon: '🛡️', delay: 1.8, speed: 11 },
                { icon: '🚀', delay: 3.2, speed: 16 },
                { icon: '📊', delay: 4.5, speed: 13 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 text-xl"
                  style={{ 
                    transformOrigin: "50% 110px",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ 
                    duration: item.speed, 
                    repeat: Infinity, 
                    ease: "linear",
                    delay: item.delay,
                  }}
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ 
                      duration: item.speed, 
                      repeat: Infinity, 
                      ease: "linear",
                      delay: item.delay,
                    }}
                    className="w-9 h-9 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-xl"
                  >
                    {item.icon}
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Corner floating decorations */}
            <motion.div
              animate={{ y: [-5, 5, -5], rotate: [0, 180, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-400 shadow-lg flex items-center justify-center text-white font-bold text-lg"
            >
              ✓
            </motion.div>
            <motion.div
              animate={{ y: [5, -5, 5], rotate: [0, -180, -360] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 shadow-lg flex items-center justify-center text-white font-bold text-lg"
            >
              ★
            </motion.div>
          </motion.div>

          {/* Animated name with gradient shift */}
          <motion.h1 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight"
          >
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>
              Subhabrata
            </span>
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage: 'linear-gradient(90deg, #0ea5e9, #8b5cf6, #ec4899, #0ea5e9)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              className="inline-block"
            >
              Ray
            </motion.span>
          </motion.h1>

          {/* Typing animation for title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mb-2"
          >
            <p className={`text-xl md:text-2xl font-semibold inline-block ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              <TypewriterText text={personalInfo.title} delay={800} />
            </p>
          </motion.div>

          {/* Contact pills with staggered entrance (location removed) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10 mt-4"
          >
            {[
              { icon: Phone, text: personalInfo.phone, color: 'text-green-400' },
              { icon: Mail, text: personalInfo.email, color: 'text-sky-400' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 + i * 0.15, type: 'spring' }}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm backdrop-blur-sm transition-all ${
                  isDarkMode 
                    ? 'bg-slate-800/60 border border-slate-700 hover:border-sky-400/50 shadow-lg' 
                    : 'bg-white/80 border border-slate-200 shadow-md hover:shadow-lg'
                }`}
              >
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  <item.icon size={14} className={item.color} />
                </motion.div>
                <span className="font-medium">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button with enhanced hover */}
          <motion.a 
            href="resume.pdf" 
            download 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg text-white shadow-2xl overflow-hidden group"
          >
            <motion.div
              animate={{
                background: [
                  'linear-gradient(45deg, #0ea5e9, #8b5cf6)',
                  'linear-gradient(45deg, #8b5cf6, #ec4899)',
                  'linear-gradient(45deg, #ec4899, #0ea5e9)',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
            <Download size={20} className="relative z-10" />
            <span className="relative z-10">Download Resume</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative z-10"
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </header>

      {/* Stats with enhanced animations */}
      <section className="max-w-6xl mx-auto px-5 py-16 relative">
        {/* Animated background glow for stats */}
        <motion.div
          animate={{ x: ['-20%', '20%', '-20%'], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400 blur-3xl"
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 relative z-10">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30, rotateX: -15 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -10, scale: 1.03, rotateY: 5 }}
              className={`text-center p-6 rounded-2xl backdrop-blur-sm border relative overflow-hidden group ${isDarkMode ? 'bg-slate-800/40 border-slate-700/50 hover:border-sky-400/50' : 'bg-white/40 border-slate-200/50 shadow-xl'}`}>
              {/* Animated top border glow */}
              <motion.div
                animate={{ scaleX: [0.3, 1, 0.3], x: ['-30%', '0%', '30%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400"
              />
              {/* Pulsing icon */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                whileHover={{ scale: 1.3, rotate: 15 }}
                className={`inline-flex p-3 rounded-xl mb-3 ${isDarkMode ? 'bg-sky-400/10' : 'bg-sky-500/10'}`}>
                <stat.icon size={28} className={isDarkMode ? 'text-sky-400' : 'text-sky-600'} />
              </motion.div>
              <div className="text-3xl font-black mt-1 bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                <Counter end={stat.end} suffix={stat.suffix} duration={2} />
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</div>
              {/* Hover shimmer */}
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Section Divider */}
      <div className="relative h-12 flex items-center justify-center overflow-hidden">
        <div className={`absolute w-full h-px ${isDarkMode ? 'bg-gradient-to-r from-transparent via-sky-400/30 to-transparent' : 'bg-gradient-to-r from-transparent via-sky-500/30 to-transparent'}`} />
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
          className={`relative px-3 py-1 rounded-full ${isDarkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'}`}>
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <motion.div key={i} animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
                className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-sky-400' : 'bg-sky-500'}`} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Summary */}
      <section id="summary" className="max-w-6xl mx-auto px-5 py-24 relative overflow-hidden">
        {/* Background decoration */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className={`absolute top-1/2 -left-32 w-48 h-48 rounded-full border ${isDarkMode ? 'border-sky-400/5' : 'border-sky-400/10'}`}
        />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Professional </span>
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">Summary</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-sky-400 to-violet-400 mx-auto mb-12" />
          <div className={`p-8 rounded-3xl ${isDarkMode ? 'bg-slate-800/50 border border-slate-700' : 'bg-white border border-slate-200 shadow-xl'}`}>
            <p className={`text-lg leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {personalInfo.summary}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Animated Section Divider */}
      <div className="relative h-12 flex items-center justify-center overflow-hidden">
        <div className={`absolute w-full h-px ${isDarkMode ? 'bg-gradient-to-r from-transparent via-violet-400/30 to-transparent' : 'bg-gradient-to-r from-transparent via-violet-500/30 to-transparent'}`} />
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
          className={`relative px-3 py-1 rounded-full ${isDarkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'}`}>
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <motion.div key={i} animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
                className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-violet-400' : 'bg-violet-500'}`} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Experience */}
      <section id="experience" className="max-w-6xl mx-auto px-5 py-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Experience </span>
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-sky-400 to-violet-400 mx-auto mb-12" />
        </motion.div>

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className={`absolute left-8 top-0 bottom-0 w-px ${isDarkMode ? 'bg-gradient-to-b from-sky-400/60 via-violet-400/40 to-transparent' : 'bg-gradient-to-b from-sky-500/60 via-violet-500/40 to-transparent'}`}
          />
          {experiences.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, type: "spring" }}>
              <div className="relative pl-20 pb-10">
                {/* Pulsing timeline dot */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  whileHover={{ scale: 1.5, rotate: 360 }}
                  className={`absolute left-5 w-6 h-6 rounded-full border-4 z-10 ${isDarkMode ? 'border-sky-400 bg-slate-900' : 'border-sky-500 bg-white'}`} style={{ top: 12 }} />
                <motion.div
                  whileHover={{ y: -5, scale: 1.01 }}
                  className={`p-6 rounded-2xl backdrop-blur-sm border relative overflow-hidden group ${isDarkMode ? 'bg-slate-800/40 border-slate-700/50 hover:border-sky-400/30' : 'bg-white/40 border-slate-200/50 shadow-xl'}`}>
                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.05), transparent 60%)' }}
                  />
                  <h3 className="text-xl font-bold mb-2 group-hover:text-sky-400 transition-colors">{exp.title}</h3>
                  <p className={`font-medium ${isDarkMode ? 'text-sky-400' : 'text-sky-600'}`}>{exp.company}</p>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{exp.period}</p>
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((h, j) => (
                      <motion.li key={j} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        transition={{ delay: i * 0.12 + j * 0.08 }}
                        className={`text-sm flex items-start gap-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        <motion.div whileHover={{ scale: 1.3, rotate: 15 }}>
                          <CheckCircle size={14} className={`mt-0.5 flex-shrink-0 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-500'}`} />
                        </motion.div>
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects with enhanced animations */}
      <section id="projects" className="max-w-6xl mx-auto px-5 py-24 relative overflow-hidden">
        {/* Floating background elements */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={`absolute top-10 -right-20 w-64 h-64 rounded-full border ${isDarkMode ? 'border-violet-400/5' : 'border-violet-400/10'}`}
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.1, 1, 1.1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className={`absolute bottom-10 -left-20 w-48 h-48 rounded-full border ${isDarkMode ? 'border-sky-400/5' : 'border-sky-400/10'}`}
        />

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Featured </span>
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 mx-auto mb-12 rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40, rotateX: -10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }} whileHover={{ y: -10, scale: 1.02, rotateZ: 0.5 }}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className={`rounded-2xl overflow-hidden backdrop-blur-sm border group relative ${isDarkMode ? 'bg-slate-800/40 border-slate-700/50 hover:border-sky-400/40' : 'bg-white/40 border-slate-200/50 shadow-xl'}`}>
                {/* Animated gradient top bar */}
                <motion.div
                  className={`h-1.5 bg-gradient-to-r ${p.gradient}`}
                  animate={{ scaleX: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                />
                {/* Hover glow overlay */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, rgba(56, 189, 248, 0.06), transparent 60%)`,
                  }}
                />
                <div className="p-6 relative z-10">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="mb-4">
                    <p.icon size={36} className={isDarkMode ? 'text-sky-400' : 'text-sky-600'} />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-sky-400 transition-colors">{p.title}</h3>
                  <p className={`text-sm mb-3 ${isDarkMode ? 'text-violet-400' : 'text-violet-600'}`}>{p.tagline}</p>
                  <p className={`mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag, j) => (
                      <motion.span
                        key={j}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 + j * 0.1 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className={`px-3 py-1 text-xs rounded-full cursor-default ${isDarkMode ? 'bg-sky-400/10 text-sky-400 border border-sky-400/20' : 'bg-sky-100 text-sky-600 border border-sky-200'}`}>
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
                {/* Shimmer effect */}
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 pointer-events-none"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills with enhanced animations */}
      <section id="skills" className="max-w-6xl mx-auto px-5 py-24 relative overflow-hidden">
        {/* Floating background shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-2xl border border-sky-400/5"
              style={{
                width: `${60 + i * 30}px`,
                height: `${60 + i * 30}px`,
                left: `${10 + i * 25}%`,
                top: `${20 + (i % 2) * 30}%`,
              }}
              animate={{
                rotate: [0, 180, 360],
                x: [0, 20, -20, 0],
                y: [0, -30, 15, 0],
              }}
              transition={{
                duration: 12 + i * 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Key </span>
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          {/* Animated underline */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 mx-auto mb-12 rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400"
          />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
          {keySkills.map((skill, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20, rotateX: -10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }} whileHover={{ y: -8, scale: 1.03, rotateZ: 1 }}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-5 rounded-xl backdrop-blur-sm border relative overflow-hidden group ${isDarkMode ? 'bg-slate-800/40 border-slate-700/50 hover:border-sky-400/40' : 'bg-white/40 border-slate-200/50 shadow-lg'}`}>
                {/* Animated gradient top line */}
                <motion.div
                  animate={{ scaleX: [0.2, 1, 0.2], x: ['-50%', '0%', '50%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${skill.color}`}
                />
                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.08), transparent 70%)`,
                  }}
                />
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.3, rotate: 15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`p-2.5 rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-lg`}>
                    <skill.icon size={18} />
                  </motion.div>
                  <p className="text-sm font-medium group-hover:text-sky-400 transition-colors">{skill.label}</p>
                </div>
                {/* Shimmer on hover */}
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 pointer-events-none"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Section Divider */}
      <div className="relative h-12 flex items-center justify-center overflow-hidden">
        <div className={`absolute w-full h-px ${isDarkMode ? 'bg-gradient-to-r from-transparent via-pink-400/30 to-transparent' : 'bg-gradient-to-r from-transparent via-pink-500/30 to-transparent'}`} />
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
          className={`relative px-3 py-1 rounded-full ${isDarkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'}`}>
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <motion.div key={i} animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
                className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-pink-400' : 'bg-pink-500'}`} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Education */}
      <section id="education" className="max-w-6xl mx-auto px-5 py-24">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Education </span>
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">Background</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-sky-400 to-violet-400 mx-auto mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }} whileHover={{ y: -5 }}>
              <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-slate-800/60 border border-slate-700' : 'bg-white border border-slate-200 shadow-xl'}`}>
                <GraduationCap size={28} className={`mb-3 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <h3 className="font-bold mb-1">{edu.degree}</h3>
                <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{edu.school}</p>
                <p className={`text-xs mt-2 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Graduated {edu.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Section Divider */}
      <div className="relative h-12 flex items-center justify-center overflow-hidden">
        <div className={`absolute w-full h-px ${isDarkMode ? 'bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent' : 'bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent'}`} />
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
          className={`relative px-3 py-1 rounded-full ${isDarkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'}`}>
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <motion.div key={i} animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
                className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-emerald-400' : 'bg-emerald-500'}`} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-5 py-24 relative overflow-hidden">
        {/* Background decoration */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-20 -right-16 w-40 h-40 rounded-3xl border ${isDarkMode ? 'border-sky-400/5' : 'border-sky-400/10'}`}
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute bottom-20 -left-16 w-32 h-32 rounded-full border ${isDarkMode ? 'border-violet-400/5' : 'border-violet-400/10'}`}
        />

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Get in </span>
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 mx-auto mb-12 rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                { icon: Linkedin, label: 'LinkedIn', value: 'subhabrata-ray-b2a3121a', href: `https://${personalInfo.linkedin}`, target: '_blank' },
              ].map((item, i) => (
                <motion.a key={i} href={item.href} target={item.target} rel={item.target ? "noopener noreferrer" : ""}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all backdrop-blur-sm border group ${isDarkMode ? 'bg-slate-800/30 border-slate-700/50 hover:border-sky-400/30' : 'bg-white/30 border-slate-200/50 shadow-lg hover:shadow-xl'}`}>
                  <motion.div whileHover={{ scale: 1.2, rotate: 10 }}
                    className={`p-2.5 rounded-xl ${isDarkMode ? 'bg-sky-400/10' : 'bg-sky-500/10'}`}>
                    <item.icon size={20} className={isDarkMode ? 'text-sky-400' : 'text-sky-600'} />
                  </motion.div>
                  <div>
                    <div className={`text-xs uppercase tracking-wider ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{item.label}</div>
                    <div className="font-semibold group-hover:text-sky-400 transition-colors">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className={`p-6 rounded-2xl ${isDarkMode ? 'bg-slate-800/50 border border-slate-700' : 'bg-white border border-slate-200 shadow-xl'}`}>
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Heart size={20} className="text-pink-400" />
                Send Message
              </h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                window.location.href = `mailto:${personalInfo.email}?subject=Portfolio Contact&body=Name: ${formData.get('name')}%0AEmail: ${formData.get('email')}%0AMessage: ${formData.get('message')}`;
              }} className="space-y-4">
                <input type="text" name="name" placeholder="Your Name" required
                  className={`w-full px-4 py-3 rounded-xl ${isDarkMode ? 'bg-slate-900/80 border border-slate-700 text-slate-100' : 'bg-slate-50 border border-slate-200 text-slate-900'}`} />
                <input type="email" name="email" placeholder="Your Email" required
                  className={`w-full px-4 py-3 rounded-xl ${isDarkMode ? 'bg-slate-900/80 border border-slate-700 text-slate-100' : 'bg-slate-50 border border-slate-200 text-slate-900'}`} />
                <textarea name="message" placeholder="Your Message" rows={4} required
                  className={`w-full px-4 py-3 rounded-xl resize-none ${isDarkMode ? 'bg-slate-900/80 border border-slate-700 text-slate-100' : 'bg-slate-50 border border-slate-200 text-slate-900'}`} />
                <button type="submit" className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-sky-400 to-violet-500 text-white">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`relative z-10 py-12 ${isDarkMode ? 'bg-slate-900/80' : 'bg-slate-900'} text-slate-300`}>
        <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent`} />
        <div className="max-w-6xl mx-auto px-5 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="flex justify-center gap-4 mb-6">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Mail, href: `mailto:${personalInfo.email}` },
                { icon: Phone, href: `tel:${personalInfo.phone}` },
              ].map((item, i) => (
                <a key={i} href={item.href} className="p-3 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-sky-400 hover:to-violet-500 transition-all">
                  <item.icon size={20} />
                </a>
              ))}
            </div>
            <p className="text-sm mb-2">© 2026 Subhabrata Ray. All rights reserved.</p>
            <p className="text-xs text-slate-500">Designed with passion for quality.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}