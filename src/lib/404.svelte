<script>
  import { changeCurrentPage } from "./js/spa.js";
</script>

<div class="app-root">
  <header>
    <div class="logo">SAKTHI'S</div>
    <slot name="menu" />
  </header>

  <section class="hero">
    <picture>
      <source media="(max-width: 600px)" srcset="image_phone.jpg" />
      <source media="(max-width: 1024px)" srcset="image_tablet.jpg" />
      <img src="/hero.jpeg" alt="Hero" />
    </picture>
    <div class="hero-content">
      <h1>404</h1>
      <h2 class="tagline">This page doesn't exist.</h2>
    </div>
  </section>

  <main class="not-found">
    <p class="message">The page you're looking for has moved, or never existed.</p>
    <button
      class="home-btn"
      onclick={() => changeCurrentPage("Home", null, false)}
    >
      Return Home
    </button>
  </main>
</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&display=swap');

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

  @media (max-width: 768px) {
    .hero {
      aspect-ratio: 9 / 16;
    }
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
    background: rgba(0, 0, 0, 0.55);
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
    font-family: "Monsieur La Doulaise", cursive;
    font-size: 1.5vw;
    letter-spacing: 2.5px;
  }

  .hero-content h1 {
    font-size: clamp(4rem, 12vw, 10rem);
    letter-spacing: 1rem;
    font-weight: 300;
    margin-bottom: 0.5rem;
    opacity: 0.9;
  }

  /* 404 content */
  .not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2.5rem;
    padding: 12vh 4%;
    text-align: center;
  }

  .message {
    font-size: clamp(0.85rem, 1.2vw, 1rem);
    color: #888;
    letter-spacing: 0.08em;
    line-height: 1.8;
  }

  .home-btn {
    background: none;
    border: 1px solid #333;
    color: #333;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    padding: 0.9rem 2.5rem;
    cursor: pointer;
    transition: background 300ms ease, color 300ms ease;
  }

  .home-btn:hover {
    background: #333;
    color: white;
  }

  @media (max-width: 768px) {
      .tagline {
        font-size: 7vw;
      }

    .home-btn {
      width: 100%;
    }
  }
</style>