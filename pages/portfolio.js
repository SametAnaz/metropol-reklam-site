import CtaBand from '../components/ui/CtaBand';
import { NextSeo } from 'next-seo';
import MainLayout from '../components/layouts/MainLayout';
import PageHeader from '../components/ui/PageHeader';
import { useState } from 'react';
import PhotoGrid, { CategoryFilters } from '../components/ui/PhotoGrid';
import Reviews from '../components/home/Reviews';

// Portfolio projeleri - Buradan içerikleri düzenleyebilirsiniz
const projects = [

  {
    id: 1,
    title: 'Işıklı Kutu Harf Tabela',
    category: 'Tabela',
    description: 'Göz alıcı ışıklı kutu harf tabela, markanızı gece ve gündüz öne çıkarır. Yüksek görünürlüğüyle dikkat çeker, işletmenizin profesyonel ve davetkar bir imaja sahip olmasını sağlar.',
    src: '/portfolio/kutuharf.jpg'
  },
  {
    id: 2,
    title: 'Neon Yazı Tabela',
    category: 'Tabela',
    description: 'Motivasyonu ve enerjiyi mekâna yansıtan bu neon tabela, parlak renkleri ve dinamik tasarımıyla ortamda fark yaratır. Özellikle spor salonları için ideal olan bu çözüm, müşteri ilgisini anında üzerine çekiyor.',
    src: '/portfolio/neon_tabela.jpg'
  },

  {
    id: 3,
    title: 'Dış Cephe Giydirme',
    category: 'Dijital Baskı',
    description: 'Büyük projeler için etkili tanıtım! Bu dev vinil cephe afişi, projelerinizi şehirde en iyi şekilde öne çıkarır ve dikkat çekici görsellerle potansiyel müşterilerinizin ilgisini anında yakalar.',
    src: '/portfolio/cephe_giydirme.jpg'
  },
  {
    id: 4,
    title: 'Dijital Baskı Uygulaması',
    category: 'Dijital Baskı',
    description: 'Yüksek çözünürlüklü dijital baskı ile tanıtımınızı profesyonel ve göz alıcı şekilde hazırlayın. Dayanıklı malzeme ve canlı renkler sayesinde markanız her ortamda fark edilir.',
    src: '/portfolio/dijital_baski.jpg'
  },

  {
    id: 5,
    title: 'Kurumsal Araç Giydirme',
    category: 'Araç Giydirme',
    description: 'Markanızı yolda da konuşturun! Bu özel tasarım tam araç kaplama çalışması, kurumsal kimliğinizi güçlü bir şekilde yansıtarak her yolculuğu bir reklam fırsatına dönüştürür. Filo ve bireysel çözümlerle fark yaratın.',
    src: '/portfolio/arac_giydirme.jpg'
  },
  {
    id: 6,
    title: 'Ticari Araç Giydirme',
    category: 'Araç Giydirme',
    description: 'Ticari araçlar için etkili reklam ve tanıtım amaçlı araç giydirme hizmeti.',
    src: '/portfolio/arac_kaplama2.jpg'
  },
  {
    id: 7,
    title: 'Kişisel Araç Giydirme',
    category: 'Araç Giydirme',
    description: 'Aracınıza karakter katmak ve sıradanlıktan ayrışmak için uygulanan bu kişisel araç giydirme, tarzınızı yolda da göstermenin en etkili yoludur. Fark yaratan tasarım seçenekleriyle öne çıkın.',
    src: '/portfolio/arac_kaplama3.jpg'
  },

  {
    id: 8,
    title: 'Dış Mekan Yönlendirme Sistemi',
    category: 'Yönlendirme',
    description: 'İş yeriniz için profesyonel iç mekan yönlendirme ve bilgilendirme sistemleri. Ziyaretçilerin kolayca yön bulmasını sağlayan tasarımlar.',
    src: '/gallery/yonlendirme1.jpeg'
  },
  {
    id: 9,
    title: 'Restoran - Cafe Yönlendirme Tabelaları',
    category: 'Yönlendirme',
    description: 'Restoran ve cafeler için yönlendirme ve bilgilendirme çözümleri.',
    src: '/gallery/menu1.jpeg'
  },

  {
    id: 10,
    title: 'Işıklı Sahne Platformu',
    category: 'Konsept Tasarım',
    description: 'Konser, etkinlik ve tanıtımlar için tasarlanan bu ışıklı sahne platformu, modern görüntüsü ve parlak detaylarıyla dikkat çeker. Mekâna enerji katar ve markanızı sahnede öne çıkarır.',
    src: '/portfolio/sahne_konsept.jpg'
  },
  {
    id: 11,
    title: 'Kişiye Özel Tasarım Masa Oyun Seti',
    category: 'Konsept Tasarım',
    description: 'Taraftarlara özel baskı ile hazırlanan bu masa oyunu, hem eğlenceli hem de dekoratif bir deneyim sunar. Kaliteli malzeme ve canlı görsellerle kişisel zevkinizi yansıtın.',
    src: '/portfolio/konsept1.jpg'
  },

  {
    id: 12,
    title: 'Kurumsal Promosyon Ürünleri',
    category: 'Promosyon',
    description: 'Şirketler için özel tasarım kurumsal promosyon ürünleri ve hediyeler. Markanızı müşterilerinizin günlük hayatına taşıyacak kalem, defter, çanta gibi kaliteli ve kullanışlı promosyon ürünleriyle fark yaratın.',
    src: '/gallery/promosyon5.jpeg'
  },
  {
    id: 13,
    title: 'Festival Etkinlik Ürünleri',
    category: 'Promosyon',
    description: 'Festival ve etkinlikler için özel tasarım promosyon ürünleri ve tanıtım malzemeleri. Katılımcıların etkinliğinizi hatırlamalarını sağlayacak, markanızı güçlendirecek özel tasarlanmış promosyon ürünleri.',
    src: '/gallery/promosyon1.jpeg'
  },

  {
    id: 14,
    title: 'Okul Giriş Tabelası',
    category: 'Okul Tabelaları',
    description: 'MEB standartlarına uygun, uzun ömürlü tabelalar eğitim kurumlarının ciddiyetini vurgular. Okulunuzun adını uzaktan bile kolayca fark ettirir, prestij kazandırır ve güven yaratır.',
    src: '/portfolio/okul_tabela1.jpg'
  },
 {
    id: 15,
    title: 'Atatürk Köşesi Tasarımı',
    category: 'Okul Tabelaları',
    description: 'Modern ışıklandırma ile hazırlanan Atatürk köşesi, kurumunuzun girişinde etkileyici ve anlamlı bir atmosfer yaratır.',
    src: '/portfolio/ataturk_kosesi.jpg'
  },

  {
    id: 16,
    title: 'Okul İç Mekan Yönlendirme',
    category: 'Okul Tabelaları',
    description: 'Tarihi anlatıları ve görselleri bir araya getiren bu duvar tasarımı, okullarda hem bilgilendirici hem de ilham verici bir ortam sunar.',
    src: '/portfolio/okul_tabela2.jpg'
  }

];

