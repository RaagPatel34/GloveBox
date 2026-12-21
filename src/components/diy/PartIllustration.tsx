import type { GuideId } from '@/lib/diy-guides';

// Code-native linework: scalable, decorative and independent of repair geometry.
export function PartIllustration({ part }: { part: GuideId }) {
  return <svg viewBox="0 0 180 110" fill="none" aria-hidden="true" className={`part-illustration part-${part}`}>
    <ellipse cx="90" cy="96" rx="60" ry="7" className="part-shadow" />
    {part === 'tires' ? <>
      <ellipse cx="99" cy="52" rx="38" ry="43" className="part-dark" />
      <ellipse cx="81" cy="52" rx="36" ry="43" className="part-rubber" />
      <ellipse cx="81" cy="52" rx="23" ry="29" className="part-metal" />
      <ellipse cx="81" cy="52" rx="9" ry="12" className="part-dark" />
      <path d="m81 24 0 16m0 24v16M59 43l14 5m17 8 12 6m-42 1 13-7m17-8 13-7M115 22l11 2m-8 11 16 2m-16 12 18 1m-18 13 15 1m-18 11 12 1" className="part-stroke" />
    </> : part === 'wipers' ? <>
      <path d="m32 80 98-54 12 9-99 54Z" className="part-dark" />
      <path d="m27 73 98-54 12 9-99 54Z" className="part-metal" />
      <path d="m36 78 96-53M76 52l16 9 22-12-15-9" className="part-stroke" />
      <path d="m98 52 41 29 13-7-43-28" className="part-rubber" />
    </> : <>
      <path d="m27 36 89-22 39 57-89 25-39-12Z" className="part-dark" />
      <path d="m27 36 89-22 39 57-89 25Z" className="part-metal" />
      <path d="m36 38 76-18 33 48-76 21Z" className="part-paper" />
      {[0,1,2,3,4,5,6,7].map(i=><path key={i} d={`m${41+i*9} ${37-i*2.1} 30 46`} className="part-stroke" />)}
    </>}
  </svg>;
}
