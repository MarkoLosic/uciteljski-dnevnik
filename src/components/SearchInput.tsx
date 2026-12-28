import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
}

export default function SearchInput({ value, onChange, label, placeholder }: SearchInputProps) {
  return (
    <div className="relative max-w-[560px]">
      <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        placeholder={placeholder}
        autoComplete="off"
        className="focus-ring h-12 w-full rounded-full border border-line-strong bg-surface pr-5 pl-11 text-base text-ink placeholder:text-muted"
      />
    </div>
  );
}
