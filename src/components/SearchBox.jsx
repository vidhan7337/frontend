import React, { useEffect, useState } from "react";

export default function SearchBox({ onSearch, initial = "" }) {
  const [q, setQ] = useState(initial);

  useEffect(() => {
    const t = setTimeout(() => {
      onSearch(q);
    }, 500); // 500ms debounce
    return () => clearTimeout(t);
  }, [q, onSearch]);

  return (
    <input
      className="form-control"
      placeholder="Search questions or tags..."
      value={q}
      onChange={(e) => setQ(e.target.value)}
    />
  );
}
