// popup.svelte.js
// Usage:
//   import { popup } from './popup.svelte.js';
//   popup.success('You have been signed in!');
//   popup.error('Something went wrong.');
//   popup.hide();

export const popup = (() => {
  let visible = $state(false);
  let message = $state('');
  let type = $state('success'); // 'success' | 'error'
  let timer = null;

  const show = (msg, t, duration = 4000) => {
    if (timer) clearTimeout(timer);
    message = msg;
    type = t;
    visible = true;
    if (duration) {
      timer = setTimeout(() => { visible = false; }, duration);
    }
  };

  return {
    get visible() { return visible; },
    get message() { return message; },
    get type()    { return type; },

    success: (msg, duration) => show(msg, 'success', duration),
    error:   (msg, duration) => show(msg, 'error',   duration),
    hide:    () => { visible = false; if (timer) clearTimeout(timer); },
  };
})();