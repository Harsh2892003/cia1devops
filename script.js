// Small helper: set year in footer(s)
document.addEventListener('DOMContentLoaded', function(){
  const y = new Date().getFullYear();
  ['year','year-2','year-3'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = y;
  });

  // nav toggles (support multiple pages with different toggle IDs)
  function setupToggle(toggleId, navId){
    const btn = document.getElementById(toggleId);
    const nav = document.getElementById(navId);
    if(!btn || !nav) return;
    btn.addEventListener('click', function(){
      nav.classList.toggle('open');
    });
  }
  setupToggle('nav-toggle','main-nav');
  setupToggle('nav-toggle-2','main-nav-2');
  setupToggle('nav-toggle-3','main-nav-3');

  // contact form (very light client-side validation/demo)
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        alert('Please fill all fields before sending.');
        return;
      }
      // demo behaviour: show success message, clear form
      form.classList.add('hidden');
      const success = document.getElementById('form-success');
      if(success) success.classList.remove('hidden');
    });
  }
});
