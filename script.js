document.addEventListener("DOMContentLoaded", function () {
  const navlinks = document.querySelectorAll("nav a");

  navlinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      target.scrollIntoview({ behavior: "smooth" });
    });
  });

  const year = new Date().getFullYear();
  console.log("Current year is: " + year);

  console.log("Welcome to Sovitou's portfolio");
});
