<script>
    import { supabase } from "./js/supabaseClient";
    import { popup } from "./js/popup.svelte"
    import { changeCurrentPage } from "./js/spa";

    async function signOut() {
      const { error } = await supabase.auth.signOut({ scope: 'local' })

      if (error === null) {
        changeCurrentPage("Home")
        popup.success("You have been signed out!", 2000)
      } else {
        changeCurrentPage("Home")
        popup.error("An error has occured, you have not been signed out. Please try again later", 0)
      }
    }

    signOut()
</script>