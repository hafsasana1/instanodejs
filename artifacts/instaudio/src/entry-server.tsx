import { renderToString } from 'react-dom/server';
import App from './App';

/**
 * Server-side render entry point, used only by scripts/prerender.js at build
 * time to produce real HTML markup for each route (so crawlers that don't
 * execute JavaScript still see full page content in the raw HTML source).
 */
export function render(url: string) {
  return renderToString(<App ssrPath={url} />);
}
