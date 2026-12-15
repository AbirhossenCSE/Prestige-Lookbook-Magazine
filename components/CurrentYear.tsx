'use client';

import { useEffect, useState } from 'react';

/** The pages are static, so the build year is corrected in the browser. */
export function CurrentYear() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
