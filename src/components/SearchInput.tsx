import { useEffect, useMemo, useState } from "react";
import { IconButton, InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";

type Props = {
  value: string;
  onChange: (v: string) => void;
  delayMs?: number;
  placeholder?: string;
  onClear?: () => void;
};

export default function SearchInput({
  value,
  onChange,
  delayMs = 300,
  placeholder = "Search by name...",
  onClear,
}: Props) {
  const [local, setLocal] = useState(value);

  useEffect(() => setLocal(value), [value]);

  useEffect(() => {
    const t = setTimeout(() => onChange(local), delayMs);
    return () => clearTimeout(t);
  }, [local, delayMs, onChange]);

  const showClear = useMemo(() => Boolean(local.trim()), [local]);

  return (
    <TextField
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      placeholder={placeholder}
      size="small"
      fullWidth
      sx={{
        "& .MuiOutlinedInput-root": { borderRadius: 999 },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" />
          </InputAdornment>
        ),
        endAdornment: showClear ? (
          <InputAdornment position="end">
            <IconButton
              size="small"
              onClick={() => {
                setLocal("");
                onClear?.();
              }}
              aria-label="Clear search"
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        ) : undefined,
      }}
    />
  );
}
