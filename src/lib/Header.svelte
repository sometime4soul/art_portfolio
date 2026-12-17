<script>
    import Logo from "./Logo.svelte"
</script>

<header>
  <div class="logo">SAKTHI'S</div>
  <div class="right">
    <a style="display: block; text-decoration: none; color: inherit;" href="https://www.instagram.com/sometime_for_soul" target="_blank" rel="noopener noreferrer">
      <div class="floating-circle">
        <img src="/logo.png" alt="Sakthi Instagram Logo">
      </div>
    </a>
    <slot name="menu" />
  </div>
</header>

<style>
    
  header {
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    z-index: 300;
    background: #ffffff;
    box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
    max-width: 100%;
    overflow: hidden;
  }

  .logo {
    margin: 0;
    flex-shrink: 1;
    min-width: 0;
    color: #111;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 0.85rem;
    letter-spacing: 0.2em;
  }

  .right {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .logo-link {
    display: flex;
    align-items: center;
  }

  .logo-img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    display: block;
  }
</style>