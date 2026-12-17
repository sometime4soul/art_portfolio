<script>
  import { changeCurrentPage } from "./js/spa.js";
  import { pages } from "./js/state.svelte.js";

  let isOpen = false;
  let expandedPage = null;

  const toggleMenu = () => {
    isOpen = !isOpen;
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) expandedPage = null;
  };

  const closeMenu = () => {
    isOpen = false;
    expandedPage = null;
    document.body.style.overflow = '';
  };

  const handlePageClick = (e, page) => {
    e.preventDefault();
    if (page.subcatagories?.length) {
      expandedPage = expandedPage === page.name ? null : page.name;
    } else {
    changeCurrentPage(page.name, null, false);
      closeMenu();
    }
  };
</script>

<div
  class="overlay {isOpen ? 'open' : ''}"
  onclick={closeMenu}
  onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') closeMenu(); }}
  tabindex="0"
  role="button"
></div>

<button
  class="menu-toggle {isOpen ? 'open' : ''}"
  onclick={toggleMenu}
  aria-label="Toggle Menu"
>
  <span class="icon hamburger">☰</span>
  <span class="icon close">✕</span>
</button>

<nav class={isOpen ? 'open' : ''}>
  <ul>
    {#each pages as page}
        {#if !page.isHidden}
            <li class="nav-item">
                <!-- svelte-ignore a11y_click_events_have_key_events -->
                <div class="nav-row">
                <a
                    href="/"
                    onclick={(e) => handlePageClick(e, page)}
                    tabindex="0"
                    role="menuitem"
                    class="menu-item"
                    class:underlined={page.isCurrent}
                >
                    {page.name.toUpperCase()}
                </a>
                {#if page.subcatagories?.length}
                    <span
                    class="chevron {expandedPage === page.name ? 'open' : ''}"
                    onclick={(e) => handlePageClick(e, page)}
                    >›</span>
                {/if}
                </div>
        
                {#if page.subcatagories?.length}
                <div class="box {expandedPage === page.name ? 'box-open' : ''}">
                    <ul class="subcategory {expandedPage === page.name ? 'open' : ''}">
                    {#each page.subcatagories as sub}
                        <li>
                        <!-- svelte-ignore a11y_click_events_have_key_events -->
                        <!-- svelte-ignore a11y-missing-attribute -->
                        <a
                            href="/"
                            onclick={(e) => { e.preventDefault(); changeCurrentPage(page.name, sub.name, true); closeMenu(); }}
                            tabindex="0"
                            role="menuitem"
                            class="menu-item sub-item"
                            class:underlined={sub.isCurrent}
                        >
                            {sub.name.toUpperCase()}
                        </a>
                        </li>
                    {/each}
                    </ul>
                </div>
                {/if}
            </li>
        {/if    }
    {/each}
  </ul>
</nav>

<style>
  .menu-toggle {
    position: relative;
    font-size: 1.8rem;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 400;
    flex-shrink: 0;
    margin-left: auto;
    color: white;
    transition: color 400ms ease;
    width: 1.8rem;
    height: 1.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .menu-toggle.open {
    color: black;
  }

  .icon {
    position: absolute;
    transition:
      opacity 250ms ease,
      transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
    line-height: 1;
  }

  .icon.hamburger {
    opacity: 1;
    transform: rotate(0deg) scale(1);
  }
  .menu-toggle.open .icon.hamburger {
    opacity: 0;
    transform: rotate(-90deg) scale(0.5);
  }

  .icon.close {
    opacity: 0;
    transform: rotate(90deg) scale(0.5);
  }
  .menu-toggle.open .icon.close {
    color: black;
    opacity: 1;
    transform: rotate(0deg) scale(1);
  }

  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0);
    backdrop-filter: blur(0px);
    transition: background 0.3s ease, backdrop-filter 0.3s ease;
    pointer-events: none;
    z-index: 200;
  }

  .overlay.open {
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(6px);
    pointer-events: auto;
  }

  nav {
    position: fixed;
    top: 0;
    right: -100%;
    width: min(400px, 85%);
    height: 100vh;
    background: white;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: right 0.3s ease;
    z-index: 300;
    overflow-y: auto;
  }

  nav.open {
    right: 0;
  }

  nav > ul {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    list-style: none;
    align-items: center;
    padding: 2rem 0;
    width: 100%;
  }

  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .nav-row {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    line-height: 1;
  }

  nav ul li a {
    text-decoration: none;
    color: #333;
  }

  nav ul li a.underlined {
    text-decoration: underline;
    text-decoration-skip-ink: auto;
  }

  nav ul li a.underlined .chevron {
    text-decoration: none;
  }

  .menu-item {
    font-family: "Ramaraja", serif;
    font-weight: 200;
    font-style: normal;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    line-height: 1;
  }

  .chevron {
    font-style: normal;
    font-size: 2rem;
    font-weight: 700;
    color: #999;
    transition: transform 300ms ease;
    transform: rotate(0deg);
    line-height: 1;
    display: flex;
    align-items: center;
    cursor: pointer;
    translate: 0 -0.4rem;
  }

  .chevron.open {
    transform: rotate(90deg);
  }

  /* Box wrapper */
  .box {
    overflow: hidden;
    max-height: 0;
    opacity: 0;
    border: 1px solid transparent;
    border-radius: 7.5px;
    transition:
      max-height 350ms ease,
      opacity 300ms ease,
      margin-top 300ms ease,
      border-color 300ms ease,
      padding 300ms ease;
    margin-top: 0;
    padding: 0 1rem;
  }

  .box.box-open {
    max-height: 500px;
    opacity: 1;
    margin-top: 0.8rem;
    border-color: black;
    padding: 0.8rem 1.2rem;
  }

  /* Subcategory list */
  .subcategory {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.8rem;
    list-style: none;
  }

  .sub-item {
    font-size: 1.25rem;
    color: #888;
    letter-spacing: 0.1em;
  }

  .sub-item.underlined {
    color: #333;
  }
</style>