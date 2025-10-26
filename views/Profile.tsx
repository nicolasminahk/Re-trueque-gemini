import React from 'react';
import { currentUser } from '../data/mockData';

const Profile: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col pt-16 pb-24">
      <header className="p-4 fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg flex justify-center items-center border-b border-gray-200/80 z-10">
        <h1 className="text-xl font-bold text-gray-900">Perfil</h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4">
        <div className="flex flex-col items-center mt-6 text-center">
          <img
            src={currentUser.profilePictureUrl}
            alt={currentUser.name}
            className="w-28 h-28 rounded-full border-4 border-white shadow-lg"
          />
          <h2 className="text-3xl font-bold mt-4 text-gray-800">{currentUser.name}</h2>
          <p className="text-gray-500 mt-1">Miembro desde 2024</p>
          <div className="flex gap-3 mt-6">
            <button className="bg-gray-200/80 text-gray-800 font-semibold py-2.5 px-6 rounded-full text-sm hover:bg-gray-300/80 transition-colors">Editar Perfil</button>
            <button className="bg-gray-200/80 text-gray-800 font-semibold py-2.5 px-6 rounded-full text-sm hover:bg-gray-300/80 transition-colors">Ajustes</button>
          </div>
        </div>
        
        <div className="mt-10">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Mis Objetos</h3>
            <div className="grid grid-cols-2 gap-4">
                {currentUser.items.map(item => (
                    <div key={item.id} className="rounded-2xl overflow-hidden shadow-sm bg-white group cursor-pointer">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"/>
                        <div className="p-3">
                            <h4 className="font-semibold text-sm truncate text-gray-800">{item.name}</h4>
                            <p className="text-xs text-gray-500">{item.condition}</p>
                        </div>
                    </div>
                ))}
                 <button className="rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 h-full flex-col hover:bg-gray-50 hover:border-gray-400 transition-colors">
                    <span className="text-4xl font-light">+</span>
                    <span className="font-semibold mt-1">Añadir objeto</span>
                </button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;