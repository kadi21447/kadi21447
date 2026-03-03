const navbar = document.getElementById("navbar");

const updateNavbar = () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
};

window.addEventListener("scroll", updateNavbar);
updateNavbar();
