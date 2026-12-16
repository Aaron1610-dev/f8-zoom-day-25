const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const listChecks = $$(".list-check");

listChecks.forEach((listCheck) => {
  const listItems = listCheck.querySelectorAll(".js-item-check");
  if (listItems) {
    if (listItems[0].matches(".js-check-all")) {
      listItems[0].onchange = function (e) {
        const check = this.querySelector("input[type=checkbox]").checked;
        listItems.forEach((listItem, index) => {
          if (index) {
            listItem.querySelector("input[type=checkbox]").checked = check;
          }
        });
      };

      listItems.forEach((listItem, index) => {
        if (index) {
          const input = listItem.querySelector("input[type=checkbox]");
          input.onchange = function (e) {
            let countChecked = 0;
            let countNoChecked = 0;
            listItems.forEach((listItem, index) => {
              if (index) {
                if (listItem.querySelector("input[type=checkbox]").checked) {
                  countChecked++;
                } else {
                  countNoChecked++;
                }
              }
            });
            if (countChecked === listItems.length - 1) {
              listItems[0].querySelector("input[type=checkbox]").indeterminate = false;
              listItems[0].querySelector("input[type=checkbox]").checked = true;
            } else if (countNoChecked === listItems.length - 1) {
              listItems[0].querySelector("input[type=checkbox]").indeterminate = false;
              listItems[0].querySelector("input[type=checkbox]").checked = false;
            } else {
              listItems[0].querySelector("input[type=checkbox]").indeterminate = true;
            }
          };
        }
      });
    }
  }
});
