<script>
  let name = '';
  let email = '';
  let message = '';
  let submitted = false;

  let isMobile = $state(window.innerWidth <= 768);
  window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);

  const handleSubmit = () => {
    if (!name || !email || !message) return;
    const mailto = `mailto:your@email.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom: ${encodeURIComponent(name)}%0AReply to: ${encodeURIComponent(email)}`;
    window.location.href = mailto;
    submitted = true;
  };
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
      <h1>Contact Me</h1>
      <h2 class="tagline">Let's create something beautiful together.</h2>
    </div>
  </section>

  <main class="contact">
    <div class="contact-grid">

      <div class="contact-info">
        <h2>Get In Touch</h2>
        <p>Whether you have a commission in mind, a collaboration to propose, or just want to say hello — I'd love to hear from you.</p>

        <div class="details">
          <a class="detail-item" href="mailto:sometime4soul@gmail.com">
            <span class="label">EMAIL</span>
            <span class="value">sometime4soul@gmail.com</span>
          </a>
          <div class="detail-item">
            <span class="label">PHONE</span>
            <div class="phone-list">
              <a href="tel:+917305099314">+91 73050 99314</a>
            </div>
          </div>
          <a class="detail-item" href="https://www.instagram.com/sometime_for_soul" target="_blank" rel="noopener noreferrer">
            <span class="label">INSTAGRAM</span>
            <span class="value">@sometime4soul</span>
          </a>
          <div class="detail-item">
            <span class="label">AVAILABLE</span>
            <span class="value">Mon – Fri, 9am – 6pm</span>
          </div>
        </div>
      </div>

      <div class="form-side">
        {#if submitted}
          <div class="success">
            <p>Opening your mail client...</p>
            <p class="sub">If nothing opened, email me directly at <a href="mailto:your@email.com">your@email.com</a></p>
          </div>
        {:else}
          <div class="form">
            <div class="field">
              <label for="name">NAME</label>
              <input id="name" type="text" bind:value={name} placeholder="Your name" />
            </div>
            <div class="field">
              <label for="email">EMAIL</label>
              <input id="email" type="email" bind:value={email} placeholder="your@email.com" />
            </div>
            <div class="field">
              <label for="message">MESSAGE</label>
              <textarea id="message" rows="6" bind:value={message} placeholder="Tell me about your project..."></textarea>
            </div>
            <button class="submit" on:click={handleSubmit}>SEND MESSAGE</button>
          </div>
        {/if}
      </div>

    </div>
  </main>
  <slot name="logo" />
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
        font-family: "Ramaraja", serif;
        font-weight: 400;
        font-style: normal;
        
        font-size: clamp(2rem, 6vw, 4rem);
        letter-spacing: 1rem;
        text-transform: uppercase;
        font-weight: 300;
        margin-bottom: 0.5rem;
    }

    /* Contact */
    .contact {
        padding: 10vh 4%;
    }

    .contact-grid {
        display: grid;
        grid-template-columns: 1fr 1.6fr;
        gap: 6%;
        align-items: start;
        max-width: 1200px;
        margin: 0 auto;
    }

    .contact-info h2 {
        font-size: clamp(1.6rem, 3vw, 2.4rem);
        font-weight: 300;
        letter-spacing: 0.3rem;
        text-transform: uppercase;
        margin-bottom: 2rem;
        color: #111;
    }

    .contact-info > p {
        font-size: clamp(0.9rem, 1.2vw, 1.05rem);
        line-height: 1.9;
        color: #444;
        letter-spacing: 0.02em;
        margin-bottom: 3rem;
    }

    .details {
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
        border-top: 1px solid #e0e0e0;
        padding-top: 2rem;
    }

    .detail-item {
        display: flex;
        gap: 2rem;
        align-items: baseline;
        text-decoration: none;
        color: inherit;
    }

    a.detail-item .value {
        transition: color 250ms ease;
    }

    a.detail-item:hover .value {
        color: #888;
    }

    .label {
        font-size: 0.7rem;
        letter-spacing: 0.2em;
        color: #999;
        text-transform: uppercase;
        min-width: 120px;
        flex-shrink: 0;
    }

    .phone-list {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
    }

    .phone-list a {
        text-decoration: none;
        color: #333;
        font-size: 0.95rem;
        letter-spacing: 0.05em;
        transition: color 250ms ease;
    }

    .phone-list a:hover {
        color: #888;
    }

    .value {
        font-size: 0.95rem;
        color: #333;
        letter-spacing: 0.05em;
    }

    /* Form */
    .form {
        display: flex;
        flex-direction: column;
        gap: 1.8rem;
    }

    .field {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .field label {
        font-size: 0.7rem;
        letter-spacing: 0.2em;
        color: #999;
        text-transform: uppercase;
    }

    .field input,
    .field textarea {
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        font-size: 0.95rem;
        color: #333;
        background: none;
        border: none;
        border-bottom: 1px solid #ddd;
        padding: 0.6rem 0;
        width: 100%;
        transition: border-color 300ms ease;
        resize: none;
        letter-spacing: 0.03em;
    }

    .field input::placeholder,
    .field textarea::placeholder {
        color: #bbb;
    }

    .field input:focus,
    .field textarea:focus {
        border-bottom-color: #333;
    }

    .submit {
        align-self: flex-start;
        margin-top: 0.5rem;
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

    .submit:hover {
        background: #333;
        color: white;
    }

    .success {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 3rem 0;
    }

    .success p {
        font-size: 1.1rem;
        color: #333;
        letter-spacing: 0.05em;
    }

    .success .sub {
        font-size: 0.9rem;
        color: #888;
    }

    .success a {
        color: #333;
    }

    @media (max-width: 768px) {
        .contact-grid {
            grid-template-columns: 1fr;
        }

        .tagline {
          font-size: 7vw;
        }

        .submit {
            width: 100%;
            text-align: center;
        }
    }
</style>