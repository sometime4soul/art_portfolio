<script>
  import { supabase, getUserName } from './js/supabaseClient.js';
  import { changeCurrentPage } from './js/spa.js';

  // ── State ─────────────────────────────────────────────────────────────────
  let displayName = $state('');
  let text = $state('');
  let error = $state(null);
  let loading = $state(false);
  let submitted = $state(false);

  let isMobile = $state(window.innerWidth <= 768);
  window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);

  // ── Implement your submit logic here ──────────────────────────────────────
  const handleSubmit = async () => {
    if (!displayName || !text) return;

    const { error } = await supabase
      .from('testimonials')
      .insert({ name: displayName, content: text })
    
  };

  // ── Implement your navigation here ────────────────────────────────────────
  const goToTestimonials = () => {
    // TODO: navigate to testimonials page
    // changeCurrentPage('Testimonials', null, false);
  };

  displayName = await getUserName();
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
      <h1>Share Your Story</h1>
      <h2 class="tagline">Your words mean the world.</h2>
    </div>
  </section>

  <main class="form-section">
    <div class="form-wrap">

      {#if submitted}
        <div class="success">
          <h2>Thank You</h2>
          <p>Your testimonial has been submitted.</p>
          <button class="submit" onclick={goToTestimonials}>
            VIEW TESTIMONIALS
          </button>
        </div>
      {:else}
        <div class="top-row">
          <h2>Submit a Testimonial</h2>
        </div>

        {#if error}
          <p class="error">{error}</p>
        {/if}

        <div class="form">
          <div class="field">
            <label for="name">YOUR NAME</label>
            <input id="name" type="text" bind:value={displayName} placeholder="Your name" required />
          </div>
          <div class="field">
            <label for="text">YOUR TESTIMONIAL</label>
            <textarea id="text" rows="6" bind:value={text} placeholder="Share your experience..." minlength="200" maxlength="1000" required></textarea>
          </div>
          <button class="submit" onclick={handleSubmit} disabled={loading}>
            {loading ? 'SUBMITTING…' : 'SUBMIT'}
          </button>
        </div>
      {/if}
    </div>
  </main>
</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&display=swap');

  :global(html) { margin: 0; padding: 0; box-sizing: border-box; overflow-x: hidden; }
  :global(*) { margin: 0; padding: 0; box-sizing: border-box; outline: none; }
  :global(body) { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #ffffff; width: 100%; min-height: 100vh; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  :global(#root), :global(#app) { width: 100%; min-height: 100vh; overflow-x: hidden; }
  :global(.app-root) { width: 100%; min-height: 100vh; overflow-x: hidden; position: relative; }

  header { position: absolute; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; z-index: 300; max-width: 100%; overflow: hidden; }
  .logo { margin: 0; flex-shrink: 1; min-width: 0; color: white; }

  .hero { position: relative; width: 100%; aspect-ratio: 3181 / 1253; background-color: #f0f0f0; }
  .hero-mobile { aspect-ratio: 8 / 16; min-height: 100svh; }
  .hero picture { position: absolute; inset: 0; }
  .hero picture img { width: 100%; height: 100%; object-fit: cover; object-position: center top; }
  picture::after { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,0.45); z-index: 1; }

  .hero-content { position: relative; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; height: 100%; padding-left: 5%; color: white; text-align: left; z-index: 2; }
  .tagline { font-family: "Tangerine", cursive; font-weight: 700; font-size: 1.5vw; letter-spacing: 2.5px; }
  .hero-content h1 { font-size: clamp(2rem, 6vw, 4rem); letter-spacing: 1rem; text-transform: uppercase; font-weight: 300; margin-bottom: 0.5rem; }

  .form-section { padding: 10vh 4%; display: flex; justify-content: center; }
  .form-wrap { width: 100%; max-width: 480px; }

  .top-row { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 3rem; }
  .form-wrap h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 300; letter-spacing: 0.3rem; text-transform: uppercase; color: #111; }

  .sign-out { background: none; border: none; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; color: #999; cursor: pointer; transition: color 250ms ease; padding: 0; }
  .sign-out:hover { color: #333; }

  .form { display: flex; flex-direction: column; gap: 1.8rem; }
  .field { display: flex; flex-direction: column; gap: 0.5rem; }
  .field label { font-size: 0.7rem; letter-spacing: 0.2em; color: #999; text-transform: uppercase; }
  .field input, .field textarea { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 0.95rem; color: #333; background: none; border: none; border-bottom: 1px solid #ddd; padding: 0.6rem 0; width: 100%; transition: border-color 300ms ease; resize: none; letter-spacing: 0.03em; }
  .field input::placeholder, .field textarea::placeholder { color: #bbb; }
  .field input:focus, .field textarea:focus { border-bottom-color: #333; }

  .submit { align-self: flex-start; margin-top: 0.5rem; background: none; border: 1px solid #333; color: #333; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase; padding: 0.9rem 2.5rem; cursor: pointer; transition: background 300ms ease, color 300ms ease; }
  .submit:hover:not(:disabled) { background: #333; color: white; }
  .submit:disabled { opacity: 0.5; cursor: not-allowed; }

  .error { font-size: 0.8rem; color: #c0392b; letter-spacing: 0.05em; margin-bottom: 1rem; }

  .success { display: flex; flex-direction: column; gap: 1.5rem; }
  .success h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 300; letter-spacing: 0.3rem; text-transform: uppercase; color: #111; }
  .success p { font-size: 0.95rem; color: #888; letter-spacing: 0.05em; line-height: 1.8; }

  @media (max-width: 768px) { .tagline { font-size: 7vw; } .submit { width: 100%; text-align: center; } .field input, .field textarea { font-size: 1rem; } }
</style>