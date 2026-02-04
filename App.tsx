
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import Home from './views/Home';
import WatchMatch from './views/WatchMatch';
import AdminDashboard from './views/AdminDashboard';
import AdminMatches from './views/AdminMatches';
import AdminAds from './views/AdminAds';
import AdminLogin from './views/AdminLogin';
import About from './views/About';
import Privacy from './views/Privacy';
import Contact from './views/Contact';
import { Match, Advertisement, NewsPost } from './types';
import { INITIAL_MATCHES, INITIAL_ADS, INITIAL_NEWS } from './constants';

const App: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [news] = useState<NewsPost[]>(INITIAL_NEWS);
  const [loading, setLoading] = useState(true);
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('isAdminLoggedIn') === 'true';
  });
  
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  useEffect(() => {
    // محاولة الاتصال بقاعدة البيانات إذا كانت المفاتيح موجودة
    const SUPABASE_URL = localStorage.getItem('supabase_url');
    const SUPABASE_KEY = localStorage.getItem('supabase_key');

    if (SUPABASE_URL && SUPABASE_KEY) {
      try {
        const client = createClient(SUPABASE_URL, SUPABASE_KEY);
        setSupabase(client);
      } catch (err) {
        console.error("Supabase Init Error:", err);
      }
    }

    const loadData = async () => {
      setLoading(true);
      
      // إذا كان الربط مفعلاً، اجلب من السحابة
      if (SUPABASE_URL && SUPABASE_KEY) {
        const client = createClient(SUPABASE_URL, SUPABASE_KEY);
        const { data: mData } = await client.from('matches').select('*');
        const { data: aData } = await client.from('ads').select('*');
        
        if (mData) setMatches(mData);
        if (aData) setAds(aData);
      } else {
        // إذا لم يكن مفعلاً، استخدم التخزين المحلي
        const storedMatches = localStorage.getItem('matches');
        const storedAds = localStorage.getItem('ads');
        setMatches(storedMatches ? JSON.parse(storedMatches) : INITIAL_MATCHES);
        setAds(storedAds ? JSON.parse(storedAds) : INITIAL_ADS);
      }
      
      setLoading(false);
    };

    loadData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const updateMatches = async (newMatches: Match[]) => {
    setMatches(newMatches);
    localStorage.setItem('matches', JSON.stringify(newMatches));
    
    if (supabase) {
      // مزامنة مع Supabase (يفضل تحديث السجل المتأثر فقط في الإنتاج)
      // هذا مجرد نموذج بسيط للمزامنة الكاملة
      await supabase.from('matches').delete().neq('id', '0'); // تفريغ مؤقت
      await supabase.from('matches').insert(newMatches);
    }
  };

  const updateAds = async (newAds: Advertisement[]) => {
    setAds(newAds);
    localStorage.setItem('ads', JSON.stringify(newAds));
    
    if (supabase) {
      await supabase.from('ads').delete().neq('id', '0');
      await supabase.from('ads').insert(newAds);
    }
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAdminLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAdminLoggedIn');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <i className="fas fa-futbol fa-spin text-4xl text-orange-500"></i>
          <p className="text-slate-400 font-bold animate-pulse italic">جاري تحميل بيانات كورة لايف...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {!isAdminPath && (
        <nav className="glass border-b border-slate-800 p-4 sticky top-0 z-[60]">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-3xl font-black text-orange-500 flex items-center gap-2 tracking-tighter italic">
              <i className="fas fa-futbol"></i>
              <span>KORA LIVE</span>
            </Link>
            <div className="hidden md:flex gap-8 items-center font-bold">
              <Link to="/" className="hover:text-orange-500 transition-colors">الرئيسية</Link>
              <Link to="/about" className="hover:text-orange-500 transition-colors">من نحن</Link>
              <Link to="/contact" className="hover:text-orange-500 transition-colors">اتصل بنا</Link>
            </div>
            <div className="flex items-center gap-4">
               {supabase ? (
                 <span className="text-[10px] bg-green-500/20 text-green-500 px-2 py-1 rounded border border-green-500/30 hidden md:block">متصل سحابياً</span>
               ) : (
                 <span className="text-[10px] bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded border border-yellow-500/30 hidden md:block">وضع العرض فقط</span>
               )}
               <div className="md:hidden"><i className="fas fa-bars text-2xl"></i></div>
            </div>
          </div>
        </nav>
      )}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home matches={matches} ads={ads} news={news} />} />
          <Route path="/watch/:id" element={<WatchMatch matches={matches} ads={ads} />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/admin/login" element={
            isAuthenticated ? <Navigate to="/admin" /> : <AdminLogin onLogin={handleLogin} />
          } />
          
          <Route path="/admin" element={
            isAuthenticated ? <AdminDashboard onLogout={handleLogout} /> : <Navigate to="/admin/login" />
          } />
          <Route path="/admin/matches" element={
            isAuthenticated ? <AdminMatches matches={matches} setMatches={updateMatches} /> : <Navigate to="/admin/login" />
          } />
          <Route path="/admin/ads" element={
            isAuthenticated ? <AdminAds ads={ads} setAds={updateAds} /> : <Navigate to="/admin/login" />
          } />
        </Routes>
      </main>

      {!isAdminPath && (
        <footer className="bg-slate-900 border-t border-slate-800 p-12 mt-20">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-right">
            <div className="md:col-span-2">
              <h3 className="text-orange-500 font-black text-2xl mb-6 italic uppercase">KORA LIVE</h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                المنصة العربية الأولى المتخصصة في البث المباشر ونقل أحداث كرة القدم العالمية والمحلية بجودات تناسب الجميع.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-xl mb-6">روابط هامة</h4>
              <ul className="text-slate-400 space-y-3 text-sm">
                <li><Link to="/" className="hover:text-orange-500 transition">مباريات اليوم</Link></li>
                <li><Link to="/about" className="hover:text-orange-500 transition">من نحن</Link></li>
                <li><Link to="/privacy" className="hover:text-orange-500 transition">سياسة الخصوصية</Link></li>
                <li><Link to="/contact" className="hover:text-orange-500 transition">اتصل بنا</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-xl mb-6">تابعنا</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition shadow-lg"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-400 transition shadow-lg"><i className="fab fa-twitter"></i></a>
                <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition shadow-lg"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
            <p>© 2024 جميع الحقوق محفوظة لـ كورة لايف</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