// Categories for filter
const categories = [
  'Tümü',
  'Tabela',
  'Dijital Baskı',
  'Araç Giydirme',
  'Yönlendirme',
  'Konsept Tasarım',
  'Promosyon',
  'Okul Tabelaları',
];

const filters = categories.map(name => ({ id: name, name }));

export default function PortfolioPage() {
  const [category, setCategory] = useState('Tümü');
  const items = category === 'Tümü' ? projects : projects.filter(item => item.category === category);
  return (
    <MainLayout>
      <NextSeo
        title="Portfolyo | Metropol Reklam Kusadasi - Tabela ve Reklam Projeleri"
        description="Kuşadası Metropol Reklam tarafından tamamlanan tabela, dijital baskı ve reklam projeleri. Referanslarımızı ve önceki çalışmalarımızı inceleyin."
        canonical="https://metropolreklam.net/portfolio"
        openGraph={{
          url: 'https://metropolreklam.net/portfolio',
          title: 'Portfolyo - Metropol Reklam Kusadasi Projeleri',
          description: 'Kuşadası\\\'nda gerçekleştirdiğimiz başarılı tabela, reklam ve dijital baskı projelerimizden örnekler.',
        }}
        additionalMetaTags={[{
          name: 'keywords',
          content: 'kuşadası tabela projeleri, kuşadası reklam portfolyo, metropol reklam referanslar, dijital baskı örnekleri kuşadası, tamamlanmış tabela işleri kuşadası'
        }]}
      />
      <PageHeader image="/gallery/kurumsal4.jpeg"
        title="Portfolyo"
        description="Yılların tecrübesiyle tamamladığımız projeleri inceleyin"
      />

      <section className="work-container section-space">
        <CategoryFilters categories={filters} value={category} onChange={setCategory} />
        <PhotoGrid key={category} items={items} portfolio />
      </section>
      <Reviews href="/contact" />
      <CtaBand title="Projeniz İçin Teklif Alın"
        description="Siz de markanızı öne çıkaracak profesyonel çözümlerimizden faydalanmak ister misiniz?"
        action="Ücretsiz Teklif Alın" />
    </MainLayout>
  );
}
