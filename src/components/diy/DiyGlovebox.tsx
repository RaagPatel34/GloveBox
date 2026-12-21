'use client';

import { useId, useState } from 'react';
import { DIY_GUIDES, type GuideId } from '@/lib/diy-guides';
import { useGarage } from '@/components/garage/GarageProvider';
import { PartIllustration } from './PartIllustration';

type Progress = { prepared: boolean; checked: number[] };
const fresh = (): Progress => ({ prepared: false, checked: [] });

export function DiyGlovebox({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  const { garage } = useGarage();
  // A different vehicle gets a fresh checklist. No service or schedule writes here.
  const identity = garage ? `${garage.vehicle.id}-${garage.vehicle.year}-${garage.vehicle.make}-${garage.vehicle.model}` : 'no-car';
  return <Glovebox key={identity} initiallyOpen={initiallyOpen} vehicle={garage ? `${garage.vehicle.year} ${garage.vehicle.make} ${garage.vehicle.model}` : null} />;
}

function Glovebox({ initiallyOpen, vehicle }: { initiallyOpen: boolean; vehicle: string | null }) {
  const id = useId();
  const [open, setOpen] = useState(initiallyOpen);
  const [selected, setSelected] = useState<GuideId>('tires');
  const [progress, setProgress] = useState<Record<GuideId, Progress>>({ tires: fresh(), wipers: fresh(), filter: fresh() });
  const guide = DIY_GUIDES.find(g => g.id === selected)!;
  const current = progress[selected];
  const complete = current.prepared && current.checked.length === guide.steps.length;
  function update(next: Progress) { setProgress(p => ({ ...p, [selected]: next })); }

  return <section className={`diy-glovebox ${open ? 'is-open' : ''}`} aria-labelledby={`${id}-title`}>
    <div className="glovebox-trim" aria-hidden="true"><span>OWNER’S COMPANION</span><span>EST. 2026</span></div>
    <div className="glovebox-door">
      <div className="glovebox-door-copy"><span className="manual-badge">3 FIELD GUIDES · NO AI REQUIRED</span><h2 id={`${id}-title`}>A little know-how.<br/><em>A longer road.</em></h2><p>Tire pressure. Wiper blades. Cabin filter.<br/>Start small. Get to know your car.</p></div>
      <button type="button" className="glovebox-latch" aria-expanded={open} aria-controls={`${id}-drawer`} onClick={() => setOpen(!open)}><span className="latch-hardware" aria-hidden="true"><span/></span><span>{open ? 'Close glovebox' : 'Open glovebox'} <b aria-hidden="true">{open ? '−' : '+'}</b></span></button>
    </div>
    <div id={`${id}-drawer`} hidden={!open} className="glovebox-drawer">
      <div className="manual-index" role="group" aria-label="Choose a DIY guide">
        {DIY_GUIDES.map(g => <button key={g.id} type="button" aria-pressed={selected === g.id} aria-controls={`${id}-guide`} className="manual-card" onClick={() => setSelected(g.id)}>
          <span className="manual-card-top"><span>FIELD NOTE / {g.number}</span><span aria-hidden="true">↗</span></span>
          <PartIllustration part={g.id}/><strong>{g.title}</strong><span className="manual-time">{g.time} · Hands-on estimate</span>
        </button>)}
      </div>
      <article className="manual-sheet" id={`${id}-guide`} aria-labelledby={`${id}-guide-title`}>
        <header className="manual-heading"><div><span className="manual-badge">GUIDE {guide.number} / {guide.difficulty}</span><h3 id={`${id}-guide-title`}>{guide.title}</h3><p>{guide.summary}</p></div><span className="manual-stamp" aria-hidden="true">DIY<br/>NOTES</span></header>
        <div className="manual-scope"><strong>{vehicle ? `Your garage: ${vehicle}` : 'No vehicle selected'}</strong><p>{guide.scope}</p><p>General checklist, not a fitment match. Check the manual for your exact year, model and trim.</p></div>
        <div className="manual-prep"><div><h4>Bring along</h4><ul>{guide.tools.map(tool=><li key={tool}>{tool}</li>)}</ul></div><div><h4>Before you start</h4><p>{guide.before}</p></div></div>
        <aside className="manual-stop"><h4>Stop & get help if…</h4><p>{guide.stop}</p></aside>
        <label className="manual-ready"><input type="checkbox" checked={current.prepared} onChange={e => update({ prepared: e.target.checked, checked: [] })}/><span>I’ve checked my vehicle’s manual, confirmed this procedure applies, and read the stop conditions.</span></label>
        <fieldset disabled={!current.prepared} className="manual-steps"><legend>Work through the steps</legend>{guide.steps.map((step, index)=><label key={`${selected}-${index}`} className={current.checked.includes(index) ? 'step-checked' : ''}>
          <input type="checkbox" checked={current.checked.includes(index)} onChange={e => update({ ...current, checked: e.target.checked ? [...current.checked, index] : current.checked.filter(n => n !== index) })}/><span className="step-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><span><strong>{step.title}</strong><span>{step.detail}</span></span>
        </label>)}</fieldset>
        <div className="manual-verify"><h4>Before you call it done</h4><p>{guide.verify}</p></div>
        <div className="manual-progress"><p role="status">{complete ? 'Checklist complete. Verify the result above before driving.' : `${current.checked.length} of ${guide.steps.length} steps checked`}</p><button type="button" onClick={()=>update(fresh())} disabled={!current.prepared && current.checked.length === 0}>Reset this checklist</button></div>
        <p className="manual-footnote">Checklist progress is temporary; reload or Reset clears it. No service has been logged and no reminder has changed.</p>
        <details className="manual-sources"><summary>Sources & vehicle-specific instructions</summary><p>Curated from the references below. {selected === 'wipers' && <>The Bosch sheet applies to its listed connectors; use your own blade’s instructions. </>}This is not a manufacturer-approved procedure for your saved car.</p><ul>{guide.sources.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul><p>Sources reviewed December 20, 2026. Time ranges are planning estimates.</p></details>
      </article>
    </div>
  </section>;
}
