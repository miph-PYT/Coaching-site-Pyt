// Newsletter sign-up, shared by the blog pages and /book/.
// Sends the address to the Kit form "Parts-work newsletter". Without JavaScript the form posts to Kit directly.
// Expects <form data-newsletter> followed by a hidden thank-you, both inside the same parent, marked [data-newsletter-done].
document.querySelectorAll('form[data-newsletter]').forEach(function (form) {
  var done = form.parentNode.querySelector('[data-newsletter-done]');
  var button = form.querySelector('button');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    button.disabled = true;
    fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw new Error('Kit answered ' + r.status); return r.json(); })
      .then(function (data) {
        if (data.status === 'success') {
          form.style.display = 'none';
          done.hidden = false;
          done.focus();
        } else if (data.status === 'quarantined' && data.url) {
          window.location.href = data.url; // Kit asks this visitor to show they are human
        } else {
          throw new Error('Kit did not accept the sign-up');
        }
      })
      .catch(function () { button.disabled = false; form.submit(); }); // let Kit's own page take over and show any problem
  });
});
