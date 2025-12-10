import React, { useState } from 'react';
import { 
  Globe, Zap, Shield, Heart, Mail, CheckCircle, 
  Smartphone, BookOpen, Menu, X, ArrowRight, Star, 
  Lock, Headphones, ChevronDown, ChevronUp, Briefcase, GraduationCap
} from 'lucide-react';
import { LANGUAGES } from '../constants';
import { LanguageConfig } from '../types';

interface LandingPageProps {
  onSelectLanguage: (lang: LanguageConfig) => void;
}

const NavLink = ({ to, children, onClick }: { to: string, children?: React.ReactNode, onClick: (id: string) => void }) => (
  <button 
    onClick={() => onClick(to)}
    className="text-slate-600 hover:text-indigo-600 font-bold transition-colors"
  >
    {children}
  </button>
);

const ShikhloLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="logo_gradient" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4F46E5" /> {/* Indigo */}
        <stop offset="50%" stopColor="#D946EF" /> {/* Fuchsia */}
        <stop offset="100%" stopColor="#F97316" /> {/* Orange */}
      </linearGradient>
      <filter id="dropshadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.2"/>
      </filter>
    </defs>
    
    {/* Infinite Link Concept: Two interlocking hooks forming an 'S' and Infinity symbol */}
    <g filter="url(#dropshadow)">
      {/* Top Hook (Indigo/Purple side) */}
      <path 
        d="M65 35 C65 20 50 15 40 20 C30 25 25 35 35 45 L65 75" 
        stroke="url(#logo_gradient)" 
        strokeWidth="16" 
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Bottom Hook (Orange/Pink side) */}
      <path 
        d="M35 65 C35 80 50 85 60 80 C70 75 75 65 65 55 L35 25" 
        stroke="url(#logo_gradient)" 
        strokeWidth="16" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </g>

    {/* Subtle connect points to ensure visual infinity flow */}
    <circle cx="35" cy="25" r="8" fill="url(#logo_gradient)" />
    <circle cx="65" cy="75" r="8" fill="url(#logo_gradient)" />
  </svg>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectLanguage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-indigo-100">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <ShikhloLogo className="w-10 h-10" />
            <span className="text-2xl font-extrabold text-slate-800 tracking-tight">Shikhlo</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="home" onClick={scrollToSection}>Home</NavLink>
            <NavLink to="courses" onClick={scrollToSection}>Courses</NavLink>
            <NavLink to="features" onClick={scrollToSection}>Features</NavLink>
            <NavLink to="about" onClick={scrollToSection}>About</NavLink>
            <button 
              onClick={() => scrollToSection('courses')}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl p-6 flex flex-col gap-4 animate-slide-up">
            <NavLink to="home" onClick={scrollToSection}>Home</NavLink>
            <NavLink to="courses" onClick={scrollToSection}>Courses</NavLink>
            <NavLink to="features" onClick={scrollToSection}>Features</NavLink>
            <NavLink to="about" onClick={scrollToSection}>About</NavLink>
            <button 
              onClick={() => scrollToSection('courses')}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold"
            >
              Start Learning
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left z-10">
            <div className="inline-block px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full font-bold text-sm mb-6 animate-fade-in border border-indigo-100">
              🚀 The #1 Free Language App for Everyone
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-slate-800 leading-tight mb-6 animate-slide-up">
              Master a new language. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-rose-500">
                Unlock opportunities.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed animate-slide-up" style={{ animationDelay: '100ms' }}>
              Learn Korean, Chinese, German, or Japanese completely free. Perfect for students, career growth, or personal enrichment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-slide-up" style={{ animationDelay: '200ms' }}>
              <button 
                onClick={() => scrollToSection('courses')}
                className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-extrabold text-lg shadow-[0_5px_0_rgb(21,128,61)] active:shadow-none active:translate-y-[5px] transition-all flex items-center justify-center gap-2"
              >
                Start Learning Now
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 rounded-2xl font-bold text-lg border-2 border-slate-200 shadow-[0_5px_0_rgb(226,232,240)] active:shadow-none active:translate-y-[5px] transition-all"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="flex-1 relative w-full flex justify-center">
            {/* Animated decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-200 to-rose-200 rounded-full blur-[100px] opacity-50 animate-pulse" />
            
            <div className="relative z-10 w-full max-w-md bg-white rounded-[3rem] shadow-2xl border-8 border-slate-50 p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
               {/* Mock App Interface */}
               <div className="space-y-4">
                 <div className="flex items-center justify-between mb-8">
                   <div className="w-8 h-8 rounded-full bg-slate-200" />
                   <div className="h-2 w-24 bg-slate-200 rounded-full" />
                 </div>
                 <div className="h-40 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
                   <ShikhloLogo className="w-24 h-24 drop-shadow-lg animate-shake" />
                 </div>
                 <div className="space-y-2">
                   <div className="h-14 w-full bg-slate-100 rounded-xl border-b-4 border-slate-200" />
                   <div className="h-14 w-full bg-green-500 rounded-xl border-b-4 border-green-700 shadow-lg flex items-center justify-center text-white font-bold">
                     Correct! <CheckCircle className="ml-2 w-5 h-5" />
                   </div>
                   <div className="h-14 w-full bg-slate-100 rounded-xl border-b-4 border-slate-200" />
                 </div>
               </div>
               
               {/* Floating Badges */}
               <div className="absolute -right-6 top-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-pop-in" style={{ animationDelay: '500ms' }}>
                 <div className="flex items-center gap-2 font-bold text-amber-500">
                   <Star className="fill-amber-500" />
                   Streak: 12
                 </div>
               </div>
               
               <div className="absolute -left-6 bottom-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-pop-in" style={{ animationDelay: '700ms' }}>
                 <div className="flex items-center gap-2 font-bold text-rose-500">
                   <Heart className="fill-rose-500" />
                   Free Forever
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Languages Section */}
      <section id="courses" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-800 mb-4">Choose your next goal</h2>
            <p className="text-slate-500 text-lg">Four distinct paths to fluency. Click to start.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {LANGUAGES.map((lang, idx) => (
              <button 
                key={lang.id}
                onClick={() => onSelectLanguage(lang)}
                className="group relative overflow-hidden bg-slate-50 hover:bg-white border border-slate-200 hover:border-indigo-200 rounded-3xl p-6 transition-all hover:shadow-xl hover:-translate-y-2"
              >
                <div className={`absolute top-0 left-0 w-full h-2 ${lang.color}`} />
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 transform origin-center">
                  {lang.flag}
                </div>
                <h3 className="font-bold text-xl text-slate-800 mb-1">{lang.name}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{lang.countryName}</p>
                <div className="mt-4 flex items-center text-indigo-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Start Course <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-6">Learning made simple.</h2>
            <p className="text-lg text-slate-500">We stripped away the clutter to focus on what matters: vocabulary, pronunciation, and practical usage.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Smartphone className="w-8 h-8 text-indigo-600" />}
              title="Learn Anywhere"
              desc="Practice on your commute, during breaks, or at home. Fully responsive design for all devices."
            />
             <FeatureCard 
              icon={<Zap className="w-8 h-8 text-amber-500" />}
              title="Gamified Progress"
              desc="Earn XP, maintain streaks, and collect badges as you master new languages. Learning is addictive!"
            />
             <FeatureCard 
              icon={<Headphones className="w-8 h-8 text-rose-500" />}
              title="Interactive Audio"
              desc="Listen to native pronunciations and practice your listening skills with every vocabulary card."
            />
             <FeatureCard 
              icon={<Lock className="w-8 h-8 text-green-500" />}
              title="No Login Required"
              desc="Your privacy matters. We don't track you, ask for emails, or sell data. Just open and learn."
            />
             <FeatureCard 
              icon={<BookOpen className="w-8 h-8 text-blue-500" />}
              title="Real-World Skills"
              desc="Curated lessons for real life. Master greetings, dining, and conversations used by native speakers."
            />
             <FeatureCard 
              icon={<Globe className="w-8 h-8 text-purple-500" />}
              title="4 Languages"
              desc="Specialized courses for Korean, Chinese (Mandarin), German, and Japanese beginners."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-slate-800 mb-12 text-center">Student Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Sarah J."
              role="Student"
              text="I used Shikhlo to prepare for my exchange semester. The 'Arrival' lessons gave me so much confidence!"
              initial="S"
              color="bg-rose-100 text-rose-600"
            />
            <TestimonialCard 
              name="Michael T."
              role="Busy Professional"
              text="Finally an app that fits my busy schedule. I practice 5 minutes a day during my coffee break. Sehr gut!"
              initial="M"
              color="bg-amber-100 text-amber-600"
            />
            <TestimonialCard 
              name="Priya D."
              role="Culture Enthusiast"
              text="The audio pronunciation is super clear. I can finally understand basic phrases in my favorite Korean shows."
              initial="P"
              color="bg-indigo-100 text-indigo-600"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-indigo-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[100px] opacity-50" />
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-black mb-6">About Shikhlo</h2>
              <div className="space-y-4 text-indigo-100 leading-relaxed text-lg">
                <p>
                  Shikhlo was born from a simple idea: education should be accessible to everyone.
                </p>
                <p>
                  Whether you're planning a trip, boosting your career prospects, or simply challenging your brain, we provide the essential tools to get you started.
                </p>
                <p>
                  Our mission is to create a barrier-free platform that respects your time and privacy.
                </p>
              </div>
              <button onClick={() => scrollToSection('courses')} className="mt-8 px-8 py-3 bg-white text-indigo-900 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                Join our Community
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur p-6 rounded-2xl text-center">
                  <div className="text-4xl font-black mb-1">10k+</div>
                  <div className="text-xs uppercase tracking-wider opacity-70">Happy Students</div>
                </div>
                <div className="bg-white/10 backdrop-blur p-6 rounded-2xl text-center translate-y-8">
                  <div className="text-4xl font-black mb-1">0$</div>
                  <div className="text-xs uppercase tracking-wider opacity-70">Cost Forever</div>
                </div>
                <div className="bg-white/10 backdrop-blur p-6 rounded-2xl text-center">
                  <div className="text-4xl font-black mb-1">4</div>
                  <div className="text-xs uppercase tracking-wider opacity-70">Languages</div>
                </div>
                <div className="bg-white/10 backdrop-blur p-6 rounded-2xl text-center translate-y-8">
                  <div className="text-4xl font-black mb-1">100%</div>
                  <div className="text-xs uppercase tracking-wider opacity-70">Free</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-slate-800 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FaqItem 
              question="Is Shikhlo really free?" 
              answer="Yes! Shikhlo is 100% free to use. There are no hidden subscriptions, no ads, and no premium tiers." 
              isOpen={openFaqIndex === 0}
              onClick={() => setOpenFaqIndex(openFaqIndex === 0 ? null : 0)}
            />
            <FaqItem 
              question="Do I need to create an account?" 
              answer="No. You can start learning immediately. We save your progress directly to your device's browser storage." 
              isOpen={openFaqIndex === 1}
              onClick={() => setOpenFaqIndex(openFaqIndex === 1 ? null : 1)}
            />
            <FaqItem 
              question="Can I use it offline?" 
              answer="Once you load the website, most features work without an active internet connection, making it perfect for commutes or areas with poor reception." 
              isOpen={openFaqIndex === 2}
              onClick={() => setOpenFaqIndex(openFaqIndex === 2 ? null : 2)}
            />
            <FaqItem 
              question="Will my progress be saved if I close the tab?" 
              answer="Yes, as long as you use the same device and browser, and don't clear your browser's local storage/cache." 
              isOpen={openFaqIndex === 3}
              onClick={() => setOpenFaqIndex(openFaqIndex === 3 ? null : 3)}
            />
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="support" className="py-20 bg-white px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black text-slate-800 mb-4">We're here to help</h2>
          <p className="text-slate-500 mb-12">Got a question? Found a bug? Just want to say hello?</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center hover:-translate-y-1 transition-transform duration-300">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-indigo-600 shadow-sm">
                 <Mail className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2">Email Support</h3>
               <p className="text-slate-500 text-sm mb-6 px-4">Our team typically responds within 24 hours.</p>
               <a href="mailto:foysalahmedsagor2362@gamil.com" className="text-indigo-600 font-bold hover:underline">
                 foysalahmedsagor2362@gamil.com
               </a>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center hover:-translate-y-1 transition-transform duration-300">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-green-600 shadow-sm">
                 <Shield className="w-8 h-8" />
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2">Privacy & Data</h3>
               <p className="text-slate-500 text-sm mb-6 px-4">Questions about how we handle your progress?</p>
               <button onClick={() => scrollToSection('privacy')} className="text-green-600 font-bold hover:underline">
                 View Privacy Policy
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-indigo-600 to-fuchsia-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Ready to start your journey?</h2>
          <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students learning languages the simple way. Free forever.
          </p>
          <button 
            onClick={() => scrollToSection('courses')}
            className="px-10 py-4 bg-white text-indigo-600 rounded-2xl font-extrabold text-lg shadow-lg hover:bg-indigo-50 transition-colors active:scale-95"
          >
            Start Learning Now
          </button>
        </div>
      </section>

      {/* Privacy Policy Section */}
      <section id="privacy" className="py-20 px-6 bg-slate-900 text-slate-400">
        <div className="max-w-4xl mx-auto">
           <h2 className="text-2xl font-black text-white mb-8 flex items-center">
             <Shield className="w-6 h-6 mr-3 text-slate-400" />
             Privacy Policy & Terms
           </h2>
           
           <div className="grid md:grid-cols-3 gap-8 text-sm">
             <div>
               <h3 className="text-lg font-bold text-white mb-2">1. No Data Collection</h3>
               <p>Shikhlo operates as a client-side application. We do not store your personal data on external servers. Your progress, profile information, and settings are stored locally on your device (Local Storage).</p>
             </div>
             
             <div>
               <h3 className="text-lg font-bold text-white mb-2">2. Offline Capable</h3>
               <p>Because the app runs in your browser, once loaded, it functions with minimal data usage. We do not use tracking cookies or third-party analytics.</p>
             </div>

             <div>
               <h3 className="text-lg font-bold text-white mb-2">3. User Responsibility</h3>
               <p>Since data is stored locally, clearing your browser cache may result in loss of progress. We recommend keeping your browser data intact if you wish to maintain your streaks and XP.</p>
             </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <ShikhloLogo className="w-8 h-8 opacity-80" />
            <span className="text-xl font-bold text-slate-300">Shikhlo</span>
          </div>
          
          <div className="text-sm text-center md:text-right">
            © {new Date().getFullYear()} Shikhlo. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="mb-4 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-sm">
      {desc}
    </p>
  </div>
);

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  initial: string;
  color: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, text, initial, color }) => (
  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 relative">
    <div className="flex items-center mb-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mr-3 ${color}`}>
        {initial}
      </div>
      <div>
        <div className="font-bold text-slate-800">{name}</div>
        <div className="text-xs text-slate-500 uppercase tracking-wide">{role}</div>
      </div>
    </div>
    <p className="text-slate-600 italic leading-relaxed">"{text}"</p>
    <div className="absolute top-6 right-6 text-slate-200">
      <Star className="w-6 h-6 fill-current" />
    </div>
  </div>
);

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onClick }) => (
  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-800 hover:bg-slate-50 transition-colors"
    >
      {question}
      {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
    </button>
    {isOpen && (
      <div className="px-5 pb-5 text-slate-500 leading-relaxed text-sm animate-fade-in">
        {answer}
      </div>
    )}
  </div>
);