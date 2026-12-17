<script>
    export let imageSrc;
    export let alt;
    export let href;
</script>

<a style="display: block; text-decoration: none; color: inherit;" href="{href}" target="_blank" rel="noopener noreferrer">
  <div class="floating-circle">
    <img src="{imageSrc}" alt="{alt}">
  </div>
</a>

<style>
  .floating-circle {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 100px;
    height: 100px;
    padding: 6px;
    border-radius: 50%;
    overflow: hidden;
    background: #ffffff;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    box-sizing: border-box;
    transition: transform 250ms ease, box-shadow 250ms ease;
  }

  .floating-circle:hover {
    transform: scale(1.08);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
  }

  .floating-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 50%;
  }

  @media (max-width: 768px) {
    .floating-circle {
      width: 48px;
      height: 48px;
      padding: 4px;
      bottom: 1.2rem;
      right: 1.2rem;
    }
  }
</style>