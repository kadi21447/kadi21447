const navbar = document.getElementById("navbar");

if (navbar) {
  const toggleNavbar = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  toggleNavbar();
  window.addEventListener("scroll", toggleNavbar);
}
