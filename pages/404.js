import MainLayout from '../components/layouts/MainLayout';
import Button from '../components/ui/Button';

export default function Custom404() {
  return (
    <MainLayout title="404 - Sayfa Bulunamadı | Metropol Reklam">
      <section className="section-space bg-ink text-paper">
        <div className="work-container">
          <p className="eyebrow text-primary">Metropol Reklam</p>
          <h1 className="display-heading lit-heading border-b border-primary pb-4 text-8xl md:text-9xl">404</h1>
          <p className="my-6 text-xl">Aradığınız sayfa bulunamadı! <br />Anasayfaya dönmek ister misiniz?</p>
          <div className="flex flex-wrap gap-3">
            <Button href="/" arrow>Anasayfaya Dön</Button>
            <Button href="/contact" variant="outline">İletişim</Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
