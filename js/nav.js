// nav.js — injects shared navigation
(function(){
  const NAV = `
<nav>
  <a class="nav-brand" href="index.html">SemiSysDyn</a>
  <div class="nav-links">
    <a href="index.html">Overview</a>
    <a href="01-driver-tree.html">Driver Tree</a>
    <a href="02-cld.html">Causal Loop</a>
    <a href="03-materials-sim.html">Materials Loop</a>
    <a href="04-escalation-sim.html">Escalation Spiral</a>
    <a href="05-pain-decomposed.html">Pain Node</a>
  </div>
</nav>`;
  document.currentScript
    ? document.currentScript.insertAdjacentHTML('beforebegin', NAV)
    : document.addEventListener('DOMContentLoaded', () => {
        document.body.insertAdjacentHTML('afterbegin', NAV);
      });
})();
