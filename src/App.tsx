import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import NotFound from './pages/NotFound';
import { LOCALES, localeInfo } from './i18n/config';
import { LocaleProvider } from './i18n/LocaleContext';
import { detectLocaleFromPath } from './i18n/clientDictionaries';
import { preloadWorksheetTexts } from './i18n/useWorksheetLocale';
import { localeBase } from './i18n/paths';
import { LEKTIRE_SLUG, hasLektire } from './lektire/types';
import { RODITELJI_SLUG, VECERAS_SLUG, hasRoditelji } from './roditelji/types';
import { categoriesFor, WORKSHEET_CATEGORY_SLUGS } from './games/categories';

// Članak (react-markdown), O meni, igre/radni listovi i Škole u svetu su zasebni chunk-ovi — ne usporavaju početnu i listu.
// Tekst listova kreće zajedno sa kodom stranice, da se ne čeka jedno pa drugo.
function withTexts<T>(page: Promise<T>): Promise<T> {
  void preloadWorksheetTexts(detectLocaleFromPath(window.location.pathname));
  return page;
}

const BlogPost = lazy(() => import('./pages/BlogPost'));
const About = lazy(() => import('./pages/About'));
const Games = lazy(() => import('./pages/Games'));
const GamePlay = lazy(() => import('./pages/GamePlay'));
const WorksheetsPage = lazy(() => withTexts(import('./pages/WorksheetsPage')));
const Worksheet = lazy(() => withTexts(import('./pages/Worksheet')));
const WorksheetCategoryPage = lazy(() => withTexts(import('./pages/WorksheetCategoryPage')));
const MathGenerator = lazy(() => withTexts(import('./pages/MathGenerator')));
const World = lazy(() => import('./pages/World'));
const Country = lazy(() => import('./pages/Country'));
const Lektire = lazy(() => import('./pages/Lektire'));
const Tests = lazy(() => import('./pages/Tests'));
const Classroom = lazy(() => import('./pages/Classroom'));
const Parents = lazy(() => import('./pages/Parents'));
const ParentTopic = lazy(() => import('./pages/ParentTopic'));
const ParentsTonight = lazy(() => import('./pages/ParentsTonight'));
const Copyright = lazy(() => import('./pages/Copyright'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Contact = lazy(() => import('./pages/Contact'));

// Isti skup ruta za svaki jezik: srpski bez prefiksa (`/blog`), ostali sa njim (`/en/blog`).
export default function App() {
  return (
    <Routes>
      {LOCALES.map((locale) => (
        <Route
          key={locale}
          path={localeBase(locale) || '/'}
          element={
            <LocaleProvider locale={locale}>
              <Layout />
            </LocaleProvider>
          }
        >
          <Route index element={<Home />} />
          <Route path="index.html" element={<Home />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path={localeInfo[locale].aboutSlug} element={<About />} />
          <Route path={localeInfo[locale].worksheetSlug} element={<WorksheetsPage />} />
          <Route path={`${localeInfo[locale].worksheetSlug}/${localeInfo[locale].mathGeneratorSlug}`} element={<MathGenerator />} />
          {/* Statične rute tema imaju prednost nad :sheetId (slugovi sa crticom, id-jevi listova camelCase). */}
          {categoriesFor(locale).map((category) => (
            <Route
              key={category}
              path={`${localeInfo[locale].worksheetSlug}/${WORKSHEET_CATEGORY_SLUGS[locale][category]}`}
              element={<WorksheetCategoryPage category={category} />}
            />
          ))}
          <Route path={`${localeInfo[locale].worksheetSlug}/:sheetId`} element={<Worksheet />} />
          <Route path="bojanke" element={<WorksheetsPage />} />
          <Route path="bojanke/:sheetId" element={<Worksheet />} />
          <Route path={localeInfo[locale].gamesSlug} element={<Games />} />
          <Route path={`${localeInfo[locale].gamesSlug}/:gameId`} element={<GamePlay />} />
          <Route
            path={`${localeInfo[locale].gamesSlug}/${localeInfo[locale].worksheetSlug}/:sheetId`}
            element={<Worksheet />}
          />
          <Route path={localeInfo[locale].worldSlug} element={<World />} />
          <Route path={`${localeInfo[locale].worldSlug}/:countryId`} element={<Country />} />
          <Route path={localeInfo[locale].copyrightSlug} element={<Copyright />} />
          <Route path={localeInfo[locale].privacySlug} element={<Privacy />} />
          <Route path={localeInfo[locale].contactSlug} element={<Contact />} />
          {hasRoditelji(locale) && <Route path="provjere" element={<Tests />} />}
          {hasRoditelji(locale) && <Route path="ucionica" element={<Classroom />} />}
          {hasLektire(locale) && <Route path={LEKTIRE_SLUG} element={<Lektire />} />}
          {hasRoditelji(locale) && (
            <Route path={RODITELJI_SLUG}>
              <Route index element={<Parents />} />
              <Route path={VECERAS_SLUG} element={<ParentsTonight />} />
              <Route path=":temaSlug" element={<ParentTopic />} />
            </Route>
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      ))}
    </Routes>
  );
}
