// Podcast carousel: scroll the track left/right with the round buttons.
(function () {
  const track = document.querySelector(".podcast-track");
  const [prevBtn, nextBtn] = document.querySelectorAll(".podcast-nav .round-btn");
  if (!track || !prevBtn || !nextBtn) return;

  const step = 304; // card width (280) + gap (24)
  prevBtn.addEventListener("click", () => track.scrollBy({ left: -step, behavior: "smooth" }));
  nextBtn.addEventListener("click", () => track.scrollBy({ left: step, behavior: "smooth" }));
})();
