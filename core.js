const items=[], add=(cat,id,name,desc,variants,fn,states=[],notes='')=>items.push({cat,id,name,desc,variants,fn,states:['default',...states],notes,type:'Components',author:'Oddkit',license:'MIT'})
const base=`
*{box-sizing:border-box}
:root{--bg:#f6f7fb;--paper:#fff;--ink:#1b1c29;--muted:#565969;--line:#cdd0dc;--accent:#6535d9;--soft:#ede8ff;--danger:#b4223d;--ok:#087354;--shadow:0 8px 30px #1513370d;color-scheme:light}
:root.dark{--bg:#14141b;--paper:#21212b;--ink:#fafaff;--muted:#c1bfd0;--line:#525266;--accent:#7844de;--soft:#3b305a;--danger:#ff99ab;--ok:#61e6b6;--shadow:0 8px 30px #0002;color-scheme:dark}
body{margin:0;background:var(--bg);color:var(--ink);font:1rem/1.55 Inter,system-ui,sans-serif;overflow-wrap:anywhere}
main{min-height:100dvh;display:grid;place-items:center;padding:clamp(.6rem,3vw,2rem);grid-template-columns:minmax(0,1fr)}
.kit{width:100%;max-width:42rem;text-align:start}
.row,.col{display:flex;gap:.75rem;min-width:0}.row{align-items:center;flex-wrap:wrap}.col{flex-direction:column}
.row>*,.col>*{min-width:0;max-width:100%}
.box{margin:auto;background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:clamp(.75rem,4vw,1.25rem);box-shadow:var(--shadow);max-width:26rem}
.muted,small{color:var(--muted)}.pill{display:inline-flex;align-items:center;background:var(--soft);color:var(--ink);font-size:.875rem;border-radius:2rem;padding:.25rem .7rem}
button,input:not([type=checkbox],[type=radio],[type=range]),select,textarea,.btn{font:inherit;color:inherit;min-height:44px;max-width:100%;padding:.5rem .85rem;background:var(--paper);border-radius:10px;border:1px solid var(--line)}
button,.btn{cursor:pointer;font-weight:550;min-width:44px;transition:filter .16s,transform .16s,box-shadow .16s}
button:hover:not(:disabled),.btn:hover{filter:brightness(.94);box-shadow:var(--shadow)}button:active:not(:disabled){transform:scale(.97)}
:disabled{opacity:.65;cursor:not-allowed}input{accent-color:var(--accent)}input:autofill{outline:2px solid var(--line)}
a{color:inherit;text-underline-offset:.2em}.primary{background:var(--accent);color:white;border-color:transparent}h1,h2,h3,h4,p{margin:0}h1,h2,h3,h4{line-height:1.3}
:focus-visible{outline:3px solid #8157ee;outline-offset:3px}.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
@media print{main{display:block;min-height:0}*{box-shadow:none!important;overflow:visible!important;position:static!important}}
`
const license=`MIT License

Copyright (c) 2026 Oddkit

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`
