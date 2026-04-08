import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { CATEGORIES, BUSINESSES, Category } from './data/businesses';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BusinessCard from './components/BusinessCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const filteredBusinesses = useMemo(() => {
    if (activeCategory === 'All') return BUSINESSES;
    return BUSINESSES.filter(b => b.category === activeCategory);
  }, [activeCategory]);

  const currentHeroImage = useMemo(() => {
    if (activeCategory === 'All') return 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7d6e1024-0d13-4623-9238-4f498ca78b53/semera-city-hero-cc0ba030-1775678685764.webp';
    const cat = CATEGORIES.find(c => c.name === activeCategory);
    return cat?.image || 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7d6e1024-0d13-4623-9238-4f498ca78b53/semera-city-hero-cc0ba030-1775678685764.webp';
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-slate-200">
      <Navbar />
      
      <Hero 
        title={activeCategory === 'All' ? "Discover Semera City" : `${activeCategory} in Semera`}
        subtitle={activeCategory === 'All' ? "Your essential guide to hotels, hospitals, and shops in the capital of Afar region." : `Find the best ${activeCategory.toLowerCase()} in Semera city with ease.`}
        backgroundImage={currentHeroImage}
      />

      <main className="container mx-auto px-4 py-12 -mt-16 relative z-30">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 md:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Local Directory</h2>
              <p className="text-slate-500">Explore essential services and businesses</p>
            </div>
            
            <Tabs 
              defaultValue="All" 
              className="w-full md:w-auto"
              onValueChange={(val) => setActiveCategory(val as Category | 'All')}
            >
              <TabsList className="grid grid-cols-4 w-full md:w-[400px] h-11 bg-slate-100 p-1">
                <TabsTrigger value="All" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">All</TabsTrigger>
                {CATEGORIES.map(cat => (
                  <TabsTrigger 
                    key={cat.name} 
                    value={cat.name}
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm flex items-center gap-2"
                  >
                    <cat.icon className="w-3.5 h-3.5 hidden sm:inline" />
                    {cat.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBusinesses.map((business, index) => (
              <BusinessCard 
                key={business.id} 
                business={business} 
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredBusinesses.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-slate-500 text-lg">No businesses found in this category.</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => setActiveCategory('All')}
            >
              Show all listings
            </Button>
          </motion.div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-white/10 p-1.5 rounded-lg">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Semera<span className="text-slate-400 font-light">Guide</span></span>
          </div>
          <p className="max-w-md mx-auto mb-8">
            Providing reliable information for residents and visitors of Semera City, Afar, Ethiopia.
          </p>
          <div className="flex justify-center gap-6 mb-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">About Us</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="pt-8 border-t border-slate-800 text-xs">
            &copy; {new Date().getFullYear()} Semera Local Directory. All rights reserved.
          </div>
        </div>
      </footer>
      
      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;