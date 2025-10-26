import React, { useState } from 'react';
import { Item, User } from '../types';
import { items as allItems, users, currentUser } from '../data/mockData';
import { XIcon, HeartIcon, StarIcon, LocationMarkerIcon } from '../components/icons';

interface HomeProps {
  onMatch: (user: User, item: Item) => void;
}

const ItemCard = ({ item, active, user }: { item: Item, active: boolean, user: User | undefined }) => (
    <div className={`absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-in-out ${active ? 'transform scale-100' : 'transform scale-95 opacity-60'}`}>
        <div className="relative w-full h-full rounded-3xl shadow-2xl overflow-hidden bg-gray-200">
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end text-white">
                <h2 className="text-3xl font-bold tracking-tight">{item.name}</h2>
                <p className="opacity-90 mt-1 truncate">{item.description}</p>
                 <div className="flex items-center gap-4 mt-3">
                    <span className="bg-white/20 text-white text-xs font-semibold px-2 py-1 rounded-full">{item.condition}</span>
                    <div className="flex items-center text-white text-sm font-medium">
                        <LocationMarkerIcon className="w-4 h-4 mr-1.5 opacity-80" />
                        A 2 km de distancia
                    </div>
                </div>
                 {user && (
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/20">
                        <img src={user.profilePictureUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="font-semibold text-sm">{user.name}</p>
                            <p className="text-xs opacity-80">Ofrece este artículo</p>
                        </div>
                    </div>
                 )}
            </div>
        </div>
    </div>
);

const Home: React.FC<HomeProps> = ({ onMatch }) => {
  const [items, setItems] = useState<Item[]>(() => allItems.filter(i => i.userId !== currentUser.id));
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = (liked: boolean) => {
    if (currentIndex >= items.length) return;
    
    if (liked && Math.random() > 0.7) { // 30% chance of matching
        const matchedItem = items[currentIndex];
        const matchedUser = users.find(u => u.id === matchedItem.userId);
        if(matchedUser) {
           onMatch(matchedUser, matchedItem);
        }
    }
    
    setCurrentIndex(currentIndex + 1);
  };

  const currentItem = items[currentIndex];
  const nextItem = items[currentIndex + 1];

  const currentItemOwner = users.find(u => u.id === currentItem?.userId);
  const nextItemOwner = users.find(u => u.id === nextItem?.userId);


  return (
    <div className="w-full h-full flex flex-col bg-gray-100">
       <div className="flex-grow flex flex-col items-center justify-center p-4 pt-12 pb-28">
        <div className="w-full max-w-sm h-full max-h-[75vh] relative">
          {items.length > 0 && currentIndex < items.length ? (
            <>
              {nextItem && <ItemCard item={nextItem} active={false} user={nextItemOwner} />}
              {currentItem && <ItemCard item={currentItem} active={true} user={currentItemOwner} />}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-white rounded-3xl text-center p-8">
              <h2 className="text-2xl font-bold text-gray-800">¡Eso es todo por ahora!</h2>
              <p className="text-gray-500 mt-2">Vuelve más tarde para descubrir nuevos objetos y oportunidades de trueque cerca de ti.</p>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-24 left-0 right-0 flex justify-center items-center gap-4 px-4 pb-2">
        <button onClick={() => handleSwipe(false)} className="bg-white/80 backdrop-blur-md rounded-full p-4 shadow-lg text-yellow-500 transform hover:scale-110 transition-transform">
          <XIcon className="w-8 h-8" />
        </button>
        <button onClick={() => handleSwipe(true)} className="bg-white/80 backdrop-blur-md rounded-full p-6 shadow-lg text-rose-500 transform hover:scale-110 transition-transform">
          <HeartIcon className="w-10 h-10" />
        </button>
        <button className="bg-white/80 backdrop-blur-md rounded-full p-4 shadow-lg text-cyan-500 transform hover:scale-110 transition-transform">
          <StarIcon className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default Home;