import { PROGRAMS, type Program } from '../games/mathGenerator';

export function programFrom(params: URLSearchParams): Program {
  const value = params.get('sistem');
  const explicit = PROGRAMS.find((program) => program === value);
  if (explicit) return explicit;
  // Ranije podijeljeni listići moraju dati isti račun na svakom uređaju.
  if (params.has('listic')) return 'Svi';
  try {
    const saved = localStorage.getItem('pripreme_program');
    return PROGRAMS.find((program) => program === saved) ?? 'Svi';
  } catch {
    return 'Svi';
  }
}

export default function MathProgram({ value, change }: { value: Program; change: (program: Program) => void }) {
  return (
    <div>
      <label className="grid gap-1.5 text-[15px] font-semibold">
        Nastavni program
        <select
          className="focus-ring rounded-lg border border-line-strong bg-surface-2 p-2.5 text-base"
          value={value}
          onChange={(e) => change(e.target.value as Program)}
        >
          <option value="Svi">Slobodan izbor</option>
          <option value="RS">Republika Srpska</option>
          <option value="FBiH">Federacija BiH</option>
        </select>
      </label>
      {value !== 'Svi' && (
        <p className="mt-2 text-sm text-muted">
          {value === 'RS'
            ? 'Rasponi prema pripremama za RS. Za dodatnu vježbu odaberite slobodan izbor.'
            : 'Rasponi iz biblioteke FBiH. Provjerite odgovaraju li programu vašeg kantona.'}
        </p>
      )}
    </div>
  );
}
