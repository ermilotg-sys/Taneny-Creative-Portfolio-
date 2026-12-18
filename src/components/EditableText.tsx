import React, { useEffect, useRef, useState } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (next: string) => void;
  editMode: boolean;
  multiline?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
  placeholder?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  editMode,
  multiline = false,
  as = 'span',
  className = '',
  placeholder = 'Click to edit...',
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const commit = () => {
    setEditing(false);
    const trimmed = draft.trim();
    if (trimmed !== value) {
      onChange(trimmed || value);
    }
  };

  if (!editMode) {
    const Tag = as;
    return <Tag className={className}>{value || placeholder}</Tag>;
  }

  if (editing) {
    if (multiline) {
      return (
        <textarea
          ref={(el) => {
            inputRef.current = el;
          }}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setDraft(value);
              setEditing(false);
            }
          }}
          rows={4}
          placeholder={placeholder}
          className={`w-full bg-zinc-900/95 text-zinc-100 border border-amber-400/70 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-amber-400/40 resize-y ${className}`}
        />
      );
    }

    return (
      <input
        ref={(el) => {
          inputRef.current = el;
        }}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit();
          } else if (e.key === 'Escape') {
            setDraft(value);
            setEditing(false);
          }
        }}
        placeholder={placeholder}
        className={`w-full max-w-full bg-zinc-900/95 text-zinc-100 border border-amber-400/70 rounded-md px-2 py-0.5 outline-none focus:ring-2 focus:ring-amber-400/40 ${className}`}
      />
    );
  }

  const Tag = as;
  return (
    <Tag
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        setEditing(true);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setEditing(true);
        }
      }}
      title="Click to edit text"
      className={`${className} rounded px-1 -mx-1 cursor-text outline-1 outline-dashed outline-white/25 hover:outline-amber-400/80 hover:bg-white/[0.04] transition-colors`}
    >
      {value || placeholder}
    </Tag>
  );
};
