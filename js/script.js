/* Vanilla JavaScript: theme, mobile navigation, project filters and message preparation. */
const menuButton = document.getElementById('btnHamburger');
const menu = document.getElementById('navLinks');
function closeMenu(){menu.classList.remove('aberto');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');}
menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('aberto');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.classList.contains('aberto')){closeMenu();menuButton.focus();}});
const theme=document.getElementById('btnTema');
function applyTheme(light){document.body.classList.toggle('light',light);theme.textContent=light?'☾':'☀';theme.setAttribute('aria-label',light?'Ativar tema escuro':'Ativar tema claro');}
let saved;try{saved=localStorage.getItem('fn-theme');}catch{}
applyTheme(saved==='light');
theme.addEventListener('click',()=>{const light=!document.body.classList.contains('light');applyTheme(light);try{localStorage.setItem('fn-theme',light?'light':'dark');}catch{}});
const filters=[...document.querySelectorAll('.filter')];
const projects=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('active',f===button);f.setAttribute('aria-pressed',String(f===button));});let count=0;projects.forEach(p=>{const show=button.dataset.filter==='all'||p.dataset.category.split(' ').includes(button.dataset.filter);p.hidden=!show;if(show)count++;});document.getElementById('filterStatus').textContent=count+' projetos exibidos';}));
const form=document.getElementById('formContato');
const status=document.getElementById('msgSucesso');
form.addEventListener('submit',async event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const message='Nome: '+data.get('nome')+'\nE-mail: '+data.get('email')+'\n\n'+data.get('mensagem');try{await navigator.clipboard.writeText(message);status.textContent='Mensagem copiada. Agora você pode colar e enviar pelo canal desejado. Nenhuma mensagem foi enviada automaticamente.';}catch{const area=document.getElementById('mensagem');area.focus();area.select();status.textContent='Não foi possível copiar automaticamente. Selecione e copie sua mensagem manualmente.';}});
