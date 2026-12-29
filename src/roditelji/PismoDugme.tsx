import { TEKST } from './tekst';

export default function PismoDugme({ cirilica, promijeni }: { cirilica: boolean; promijeni: () => void }) {
  return (
    <button type="button" onClick={promijeni} className="share-btn focus-ring print:hidden" lang={cirilica ? 'sr-Latn' : 'sr-Cyrl'}>
      {cirilica ? TEKST.pismoLat : TEKST.pismoCir}
    </button>
  );
}
