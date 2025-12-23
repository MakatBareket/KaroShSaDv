import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'חפש פלייבקים...' }: SearchBarProps) {
  return (
    <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
      <Search
        size={20}
        style={{
          position: 'absolute',
          right: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-secondary)',
          pointerEvents: 'none'
        }}
      />
      <input
        type="text"
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          paddingRight: '48px',
          fontSize: '18px',
          height: '56px'
        }}
      />
    </div>
  );
}
