const circle = document.querySelector(".circle");

let mouseX = 0;
let mouseY = 0;
let circleX = 0;
let circleY = 0;
let speed = 0.02;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  circleX += (mouseX - circleX) * speed;
  circleY += (mouseY - circleY) * speed;

  circle.style.left = circleX + "px";
  circle.style.top = circleY + "px";

  requestAnimationFrame(animate);
}

animate();

const buttons = document.querySelectorAll(".tabs-btns button");
const sections = document.querySelectorAll(".tabs-section");
sections.forEach((section) => {
  section.style.display = "none";
});
document.getElementById("education").style.display = "block";

buttons[0].classList.add("active");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    sections.forEach((section) => (section.style.display = "none"));
    const targetId = button.getAttribute("data-tab");
    document.getElementById(targetId).style.display = "block";
  });
});

