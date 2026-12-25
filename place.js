/* Changing the language keeps the reader at the same place on the page. Both languages have the same parts in the same order */
{const k='dip-place',all=[...document.querySelectorAll('main section')],at=sessionStorage.getItem(k);
 if(at){sessionStorage.removeItem(k);addEventListener('load',()=>requestAnimationFrame(()=>{const[i,far]=at.split('|'),e=all[i];if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY+far*e.offsetHeight)}))}
 document.querySelectorAll('.lang').forEach(a=>a.addEventListener('click',()=>{const i=all.findLastIndex(e=>e.getBoundingClientRect().top<=1);if(i>=0&&scrollY>40){const r=all[i].getBoundingClientRect();sessionStorage.setItem(k,i+'|'+(-r.top/r.height))}}))}
