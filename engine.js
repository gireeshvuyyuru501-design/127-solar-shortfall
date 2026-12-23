// Solar Shortfall — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  let p=a*b*.001*.85,d=Math.max(0,p-c);
  return [p,d,p?100*d/p:0]
}
if(typeof module!=='undefined')module.exports=score
