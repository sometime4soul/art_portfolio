<script>
  import { changeCurrentPage } from "./js/spa";
  import { generateDailyTestimonials } from "./js/getTestimonials";
    
  let testimonials = $state([]);
  let loading = $state(true);

  let isMobile = $state(typeof window !== 'undefined' && window.innerWidth <= 768);
  window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);

  async function loadTestimonials() {
    testimonials = await generateDailyTestimonials();
    loading = false;
  }

  const handleGoToSubmit = () => {
    changeCurrentPage("Submit Testimonial")
  }

  loadTestimonials()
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
      <h1>Testimonials</h1>
      <h2 class="tagline">Words from those I've had the pleasure of working with.</h2>
    </div>
  </section>

  <main class="testimonials">
    <div class="intro">
        <p>You can add to the conversation <span style="cursor: pointer; color: #191970;" onclick={handleGoToSubmit}>here</span>.</p>   
    </div>

    {#if loading}
      <div class="spinner-wrapper">
        <div class="spinner"></div>
      </div>
    {:else}
      <div class="grid">
          {#each testimonials as t (t.id)}
            <div class="card">
              <p class="quote">"{t.content}"</p>
              <div class="author">
                <span class="name">{t.name}</span>
              </div>
            </div>
          {/each}
      </div>
    {/if}
  </main>
  <slot name="logo" />
</div>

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

  .hero-content h1 {
      font-family: "Ramaraja", serif;
      font-weight: 400;
      font-style: normal;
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

  /* Testimonials */
  .testimonials {
    padding: 10vh 4%;
    max-width: 1200px;
    margin: 0 auto;
  }

  .intro {
    text-align: center;
    margin-bottom: 6vh;
    padding-bottom: 4vh;
  }

  .intro p {
    font-size: clamp(0.9rem, 1.2vw, 1.05rem);
    color: #888;
    letter-spacing: 0.08em;
    line-height: 1.8;
  }

  /* Spinner */
  .spinner-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 6vh 0;
  }

  .spinner {
    width: 28px;
    height: 28px;
    border: 2px solid #e0e0e0;
    border-top-color: #333;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 3rem;
  }

  .card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
    padding: 2.5rem 0;
    border-top: 1px solid #e0e0e0;
  }

  .quote {
    font-size: clamp(0.9rem, 1.1vw, 1rem);
    line-height: 1.9;
    color: #444;
    letter-spacing: 0.02em;
    font-style: italic;
  }

  .author {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .name {
    font-size: 0.8rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #111;
    font-weight: 500;
  }

  .role {
    font-size: 0.72rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #999;
  }

  @media (max-width: 768px) {
      .tagline {
        font-size: 7vw;
      }

    .grid {
      grid-template-columns: 1fr;
      gap: 0;
    }
  }
</style>