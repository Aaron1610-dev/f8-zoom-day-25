const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const listSlideShow = $$(".js-slideshow");

listSlideShow.forEach((slideshow) => {
  const slideItems = Array.from(slideshow.querySelectorAll(".js-slide-item"));

  if (slideItems.length === 0) return;

  const duration = 0.5;
  let flagQuickClick = false;
  let flagTranEase = true;

  const inner = slideshow.querySelector(".js-inner");
  const btnPre = slideshow.querySelector(".js-btn-pre");
  const btnNext = slideshow.querySelector(".js-btn-next");
  const paginationParent = slideshow.parentElement.querySelector(".js-pagination");
  const paginationItems = paginationParent.querySelectorAll(".js-pagination-item");

  const lastSlide = slideItems[0].cloneNode(true);

  const firstSlide = slideItems[slideItems.length - 1].cloneNode(true);

  inner.appendChild(lastSlide);

  inner.prepend(firstSlide);

  slideItems.push(lastSlide);
  slideItems.unshift(firstSlide);

  /*-------Initial------*/
  let count = 1;
  inner.style.translate = `-${100 * count}%`;
  paginationItems[0].classList.add("active");

  // /*------Autoplay------*/
  let timeId;

  function startAutoplay() {
    timeId = setInterval(() => {
      if (flagQuickClick) return;
      count++;
      handleClickSlideShow();
    }, 2000);
  }

  function stopAutoplay() {
    clearInterval(timeId);
  }

  function handlePaginationActive() {
    const paginationItem = paginationParent.querySelector(".js-pagination-item.active");
    paginationItem.classList.remove("active");
  }

  function handleCaseCount() {
    if (count === slideItems.length - 1) {
      count = 1;
      flagTranEase = false;
      return;
    }
    if (count === 0) {
      count = slideItems.length - 2;
      flagTranEase = false;
      return;
    }
    flagTranEase = true;
  }

  startAutoplay();

  function increaseCount() {
    if (flagQuickClick) return;
    ++count;
  }

  function reduceCount() {
    if (flagQuickClick) return;
    --count;
  }

  if (btnPre) {
    btnPre.addEventListener("click", reduceCount);
  }

  if (btnNext) {
    btnNext.addEventListener("click", increaseCount);
  }

  function handleClickSlideShow() {
    inner.style.transition = `ease ${duration}s`;
    inner.style.translate = `-${100 * count}%`;
    flagQuickClick = true;
    handleCaseCount();
    handlePaginationActive();
    paginationItems[count - 1].classList.add("active");
  }

  function handleTranSlide() {
    inner.style.transition = flagTranEase ? `ease ${duration}s` : "none";

    if (!flagTranEase) {
      inner.style.translate = `-${100 * count}%`;
    }

    flagQuickClick = false;
  }

  inner.addEventListener("transitionend", handleTranSlide);

  slideshow.onclick = (e) => {
    if (flagQuickClick) return;
    if (e.target === btnNext || e.target === btnPre) {
      handleClickSlideShow();
      handleCaseCount();
      handlePaginationActive();
      paginationItems[count - 1].classList.add("active");
    } else {
      return;
    }
  };

  slideshow.addEventListener("mouseenter", function (e) {
    stopAutoplay();
    this.style.cursor = "pointer";
  });

  slideshow.addEventListener("mouseleave", function (e) {
    startAutoplay();
  });
});
