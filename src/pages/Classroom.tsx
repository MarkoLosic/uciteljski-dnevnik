import MaterialCredit from '../components/MaterialCredit';
import { useEffect, useRef, useState } from 'react';
import { Maximize, Minimize } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';
import { pageMeta } from '../lib/seo';
import './tools.css';

function shuffle<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
const primary = 'btn btn-primary';
const secondary = 'btn btn-ghost';
const two = (x: number) => String(x).padStart(2, '0');
function Slider({
  title,
  value,
  min = 0,
  max,
  change,
}: {
  title: string;
  value: number;
  min?: number;
  max: number;
  change: (x: number) => void;
}) {
  return (
    <label>
      {title} · {value}
      <input type="range" min={min} max={max} value={value} onChange={(e) => change(+e.target.value)} />
    </label>
  );
}
function Timer() {
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(300);
  const [end, setEnd] = useState(0);
  useEffect(() => {
    if (!end) return;
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) setEnd(0);
    }, 200);
    return () => clearInterval(id);
  }, [end]);
  return (
    <>
      <div className="board-number" role="timer">
        {two(Math.floor(seconds / 60))}:{two(seconds % 60)}
      </div>
      <p role="status">{!seconds ? 'Vrijeme je isteklo!' : ''}</p>
      <progress className="w-full accent-accent" max={minutes * 60} value={seconds} />
      <Slider
        title="Minuta"
        value={minutes}
        min={1}
        max={60}
        change={(n) => {
          setEnd(0);
          setMinutes(n);
          setSeconds(n * 60);
        }}
      />
      <button
        className={primary}
        disabled={!seconds}
        onClick={() => setEnd(end ? 0 : Date.now() + seconds * 1000)}
      >
        {end ? 'Pauza' : seconds === minutes * 60 ? 'Pokreni' : 'Nastavi'}
      </button>
      <button
        className={secondary}
        onClick={() => {
          setEnd(0);
          setSeconds(minutes * 60);
        }}
      >
        Vrati na početak
      </button>
    </>
  );
}
function Clock() {
  const [time, setTime] = useState(555);
  const h = Math.floor(time / 60),
    m = time % 60;
  return (
    <>
      <svg viewBox="-110 -110 220 220" className="mx-auto w-full max-w-[38vh]" aria-label="Analogni sat">
        <circle r="105" stroke="currentColor" strokeWidth="2" fill="var(--surface-2)" />
        {Array.from({ length: 60 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 6 + ')'}>
            <path d={i % 5 ? 'M0 -101v4' : 'M0 -101v9'} stroke="currentColor" />
            {i % 5 === 0 && (
              <text
                y="-79"
                textAnchor="middle"
                dominantBaseline="middle"
                transform={'rotate(' + -i * 6 + ' 0 -79)'}
                fill="currentColor"
              >
                {i / 5 || 12}
              </text>
            )}
          </g>
        ))}
        <path
          strokeWidth="7"
          strokeLinecap="round"
          stroke="currentColor"
          d="M0 0V-51"
          transform={'rotate(' + time / 2 + ')'}
        />
        <path
          strokeWidth="4"
          strokeLinecap="round"
          stroke="var(--accent)"
          d="M0 0V-72"
          transform={'rotate(' + m * 6 + ')'}
        />
      </svg>
      <strong className="text-4xl">
        {two(h || 12)}:{two(m)}
      </strong>
      <Slider title="Sati" min={1} max={12} value={h || 12} change={(n) => setTime((n % 12) * 60 + m)} />
      <Slider title="Minute" value={m} max={59} change={(n) => setTime(h * 60 + n)} />
      <button className={secondary} onClick={() => setTime((time + 5) % 720)}>
        + 5 minuta
      </button>
    </>
  );
}
function NumberLine() {
  const [n, setN] = useState(6);
  const start = Math.max(0, Math.min(90, n - 5));
  return (
    <>
      <div className="board-number">{n}</div>
      <div className="my-6 flex justify-between border-t-2">
        {Array.from({ length: 11 }, (_, i) => (
          <button
            className="min-h-12 flex-1 border-t-4 text-[clamp(14px,3vw,32px)] aria-pressed:border-accent aria-pressed:text-accent"
            aria-pressed={n === start + i}
            key={i}
            onClick={() => setN(start + i)}
          >
            {start + i}
          </button>
        ))}
      </div>
      {[-10, -1, 1, 10].map((step) => (
        <button
          className={secondary}
          key={step}
          disabled={n + step < 0 || n + step > 100}
          onClick={() => setN(n + step)}
        >
          {step > 0 ? '+' : ''}
          {step}
        </button>
      ))}
    </>
  );
}
function Abacus() {
  const [n, setN] = useState(123);
  return (
    <>
      <div className="board-number">{n}</div>
      {[100, 10, 1].map((place, i) => {
        const digit = Math.floor(n / place) % 10;
        return (
          <div className="my-4" key={place}>
            <p>
              {['Stotine', 'Desetice', 'Jedinice'][i]} · {digit}
            </p>
            <div className="flex items-center justify-center">
              <button
                className={secondary}
                aria-label={'Oduzmi ' + place}
                disabled={!digit}
                onClick={() => setN(n - place)}
              >
                −
              </button>
              {Array.from({ length: 9 }, (_, j) => (
                <span
                  key={j}
                  className="aspect-square w-[8%] max-w-12 rounded-full border border-line-strong"
                  style={{
                    background:
                      j < digit ? ['var(--cat-orange)', 'var(--cat-blue)', 'var(--accent)'][i] : undefined,
                  }}
                />
              ))}
              <button
                className={secondary}
                aria-label={'Dodaj ' + place}
                disabled={digit === 9}
                onClick={() => setN(n + place)}
              >
                +
              </button>
            </div>
          </div>
        );
      })}
      <button className={secondary} onClick={() => setN(0)}>
        Postavi na nulu
      </button>
    </>
  );
}
function Fraction() {
  const [parts, setParts] = useState(4),
    [n, setN] = useState(3);
  return (
    <>
      <div
        className="mx-auto aspect-square w-full max-w-[36vh] rounded-full border border-line-strong"
        style={{
          background:
            'repeating-conic-gradient(var(--bg) 0deg 1deg,transparent 1deg ' +
            360 / parts +
            'deg), conic-gradient(var(--accent) ' +
            (100 * n) / parts +
            '%,var(--surface-2) 0)',
        }}
      />
      <p className="text-5xl font-bold">
        {n} / {parts}
      </p>
      <Slider
        title="Jednakih dijelova"
        value={parts}
        min={2}
        max={12}
        change={(v) => {
          setParts(v);
          setN(Math.min(n, v));
        }}
      />
      <Slider title="Obojenih dijelova" value={n} max={parts} change={setN} />
    </>
  );
}
const money = (v: number) => (v / 100).toFixed(2).replace('.', ',') + ' KM';
function Money() {
  const [coins, setCoins] = useState<number[]>([]);
  const [price, setPrice] = useState(5);
  const amount = coins.reduce((a, b) => a + b, 0),
    balance = amount - price * 100;
  return (
    <>
      <Slider title="Cijena u KM" min={1} max={100} value={price} change={setPrice} />
      <p className="my-5 text-4xl font-semibold">{money(amount)}</p>
      <p className="text-2xl text-accent">
        {balance === 0 ? 'Tačan iznos' : (balance < 0 ? 'Nedostaje ' : 'Kusur ') + money(Math.abs(balance))}
      </p>
      <div className="my-5">
        {[5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000].map((c) => (
          <button className={secondary} key={c} onClick={() => setCoins([...coins, c])}>
            {c < 100 ? c + ' f' : c / 100 + ' KM'}
          </button>
        ))}
      </div>
      <p>{coins.map(money).join(' + ')}</p>
      <button className={secondary} disabled={!coins.length} onClick={() => setCoins(coins.slice(0, -1))}>
        Poništi posljednje
      </button>
      <button className={secondary} onClick={() => setCoins([])}>
        Isprazni
      </button>
    </>
  );
}
function Ruler() {
  const [length, setLength] = useState(65);
  return (
    <>
      <p className="text-3xl">
        {length} mm = {Math.floor(length / 10)} cm i {length % 10} mm
      </p>
      <div className="mx-3 my-10">
        <div className="h-6 rounded-r-full bg-accent" style={{ width: length + '%' }} />
        <div className="relative h-24 border-t-2">
          {Array.from({ length: 101 }, (_, i) => (
            <span
              key={i}
              className="absolute w-px bg-current"
              style={{ left: i + '%', height: i % 10 === 0 ? 40 : i % 5 === 0 ? 26 : 14 }}
            >
              {i % 10 === 0 && <span className="absolute top-11 -translate-x-1/2">{i / 10}</span>}
            </span>
          ))}
        </div>
      </div>
      <Slider title="Dužina u milimetrima" value={length} max={100} change={setLength} />
      <p className="text-muted">Uvećani prikaz za vježbu. Mjera na ekranu zavisi od uređaja.</p>
    </>
  );
}
function Words() {
  const [text, setText] = useState('Mala ptica gradi gnijezdo.');
  const [letters, setLetters] = useState(false);
  const [pieces, setPieces] = useState<string[]>([]);
  const [chosen, setChosen] = useState<number[]>([]);
  const answer = chosen.map((i) => pieces[i]).join(letters ? '' : ' ');
  function start() {
    const parts = letters ? (text.trim().match(/dž|lj|nj|./giu) ?? []) : text.trim().split(/\s+/);
    const mixed = shuffle(parts);
    if (mixed.every((part, i) => part === parts[i])) mixed.push(mixed.shift()!);
    setPieces(mixed);
    setChosen([]);
  }
  return (
    <>
      {pieces.length === 0 ? (
        <>
          <label>
            Riječ ili rečenica
            <input
              maxLength={100}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setPieces([]);
                setChosen([]);
              }}
            />
          </label>
          <label>
            Šta slažemo?
            <select
              value={+letters}
              onChange={(e) => {
                setLetters(!!+e.target.value);
                setPieces([]);
                setChosen([]);
              }}
            >
              <option value="0">Rečenicu od riječi</option>
              <option value="1">Riječ od slova</option>
            </select>
          </label>
          {letters && /\s/.test(text.trim()) && <p>Za slaganje slova unesite jednu riječ.</p>}
        </>
      ) : (
        <button
          className={secondary}
          onClick={() => {
            setPieces([]);
            setChosen([]);
          }}
        >
          Uredi zadatak
        </button>
      )}
      <button className={primary} disabled={!text.trim() || (letters && /\s/.test(text.trim()))} onClick={start}>
        Promiješaj
      </button>
      {pieces.length > 0 && (
        <>
          <div>
            {pieces.map((s, i) => (
              <button
                className={secondary}
                key={i}
                disabled={chosen.includes(i)}
                onClick={() => setChosen([...chosen, i])}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="my-6 text-3xl">{answer}</p>
          <p role="status">
            {chosen.length === pieces.length &&
              (answer === text.trim().replace(/\s+/g, ' ') ? 'Bravo!' : 'Pokušaj ponovo.')}
          </p>
          <button className={secondary} onClick={() => setChosen(chosen.slice(0, -1))}>
            Korak nazad
          </button>
          <button className={secondary} onClick={() => setChosen([])}>
            Pokušaj ponovo
          </button>
        </>
      )}
    </>
  );
}
const lines = (s: string) =>
  s
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);
function Wheel() {
  const [text, setText] = useState(
    'Koliko je 7 + 5?\nKoji broj slijedi poslije 89?\nKoliko minuta ima jedan sat?\nKoliko je polovina od 16?',
  );
  const [angle, setAngle] = useState(0);
  const items = lines(text);
  const part = 360 / (items.length || 1);
  const selected = Math.floor(((360 - (angle % 360)) % 360) / part);
  return (
    <>
      <label>
        Pitanja (po jedno u svakom redu, najviše 20)
        <textarea
          rows={4}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setAngle(0);
          }}
        />
      </label>
      {items.length >= 2 && items.length <= 20 ? (
        <>
          ▼
          <div
            className="relative mx-auto aspect-square w-full max-w-[32vh] rounded-full motion-safe:transition-transform motion-safe:duration-700"
            style={{
              transform: 'rotate(' + angle + 'deg)',
              background:
                'conic-gradient(' +
                items
                  .map((_, i) => 'hsl(' + i * part + ' 70% 75%) ' + i * part + 'deg ' + (i + 1) * part + 'deg')
                  .join(',') +
                ')',
            }}
          >
            {items.map((_, i) => (
              <span
                className="absolute inset-0 pt-3 font-bold text-black"
                style={{ transform: 'rotate(' + (i + 0.5) * part + 'deg)' }}
                key={i}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <button
            className={primary}
            onClick={() =>
              setAngle(
                (Math.floor(angle / 360) + 4) * 360 - (Math.floor(Math.random() * items.length) + 0.5) * part,
              )
            }
          >
            Zavrti točak
          </button>
          <p className="text-3xl" role="status">
            {angle > 0 && selected + 1 + '. ' + items[selected]}
          </p>
        </>
      ) : (
        <p>Unesite između 2 i 20 pitanja.</p>
      )}
    </>
  );
}
const tools = [
  'Tajmer',
  'Izbor učenika',
  'Grupe',
  'Brojevna prava',
  'Sat',
  'Računaljka',
  'Razlomci',
  'Novac',
  'Lenjir',
  'Slaganje riječi',
  'Točak pitanja',
];
const panels = [Timer, null, null, NumberLine, Clock, Abacus, Fraction, Money, Ruler, Words, Wheel];
export default function Classroom() {
  usePageMeta(pageMeta.classroom());
  const [index, setIndex] = useState(0);
  const [names, setNames] = useState('');
  const [size, setSize] = useState(2);
  const [result, setResult] = useState<string[][]>([]);
  const [full, setFull] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const Panel = panels[index],
    people = lines(names);
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false);
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  function expand() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (full) setFull(false);
    else if (board.current?.requestFullscreen) void board.current.requestFullscreen().catch(() => setFull(true));
    else setFull(true);
  }
  function draw() {
    const pool = shuffle(people);
    setResult(
      index === 1 ? [[pool[0]]] : Array.from({ length: size }, (_, i) => pool.filter((_, j) => j % size === i)),
    );
  }
  return (
    <div className="wrap pt-[110px]">
      <span className="eyebrow">Alati za čas</span>
      <h1 className="page-title mt-2 mb-6">Interaktivna učionica</h1>
      <div className="grid items-start gap-5 md:grid-cols-[220px_1fr]">
        <nav className="hidden gap-1 md:grid" aria-label="Izbor alata">
          {tools.map((t, i) => (
            <button
              className="rounded-xl px-4 py-3 text-left hover:bg-surface-2 aria-pressed:bg-surface-2 aria-pressed:text-accent"
              aria-pressed={index === i}
              key={t}
              onClick={() => {
                setIndex(i);
                setResult([]);
              }}
            >
              {t}
            </button>
          ))}
        </nav>
        <div ref={board} className={'toolbox board min-w-0 ' + (full ? 'expanded' : 'card')}>
          <div className="mb-6 flex items-center justify-between gap-2">
            <select
              aria-label="Alat"
              className="max-w-60"
              value={index}
              onChange={(e) => {
                setIndex(+e.target.value);
                setResult([]);
              }}
            >
              {tools.map((t, i) => (
                <option key={t} value={i}>
                  {t}
                </option>
              ))}
            </select>
            <button onClick={expand} className="share-btn" aria-label={full ? 'Smanji' : 'Cijeli ekran'}>
              {full ? <Minimize /> : <Maximize />}
            </button>
          </div>
          <div className="mx-auto max-w-3xl text-center">
            {Panel ? (
              <Panel />
            ) : (
              <>
                <label>
                  Imena ili nadimci, po jedno u svakom redu
                  <textarea
                    rows={5}
                    value={names}
                    onChange={(e) => {
                      setNames(e.target.value);
                      setResult([]);
                      setSize(2);
                    }}
                  />
                </label>
                <p className="mb-4 text-sm text-muted">
                  Spisak ostaje na ovoj stranici do osvježavanja. Broj učenika · {people.length}
                </p>
                {index === 2 && people.length >= 2 && (
                  <Slider
                    title="Broj grupa"
                    value={size}
                    min={2}
                    max={people.length}
                    change={(n) => {
                      setSize(n);
                      setResult([]);
                    }}
                  />
                )}
                <button className={primary} disabled={people.length < index} onClick={draw}>
                  {index === 1 ? 'Izvuci ime' : 'Podijeli u grupe'}
                </button>
                <button
                  className={secondary}
                  onClick={() => {
                    setNames('');
                    setResult([]);
                    setSize(2);
                  }}
                >
                  Obriši spisak
                </button>
                <div role="status">
                  {result.map((list, i) => (
                    <p key={i} className="mt-5 text-3xl">
                      {index === 2 && <strong className="text-accent">{i + 1}. grupa · </strong>}
                      {list.join(', ')}
                    </p>
                  ))}
                </div>
              </>
            )}
          </div>
          <MaterialCredit className="print:hidden" />
        </div>
      </div>
    </div>
  );
}
