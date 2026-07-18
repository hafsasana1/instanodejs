import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Home from '@/pages/Home';
import HowItWorks from '@/pages/HowItWorks';
import FAQ from '@/pages/FAQ';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import DMCA from '@/pages/DMCA';
import Blog from '@/pages/Blog';
import HowToDownloadInstagramReelsAudio from '@/pages/blog/HowToDownloadInstagramReelsAudio';
import FindSongInInstagramReel from '@/pages/blog/FindSongInInstagramReel';
import Mp3VsM4aInstagramAudio from '@/pages/blog/Mp3VsM4aInstagramAudio';
import IsItLegalToDownloadInstagramAudio from '@/pages/blog/IsItLegalToDownloadInstagramAudio';
import InstagramReelsVsStoriesVsPostsAudio from '@/pages/blog/InstagramReelsVsStoriesVsPostsAudio';
import CreativeWaysToUseInstagramAudio from '@/pages/blog/CreativeWaysToUseInstagramAudio';
import SaveInstagramAudioForPodcastEditing from '@/pages/blog/SaveInstagramAudioForPodcastEditing';
import RoyaltyFreeAlternativesTrendingReelsAudio from '@/pages/blog/RoyaltyFreeAlternativesTrendingReelsAudio';
import Mp3VsWavVsFlacAudioFormat from '@/pages/blog/Mp3VsWavVsFlacAudioFormat';
import DownloadInstagramAudioIphone from '@/pages/blog/DownloadInstagramAudioIphone';
import DownloadInstagramAudioAndroid from '@/pages/blog/DownloadInstagramAudioAndroid';
import WhyInstagramAudioSoundsMuffled from '@/pages/blog/WhyInstagramAudioSoundsMuffled';
import SaveTrendingSoundInstagram from '@/pages/blog/SaveTrendingSoundInstagram';
import BestAudioEditingAppsInstagramCreators from '@/pages/blog/BestAudioEditingAppsInstagramCreators';
import HowToUseInstagramAudioInVideos from '@/pages/blog/HowToUseInstagramAudioInVideos';
import InstagramAudioDownloadHub from '@/pages/blog/InstagramAudioDownloadHub';
import InstagramReelsAudioDownload from '@/pages/InstagramReelsAudioDownload';
import InstagramStoriesAudioDownload from '@/pages/InstagramStoriesAudioDownload';
import InstagramHighlightsDownload from '@/pages/InstagramHighlightsDownload';
import {
  SUPPORTED_LANGS,
  getLangFromPath,
  stripLangFromPath,
  addLangToPath,
  getBrowserLang,
  LS_LANG_KEY,
  type Lang,
} from '@/lib/language';

const queryClient = new QueryClient();

// Routes that must only ever be served in English — no locale prefix allowed.
// Any attempt to visit e.g. /pt/contact or /es/blog will be immediately
// redirected to the plain English path.
const ENGLISH_ONLY_PREFIXES = ['/blog', '/about', '/contact', '/privacy', '/terms', '/dmca'];

const SITE_URL = 'https://getreelaudio.com';

/**
 * Placed inside WouterRouter so useLocation() returns the path WITHIN the
 * router base (i.e. already stripped of the lang prefix). If the current
 * page is English-only and the user somehow arrived via a locale URL:
 *  1. Immediately inject noindex + correct canonical so crawlers never
 *     waste crawl budget on or index this redirect URL.
 *  2. Then do the hard redirect for real browsers.
 */
