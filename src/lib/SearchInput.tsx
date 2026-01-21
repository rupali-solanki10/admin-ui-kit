import React, { useEffect, useMemo, useState } from "react";
import debounce from "lodash.debounce";

export interface SearchInputProps {
  placeholder?: string;
  onChange?: (value: string) => void;
  debounceMs?: number;
  defaultValue?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  onChange,
  debounceMs = 300,
  defaultValue = "",
}) => {
  const [value, setValue] = useState(defaultValue);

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
    <div className="search-root">
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21 21l-4.35-4.35"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="11"
          cy="11"
          r="6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <input
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="search"
      />
    </div>
  );
};

export default SearchInput;
