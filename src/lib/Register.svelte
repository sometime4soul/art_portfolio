<script>
  import { changeCurrentPage } from "./js/spa.js";
  import { supabase } from "./js/supabaseClient";
    
  let name = $state('')
  let email = $state('');
  let password = $state('');
  let confirm = $state('');
  let loading = $state(false);
  let error = $state(null);
  let registered = $state(false);
  let doPasswordsMatch = $state(true)

  $effect(() => {
    if (!password.length || !confirm.length) {
      doPasswordsMatch = true;
      return;
    }
    doPasswordsMatch = password === confirm;
  });

  let isMobile = $state(window.innerWidth <= 768);
  window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);

  const handleRegister = async () => {
    error = null;
    if (!password.length || !confirm.length) return;
    if (password !== confirm) { error = "Passwords do not match"; return; }

    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } }
    });

    if (err) { error = err.message; return; }
    registered = true;
  };

  const handleGoogleRegister = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        queryParams: {
          access_type: 'offline',
          prompt: 'consent'
        }
      }
    })
  };

  const goToSignIn = () => {
    changeCurrentPage('Sign In', null, false);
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
      <h1>Register</h1>
      <h2 class="tagline">Join the conversation.</h2>
    </div>
  </section>

  <main class="form-section">
    <div class="form-wrap">
      <h2>Create Account</h2>

      {#if registered}
        <div class="success-box">
          <p class="success-title">You've been registered!</p>
          <p class="success-body">Please go to the sign-in page to continue.</p>
          <button class="link-btn" onclick={goToSignIn}>Go to Sign In →</button>
        </div>
      {:else}
        {#if error}
          <p class="error">{error}</p>
        {/if}

        <div class="form">
          <div class="field">
            <label for="name">NAME</label>
            <input id="name" type="text" bind:value={name} placeholder="John Smith" />
          </div>
          <div class="field">
            <label for="email">EMAIL</label>
            <input id="email" type="email" bind:value={email} placeholder="your@email.com" />
          </div>
          <div class="field">
            <label for="password">PASSWORD</label>
            <input id="password" type="password" bind:value={password} placeholder="••••••••" />
          </div>
          <div class="field">
            <label for="confirm">CONFIRM PASSWORD</label>
            <input id="confirm" type="password" bind:value={confirm} placeholder="••••••••" />
          </div>
          <div class="button-row">
            <button class="submit" onclick={handleRegister} disabled={loading || !doPasswordsMatch}>
              {loading ? 'CREATING ACCOUNT…' : 'CREATE ACCOUNT'}
            </button>
            {#if !doPasswordsMatch}
              <span class="field-hint">Passwords do not match</span>
            {/if}
          </div>
          <p class="switch">
            Already have an account?
            <button class="link" onclick={goToSignIn}>Sign In</button>
          </p>

          <div class="divider">
            <span>or register with a social account</span>
          </div>

          <div class="social">
            <button class="social-btn" onclick={handleGoogleRegister}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="#111">
                <path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
              </svg>
              <span>Google</span>
            </button>
          </div>
        </div>
      {/if}
    </div>
  </main>
</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&display=swap');

  .field-hint { font-size: 0.72rem; color: #c0392b; letter-spacing: 0.05em; align-self: center; }
  .button-row { display: flex; align-items: center; gap: 1rem; }

  .divider {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 0.5rem 0;
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #e0e0e0;
  }

  .divider span {
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #bbb;
    white-space: nowrap;
  }

  .social { display: flex; gap: 1rem; }

  .social-btn {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    background: none;
    border: 1px solid #ddd;
    padding: 0.65rem 1.2rem;
    cursor: pointer;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #333;
    transition: border-color 250ms ease, background 250ms ease;
  }

  .social-btn:hover { border-color: #333; background: #fafafa; }
  .social-btn svg { width: 16px; height: 16px; flex-shrink: 0; }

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
  .form-wrap h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 300; letter-spacing: 0.3rem; text-transform: uppercase; color: #111; margin-bottom: 3rem; }

  /* Success box */
  .success-box {
    border: 1px solid #2e7d32;
    background: #f0faf0;
    border-radius: 4px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .success-title {
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #2e7d32;
  }

  .success-body {
    font-size: 0.9rem;
    color: #388e3c;
    letter-spacing: 0.03em;
    line-height: 1.7;
  }

  .link-btn {
    background: none;
    border: none;
    color: #2e7d32;
    font-size: 0.78rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    padding: 0;
    font-family: inherit;
    text-decoration: underline;
    align-self: flex-start;
    margin-top: 0.4rem;
  }

  .link-btn:hover { color: #1b5e20; }

  .form { display: flex; flex-direction: column; gap: 1.8rem; }
  .field { display: flex; flex-direction: column; gap: 0.5rem; }
  .field label { font-size: 0.7rem; letter-spacing: 0.2em; color: #999; text-transform: uppercase; }
  .field input { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 0.95rem; color: #333; background: none; border: none; border-bottom: 1px solid #ddd; padding: 0.6rem 0; width: 100%; transition: border-color 300ms ease; letter-spacing: 0.03em; }
  .field input::placeholder { color: #bbb; }
  .field input:focus { border-bottom-color: #333; }

  .submit { align-self: flex-start; margin-top: 0.5rem; background: none; border: 1px solid #333; color: #333; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase; padding: 0.9rem 2.5rem; cursor: pointer; transition: background 300ms ease, color 300ms ease; }
  .submit:hover:not(:disabled) { background: #333; color: white; }
  .submit:disabled { opacity: 0.5; cursor: not-allowed; }

  .error { font-size: 0.8rem; color: #c0392b; letter-spacing: 0.05em; margin-bottom: 1rem; }
  .switch { font-size: 0.8rem; color: #999; letter-spacing: 0.05em; }
  .link { background: none; border: none; color: #333; font-size: 0.8rem; cursor: pointer; text-decoration: underline; padding: 0; font-family: inherit; }

  @media (max-width: 768px) { .tagline { font-size: 7vw; } .submit { width: 100%; text-align: center; } .field input { font-size: 1rem; } }
</style>