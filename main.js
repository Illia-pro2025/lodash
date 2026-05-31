const box = document.querySelector("#box");
const div = document.querySelector("#div");

function update(e) {
  const x = e.clientX - div.getBoundingClientRect().left;
  const y = e.clientY - div.getBoundingClientRect().top;
  box.setAttribute("cx", x);
  box.setAttribute("cy", y);
}
div.addEventListener("mousemove", _.throttle(update, 0));

const inputSize = document.querySelector(".slider__input");
const spanSize = document.querySelector(".slider__image");

 function size() {
  spanSize.style.width = `${inputSize.value.trim()}%`;
 }

inputSize.addEventListener(
  "input",
  _.debounce( size, 500)
);
