/* Continuous noise generator. Brown: leaky integrator; pink: Paul Kellet filter. */
class SignalNoise extends AudioWorkletProcessor {
 constructor(){super();this.kind='white';this.b=new Float64Array(7);this.brown=0;this.port.onmessage=e=>{if(['white','pink','brown'].includes(e.data))this.kind=e.data;};}
 process(_inputs,outputs){const channels=outputs[0];if(!channels?.length)return true;const out=channels[0],b=this.b;for(let i=0;i<out.length;i++){const w=Math.random()*2-1;let v=w;if(this.kind==='pink'){b[0]=.99886*b[0]+w*.0555179;b[1]=.99332*b[1]+w*.0750759;b[2]=.969*b[2]+w*.153852;b[3]=.8665*b[3]+w*.3104856;b[4]=.55*b[4]+w*.5329522;b[5]=-.7616*b[5]-w*.016898;v=(b[0]+b[1]+b[2]+b[3]+b[4]+b[5]+b[6]+w*.5362)*.11;b[6]=w*.115926;}else if(this.kind==='brown'){this.brown=(this.brown+.02*w)/1.02;v=this.brown*3.5;}out[i]=Math.max(-1,Math.min(1,v));}for(let c=1;c<channels.length;c++)channels[c].set(out);return true;}
}
registerProcessor('signal-noise',SignalNoise);
