document.querySelectorAll('[data-contact-form]').forEach(form => {
  const button = form.querySelector('button[type=submit]');
  const status = form.querySelector('[role=status]');
  const mailbox = 'sales@nexrasecurity.com';
  let offline = false;
  const draft = document.createElement('textarea');
  draft.readOnly = true;
  draft.rows = 7;
  draft.setAttribute('aria-label','Enquiry to copy into your email');
  const link = document.createElement('a');
  link.textContent = 'Open email app';
  const panel = document.createElement('div');
  panel.className = 'audit-full audit-field';
  panel.hidden = true;
  panel.append(draft,link);
  form.append(panel);
  function fallback() {
    offline = true;
    button.textContent = 'Prepare email';
    status.textContent = 'Direct submission is unavailable. Prepare your enquiry here, then send it from your email app to ' + mailbox + '.';
  }
  if (location.protocol === 'file:') fallback();
  else fetch(form.action,{cache:'no-store'}).then(r=>r.json()).then(data=>{
    if (data.available === false && !button.disabled) fallback();
  }).catch(()=>{ /* POST can still succeed if this check failed. */ });

  function prepareEmail() {
    const data = new FormData(form);
    const subject = data.get('kind') === 'partner' ? 'Nexra partnership enquiry' : 'Nexra demo enquiry';
    draft.value = ['Name: '+data.get('name'),'Email: '+data.get('email'),'Company: '+data.get('company'),
      'Role: '+(data.get('role')||'-'),'',data.get('message')].join('\n');
    const url = 'mailto:'+mailbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft.value);
    link.href = url.length < 1900 ? url : 'mailto:'+mailbox+'?subject='+encodeURIComponent(subject);
    panel.hidden = false;
    status.textContent = 'Nothing has been sent. '+(url.length >= 1900 ? 'Copy the message below and paste it into an email to ' : 'Open your email app or copy the message below to send it to ')+mailbox+'.';
    status.focus();
  }
  form.addEventListener('input',event=>{
    if (event.target === draft) return;
    panel.hidden = true;
    if (offline) fallback();
    else status.textContent = '';
    const field = event.target;
    if (field.required && field.type !== 'checkbox')
      field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter more than spaces.' : '');
  });
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if (!form.reportValidity() || button.disabled) return;
    if (offline) return prepareEmail();
    button.disabled = true;
    button.textContent = 'Sending...';
    status.textContent = 'Submitting your enquiry.';
    try {
      const response = await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form))});
      if (response.status===503) {fallback();return prepareEmail();}
      const data = await response.json();
      if (response.ok && data.message) form.reset();
      status.textContent = data.message || 'Submission unconfirmed. Please email '+mailbox+'.';
    } catch {
      status.textContent = 'Submission unconfirmed. Check your connection or email '+mailbox+'.';
    } finally {
      button.disabled = false;
      button.textContent = offline ? 'Prepare email' : 'Send enquiry';
      status.focus();
    }
  });
});
