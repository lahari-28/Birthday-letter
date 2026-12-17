const envelopeWrap=document.getElementById('envelopeWrap');
const openButton=document.getElementById('openButton');
const welcome=document.getElementById('welcome');
const letterSection=document.getElementById('letterSection');
const backButton=document.getElementById('backButton');
function openLetter(){envelopeWrap.classList.add('open');openButton.disabled=true;openButton.textContent='Opening with love...';window.setTimeout(()=>{welcome.classList.add('fade-out');window.setTimeout(()=>{welcome.classList.add('hidden');letterSection.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});},650);},650);}
envelopeWrap.addEventListener('click',openLetter);openButton.addEventListener('click',openLetter);
backButton.addEventListener('click',()=>{letterSection.classList.add('hidden');welcome.classList.remove('hidden','fade-out');envelopeWrap.classList.remove('open');openButton.disabled=false;openButton.innerHTML='Open your letter <span>♡</span>';window.scrollTo({top:0,behavior:'smooth'});});
