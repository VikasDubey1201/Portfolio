// Back to Top Button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});
backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


var typed = new Typed(".text",{
            strings:["Software Developer" , "Java Full Stack Developer" , "Frontend Developer" , "Web Developer"],
            typeSpeed:80,
            backSpeed:50,
            backDelay:1000,
            loop:true
});

function toggleDetails() {
  const details = document.getElementById("profileDetails");
  details.classList.toggle("show");
}

// Close details if clicking outside
document.addEventListener("click", function (event) {
  const details = document.getElementById("profileDetails");
  const profileImg = document.querySelector(".profile-img");

  if (
    details.classList.contains("show") && // only check if it's open
    !details.contains(event.target) && // click not inside details
    !profileImg.contains(event.target) // click not on image
  ) {
    details.classList.remove("show");
  }
});
