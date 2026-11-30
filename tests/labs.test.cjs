// Tests existing lab logic against minimal DOM objects; no browser dependency.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../assets/js/labs.js'),'utf8');
class Element{constructor(value=''){this.value=value;this.children=[];this.events={};this.textContent='';this.innerHTML='';this._selectedIndex=0}append(x){this.children.push(x)}addEventListener(name,fn){this.events[name]=fn}set selectedIndex(i){this._selectedIndex=i;this.value=this.children[i]?.value??''}get selectedIndex(){return this._selectedIndex}fire(name){this.events[name]()}}
function setup(values={},composer=false){const nodes=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,new Element(v)]));const form=composer?new Element():null;const context=vm.createContext({document:{getElementById:id=>nodes[id]||null,querySelector:q=>q==='.compose-inputs'?form:null,createElement:()=>new Element()}});vm.runInContext(source+'\ninitLabs();',context);return {nodes,form}}
assert.doesNotThrow(()=>setup());
let {nodes,form}=setup({'compose-result':''},true);assert.equal(form.children.length,6);assert.match(nodes['compose-result'].textContent,/momentum in equities/);const select=form.children[0].children[0];select.value='Futures';select.fire('change');assert.match(nodes['compose-result'].textContent,/momentum in futures/);
({nodes}=setup({'rate-lab':'','rate-result':'',n1:'100',k1:'60',n0:'100',k0:'40'}));assert.match(nodes['rate-result'].innerHTML,/60\.00%/);assert.match(nodes['rate-result'].innerHTML,/20\.00 percentage points/);assert.match(nodes['rate-result'].innerHTML,/1\.50×/);nodes.k1.value='101';nodes.k1.fire('input');assert.match(nodes['rate-result'].textContent,/Enter positive integer/);
({nodes}=setup({'expectancy-lab':'','expect-result':'','expect-reset':'',capital:'100000','trade-count':'100','risk-unit':'1000',win:'60',gain:'1',loss:'1',cost:'0.1'}));
const result=()=>nodes['expect-result'].innerHTML;
assert.match(result(),/Gross expectancy \/ trade<div[^>]*>0\.20R/);
assert.match(result(),/Net expectancy \/ trade<div[^>]*>0\.10R/);
assert.match(result(),/Gross profit factor<div[^>]*>1\.50/);
assert.match(result(),/Net profit factor<div[^>]*>1\.23/);
assert.match(result(),/55\.00%/);assert.match(result(),/₹1,10,000/);
nodes.win.value='40';nodes.gain.value='2';nodes.win.fire('input');assert.match(result(),/Net expectancy \/ trade<div[^>]*>0\.10R/);
nodes.win.value='100';nodes.win.fire('input');assert.match(result(),/∞ \(no losses\)/);
nodes.cost.value='3';nodes.cost.fire('input');assert.match(result(),/Not achievable/);assert.match(result(),/Net profit factor<div[^>]*>0\.00/);assert.match(result(),/assumed losses may exhaust capital/);
nodes['expect-reset'].fire('click');assert.equal(nodes.win.value,'60');assert.match(result(),/₹1,10,000/);
nodes.win.value='101';nodes.win.fire('input');assert.match(result(),/Enter valid numbers/);
nodes['expect-reset'].fire('click');nodes['trade-count'].value='1.5';nodes['trade-count'].fire('input');assert.match(result(),/Enter valid numbers/);
nodes['expect-reset'].fire('click');nodes['risk-unit'].value='100001';nodes['risk-unit'].fire('input');assert.match(result(),/Enter valid numbers/);
console.log('PASS: all 3 lab initialisations, input changes, numerical outputs, reset, edge cases and invalid input handling; non-lab page no-op.');
