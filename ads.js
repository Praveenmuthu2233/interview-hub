function hasMeaningfulListingContent() {
  const grid = document.querySelector("#cardsGrid");
  if (!grid) return true;
  return Boolean(grid.querySelector(".card"));
}

function initializeVisibleAds() {
  const meaningful = hasMeaningfulListingContent();
  document.querySelectorAll(".ad-banner").forEach((banner) => {
    if (!meaningful) {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;
  });

  if (!meaningful) return;
  document.querySelectorAll(".adsbygoogle").forEach((ad) => {
    if (ad.dataset.initialized === "true") return;
    ad.dataset.initialized = "true";
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  });
}

initializeVisibleAds();

const cardsGrid = document.querySelector("#cardsGrid");
if (cardsGrid) {
  const observer = new MutationObserver(initializeVisibleAds);
  observer.observe(cardsGrid, { childList: true, subtree: true });
}
