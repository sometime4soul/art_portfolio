<script>
  import { currentPage } from "./lib/js/state.svelte";
  import { supabase } from "./lib/js/supabaseClient";
  import { changeIsHidden } from "./lib/js/state.svelte";
  
  import NotFound from "./lib/NotFound.svelte";
  import HamburgerMenu from "./lib/HamburgerMenu.svelte";
  import ScrollUp from "./lib/ScrollUp.svelte";
  import ScrollHint from "./lib/ScrollHint.svelte";
  import Popup from "./lib/Popup.svelte";
  import Header from "./lib/Header.svelte";

  let resolvedComponent = $state(null);

  $effect(() => {
    const page = currentPage();
    if (!page?.component) {
      import("./lib/NotFound.svelte").then(m => resolvedComponent = m.default);
      return;
    }
    page.component().then(m => resolvedComponent = m.default);
  });

  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION') {
      // handle initial session
    } else if (event === 'SIGNED_IN') {
      changeIsHidden("Sign In", true)
      changeIsHidden("Sign Out", false)
    } else if (event === 'SIGNED_OUT') {
      changeIsHidden("Sign In", false)
      changeIsHidden("Sign Out", true)
    } else if (event === 'PASSWORD_RECOVERY') {
      // handle password recovery event
    } else if (event === 'TOKEN_REFRESHED') {
      // handle token refreshed event
    } else if (event === 'USER_UPDATED') {
      // handle user updated event
    }
  })
</script>

{#if resolvedComponent}
  <svelte:component this={resolvedComponent}>
    <Header />
    <HamburgerMenu slot="menu" />
  </svelte:component>
{/if}

<Popup />
<ScrollUp />
<ScrollHint />