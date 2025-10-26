
import { User, Item, ItemCondition, Match, Message } from '../types';

const usersData: Omit<User, 'items'>[] = [
  { id: 'user-1', name: 'Ana', profilePictureUrl: 'https://picsum.photos/seed/user1/200' },
  { id: 'user-2', name: 'Bruno', profilePictureUrl: 'https://picsum.photos/seed/user2/200' },
  { id: 'user-3', name: 'Carla', profilePictureUrl: 'https://picsum.photos/seed/user3/200' },
  { id: 'user-4', name: 'David', profilePictureUrl: 'https://picsum.photos/seed/user4/200' },
  { id: 'user-5', name: 'Elena', profilePictureUrl: 'https://picsum.photos/seed/user5/200' },
];

const itemsData: Omit<Item, 'location'>[] = [
  { id: 'item-1', userId: 'user-2', name: 'Lámpara Vintage', description: 'Lámpara de escritorio de los años 70, funciona perfectamente.', condition: ItemCondition.USED, imageUrl: 'https://picsum.photos/seed/item1/600/800' },
  { id: 'item-2', userId: 'user-3', name: 'Juego de Tazas', description: 'Set de 4 tazas de cerámica sin usar.', condition: ItemCondition.NEW, imageUrl: 'https://picsum.photos/seed/item2/600/800' },
  { id: 'item-3', userId: 'user-4', name: 'Mochila de Montaña', description: 'Mochila de 40L, ideal para senderismo. Poco uso.', condition: ItemCondition.USED, imageUrl: 'https://picsum.photos/seed/item3/600/800' },
  { id: 'item-4', userId: 'user-5', name: 'Libro de Cocina', description: 'Libro de recetas vegetarianas, como nuevo.', condition: ItemCondition.NEW, imageUrl: 'https://picsum.photos/seed/item4/600/800' },
  { id: 'item-5', userId: 'user-1', name: 'Patineta Clásica', description: 'Patineta con algunas marcas de uso pero funcional.', condition: ItemCondition.FAIR, imageUrl: 'https://picsum.photos/seed/item5/600/800' },
  { id: 'item-6', userId: 'user-1', name: 'Teclado Mecánico', description: 'Teclado para gaming con luces RGB.', condition: ItemCondition.USED, imageUrl: 'https://picsum.photos/seed/item6/600/800' },
  { id: 'item-7', userId: 'user-2', name: 'Planta de interior', description: 'Ficus grande en maceta de cerámica.', condition: ItemCondition.NEW, imageUrl: 'https://picsum.photos/seed/item7/600/800' },
];

// Let's assume user's location is somewhere in a city center
const USER_LOCATION = { lat: 40.416775, lng: -3.703790 };

// Function to generate random location near the user
const getRandomLocation = (lat: number, lng: number) => {
    const radius = 0.05; // ~5km radius
    return {
        lat: lat + (Math.random() - 0.5) * radius * 2,
        lng: lng + (Math.random() - 0.5) * radius * 2,
    };
};

export const items: Item[] = itemsData.map(item => ({
  ...item,
  location: getRandomLocation(USER_LOCATION.lat, USER_LOCATION.lng)
}));

export const users: User[] = usersData.map(user => ({
  ...user,
  items: items.filter(item => item.userId === user.id)
}));

export const currentUser = users[0];

const matchMessages: Message[] = [
    { id: 'msg-1', senderId: 'user-2', text: '¡Hola! Vi que te gustó mi lámpara. Tu patineta se ve genial.', timestamp: new Date(Date.now() - 1000 * 60 * 5) },
    { id: 'msg-2', senderId: 'user-1', text: '¡Sí! ¿Te parece si coordinamos para vernos mañana?', timestamp: new Date(Date.now() - 1000 * 60 * 4) },
    { id: 'msg-3', senderId: 'user-2', text: 'Claro, me viene bien por la tarde.', timestamp: new Date(Date.now() - 1000 * 60 * 3) }
];

export const matches: Match[] = [
    {
        id: 'match-1',
        users: [currentUser, users.find(u => u.id === 'user-2')!],
        items: [items.find(i => i.id === 'item-5')!, items.find(i => i.id === 'item-1')!],
        messages: matchMessages
    },
    {
        id: 'match-2',
        users: [currentUser, users.find(u => u.id === 'user-3')!],
        items: [items.find(i => i.id === 'item-6')!, items.find(i => i.id === 'item-2')!],
        messages: [{ id: 'msg-4', senderId: 'user-3', text: 'Hola! Me interesa tu teclado', timestamp: new Date()}]
    }
];
