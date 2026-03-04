import { FAQ } from '@/types';

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'TAK ne sıklıkla yapılmalıdır?',
    answer: 'Genellikle günde 4-6 kez önerilir, ancak doktorunuzun tavsiyelerine göre bu sayı değişebilir. Mesane doluluk hissi ve sıvı alımınıza göre düzenlenmelidir.',
    category: 'Genel',
  },
  {
    id: '2',
    question: 'Kateterizasyon ağrılı mıdır?',
    answer: 'Doğru teknikle yapıldığında genellikle ağrısızdır. İlk başta hafif bir rahatsızlık hissedebilirsiniz, ancak zamanla alışırsınız. Kayganlaştırıcı jel kullanmak rahatlık sağlar.',
    category: 'Genel',
  },
  {
    id: '3',
    question: 'Hangi kateter tipini kullanmalıyım?',
    answer: 'Kateter seçimi doktorunuzun önerisine bağlıdır. Hidrofilik kaplamalı, jelli veya kuru kateterler mevcuttur. Her birinin avantajları farklıdır.',
    category: 'Ekipman',
  },
  {
    id: '4',
    question: 'Enfeksiyonu nasıl önleyebilirim?',
    answer: 'El hijyenine dikkat edin, steril kateter kullanın, kateterizasyon öncesi bölgeyi temizleyin ve yeterli sıvı tüketin. Herhangi bir belirti gördüğünüzde doktorunuza başvurun.',
    category: 'Hijyen',
  },
  {
    id: '5',
    question: 'Günlük su tüketimim ne kadar olmalı?',
    answer: 'Genel olarak günde 1.5-2 litre su içmeniz önerilir. Ancak doktorunuz farklı bir miktar önerebilir. Yeterli sıvı alımı enfeksiyon riskini azaltır.',
    category: 'Beslenme',
  },
  {
    id: '6',
    question: 'Seyahat ederken ne yapmalıyım?',
    answer: 'Yeterli kateter ve malzeme stoku bulundurun. Hijyenik mendil ve el dezenfektanı taşıyın. Uçuş öncesi kateterizasyon yapın ve engelli tuvaleti kullanma hakkınızı bilin.',
    category: 'Yaşam',
  },
  {
    id: '7',
    question: 'Kateterleri nasıl saklamalıyım?',
    answer: 'Kateterleri serin, kuru ve temiz bir yerde saklayın. Doğrudan güneş ışığından koruyun. Ambalajı açılmamış kateterlerin son kullanma tarihini kontrol edin.',
    category: 'Ekipman',
  },
  {
    id: '8',
    question: 'Ne zaman doktora başvurmalıyım?',
    answer: 'Ateş, idrar renginde değişiklik, yanma hissi, kan görülmesi veya kateter takamama durumunda hemen doktorunuza başvurun.',
    category: 'Acil',
  },
];

export const faqCategories = ['Tümü', 'Genel', 'Hijyen', 'Ekipman', 'Beslenme', 'Yaşam', 'Acil'];
