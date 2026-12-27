const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const socialMenu = document.getElementById("socialMenu");

// toggel manu button
menuBtn.addEventListener("click", () => {
  socialMenu.style.display = "";
  socialMenu.classList.toggle("show");
});

closeBtn.addEventListener("click", () => {
  socialMenu.classList.remove("show");
  socialMenu.style.display = "";
});
