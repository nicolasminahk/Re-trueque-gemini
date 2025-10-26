import React, { useState } from 'react';
import { Match, Message } from '../types';
import { matches as mockMatches, currentUser } from '../data/mockData';
import { ChevronLeftIcon, PaperAirplaneIcon } from '../components/icons';

const formatTime = (date: Date) => {
  return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

interface ChatViewProps {
  match: Match;
  onBack: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ match, onBack }) => {
  const otherUser = match.users.find(u => u.id !== currentUser.id)!;
  const [messages, setMessages] = useState<Message[]>(match.messages);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim() === '') return;
    const msg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      text: newMessage,
      timestamp: new Date(),
    };
    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <div className="h-full w-full flex flex-col bg-gray-50">
      <header className="flex items-center p-4 border-b border-gray-200/80 bg-white/80 backdrop-blur-lg fixed top-0 left-0 right-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-200">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <img src={otherUser.profilePictureUrl} alt={otherUser.name} className="w-10 h-10 rounded-full ml-2" />
        <h2 className="text-lg font-bold ml-3 text-gray-800">{otherUser.name}</h2>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 pt-24 pb-28 space-y-2">
        {messages.map((msg, index) => (
          <div key={msg.id} className={`flex flex-col ${msg.senderId === currentUser.id ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${msg.senderId === currentUser.id ? 'bg-rose-500 text-white rounded-br-lg' : 'bg-white text-gray-800 rounded-bl-lg shadow-sm'}`}>
              <p>{msg.text}</p>
            </div>
             <span className="text-xs text-gray-400 mt-1 px-1">{formatTime(msg.timestamp)}</span>
          </div>
        ))}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-gray-200/80">
        <div className="flex items-center gap-2 max-w-md mx-auto">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe un mensaje..."
            className="w-full bg-gray-100 border-transparent rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-rose-400 text-base"
          />
          <button onClick={handleSend} className="bg-rose-500 text-white rounded-full p-3 flex-shrink-0 hover:bg-rose-600 transition-colors transform hover:scale-105">
            <PaperAirplaneIcon className="w-6 h-6" />
          </button>
        </div>
      </footer>
    </div>
  );
};


const Matches: React.FC = () => {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  if (selectedMatch) {
    return <ChatView match={selectedMatch} onBack={() => setSelectedMatch(null)} />;
  }

  return (
    <div className="h-full w-full flex flex-col pt-16">
      <header className="p-4 fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-b border-gray-200/80 z-10">
        <h1 className="text-3xl font-bold text-gray-900">Matches</h1>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 pb-24">
        <p className="text-gray-500 mb-4">Estos son tus matches. ¡Inicia una conversación para coordinar el trueque!</p>
        <div className="space-y-1">
          {mockMatches.map(match => {
            const otherUser = match.users.find(u => u.id !== currentUser.id)!;
            const lastMessage = match.messages[match.messages.length - 1];
            return (
              <div
                key={match.id}
                className="flex items-center p-3 rounded-2xl hover:bg-gray-100 cursor-pointer transition-colors"
                onClick={() => setSelectedMatch(match)}
              >
                <div className="relative">
                    <img src={otherUser.profilePictureUrl} alt={otherUser.name} className="w-16 h-16 rounded-full" />
                    <span className="absolute bottom-0 right-0 block h-4 w-4 rounded-full bg-green-400 border-2 border-white"></span>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">{otherUser.name}</h3>
                  <p className="text-sm text-gray-500 truncate">{lastMessage.senderId === currentUser.id ? 'Tú: ' : ''}{lastMessage.text}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-gray-400">{formatTime(lastMessage.timestamp)}</p>
                    <span className="text-xs bg-rose-500 text-white font-bold rounded-full px-2 py-0.5 mt-1 block">1</span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Matches;