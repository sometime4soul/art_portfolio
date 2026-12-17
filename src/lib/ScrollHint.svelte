<script>
  let visible = $state(true);

  window.addEventListener('scroll', () => {
    visible = window.scrollY < 10;
  }, { passive: true });
</script>

{#if visible}
  <div class="scroll-hint">
    <span class="label">Scroll</span>
    <div class="arrow">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 5v14M5 12l7 7 7-7"/>
      </svg>
    </div>
  </div>
{/if}

<style>
  .scroll-hint {
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;

    color: white;
    opacity: 1;
    transition: opacity 400ms ease;

    pointer-events: none;
  }

  .label {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
  }

  .arrow {
    animation: bounce 1.4s ease-in-out infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(5px); }
  }

  * {
      transition: opacity 0.5s ease, visibility 0.5s ease;
  }
</style>