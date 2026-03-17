import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import OfflineMessage from './components/OfflineMessage';

// Pages
import Home from './pages/Home';
import ExploreView from './pages/ExploreView';
import WatchView from './pages/WatchView';
import MovieDetail from './pages/MovieDetail';
import NotFound from './pages/NotFound';

const staticCategories = [
  { id: 1, title: { en: "Now playing", hi: "अभी चल रहा है" }, image: "https://storage-asset.msi.com/event/2020/nb/Intel-Marvels-Avengers-Gaming-Bundle/images/kv-new1.png" },
  { id: 2, title: { en: "Popular", hi: "लोकप्रिय" }, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiLVIJZoCbZrWlcNkJ6zCirEJu0srRe3mczw&s" },
  { id: 3, title: { en: "Top rated", hi: "टॉप रेटेड" }, image: "https://i.etsystatic.com/18284891/r/il/9d88d8/6946543661/il_794xN.6946543661_8sh5.jpg" },
  { id: 4, title: { en: "Upcoming", hi: "आने वाला" }, image: "https://m.media-amazon.com/images/M/MV5BMGQ1ZGZmNTAtM2MyYi00NmZhLTkwYmYtNTNlZDRhMzU2ZTgwXkEyXkFqcGdeQW1yb3NzZXI@._V1_.jpg" }
];

const CategoryWrapper = ({ lang }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const category = staticCategories.find(c => c.id === parseInt(id));
  
  return category ? (
    <MovieDetail 
      category={category}
      lang={lang} 
      onBack={() => navigate('/')} 
    />
  ) : <NotFound />;
};

export default function App() {
  const isOnline = useOnlineStatus();
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('prime_stream_lang');
    return (saved === 'en' || saved === 'hi') ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('prime_stream_lang', lang);
  }, [lang]);

  return (
    <Router>
      <OfflineMessage isOnline={isOnline} lang={lang} />
      <Routes>
        <Route path="/" element={
          <Home 
            lang={lang} 
            setLang={setLang} 
          />
        } />
        <Route path="/explore" element={<ExploreView lang={lang} />} />
        <Route path="/watch/:id" element={<WatchView lang={lang} />} />
        <Route path="/category/:id" element={
          <div className="app-container selection-red">
            <CategoryWrapper lang={lang} />
          </div>
        } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
