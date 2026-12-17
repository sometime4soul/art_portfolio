<script>
    import { changeCurrentPage } from "./js/spa.js";
    
    let isMobile = $state(window.innerWidth <= 768);
    window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);
    
    const illustrations = [
      { id: 1, src: '/gallery/Art/oil-pastels/TPGO9479.JPEG', sub: () => changeCurrentPage("Gallery", "Oil Pastels", true) },
      { id: 2, src: '/gallery/Art/pencil-shading/IMG_9691.webp', sub: () => changeCurrentPage("Gallery", "Pencil Shading", true) },
      { id: 3, src: '/gallery/Art/acrylic-paintings/QWTLE0474.JPG', sub: () => changeCurrentPage("Gallery", "Acrylic Paintings", true) },
      { id: 4, src: '/gallery/Art/portrait/IMG_5050.webp', sub: () => changeCurrentPage("Gallery", "Potraits", true) },
      { id: 5, src: '/gallery/Art/digital-art/GDKM4224.JPG', sub: () => changeCurrentPage("Gallery", "Digital Art", true) },
      { id: 6, src: '/gallery/Art/mixed-medium/IMG_1242.webp', sub: () => changeCurrentPage("Gallery", "Mixed Medium", true) }
    ];
</script>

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
      <h1>Sometime for Soul</h1>
      <h2 class="tagline">Take time to do what makes your soul happy.</h2>
    </div>
  </section>
  <main class="gallery">
    {#each illustrations as item}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <div class="art-card" onclick={() => item.sub?.()} role="img">
        <img src={item.src} alt="Artwork" />
      </div>
    {/each}
  </main>
  <slot name="logo" />
</div>

<style>
    @import url('https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&display=swap');

    /* Global Reset */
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

    /* Hero Content */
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
        
        font-size: 1.75vw;
        letter-spacing: 2.5px;
    }

    .hero-content h1 {
        font-family: "Ramaraja", serif;
        font-weight: 400;
        font-style: normal;
        
        font-size: clamp(2rem, 6vw, 4rem);
        letter-spacing: 1rem;
        text-transform: uppercase;
        font-weight: 300;
        margin-bottom: 0.5rem;
    }

    .hero-content p {
        font-size: clamp(0.8rem, 1.5vw, 1.1rem);
        letter-spacing: 0.1rem;
        opacity: 0.9;
    }

    /* Gallery */
    .gallery {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
        padding: 10vh 4%;
    }

    .art-card {
        border-radius: 10px;
    }
    
    .art-card:hover {
        cursor: pointer;
    }

    .art-card img {
        border-radius: 10px;
        width: 100%;
        display: block;
        transition: transform 0.25s ease-in-out;
    }

    .art-card img:hover {
        transform: scale(1.05);
    }

    @media (max-width: 768px) {
        .tagline {
          font-size: 7vw;
        }
    }
</style>