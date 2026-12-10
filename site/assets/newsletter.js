(function () {
  document.querySelectorAll('.nx-newsletter').forEach(function(form) {
    if(form.dataset.connected) return;
    form.dataset.connected='true';
    form.addEventListener('submit', async function(event) {
      event.preventDefault();
      const button=form.querySelector('button');
      const status=form.querySelector('[role="status"]');
      if(button.disabled || !form.reportValidity()) return;
      button.disabled=true;status.textContent='Sending your request...';
      try {
        const response=await fetch('/api/newsletter/', {method:'POST',headers:{'Accept':'application/json','Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)),signal:AbortSignal.timeout(25000)});
        const data=await response.json();
        status.textContent=data.message || 'Unable to subscribe. Please try again later.';
        if(response.ok) form.reset();
      } catch { status.textContent='We could not confirm your request. Please try again later.'; }
      finally {button.disabled=false;}
    });
  });
})();
