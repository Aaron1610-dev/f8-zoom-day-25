const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const listTab = $$(".js-tabs");

function handleActiveTab(tab, listContent, index) {
  if (this.classList.contains("active")) {
    return;
  }
  if (tab.querySelector(".js-tab-header-item.active")) {
    tab.querySelector(".js-tab-header-item.active").classList.remove("active");
    this.classList.add("active");
  }
  if (tab.querySelector(".js-tab-content-item.active")) {
    tab.querySelector(".js-tab-content-item.active").classList.remove("active");
    listContent[index].classList.add("active");
  }
}

if (listTab.length) {
  listTab.forEach((tab, index) => {
    const listHeader = tab.querySelectorAll(".js-tab-header-item");
    const listContent = tab.querySelectorAll(".js-tab-content-item");

    tab.addEventListener("click", function (e) {
      tab.tabIndex = 0;
      tab.focus();
    });

    tab.addEventListener("keydown", function (e) {
      if (listHeader.length) {
        if (e.code.includes("Digit")) {
          const key = Number(e.key) - 1;
          if (key > -1 && key < listHeader.length) {
            handleActiveTab.call(listHeader[key], tab, listContent, key);
          }
        }
      }
    });

    if (listHeader.length) {
      listHeader[0].classList.add("active");
    }

    if (listContent.length) {
      listContent[0].classList.add("active");
    }

    listHeader.forEach((header, index) => {
      header.onclick = function (e) {
        handleActiveTab.call(this, tab, listContent, index);
      };
    });
  });
}