function EnglishOnlyRedirect({ lang }: { lang: Lang }) {
  const [location] = useLocation();
  useEffect(() => {
    if (lang === 'en') return;
    const isEnglishOnly = ENGLISH_ONLY_PREFIXES.some(
      (p) => location === p || location.startsWith(p + '/')
    );
    if (isEnglishOnly) {
      // Step 1: Signal crawlers immediately before any redirect fires.
      // noindex prevents indexing this locale+English-only URL.
      let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, follow');

      // Point canonical at the correct English URL so crawlers know the
      // authoritative version even if they somehow reach this locale path.
      const englishUrl = `${SITE_URL}${location || '/'}`;
      let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonicalLink) canonicalLink.setAttribute('href', englishUrl);

      // Step 2: Redirect the actual browser to the English URL.
      // location is already the plain path without the lang prefix.
      window.location.replace(location || '/');
    }
  }, [lang, location]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/faq" component={FAQ} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/dmca" component={DMCA} />
      <Route path="/blog" component={Blog} />
      <Route
        path="/blog/how-to-download-audio-from-instagram-reels"
        component={HowToDownloadInstagramReelsAudio}
      />
      <Route path="/blog/find-song-in-instagram-reel" component={FindSongInInstagramReel} />
      <Route path="/blog/mp3-vs-m4a-instagram-audio" component={Mp3VsM4aInstagramAudio} />
      <Route
        path="/blog/is-it-legal-to-download-instagram-audio"
        component={IsItLegalToDownloadInstagramAudio}
      />
      <Route
        path="/blog/instagram-reels-vs-stories-vs-posts-audio"
        component={InstagramReelsVsStoriesVsPostsAudio}
      />
      <Route
        path="/blog/creative-ways-to-use-instagram-audio"
        component={CreativeWaysToUseInstagramAudio}
      />
      <Route
        path="/blog/save-instagram-audio-for-podcast-editing"
        component={SaveInstagramAudioForPodcastEditing}
      />
      <Route
        path="/blog/royalty-free-alternatives-trending-reels-audio"
        component={RoyaltyFreeAlternativesTrendingReelsAudio}
      />
      <Route
        path="/blog/mp3-vs-wav-vs-flac-audio-format"
        component={Mp3VsWavVsFlacAudioFormat}
      />
      <Route path="/blog/download-instagram-audio-iphone" component={DownloadInstagramAudioIphone} />
      <Route path="/blog/download-instagram-audio-android" component={DownloadInstagramAudioAndroid} />
      <Route path="/blog/why-instagram-audio-sounds-muffled" component={WhyInstagramAudioSoundsMuffled} />
      <Route path="/blog/save-trending-sound-instagram-before-it-disappears" component={SaveTrendingSoundInstagram} />
      <Route path="/blog/best-audio-editing-apps-instagram-creators" component={BestAudioEditingAppsInstagramCreators} />
      <Route path="/blog/how-to-use-instagram-audio-in-videos" component={HowToUseInstagramAudioInVideos} />
      <Route path="/blog/instagram-audio-download-hub" component={InstagramAudioDownloadHub} />
      <Route path="/instagram-reels-audio-download" component={InstagramReelsAudioDownload} />
      <Route path="/instagram-stories-audio-download" component={InstagramStoriesAudioDownload} />
      <Route path="/instagram-highlights-download" component={InstagramHighlightsDownload} />
      <Route component={NotFound} />
    </Switch>
  );
}

function LanguageAutoDetect({ lang }: { lang: Lang }) {
  const [location] = useLocation();

  useEffect(() => {
    if (lang !== 'en') return;

    const stored = localStorage.getItem(LS_LANG_KEY) as Lang | null;

    // User has a stored non-English preference: redirect to their locale URL.
    // e.g. visiting /faq with stored='es' → /es/faq
    // Bug fix: the previous code called addLangToPath then immediately stripped
    // the prefix it just added, making the navigate a no-op. Now we do a proper
    // hard redirect because changing the lang prefix requires a router-base change.
    if (stored && stored !== 'en' && (SUPPORTED_LANGS as readonly string[]).includes(stored)) {
      const targetPath = addLangToPath(location === '/' ? '' : location, stored as Lang);
      window.location.replace(targetPath || `/${stored}`);
      return;
    }

    // Nothing stored yet: detect from the browser's Accept-Language preference.
    if (stored) return; // stored === 'en', user explicitly chose English
    const detected = getBrowserLang();
    if (detected !== 'en') {
      localStorage.setItem(LS_LANG_KEY, detected);
      // Use replace so the browser's Back button skips the English version,
      // avoiding a redirect loop when users press Back.
      window.location.replace(addLangToPath(window.location.pathname, detected));
    }
  }, []);

  return null;
}

interface AppProps {
  ssrPath?: string;
}

function App({ ssrPath }: AppProps = {}) {
  const viteBase = import.meta.env.BASE_URL.replace(/\/$/, '');
  const currentPath = ssrPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const pathWithoutBase = currentPath.startsWith(viteBase)
    ? currentPath.slice(viteBase.length) || '/'
    : currentPath;

  const lang = getLangFromPath(pathWithoutBase);
  const routerBase = lang === 'en' ? viteBase : `${viteBase}/${lang}`;
  const ssrPathForRouter = ssrPath ? stripLangFromPath(ssrPath, lang) : undefined;

  const { i18n } = useTranslation();
  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang, i18n]);

  if (typeof window !== 'undefined' && i18n.language !== lang) {
    i18n.changeLanguage(lang);
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter
          base={routerBase}
          ssrPath={ssrPathForRouter}
        >
          <LanguageAutoDetect lang={lang} />
          <EnglishOnlyRedirect lang={lang} />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
