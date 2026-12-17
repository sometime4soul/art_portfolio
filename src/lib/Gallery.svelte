<script>
  import { pages, currentPage } from "./js/state.svelte";

  let activePage = $derived(currentPage());

  let isMobile = $state(window.innerWidth <= 768);
  window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);

  let activeSubcatagory = $derived(
    activePage?.subcatagories?.find(sub => sub.isCurrent) ?? null
  );

  let heading = $derived(
    activeSubcatagory?.name ??
    activePage?.name ??
    "Gallery"
  );

  let dataKey = $derived(
    heading.toLowerCase().replaceAll(" ", "-")
  );

  let illustrations = $state([]);
  let loading = $state(false);
  let error = $state(null);
  let selectedItem = $state(null);

  $effect(() => {
    if (!dataKey) return;

    loading = true;
    error = null;

    fetch(`/gallery/${dataKey}.json`)
      .then(res => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then(data => {
        illustrations = Array.isArray(data) ? data : (data.images ?? []);
        loading = false;
      })
      .catch(err => {
        console.error(err);
        error = `No content found for "${heading}".`;
        loading = false;
      });
  });

  function openLightbox(item) { selectedItem = item; }
  function closeLightbox()    { selectedItem = null; }

  function handleKeydown(e) {
    if (!selectedItem) return;
    if (e.key === 'Escape') { closeLightbox(); return; }
    const idx = illustrations.findIndex(i => i.id === selectedItem.id);
    if (e.key === 'ArrowRight' && idx < illustrations.length - 1) selectedItem = illustrations[idx + 1];
    if (e.key === 'ArrowLeft'  && idx > 0)                        selectedItem = illustrations[idx - 1];
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="app-root">
  <header>
    <div class="logo">SAKTHI'S</div>
    <slot name="menu" />
  </header>

  <section class="hero {isMobile ? 'hero-mobile' : ''}">
    <picture>
      <source media="(max-width: 600px)" srcset="image_phone.jpg" />
      <source media="(max-width: 1024px)" srcset="image_tablet.jpg" />
      <img src="/hero.jpeg" alt="Hero" />
    </picture>
    <div class="hero-content">
      <h1>{heading}</h1>
      <h2 class="tagline">A collection of works made with love.</h2>
    </div>
  </section>

  <main class="gallery-section">
    {#if loading}
      <div class="gallery-status">
        <span class="status-text">Loading…</span>
      </div>
    {:else if error}
      <div class="gallery-status">
        <span class="status-text">{error}</span>
      </div>
    {:else if illustrations.length === 0}
      <div class="gallery-status">
        <span class="status-text">No works yet.</span>
      </div>
    {:else}
      <div class="gallery">
        {#each illustrations as item (item.id)}
          <button
            class="art-card"
            onclick={() => openLightbox(item)}
          >
            <img src={item.src} alt={item.title || 'Artwork'} loading="lazy" />
            <div class="art-overlay">
              <span class="view-label">View Artwork</span>
            </div>
          </button>
        {/each}
      </div>
    {/if}
  </main>
</div>

<!-- Lightbox -->
{#if selectedItem}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="lightbox-backdrop" onclick={closeLightbox}>
    <div class="lightbox" onclick={(e) => e.stopPropagation()}>
      <button class="lightbox-close" onclick={closeLightbox} aria-label="Close">✕</button>
      <img src={selectedItem.src} alt={selectedItem.title || 'Artwork'} class="lightbox-img" />
      {#if selectedItem.title}
        <p class="lightbox-title">{selectedItem.title}</p>
      {/if}
      <div class="lightbox-nav">
        {#if illustrations.findIndex(i => i.id === selectedItem.id) > 0}
          <button onclick={() => {
            const idx = illustrations.findIndex(i => i.id === selectedItem.id);
            selectedItem = illustrations[idx - 1];
          }}>← PREV</button>
        {/if}
        {#if illustrations.findIndex(i => i.id === selectedItem.id) < illustrations.length - 1}
          <button onclick={() => {
            const idx = illustrations.findIndex(i => i.id === selectedItem.id);
            selectedItem = illustrations[idx + 1];
          }}>NEXT →</button>
        {/if}
      </div>
    </div>
  </div>
{/if}

<style>

  :global(html) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    overflow-x: hidden;
  }
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    outline: none;
  }
  :global(body) {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background-color: #ffffff;
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }
  :global(#root),
  :global(#app) {
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
  }
  :global(.app-root) {
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
  }

  header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    z-index: 300;
    max-width: 100%;
    overflow: hidden;
  }

  .logo {
    margin: 0;
    flex-shrink: 1;
    min-width: 0;
    color: white;
  }

  /* Hero */
  .hero {
    position: relative;
    width: 100%;
    aspect-ratio: 3181 / 1253;
    background-color: #f0f0f0;
  }

  .hero-mobile {
    aspect-ratio: 8 / 16;
    min-height: 100svh;
  }

  .hero picture {
    position: absolute;
    inset: 0;
  }

  .hero picture img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  picture::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1;
  }

  .hero-content {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    height: 100%;
    padding-left: 5%;
    color: white;
    text-align: left;
    z-index: 2;
  }

  .tagline {
    font-family: "Tangerine", cursive;
    font-weight: 700;
    font-style: normal;
    font-size: 1.5vw;
    letter-spacing: 2.5px;
  }

  .hero-content h1 {
    font-size: clamp(2rem, 6vw, 4rem);
    letter-spacing: 1rem;
    text-transform: uppercase;
    font-weight: 300;
    margin-bottom: 0.5rem;
  }

  /* Gallery section */
  .gallery-section {
    padding: 10vh 4%;
  }

  .gallery-status {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8vh 0;
  }

  .status-text {
    font-size: 0.7rem;
    letter-spacing: 0.3rem;
    text-transform: uppercase;
    color: #aaa;
  }

  /* Grid */
  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .art-card {
    position: relative;
    overflow: hidden;
    border: none;
    background: none;
    padding: 0;
    cursor: pointer;
    border-radius: 10px;
  }

  .art-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 10px;
    transition: transform 0.7s ease, filter 0.7s ease;
  }

  .art-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.4s ease;
  }

  .view-label {
    font-size: 0.7rem;
    letter-spacing: 0.25rem;
    text-transform: uppercase;
    color: white;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.4s ease, transform 0.4s ease;
  }

  .art-card:hover img {
    transform: scale(1.05);
    filter: brightness(0.85);
    border-radius: 10px;
  }

  .art-card:hover .art-overlay {
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.3);
  }

  .art-card:hover .view-label {
    opacity: 1;
    transform: translateY(0);
    border-radius: 10px;
  }

  /* Lightbox */
  .lightbox-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.92);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    animation: fadeIn 0.25s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .lightbox {
    position: relative;
    max-width: 90vw;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.2rem;
  }

  .lightbox-img {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
    display: block;
  }

  .lightbox-close {
    position: absolute;
    top: -2.5rem;
    right: 0;
    background: none;
    border: none;
    color: white;
    font-size: 1rem;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.2s;
  }

  .lightbox-close:hover {
    opacity: 1;
  }

  .lightbox-title {
    font-size: 0.7rem;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.5);
  }

  .lightbox-nav {
    display: flex;
    gap: 3rem;
  }

  .lightbox-nav button {
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.7rem;
    letter-spacing: 0.2rem;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.2s;
  }

  .lightbox-nav button:hover {
    color: white;
  }

  @media (max-width: 768px) {
    .tagline {
      font-size: 7vw;
    }

    .gallery {
      grid-template-columns: 1fr;
    }
  }
</style>