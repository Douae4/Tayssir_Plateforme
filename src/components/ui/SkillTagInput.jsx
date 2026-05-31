import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const SUGGESTIONS = ['React', 'Laravel', 'UI/UX Design', 'Figma', 'SEO', 'WordPress', 'Flutter', 'TypeScript', 'Copywriting', 'Node.js'];

export const SkillTagInput = ({ value = [], onChange, placeholder = 'Ajouter une compétence...' }) => {
  const [input, setInput] = useState('');

  const addSkill = (raw) => {
    const skill = raw.trim();
    if (!skill || value.includes(skill)) return;
    onChange([...value, skill]);
    setInput('');
  };

  const removeSkill = (skill) => onChange(value.filter((s) => s !== skill));

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(input);
    } else if (e.key === 'Backspace' && !input && value.length) {
      removeSkill(value[value.length - 1]);
    }
  };

  return (
    <div className="skill-tag-input">
      <div className="skill-tag-input-box input-premium">
        {value.map((skill) => (
          <span key={skill} className="skill-chip skill-chip-accent" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {skill}
            <button type="button" onClick={() => removeSkill(skill)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', color: 'inherit' }}>
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => input.trim() && addSkill(input)}
          placeholder={value.length ? '' : placeholder}
          style={{ border: 'none', outline: 'none', background: 'transparent', flex: 1, minWidth: 120, fontSize: '0.875rem', color: 'var(--color-text-main)' }}
        />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.5rem' }}>
        {SUGGESTIONS.filter((s) => !value.includes(s)).slice(0, 6).map((s) => (
          <button key={s} type="button" className="skill-chip" onClick={() => addSkill(s)} style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Plus size={10} /> {s}
          </button>
        ))}
      </div>
    </div>
  );
};
