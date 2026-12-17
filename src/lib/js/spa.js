import { currentPage, pages } from "./state.svelte";

/**
 * @param {string} pageName
 * @param {string} subcatagory
 * @param {boolean} isSubcatagory
 */
export function changeCurrentPage(pageName, subcatagory = "", isSubcatagory = false) {
  const nextPage = pages.find(p => p.name === pageName);

  if (!nextPage) {
    console.error("Page not found");
    return;
  }

  // Set current page
  for (const page of pages) {
    page.isCurrent = page.name === pageName;
  }

  // Handle subcatagory logic
  if (isSubcatagory) {
    // Enable matching subcatagory
    for (const sub of nextPage.subcatagories || []) {
      sub.isCurrent = sub.name === subcatagory;
    }
  } else {
    // If not entering a subcatagory,
    // disable any active subcatagory
    for (const sub of nextPage.subcatagories || []) {
      if (sub.isCurrent) {
        sub.isCurrent = false;
      }
    }
  }

  console.log(
    "Page:",
    nextPage.name,
    "Page Active:",
    nextPage.isCurrent,
    "Subcatagory:",
    subcatagory,
    "Is Subcatagory:",
    isSubcatagory
  );
}