'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import styles from './ProductsExperience.module.css';
const options = [
  { value: 'featured', label: 'Featured' },
  { value: 'name', label: 'Name: A–Z' },
];
export default function SortDropdown({ value, onChange }) {
  const id = useId(),
    root = useRef(null),
    trigger = useRef(null),
    list = useRef(null);
  const [open, setOpen] = useState(false),
    [active, setActive] = useState(0);
  const selected = options.findIndex((option) => option.value === value);
  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const outside = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  function show() {
    setActive(Math.max(0, selected));
    setOpen(true);
  }
  function select(index) {
    onChange(options[index].value);
    setOpen(false);
    trigger.current?.focus();
  }
  function keyDown(e) {
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'Escape'].includes(e.key))
      e.preventDefault();
    if (e.key === 'ArrowDown') setActive((i) => (i + 1) % options.length);
    else if (e.key === 'ArrowUp') setActive((i) => (i - 1 + options.length) % options.length);
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(options.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') select(active);
    else if (e.key === 'Escape') {
      setOpen(false);
      trigger.current?.focus();
    } else if (e.key === 'Tab') setOpen(false);
  }
  return (
    <div
      className={styles.sortDropdown}
      ref={root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.sortTrigger}
        aria-label={'Sort products: ' + options[Math.max(0, selected)].label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(e) => {
          if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
            e.preventDefault();
            show();
          }
        }}
      >
        <span>{options[Math.max(0, selected)].label}</span>
        <ChevronDown size={15} className={open ? styles.chevronOpen : undefined} />
      </button>
      {open && (
        <div
          ref={list}
          id={id}
          className={styles.sortMenu}
          role="listbox"
          aria-label="Sort products"
          aria-activedescendant={`${id}-${active}`}
          tabIndex={-1}
          onKeyDown={keyDown}
        >
          {options.map((option, index) => (
            <div
              role="option"
              id={`${id}-${index}`}
              key={option.value}
              aria-selected={value === option.value}
              data-active={active === index}
              className={styles.sortOption}
              onPointerMove={() => setActive(index)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => select(index)}
            >
              <span>{option.label}</span>
              {value === option.value && <Check size={15} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
