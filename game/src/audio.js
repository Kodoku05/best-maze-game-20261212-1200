let ctx,master,muted=false;
export function startAudio(depth=0){if(ctx){ctx.resume();return;}ctx=new AudioContext();master=ctx.createGain();master.gain.value=muted?0:.16;master.connect(ctx.destination);for(const f of [55+depth*5,82.4+depth*5]){let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g).connect(master);o.start();}}
export function tone(f=330,d=.12,type='sine',delay=0){if(!ctx)return;let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d);}
export const playStep=()=>tone(110,.035,'triangle');
export const playKey=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'sine',i*.08));
export const playGate=()=>[262,330,392,523,784].forEach((f,i)=>tone(f,.6,'triangle',i*.1));
export function setMuted(value){muted=value;if(master)master.gain.value=muted?0:.16;return muted;}
