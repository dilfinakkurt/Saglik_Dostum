export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  phone: string;
  email: string;
  catheterType: string;
  frequency: string;
  createdAt: string;
}

export interface CathRecord {
  id: string;
  date: string;
  time: string;
  volume: number;
  notes: string;
  createdAt: string;
}

export interface WaterRecord {
  id: string;
  date: string;
  amount: number;
  createdAt: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  thumbnail: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ExpertMessage {
  id: string;
  text: string;
  sender: 'user' | 'expert';
  timestamp: string;
}
