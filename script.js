const navbar = document.querySelector(".navbar");

const updateNavbar = () => {
  if (!navbar) {
    return;
  }

  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
};

document.addEventListener("scroll", updateNavbar);
window.addEventListener("load", updateNavbar);
