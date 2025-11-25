let swith = document.querySelector(`.swith`);

let off_on = document.querySelector(`.swith .off_on`);

swith.addEventListener(`click`, function () {
  off_on.classList.toggle(`t`);
  off_on.classList.toggle(`w`);

  swith.classList.toggle(`d`);
});

swith.onclick = function () {
  if (offon.classList.value.includes(`w`)) {
    Page.textContent = input.value + `k`;
    salery.textContent = (input.value * 0.16).toFixed(2) + `$`;
  } else if (offon.classList.value.includes(`t`)) {
    Page.textContent = input.value * 12 + `k`;
    salery.textContent = (input.value * 1.44).toFixed(2) + `$`;
  }
};
