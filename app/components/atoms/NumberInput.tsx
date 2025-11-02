'use client';

import { useState, useEffect } from 'react';

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export function NumberInput({
  label,
  value,
  onChange,
  min = 1,
  max = 1000,
  step = 1,
  className = '',
}: NumberInputProps) {
  const [inputValue, setInputValue] = useState(value.toString());
  
  // Sync internal state with external value
  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    // Parse and validate the number
    const numValue = parseFloat(newValue);
    if (!isNaN(numValue) && numValue >= min && numValue <= max) {
      onChange(numValue);
    }
  };

  const handleBlur = () => {
    // Ensure the input shows a valid value on blur
    const numValue = parseFloat(inputValue);
    if (isNaN(numValue) || numValue < min || numValue > max) {
      setInputValue(value.toString());
    }
  };

  return (
    <div className={`space-y-1 ${className}`}>
      <label className="block text-xs font-medium text-gray-400">
        {label}
      </label>
      <input
        type="number"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        min={min}
        max={max}
        step={step}
        className="
          w-full px-3 py-2 text-sm
          bg-[#1a1a1a]
          border border-[#2a2a2a]
          rounded-md
          text-white
          placeholder-gray-600
          focus:outline-none focus:ring-1 focus:ring-gray-500
          hover:border-gray-500
          transition-colors
        "
      />
    </div>
  );
}