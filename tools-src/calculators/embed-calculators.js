/* Embed Free Calculators. */
(function(){'use strict';var form=document.getElementById('embed-calculators-form');if(!form)return;
var W={mortgage:{name:'Mortgage',title:'Mortgage Payment Calculator',url:'https://toolverseusa.github.io/ToolVerse/embed/mortgage-calculator.html',full:'https://toolverseusa.github.io/ToolVerse/mortgage-payment-calculator.html'},
paycheck:{name:'Paycheck',title:'Paycheck Calculator by State',url:'https://toolverseusa.github.io/ToolVerse/embed/paycheck-calculator.html',full:'https://toolverseusa.github.io/ToolVerse/tools/calculators/paycheck-calculator-by-state.html'},
tips:{name:'Tips and Overtime',title:'No Tax on Tips and Overtime Calculator',url:'https://toolverseusa.github.io/ToolVerse/embed/tips-overtime-calculator.html',full:'https://toolverseusa.github.io/ToolVerse/tools/calculators/no-tax-on-tips-and-overtime-calculator.html'}};
function calculate(){var k=document.getElementById('embed-calculators-widget').value;var w=W[k];
document.getElementById('embed-calculators-total').textContent=w.name;
document.getElementById('embed-calculators-lede').textContent=w.title+' widget, free to embed with credit.';
document.getElementById('embed-calculators-code').value='<iframe src="'+w.url+'" title="'+w.title+'" width="100%" height="640" style="border:0;max-width:720px" loading="lazy"></iframe>\n<p style="font-size:13px">Powered by <a href="'+w.full+'" rel="nofollow" target="_blank">ToolVerse free calculators</a></p>';
}
form.addEventListener('submit',function(e){e.preventDefault();calculate();});
document.getElementById('embed-calculators-widget').addEventListener('change',calculate);
calculate();})();
