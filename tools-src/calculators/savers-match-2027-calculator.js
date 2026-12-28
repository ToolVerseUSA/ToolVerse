/* Saver's Match 2027 Calculator. */
(function(){'use strict';var form=document.getElementById('savers-match-2027-calculator-form');if(!form)return;
function fmt(v){return v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});}
var tracked=false;
function set(id,v){document.getElementById('savers-match-2027-calculator-'+id).textContent=v;}
function fail(msg){var e=document.getElementById('savers-match-2027-calculator-error');e.textContent=msg;e.hidden=false;set('total','-');set('lede','');['out-rate','out-match','out-eligible'].forEach(function(id){set(id,'-');});}
function calculate(){
 var status=document.getElementById('savers-match-2027-calculator-status').value;
 var rawM=document.getElementById('savers-match-2027-calculator-magi').value.trim();
 var rawC=document.getElementById('savers-match-2027-calculator-contribution').value.trim();
 var magi=Number(rawM),contribution=Number(rawC);
 if(rawM===''||!Number.isFinite(magi)||magi<0){fail('Enter a MAGI of $0 or more.');return;}
 if(rawC===''||!Number.isFinite(contribution)||contribution<0){fail('Enter a retirement contribution of $0 or more.');return;}
 var err=document.getElementById('savers-match-2027-calculator-error');err.textContent='';err.hidden=true;
 var limits={single:[20500,35500],hoh:[30750,53250],joint:[41000,71000]}[status];
 var rate;
 if(magi<=limits[0])rate=0.50;
 else if(magi>=limits[1])rate=0;
 else rate=(50-Math.floor(50*(magi-limits[0])/(limits[1]-limits[0])))/100;
 var eligible=Math.min(2000,contribution);var match=eligible*rate;
 set('total',fmt(match));set('lede','At MAGI of '+fmt(magi)+', the estimated match rate is '+(rate*100).toFixed(0)+'%.');
 set('out-rate',(rate*100).toFixed(0)+'%');set('out-match',fmt(match));set('out-eligible',fmt(eligible));
 if(!tracked&&window.ToolVerseTools&&typeof window.ToolVerseTools.track==='function'){tracked=true;window.ToolVerseTools.track('savers-match-2027-calculator','calculators','tool_use');}
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
window.addEventListener('pageshow',calculate);
['status','magi','contribution'].forEach(function(n){var el=document.getElementById('savers-match-2027-calculator-'+n);el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
calculate();})();
