const sub = (name) => ({ name, isCurrent: false, component: () => import('../Gallery.svelte') });

export const pages = $state([
  { name: "Home",         isCurrent: true,  component: () => import('../Home.svelte'), isHidden: false },
  { name: "About Me",     isCurrent: false, component: () => import('../AboutMe.svelte'), isHidden: false },
  { name: "Gallery",      isCurrent: false, component: () => import('../Gallery.svelte'), subcatagories: [
    sub("Oil Pastels"),
    sub("Acrylic Paintings"),
    sub("Pencil Shading"),
    sub("Potraits"),
    sub("Digital art"),
    sub("Mixed Medium"),
  ], isHidden: false},
  { name: "Testimonials", isCurrent: false, component: () => import('../Testimonials.svelte'), isHidden: false },
  { name: "Submit Testimonial", isCurrent: false, component: () => import('../SubmitTestimonial.svelte'), isHidden: true },
  { name: "Contact Me", isCurrent: false, component: () => import('../ContactMe.svelte'), isHidden: false },
  { name: "Sign In", isCurrent: false, component: () => import('../SignIn.svelte'), isHidden: false },
  { name: "Register", isCurrent: false, component: () => import('../Register.svelte'), isHidden: true },
  { name: "Sign Out", isCurrent: false, component: () => import('../SignOut.svelte'), isHidden: true },
]);

export function currentPage() {
  return pages.find(page => page.isCurrent);
}

export function changeIsHidden(name, hidden) {
  const page = pages.find(page => page.name === name);

  if (page) {
    page.isHidden = hidden;
  }
}