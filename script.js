const navbar = document.getElementById("navbar");

const onScroll = () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
};

window.addEventListener("scroll", onScroll);
onScroll();
