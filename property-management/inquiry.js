(() => {
  const form = document.getElementById('inquiry');
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const select = document.getElementById('property-type');
  if (params.get('type') === 'residential') select.value = 'Residential rental';
  if (params.get('type') === 'commercial') select.value = 'Commercial retail';
  // Commercial owners can select their actual building type rather than assume retail.
  if (params.get('type') === 'commercial') select.value = '';
  const status = document.createElement('p');
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  form.append(status);
  form.addEventListener('submit', async e => {
    if (!window.fetch) return;
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = 'Sending your inquiry…';
    try {
      const response = await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      status.textContent = 'Thank you. Your inquiry has been submitted to J.F. Capital Group.';
    } catch {
      status.textContent = 'We could not confirm delivery. Please try again or use the corporate contact link.';
    } finally { button.disabled = false; }
  });
})();
