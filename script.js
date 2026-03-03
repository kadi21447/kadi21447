const navbar = document.getElementById("navbar");

const handleScroll = () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
    return;
  }

  navbar.classList.remove("scrolled");
};

window.addEventListener("scroll", handleScroll);
handleScroll();
