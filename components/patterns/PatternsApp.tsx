'use client';

import { getPatterns } from '@/lib/patterns';
import { Pattern } from '@/types';
import { useEffect, useState } from 'react';
import PatternCard from './PatternCard';
import PatternNav from './PatternNav';

const PatternsApp = () => {
  const [patterns, setPatterns] = useState<Pattern[]>([]);

  useEffect(() => {
    loadPatterns();
  }, []);

  async function loadPatterns() {
    const allPatterns = await getPatterns();
    setPatterns(allPatterns);
  }

  return (
    <section>
      <PatternNav onRefresh={loadPatterns} />
      <div className="grid grid-cols-4">
        {patterns && patterns.length > 0
          ? patterns.map(
              (pattern, index) =>
                pattern && (
                  <div key={index}>
                    <PatternCard pattern={pattern} onRefresh={loadPatterns} />
                  </div>
                )
            )
          : null}
      </div>
    </section>
  );
};

export default PatternsApp;
