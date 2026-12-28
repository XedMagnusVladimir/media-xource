(() => {
  let mode='light';
  try { if(localStorage.getItem('mx_theme_pref')==='dark')mode='dark' }catch{}
  const set = value => {
    document.documentElement.dataset.theme=value;
    document.querySelector('meta[name="theme-color"]').content=value==='dark'?'#171921':'#ffffff';
    document.querySelectorAll('[data-act="theme"]').forEach(button=>{
      const label=value==='dark'?'Switch to light mode':'Switch to dark mode';
      button.title=label;button.setAttribute('aria-label',label);
    });
  };
  set(mode);
  document.addEventListener('click',event=>{
    if(!event.target.closest('[data-act="theme"]'))return;
    const value=document.documentElement.dataset.theme==='dark'?'light':'dark';
    set(value);
    try{localStorage.setItem('mx_theme_pref',value)}catch{}
  });
  window.addEventListener('storage',event=>{
    if(event.key==='mx_theme_pref')set(event.newValue==='dark'?'dark':'light');
  });
})();
