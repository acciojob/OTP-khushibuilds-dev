//your JS code here. If required.
const codes = document.querySelectorAll('.code');

// Automatically focus the first input field on load
codes[0].focus();

codes.forEach((code, idx) => {
  code.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
      // Clear current value first so overwriting works smoothly
      codes[idx].value = '';
      setTimeout(() => {
        if (idx < codes.length - 1) {
          codes[idx + 1].focus();
        }
      }, 10);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      if (codes[idx].value !== '') {
        // Clear current field and move focus to previous field
        codes[idx].value = '';
        if (idx > 0) {
          codes[idx - 1].focus();
        }
      } else if (idx > 0) {
        // If current field is already empty, clear previous field and focus it
        codes[idx - 1].value = '';
        codes[idx - 1].focus();
      }
    }
  });

  // Fallback for automated test environments dispatching 'input' events directly
  code.addEventListener('input', (e) => {
    const val = e.target.value.replace(/\D/g, '');
    e.target.value = val.slice(0, 1);

    if (e.target.value !== '' && idx < codes.length - 1) {
      codes[idx + 1].focus();
    }
  });
});
