import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import Footer from '../components/Footer';
import { translations } from '../constants';

const staticCategories = [
  { id: 1, title: { en: "Now playing", hi: "अभी चल रहा है" }, image: "https://storage-asset.msi.com/event/2020/nb/Intel-Marvels-Avengers-Gaming-Bundle/images/kv-new1.png" },
  { id: 2, title: { en: "Popular", hi: "लोकप्रिय" }, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiLVIJZoCbZrWlcNkJ6zCirEJu0srRe3mczw&s" },
  { id: 3, title: { en: "Top rated", hi: "टॉप रेटेड" }, image: "https://i.etsystatic.com/18284891/r/il/9d88d8/6946543661/il_794xN.6946543661_8sh5.jpg" },
  { id: 4, title: { en: "Upcoming", hi: "आने वाला" }, image: "https://m.media-amazon.com/images/M/MV5BMGQ1ZGZmNTAtM2MyYi00NmZhLTkwYmYtNTNlZDRhMzU2ZTgwXkEyXkFqcGdeQW1yb3NzZXI@._V1_.jpg" }
];

const Home = ({ lang, setLang }) => {
  const t = translations[lang] || translations.en;
  const navigate = useNavigate();
  
  return (
    <div className="app-container selection-red">
      <Navbar 
        lang={lang} 
        setLang={setLang} 
      />
      
      <Hero lang={lang} onExplore={() => navigate('/explore')} translations={translations} />
      <main className="movie-container" id="movie-content">
        <section style={{ marginBottom: '3rem' }}>
          <div className="movie-grid">
            {staticCategories.map(cat => (
              <CategoryCard 
                key={cat.id} 
                category={cat} 
                lang={lang} 
                onClick={(category) => navigate(`/category/${category.id}`)}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer t={t} navigate={navigate} />
    </div>
  );
};

export default Home;
