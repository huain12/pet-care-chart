(function(){var b=document.getElementById('themeBtn');if(localStorage.getItem('pawweek_theme')==='dark')document.body.classList.add('dark');
function label(){if(b)b.textContent=document.body.classList.contains('dark')?'Light':'Dark';}label();
if(b)b.onclick=function(){document.body.classList.toggle('dark');localStorage.setItem('pawweek_theme',document.body.classList.contains('dark')?'dark':'light');label();};})();
