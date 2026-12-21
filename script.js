const WA_NUMBER='919492637641';
const waLink=(message)=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
document.getElementById('year').textContent=new Date().getFullYear();
const langToggle=document.getElementById('langToggle');let currentLang='en';
langToggle.addEventListener('click',()=>{currentLang=currentLang==='en'?'te':'en';document.documentElement.lang=currentLang;document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[currentLang]});langToggle.textContent=currentLang==='en'?'తెలుగు':'English'});
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.site-header nav').classList.toggle('open'));
document.querySelectorAll('.site-header nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.site-header nav').classList.remove('open')));
document.getElementById('leadForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('leadName').value.trim();const phone=document.getElementById('leadPhone').value.trim();const type=document.getElementById('leadType').value;const budget=document.getElementById('leadBudget').value;if(!document.getElementById('consent').checked)return;const msg=`Hello DD PROPERTIES, I would like the 12-Point Plot Safety Checklist / property details.\nName: ${name}\nMy WhatsApp: ${phone}\nBuyer type: ${type}\nBudget: ${budget}\nWebsite: ddproperties.dinakar.info`;window.open(waLink(msg),'_blank','noopener');});
