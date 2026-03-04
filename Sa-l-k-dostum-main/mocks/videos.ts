import { Video } from '@/types';

export const videos: Video[] = [
  {
    id: '1',
    title: 'TAK Nedir? Temel Bilgiler',
    description: 'Temiz aralıklı kateterizasyon hakkında temel bilgiler ve genel bakış.',
    duration: '5:30',
    category: 'Başlangıç',
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=250&fit=crop',
  },
  {
    id: '2',
    title: 'Hijyen Kuralları',
    description: 'Kateterizasyon öncesi ve sonrası hijyen adımları.',
    duration: '4:15',
    category: 'Hijyen',
    thumbnail: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=250&fit=crop',
  },
  {
    id: '3',
    title: 'Doğru Kateter Seçimi',
    description: 'Farklı kateter tipleri ve sizin için en uygun olanı seçme rehberi.',
    duration: '6:45',
    category: 'Teknik',
    thumbnail: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=250&fit=crop',
  },
  {
    id: '4',
    title: 'Uygulama Adımları',
    description: 'Adım adım kateterizasyon uygulama rehberi.',
    duration: '8:20',
    category: 'Teknik',
    thumbnail: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=250&fit=crop',
  },
  {
    id: '5',
    title: 'Seyahatte TAK',
    description: 'Seyahat ederken kateterizasyon ipuçları ve hazırlıklar.',
    duration: '3:50',
    category: 'Yaşam',
    thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop',
  },
  {
    id: '6',
    title: 'Sık Yapılan Hatalar',
    description: 'Kateterizasyonda sık yapılan hatalar ve bunlardan kaçınma yolları.',
    duration: '5:10',
    category: 'Başlangıç',
    thumbnail: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=250&fit=crop',
  },
];

export const videoCategories = ['Tümü', 'Başlangıç', 'Hijyen', 'Teknik', 'Yaşam'];
