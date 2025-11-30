'use client';

import { useEffect, useRef } from 'react';
import { loadSeedData } from '@/stores';

export function useSeedData() {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      loadSeedData();
    }
  }, []);
}
