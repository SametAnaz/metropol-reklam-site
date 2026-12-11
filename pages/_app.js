import '../styles/globals.css';
import { SessionProvider } from 'next-auth/react';
import { DefaultSeo } from 'next-seo';
import { Toaster } from 'react-hot-toast';
import SEO from '../next-seo.config';
import { Big_Shoulders, Figtree } from 'next/font/google';

const display = Big_Shoulders({
  subsets: ['latin', 'latin-ext'], weight: ['700', '800'], display: 'swap', variable: '--font-display', adjustFontFallback: false,
});
const body = Figtree({
  subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], display: 'swap', variable: '--font-body',
});

function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      <DefaultSeo {...SEO} />
      <div className={`${display.variable} ${body.variable}`}>
        <Component {...pageProps} />
      </div>
      <Toaster position="top-right" />
    </SessionProvider>
  );
}

export default App;
