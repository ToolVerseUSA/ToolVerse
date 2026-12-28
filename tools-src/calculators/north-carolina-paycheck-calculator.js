/* North Carolina Paycheck Calculator. */
(function(){'use strict';var form=document.getElementById('north-carolina-paycheck-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}
function brackets(taxable,B){var tax=0,prev=0;for(var i=0;i<B.length;i++){if(taxable>prev){tax+=(Math.min(taxable,B[i][0])-prev)*B[i][1];prev=B[i][0];}}return tax;}
function fedTax(gross,status){var std=status==='joint'?32200:(status==='hoh'?24150:16100);var t=Math.max(0,gross-std);
var B={single:[[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[1e12,.37]],joint:[[24800,.10],[100800,.12],[211400,.22],[403550,.24],[512450,.32],[768700,.35],[1e12,.37]],hoh:[[17700,.10],[67450,.12],[105700,.22],[201750,.24],[256200,.32],[640600,.35],[1e12,.37]]}[status];return brackets(t,B);}
function stateTax(gross,state,status){
 if(state==='TX'||state==='FL')return 0;
 if(state==='PA')return gross*0.0307;
 if(state==='IL')return gross*0.0495;
 if(state==='MI')return Math.max(0,gross-5900)*0.0425;
 if(state==='GA')return Math.max(0,gross-(status==='joint'?30000:15000))*0.0499;
 if(state==='NC')return Math.max(0,gross-(status==='joint'?25500:12750))*0.0399;
 if(state==='OH')return Math.max(0,gross-26050)*0.0275;
 if(state==='CA'){var ca={single:[5900,[[11456,.01],[27157,.02],[42861,.04],[59498,.06],[75197,.08],[384109,.093],[460927,.103],[768213,.113],[1e12,.123]]],joint:[11800,[[22912,.01],[54314,.02],[85722,.04],[118996,.06],[150394,.08],[768218,.093],[921854,.103],[1536426,.113],[1e12,.123]]],hoh:[11800,[[22927,.01],[54316,.02],[70018,.04],[86654,.06],[102356,.08],[522385,.093],[626864,.103],[1044771,.113],[1e12,.123]]]}[status];
  var t=Math.max(0,gross-ca[0]);var tax=brackets(t,ca[1]);if(t>1000000)tax+=(t-1000000)*0.01;return tax;}
 if(state==='NY'){var ny={single:[8000,[8500,11700,13900,80650,215400,1077550,5000000,25000000]],joint:[16050,[17150,23600,27900,161550,323200,2155350,5000000,25000000]],hoh:[11200,[12800,17650,20900,107650,269300,1616450,5000000,25000000]]}[status];
  var rates=[.039,.044,.0515,.054,.059,.0685,.0965,.103,.109];var B2=ny[1].map(function(cap,i){return [cap,rates[i]];});B2.push([1e12,rates[8]]);
  return brackets(Math.max(0,gross-ny[0]),B2);}
 return 0;}
var tracked=false;
function set(id,v){document.getElementById('north-carolina-paycheck-calculator-'+id).textContent=v;}
function fail(msg){var e=document.getElementById('north-carolina-paycheck-calculator-error');e.textContent=msg;e.hidden=false;set('total','-');set('lede','');['out-gross','out-federal','out-fica','out-state','out-takeYear','out-takeMonth','out-effective'].forEach(function(id){set(id,'-');});}
function calculate(){
 var raw=document.getElementById('north-carolina-paycheck-calculator-salary').value.trim();
 var gross=Number(raw);
 if(raw===''||!Number.isFinite(gross)||gross<0){fail('Enter an annual salary of $0 or more.');return;}
 var err=document.getElementById('north-carolina-paycheck-calculator-error');err.textContent='';err.hidden=true;
 var freq=parseFloat(document.getElementById('north-carolina-paycheck-calculator-freq').value)||26;
 var status=document.getElementById('north-carolina-paycheck-calculator-status').value;
 var state=document.getElementById('north-carolina-paycheck-calculator-state').value;
 var fed=fedTax(gross,status);
 var ss=Math.min(gross,184500)*0.062;
 var med=gross*0.0145+(gross>(status==='joint'?250000:200000)?(gross-(status==='joint'?250000:200000))*0.009:0);
 var fica=ss+med;
 var st=stateTax(gross,state,status);
 var take=Math.max(0,gross-fed-fica-st);
 var per=take/freq;
 set('total',fmt(per));set('lede','On '+fmt(gross)+' a year in '+state+', estimated take-home pay is '+fmt(take)+' a year.');
 set('out-gross',fmt(gross));set('out-federal',fmt(fed));set('out-fica',fmt(fica));set('out-state',fmt(st));set('out-takeYear',fmt(take));set('out-takeMonth',fmt(take/12));set('out-effective',gross>0?((fed+fica+st)/gross*100).toFixed(1)+'%':'0%');
 if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('north-carolina-paycheck-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
window.addEventListener('pageshow',calculate);
['salary','freq','status','state'].forEach(function(n){var el=document.getElementById('north-carolina-paycheck-calculator-'+n);el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
