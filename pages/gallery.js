import { useState } from 'react';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import useSWR from 'swr';
import axios from 'axios';
import { NextSeo } from 'next-seo';
import MainLayout from '../components/layouts/MainLayout';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import PhotoGrid, { CategoryFilters } from '../components/ui/PhotoGrid';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import { ALL_CATEGORIES, getCategoryNameById } from '../lib/categories';

const limit = 8;
const fetcher = url => axios.get(url).then(response => response.data);

export async function getStaticProps() {
  const filenames = await readdir(path.join(process.cwd(), 'public', 'gallery'));
  const ids = new Set(ALL_CATEGORIES.map(category => category.id));
  const aliases = {
    'isikli-yonlendirme': 'yonlendirme', 'isiksiz-kutu-harf': 'kutu-harf',
    'totem-vinil-germe': 'totem', baski: 'dijital-baski',
  };
  const counts = {};
  const staticImages = filenames.filter(name => /\.(jpe?g|png|webp|avif)$/i.test(name))
    .sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }))
    .map(filename => {
      const prefix = path.parse(filename).name.replace(/\d+$/, '');
      const category = ids.has(prefix) ? prefix : aliases[prefix] || 'diger';
      counts[category] = (counts[category] || 0) + 1;
      return { src: '/gallery/' + filename, title: getCategoryNameById(category) + ' ' + counts[category], category };
    });
  return { props: { staticImages } };
}

export default function Gallery({ staticImages }) {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('all');
  const { data, error } = useSWR(
    `/api/gallery?page=${page}&limit=${limit}${category === 'all' ? '' : '&category=' + category}`, fetcher
  );
  const local = category === 'all' ? staticImages : staticImages.filter(item => item.category === category);
  const remote = data?.images?.filter(item => item.blobUrl || item.imagePath);
  const useRemote = !error && remote?.length > 0;
  const count = useRemote ? data.pagination.totalCount : local.length;
  const pages = Math.max(1, Math.ceil(count / limit));
  const current = Math.min(page, pages);
  const offset = (current - 1) * limit;
  const items = (useRemote ? remote : local.slice(offset, offset + limit)).map(item => ({
    ...item, src: item.src || item.blobUrl || item.imagePath,
    category: ALL_CATEGORIES.find(entry => entry.id === item.category)?.name || item.category || 'Diğer',
  }));

  function changeCategory(id) {
    setCategory(id);
    setPage(1);
  }

  function changePage(number) {
    setPage(number);
    document.getElementById('gallery-results')?.scrollIntoView({ block: 'start' });
  }

  return (
    <MainLayout>
      <NextSeo
        title="Galeri | Metropol Reklam Kuşadası - Çalışmalarımız"
        description="Metropol Reklam'ın gerçekleştirdiği yüzden fazla tabela, dijital baskı, araç giydirme ve reklam projelerini galerimizde inceleyin. Kuşadası'nın en kapsamlı reklam galerisi."
        canonical="https://metropolreklam.net/gallery"
        openGraph={{
          url: 'https://metropolreklam.net/gallery',
          title: 'Metropol Reklam Galerisi | Projelerimiz ve Çalışmalarımız',
          description: 'Tabela, dijital baskı, araç giydirme ve daha fazlası. Metropol Reklam\'ın başarılı projelerini keşfedin.',
          images: [
            {
              url: 'https://metropolreklam.net/portfolio/kutuharf.jpg',
              width: 1200,
              height: 630,
              alt: 'Metropol Reklam Galeri',
            },
          ],
        }}
        additionalMetaTags={[{
          name: 'keywords',
          content: 'metropol reklam galeri, tabela çalışmaları, dijital baskı örnekleri, araç giydirme galeri, kuşadası reklam firması, tabela galerisi'
        }]}
      />

      <PageHeader image="/gallery/arac-giydirme1.jpeg" title="Galeri" description="Çalışmalarımızdan daha fazla örnekleri galeriden keşfedin" />
      <section id="gallery-results" className="work-container section-space scroll-mt-16">
        <SectionHeading label="Galeri" title="Çalışmalarımız" description="Metropol Reklam olarak gerçekleştirdiğimiz yüzden fazla projeyi sizlerle paylaşıyoruz" />
        <CategoryFilters categories={ALL_CATEGORIES} value={category} onChange={changeCategory} />
        <p className="mb-5 text-muted" role="status">{getCategoryNameById(category)} kategorisinde {count} çalışma</p>
        {items.length ? <PhotoGrid key={category + current} items={items} /> : <p>Bu kategoride henüz resim bulunmuyor.</p>}
        {count > 0 && <nav aria-label="Galeri sayfaları" className="mt-10 border-t border-line pt-6">
          <p className="mb-3 text-sm text-muted">{offset + 1}–{Math.min(offset + limit, count)} / {count} fotoğraf · Sayfa {current} / {pages}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button className="filter-chip" disabled={current === 1} onClick={() => changePage(current - 1)}>← Önceki</button>
            {Array.from({ length: pages }, (_, i) => i + 1).filter(n => n === 1 || n === pages || Math.abs(n - current) <= 2).map(n =>
              <button key={n} aria-label={'Sayfa ' + n} aria-current={n === current ? 'page' : undefined} className="filter-chip" onClick={() => changePage(n)}>{n}</button>
            )}
            <button className="filter-chip" disabled={current === pages} onClick={() => changePage(current + 1)}>Sonraki →</button>
            {pages > 5 && <label className="flex items-center gap-2">Sayfaya git:
              <select className="filter-chip" value={current} onChange={event => changePage(Number(event.target.value))}>
                {Array.from({ length: pages }, (_, i) => <option key={i} value={i + 1}>Sayfa {i + 1}</option>)}
              </select>
            </label>}
          </div>
        </nav>}
      </section>
      <CtaBand title="Sizin Projeniz de Burada Olabilir"
        description="Hayalinizdeki reklam projesini birlikte gerçekleştirelim. Ücretsiz keşif ve danışmanlık için hemen iletişime geçin."
        action="Proje Teklifi Alın">
        <Button href="/portfolio" variant="outline">Portföyümüzü İnceleyin</Button>
      </CtaBand>
    </MainLayout>
  );
}
