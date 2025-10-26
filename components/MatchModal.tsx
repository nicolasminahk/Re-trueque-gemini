import React from 'react';
import { User, Item } from '../types';
import { HeartIcon } from './icons';

interface MatchModalProps {
  currentUser: User;
  matchedUser: User;
  matchedItem: Item;
  onClose: () => void;
  onGoToChat: () => void;
}

const MatchModal: React.FC<MatchModalProps> = ({ currentUser, matchedUser, matchedItem, onClose, onGoToChat }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-sm text-center p-8 relative animate-fade-in-up">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
          ¡Es un Match!
        </h2>
        <p className="text-gray-600 mt-2 text-base">
          A <strong>{matchedUser.name}</strong> también le interesa uno de tus objetos.
        </p>

        <div className="flex justify-center items-center my-8 space-x-[-2rem]">
          <img src={currentUser.profilePictureUrl} className="w-28 h-28 rounded-full border-4 border-white shadow-lg" alt="You" />
          <div className="w-14 h-14 bg-rose-500 rounded-full flex items-center justify-center z-10 shadow-lg">
              <HeartIcon className="w-8 h-8 text-white"/>
          </div>
          <img src={matchedUser.profilePictureUrl} className="w-28 h-28 rounded-full border-4 border-white shadow-lg" alt={matchedUser.name} />
        </div>

        <div className="space-y-3">
          <button
            onClick={onGoToChat}
            className="w-full bg-rose-500 text-white font-bold py-3.5 rounded-full text-lg hover:bg-rose-600 transition transform hover:scale-105"
          >
            Enviar un Mensaje
          </button>
          <button
            onClick={onClose}
            className="w-full text-gray-600 font-bold py-3.5 rounded-full hover:bg-gray-100 transition"
          >
            Seguir Buscando
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchModal;