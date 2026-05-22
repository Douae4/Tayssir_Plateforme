import React, { useState, useEffect, useRef } from 'react';

// Single Searchable Dropdown (e.g. for Moroccan Cities)
export const SearchableSingleSelect = ({ label, options, placeholder, value, onChange, style={} }) => {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (value) {
      setSearch(value);
    } else {
      setSearch('');
    }
  }, [value]);

  const filtered = options.filter(opt =>
    opt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '5px', position: 'relative', flex: 1, ...style }}>
      {label && <label style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{label}</label>}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
            // Propagate clear or direct input
            if (e.target.value === '') {
              onChange('');
            }
          }}
          onFocus={() => setIsOpen(true)}
          style={{
            width: '100%',
            padding: '0.875rem 1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            fontSize: '0.875rem',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text-main)',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
        />
        <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--color-text-light)' }}>▼</span>
      </div>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 1000,
          maxHeight: '200px',
          overflowY: 'auto',
          marginTop: '4px'
        }}>
          {filtered.length > 0 ? (
            filtered.map(opt => (
              <div
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setSearch(opt);
                  setIsOpen(false);
                }}
                style={{
                  padding: '0.75rem 1rem',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  color: 'var(--color-text-main)',
                  backgroundColor: value === opt ? 'var(--color-primary-light)' : 'transparent',
                  transition: 'background-color 0.15s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-primary-light)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = value === opt ? 'var(--color-primary-light)' : 'transparent'}
              >
                {opt}
              </div>
            ))
          ) : (
            <div style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
              Aucun résultat trouvé
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Multi Searchable Select (e.g. for Universities)
export const SearchableMultiSelect = ({ label, options, placeholder, selectedValues = [], onChange, style={} }) => {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = options.filter(opt =>
    opt.toLowerCase().includes(search.toLowerCase()) && !selectedValues.includes(opt)
  );

  const toggleSelect = (opt) => {
    if (selectedValues.includes(opt)) {
      onChange(selectedValues.filter(val => val !== opt));
    } else {
      onChange([...selectedValues, opt]);
    }
    setSearch('');
  };

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '5px', position: 'relative', flex: 1, ...style }}>
      {label && <label style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-text-main)' }}>{label}</label>}
      
      {/* Selected tags container */}
      <div 
        onClick={() => setIsOpen(true)}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          padding: '0.5rem 1rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-surface)',
          minHeight: '46px',
          alignItems: 'center',
          cursor: 'text'
        }}
      >
        {selectedValues.map(val => (
          <div key={val} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'var(--color-primary-light)',
            color: '#0284c7',
            padding: '4px 10px',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.75rem',
            fontWeight: 700
          }}>
            {val}
            <span 
              onClick={(e) => {
                e.stopPropagation();
                toggleSelect(val);
              }}
              style={{ cursor: 'pointer', fontWeight: 900, opacity: 0.8 }}
            >
              ×
            </span>
          </div>
        ))}
        <input
          type="text"
          placeholder={selectedValues.length === 0 ? placeholder : ''}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          style={{
            flex: 1,
            minWidth: '60px',
            border: 'none',
            backgroundColor: 'transparent',
            outline: 'none',
            fontSize: '0.875rem',
            color: 'var(--color-text-main)',
            padding: 0
          }}
        />
        <span style={{ cursor: 'pointer', color: 'var(--color-text-light)' }}>▼</span>
      </div>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 1000,
          maxHeight: '200px',
          overflowY: 'auto',
          marginTop: '4px'
        }}>
          {filtered.length > 0 ? (
            filtered.map(opt => (
              <div
                key={opt}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSelect(opt);
                }}
                style={{
                  padding: '0.75rem 1rem',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  color: 'var(--color-text-main)',
                  transition: 'background-color 0.15s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-primary-light)'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {opt}
              </div>
            ))
          ) : (
            <div style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
              Aucune option disponible
            </div>
          )}
        </div>
      )}
    </div>
  );
};
