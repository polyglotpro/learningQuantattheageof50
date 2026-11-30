function initLabs(){const $=id=>document.getElementById(id),pct=n=>Number.isFinite(n)?n.toFixed(2)+'%':'—';
if(document.querySelector('.compose-inputs')){const options=[['Market',['Equities','Futures','Options','Currencies','Bonds','Commodities','Crypto']],['Underlying idea',['Momentum','Mean reversion','Breakout','Relative value','Carry','Event-driven','Volatility','Market making']],['Evidence',['Price and volume','Fundamentals','Order flow','Economic data','News and events','Multiple sources']],['Horizon',['Seconds / minutes','Intraday','Days / weeks','Weeks / months','Months / years']],['Decision approach',['Rule-based','Discretionary','Statistical model','Machine learning','Hybrid']],['Exit concept',['Fixed target / stop','Time-based','Signal-based','Trailing mechanism','Inventory / exposure limits']]];const defaults=[0,0,0,2,0,1];const form=document.querySelector('.compose-inputs');const controls=options.map(([title,items],i)=>{const label=document.createElement('label');label.textContent=title;const sel=document.createElement('select');items.forEach((x,j)=>{const opt=document.createElement('option');opt.value=x;opt.textContent=x;sel.append(opt)});sel.selectedIndex=defaults[i];label.append(sel);form.append(label);sel.addEventListener('change',compose);return sel});function compose(){const [market,idea,evidence,horizon,method,exit]=controls.map(x=>x.value);$('compose-result').textContent=`Investigate ${idea.toLowerCase()} in ${market.toLowerCase()} using ${evidence.toLowerCase()}. Study the ${horizon.toLowerCase()} horizon, ${method.toLowerCase()} decisions and a ${exit.toLowerCase()} exit concept. What mechanism could support this, and what would disprove it?`};compose();

}
const numeric=id=>{const e=$(id);return e.value===''?NaN:Number(e.value)};const wilson=(k,n)=>{let p=k/n,z=1.95996398454,d=1+z*z/n,m=(p+z*z/(2*n))/d,r=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return [100*(m-r),100*(m+r)]};
if($('rate-lab')){function rate(){let [n1,k1,n0,k0]=['n1','k1','n0','k0'].map(numeric);const valid=(n,k)=>Number.isInteger(n)&&Number.isInteger(k)&&n>=1&&n<=1000000&&k>=0&&k<=n;if(!valid(n1,k1)||!valid(n0,k0)){$('rate-result').textContent='Enter positive integer sample sizes and hits between zero and the sample size.';return}const a=100*k1/n1,b=100*k0/n0,[al,ah]=wilson(k1,n1),[bl,bh]=wilson(k0,n0);$('rate-result').innerHTML=`<div class="results-grid"><div>Signal rate<div class="result-val">${pct(a)}</div>95% interval: ${pct(al)} to ${pct(ah)}</div><div>Comparator rate<div class="result-val">${pct(b)}</div>95% interval: ${pct(bl)} to ${pct(bh)}</div></div><p class="small" style="margin-top:12px">Raw difference: ${(a-b).toFixed(2)} percentage points. Relative lift: ${b===0?'undefined (zero comparator rate)':(a/b).toFixed(2)+'×'}.</p>`};['n1','k1','n0','k0'].forEach(id=>$(id).addEventListener('input',rate));rate();

}
if($('expectancy-lab')){
const ids=['capital','trade-count','risk-unit','win','gain','loss','cost'];
const defaults=['100000','100','1000','60','1','1','0.1'];
const money=v=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Math.abs(v));
const signedMoney=v=>(v<0?'−':v>0?'+':'')+money(v);
const r=v=>(Math.abs(v)<1e-10?'0.00':v.toFixed(2))+'R';
const ratio=(profits,losses)=>losses>0?(profits/losses).toFixed(2):profits>0?'∞ (no losses)':'Undefined';
function expectancy(){
 const [capital,n,risk,w,g,l,c]=ids.map(numeric);
 if(![capital,n,risk,w,g,l,c].every(Number.isFinite)||capital<1||capital>1e9||!Number.isInteger(n)||n<1||n>100000||risk<0.01||risk>1e9||risk>capital||w<0||w>100||g<0.01||g>100||l<0.01||l>100||c<0||c>100){$('expect-result').innerHTML='Enter valid numbers within the input limits. The risk unit must not exceed starting capital, and trade count must be a positive integer.';return}
 const p=w/100,gross=p*g-(1-p)*l,net=gross-c,be=(l+c)/(g+l)*100;
 const grossWins=p*g,grossLosses=(1-p)*l;
 const netWins=p*Math.max(g-c,0),netLosses=p*Math.max(c-g,0)+(1-p)*(l+c);
 const total=net*n*risk, ending=capital+total;
 const riskWarning=ending<=0||risk*(l+c)>capital?' The assumed losses may exhaust capital; the model does not enforce funding constraints.':'';
 const val=(label,v,cls='')=>`<div>${label}<div class="result-val ${cls}" style="overflow-wrap:anywhere">${v}</div></div>`;
 const cls=v=>v>1e-10?'positive':v< -1e-10?'negative':'';
 $('expect-result').innerHTML=`<div class="results-grid">${val('Gross expectancy / trade',r(gross),cls(gross))}${val('Net expectancy / trade',r(net),cls(net))}${val('Gross profit factor',ratio(grossWins,grossLosses))}${val('Net profit factor',ratio(netWins,netLosses))}${val('Break-even win rate after costs',be>100+1e-10?'Not achievable':pct(be))}${val('Expected net P&amp;L',signedMoney(total),cls(total))}${val('Expected round-trip costs',money(n*risk*c))}${val('Expected ending equity',(ending<0?'−':'')+money(ending),cls(ending))}</div><p class="small" style="margin-top:12px">Expected gross winning P&amp;L: ${money(n*risk*grossWins)}. Expected gross losing P&amp;L: ${money(n*risk*grossLosses)}. Expected net P&amp;L per trade: ${signedMoney(net*risk)}. This is an expectation, not a simulated equity curve.${riskWarning}</p>`;
}
ids.forEach(id=>$(id).addEventListener('input',expectancy));
$('expect-reset').addEventListener('click',()=>{ids.forEach((id,i)=>{$(id).value=defaults[i]});expectancy()});expectancy();
}
}
