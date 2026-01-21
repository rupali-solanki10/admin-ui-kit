import React, { useEffect, useMemo, useState } from "react";
import debounce from "lodash.debounce";
import { SearchIcon } from "./SearchIcon";

export interface SearchInputProps {
  placeholder?: string;
  onChange?: (value: string) => void;
  debounceMs?: number;
  defaultValue?: string;
  className?: string; // Allow custom styling
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>; // Pass through input props
  icon?: React.ReactNode; // Allow custom icons
  value?: string; // Controlled value
  onValueChange?: (value: string) => void; // Immediate change
  onClear?: () => void;
  showClearButton?: boolean;
  containerProps?: React.HTMLAttributes<HTMLDivElement>; // Separate container control
  iconPosition?: "left" | "right";
  renderClearButton?: (onClear: () => void) => React.ReactNode;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value: controlledValue,
  placeholder = "Search...",
  onChange,
  onValueChange,
  debounceMs = 300,
  defaultValue = "",
  className = "",
  inputProps,
  icon = <SearchIcon />,
  onClear,
  showClearButton = true,
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue); // Immediate callback
  };

  const handleClear = () => {
    const newValue = "";
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onValueChange?.(newValue);
    onChange?.(newValue);
    onClear?.();
  };

  // create a debounced callback once
  const debounced = useMemo(
    () => debounce((v: string) => onChange?.(v), debounceMs),
    [onChange, debounceMs],
  );

  useEffect(() => {
    debounced(value);
    return () => debounced.cancel();
  }, [value, debounced]);

  return (
    <div className={`search-root ${className}`.trim()}>
      {icon}
      <input
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        aria-label="search"
        {...inputProps}
      />
      {showClearButton && value && (
        <button onClick={handleClear} aria-label="clear search">
          ×
        </button>
      )}
    </div>
  );
};

export default SearchInput;
