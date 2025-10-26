
export enum ItemCondition {
  NEW = 'Nuevo',
  USED = 'Usado',
  FAIR = 'Regular',
}

export interface Item {
  id: string;
  userId: string;
  name: string;
  description: string;
  condition: ItemCondition;
  imageUrl: string;
  location: {
    lat: number;
    lng: number;
  };
}

export interface User {
  id: string;
  name: string;
  profilePictureUrl: string;
  items: Item[];
}

export interface Match {
  id: string;
  users: [User, User];
  items: [Item, Item];
  messages: Message[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export type View = 'LOGIN' | 'HOME' | 'MATCHES' | 'PROFILE';
