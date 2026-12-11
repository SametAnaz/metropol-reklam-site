import { productCategories } from './siteContent';

const ranges = [
  {
    id: 'totem-tabela', title: 'Totem Tabelalar', image: '/gallery/totem8.jpeg',
    description: 'İşletmenizi uzaktan fark edilir kılan ve dikkat çeken sağlam yapıdaki totem tabelalar.',
    features: ['Işıklı Totemler', 'Işıksız Totemler', 'Dijital Ekranlı Totemler', 'Yön Gösterici Totemler'],
  },
  {
    id: 'isikli-tabela', title: 'Işıklı Tabelalar', image: '/gallery/led-tabela2.jpeg',
    description: 'Gece ve gündüz dikkat çeken, markanızı öne çıkaran modern ışıklı tabela sistemleri.',
    features: ['LED Tabelalar', 'Neon Tabelalar', 'Lightbox Tabelalar', 'Çift Taraflı Tabelalar'],
  },
  {
    id: 'isiksiz-tabela', title: 'Işıksız Tabelalar', image: '/gallery/isiksiz-vinil3.jpeg',
    description: 'Klasik ve dayanıklı, her bütçeye uygun kurumsal ışıksız tabela sistemleri.',
    features: ['Vinil Tabelalar', 'Branda Tabelalar', 'Metal Tabelalar', 'Ahşap Tabelalar'],
  },
  {
    id: 'kutu-harf', title: 'Kutu Harfler', image: '/gallery/kutu-harf2.jpeg',
    description: 'Şık ve profesyonel görünüm sağlayan 3 boyutlu kutu harf çözümleri.',
    features: ['Pleksi Kutu Harf', 'Alüminyum Kutu Harf', 'Paslanmaz Kutu Harf', 'LED Kutu Harf'],
  },
  {
    id: 'yonlendirme', title: 'Yönlendirme Sistemleri', image: '/gallery/isikli-yonlendirme2.jpeg',
    description: 'İç ve dış mekan için fonksiyonel yönlendirme ve bilgilendirme tabelaları.',
    features: ['Kapı İsimlikleri', 'Koridor Yönlendirmeleri', 'Kat Planları', 'Dış Mekan Yönlendirmeleri'],
  },
  {
    id: 'arac-giydirme', title: 'Araç Giydirme Ürünleri', image: '/gallery/arac-giydirme1.jpeg',
    description: 'Araçlarınız için özel tasarlanmış reklam ve tanıtım ürünleri.',
    features: ['Tam Araç Folyo', 'Parçalı Giydirme', 'Mıknatıslı Levhalar', 'Geçici Uygulamalar'],
  },
  {
    id: 'promosyon', title: 'Promosyon Ürünleri', image: '/gallery/promosyon5.jpeg',
    description: 'Markanızı tanıtmak için özel tasarımlı promosyon ve reklam ürünleri.',
    features: ['Kurumsal Hediyeler', 'Ofis Malzemeleri', 'Tekstil Ürünleri', 'Fuarlar İçin Ürünler'],
  },
  {
    id: 'dijital-baski', title: 'Dijital Baskı Ürünleri', image: '/gallery/dijital-baski3.jpeg',
    description: 'Yüksek kalitede dijital baskı çözümleri ve ürünleri.',
    features: ['Branda Baskı', 'Poster ve Afiş', 'Folyo Baskı', 'Billboard ve Raket'],
  },
];

const homeIds = {
  'isikli-tabela': 'tabela',
  'arac-giydirme': 'arac-reklamlari',
  'totem-tabela': 'totem-tabela',
  yonlendirme: 'yonlendirme',
};

const detailedRanges = ranges.map(range => {
  const home = productCategories.find(item => item.id === homeIds[range.id]);
  if (!home) return range;
  return {
    ...home, image: range.image,
    groups: [...(home.subcategories || []), range],
    legacyId: home.id !== range.id ? range.id : undefined,
  };
});

export const catalogue = [
  ...detailedRanges,
  ...productCategories.filter(home => !detailedRanges.some(range => range.id === home.id)),
];
