import {useLayoutEffect, useSyncExternalStore} from 'react';
import {createRoot} from 'react-dom/client';
import {SegmentedControl, SegmentedControlItem} from '@ui-sdk/react/segmented-control';
import {EvaShell} from './components/evangelion/shell';
import {EvaStatTile} from './components/evangelion/sync/stat-tile';
import {EvaStatusPlate} from './components/evangelion/sync/status-plate';
import base from './components/evangelion/styles/evangelion.css';
import themes from './components/evangelion/styles/evangelion-themes.css';
import sync from './components/evangelion/styles/evangelion-sync.css';

// A shadow root prevents upstream reset rules from affecting the MSS editor.
const local = `
 :host{display:block;min-width:0;max-width:100%;color-scheme:dark}
 *,*::before,*::after{box-sizing:border-box}
 .eva-root,.eu-shell{min-height:0;background:transparent}
 .eva-root{--eva-display:Arial,sans-serif;--eva-telop:Arial,sans-serif;--eva-wide:Arial,sans-serif;--eva-mono:Consolas,'Liberation Mono',monospace}
 .summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
 .summary .eu-sync-ro{min-width:0;margin:0;padding:6px 9px;border:0;border-bottom:1px solid var(--eu-border-soft);background:transparent}
 .summary .eu-sync-ro-k{line-height:1.28;overflow-wrap:anywhere;letter-spacing:.04em}
 .summary .eu-sync-ro-v{font-variant-numeric:tabular-nums;font-size:26px;line-height:1.04}
 .summary .eu-sync-plate{grid-column:1/-1;justify-self:start;max-width:100%;overflow-wrap:anywhere;white-space:normal;text-align:left;line-height:1.35}
 .range-label{display:block;margin-bottom:5px;font:11px var(--eva-mono);color:#e4c4a8}
 .eu-seg{flex-wrap:nowrap;max-width:100%}
 .eu-seg-item{flex:1;min-width:0;padding-inline:12px;min-height:37px;font-size:12px}
 .eu-seg-item:focus-visible{outline:2px solid #83e6ba;outline-offset:-3px}
 .eu-sync-part{animation:none}
 @media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
 @media(max-width:450px){.summary .eu-sync-ro{padding:7px}.summary .eu-sync-ro-k{font-size:10px}.eu-seg-item{padding-inline:10px}}
 @media print{:host{display:none!important}}
`;

const counts = ['ward-total','ward-room-count','ward-day-events'].map(id => document.getElementById(id));
const status = document.getElementById('ward-status');
const select = document.querySelector<HTMLSelectElement>('#ward-span');
const label = select?.closest('label');
const refresh = document.getElementById('ward-refresh');

function mount(host: HTMLElement) {
  const shadow = host.attachShadow({mode:'open'});
  const style = document.createElement('style');
  style.textContent = base + themes + sync + local;
  const content = document.createElement('div');
  shadow.append(style,content);
  return createRoot(content);
}

if (counts.every(Boolean) && status && select && label && refresh) {
  const tiles = counts as HTMLElement[];
  const statusNode = status;
  const native = select;
  const fallbackLabel = label;
  const summaryHost = document.createElement('section');
  summaryHost.id = 'eva-ward-summary';
  summaryHost.setAttribute('aria-label','Сводка отделения');
  refresh.before(summaryHost);
  const rangeHost = document.createElement('div');
  rangeHost.id = 'eva-ward-range';
  fallbackLabel.after(rangeHost);

  function snapshot() {
    return JSON.stringify({values:tiles.map(n=>n.textContent), text:statusNode.textContent, valid:statusNode.dataset.loaded==='true', error:statusNode.classList.contains('ward-error')});
  }
  function subscribe(notify:()=>void) {
    const observer = new MutationObserver(notify);
    for (const n of [...tiles,statusNode]) observer.observe(n,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['class','data-loaded']});
    return () => observer.disconnect();
  }
  function Summary() {
    const state = JSON.parse(useSyncExternalStore(subscribe,snapshot));
    useLayoutEffect(()=>{
      const fallback = tiles.map(n=>n.parentElement!).concat(statusNode);
      fallback.forEach(n=>n.style.display='none');
      return ()=>fallback.forEach(n=>n.style.removeProperty('display'));
    },[]);
    return <EvaShell postProcessing={false}><div className="summary">
      {['В отделении сегодня','Палат занято','Событий сегодня'].map((name,i)=><EvaStatTile key={name} label={name} value={state.valid?state.values[i]:'—'}/>)}
      <EvaStatusPlate label={state.text} tone={state.error?'alert':state.valid?'ok':'neutral'}/>
    </div></EvaShell>;
  }
  function writeRange(value:string|null) {
    if (!value || value===native.value || !Array.from(native.options).some(o=>o.value===value)) return;
    native.value=value;
    native.dispatchEvent(new Event('change',{bubbles:true}));
  }
  const subRange = (notify:()=>void)=>{
    native.addEventListener('change',notify);
    return ()=>native.removeEventListener('change',notify);
  };
  function Range() {
    const value = useSyncExternalStore(subRange,()=>native.value);
    useLayoutEffect(()=>{
      fallbackLabel.style.display='none';
      return ()=>fallbackLabel.style.removeProperty('display');
    },[]);
    return <EvaShell postProcessing={false}>
      <span className="range-label" id="eva-range-label">Масштаб (дни)</span>
      <SegmentedControl className="eu-seg" aria-labelledby="eva-range-label" value={value} onValueChange={writeRange}>
        {Array.from(native.options,o=><SegmentedControlItem key={o.value} className="eu-seg-item" value={o.value}>{o.value}</SegmentedControlItem>)}
      </SegmentedControl>
    </EvaShell>;
  }
  mount(summaryHost).render(<Summary/>);
  mount(rangeHost).render(<Range/>);
}
