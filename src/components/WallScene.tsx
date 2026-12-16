"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

const layers = ["base", "friso", "estuco", "pintura"];
const faces = ["front", "back", "left", "right", "top", "bottom"];
const clamp = (value: number, min: number, max: number) => Math.min(max,Math.max(min,value));

export function WallScene({ stage }: { stage: number }) {
  const [angle, setAngle] = useState(-34);
  const [apart, setApart] = useState(true);
  const drag = useRef<{x: number; angle: number; id: number} | null>(null);
  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current={x:event.clientX,angle,id:event.pointerId};
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if(current?.id===event.pointerId) setAngle(clamp(current.angle + (event.clientX-current.x)*0.45,-70,70));
  }
  return <div className="model">
    <div className="model-view" role="group" aria-label="Sección tridimensional de la pared" aria-describedby="rotate-help" tabIndex={0} onPointerDown={start} onPointerMove={move} onPointerCancel={() => { drag.current=null; }} onPointerUp={() => { drag.current=null; }} onKeyDown={e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {e.preventDefault();setAngle(a=>clamp(a+(e.key === "ArrowLeft" ? -10 : 10),-70,70));}
    }}>
      <div className="model-rotation" style={{"--angle":`${angle}deg`,"--gap":apart?"1.6em":"0em"} as CSSProperties} aria-hidden="true">
        {layers.map((name,i)=><div key={name} className={`slab slab-${name}${i===stage+1?" selected":""}`} style={{"--i":i} as CSSProperties}>{faces.map(face=><i className={`face ${face}`} key={face} />)}</div>)}
      </div>
    </div>
    <div className="model-controls"><button onClick={()=>setAngle(a=>clamp(a-14,-70,70))} aria-label="Girar a la izquierda">←</button><button onClick={()=>setAngle(a=>clamp(a+14,-70,70))} aria-label="Girar a la derecha">→</button><button aria-pressed={apart} onClick={()=>setApart(v=>!v)}>{apart?"Juntar capas":"Separar capas"}</button></div>
    <p id="rotate-help">Arrastra para girar o usa las flechas del teclado.</p>
  </div>;
}
