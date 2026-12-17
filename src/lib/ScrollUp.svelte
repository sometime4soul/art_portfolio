<script>
  let visible = $state(false);

  window.addEventListener('scroll', () => {
    visible = window.scrollY > 200;
  }, { passive: true });

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
</script>

{#if visible}
  <button class="scroll-up" onclick={scrollUp} aria-label="Scroll to top">
    <div class="arrow">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>
    </div>
    <span class="label">Scroll Up</span>
  </button>
{/if}

<style>
  .scroll-up {
    position: fixed;
    /* logo is 100px tall + 2rem from bottom, add 1rem gap */
    bottom: calc(2rem + 100px + 1rem);
    right: 3rem;
    z-index: 1000;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;

    background: none;
    border: none;
    cursor: pointer;
    color: #333;
    padding: 0;

    animation: fadeIn 300ms ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .label {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }

  @media (max-width: 768px) {
    .scroll-up {
      /* logo is 48px tall + 1.2rem from bottom, add 0.8rem gap */
      bottom: calc(1.2rem + 48px + 0.8rem);
      right: 1.2rem;
    }
  }
</style>