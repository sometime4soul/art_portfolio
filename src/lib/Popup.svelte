<script>
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import { popup } from './js/popup.svelte.js';
</script>

{#if popup.visible}
  <div
    class="popup {popup.type}"
    role="alert"
    transition:fly={{
      y: 12,
      duration: 300,
      easing: cubicOut
    }}
  >
    <p class="popup-message">{popup.message}</p>

    <button
      class="popup-close"
      onclick={popup.hide}
      aria-label="Dismiss"
    >
      ✕
    </button>
  </div>
{/if}

<style>
  .popup {
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2000;

    display: flex;
    align-items: center;
    gap: 1rem;

    padding: 1rem 1.5rem;
    border-radius: 4px;
    min-width: 280px;
    max-width: 90vw;

    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .popup.success {
    background: #f0faf0;
    border: 1px solid #2e7d32;
  }

  .popup.error {
    background: #fdf3f3;
    border: 1px solid #c0392b;
  }

  .popup-message {
    flex: 1;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 0.8rem;
    letter-spacing: 0.05em;
    line-height: 1.6;
  }

  .success .popup-message {
    color: #2e7d32;
  }

  .error .popup-message {
    color: #c0392b;
  }

  .popup-close {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.75rem;
    padding: 0;
    flex-shrink: 0;
    opacity: 0.6;
    transition: opacity 200ms ease;
  }

  .success .popup-close {
    color: #2e7d32;
  }

  .error .popup-close {
    color: #c0392b;
  }

  .popup-close:hover {
    opacity: 1;
  }
</style>