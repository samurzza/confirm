let input = document.querySelector(`input[type="range"]`);

let Page = document.querySelector(`.Page span`);

let salery = document.querySelector(`.salery span`);

let offon = document.querySelector(`.off_on`);

Page.textContent = input.value + `k`;
salery.textContent = (input.value * 0.16).toFixed(2) + `$`;

input.addEventListener(`input`, () => {
  if (offon.classList.value.includes(`w`)) {
    Page.textContent = input.value + `k`;
    salery.textContent = (input.value * 0.16).toFixed(2) + `$`;
  } else if (offon.classList.value.includes(`t`)) {
    Page.textContent = input.value * 12 + `k`;
    salery.textContent = (input.value * 1.44).toFixed(2) + `$`;
  }

  input.style.background = `linear-gradient(to right, hsl(174, 77%, 80%) ${
    input.value / 2
  }%, #ddd ${input.value / 2}%)`;
});
