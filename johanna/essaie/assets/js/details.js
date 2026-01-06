var art = document.getElementById("overview");
overview.style.display = "block";
var view = document.getElementById("view");
view.addEventListener("click", function () {
  overview.style.display = "block";
  faq.style.display = "none";
  instructor.style.display = "none";
  curiculum.style.display = "none";
  reviews.style.display = "none";
});
view.addEventListener("mousseenter", function () {
  view.style.borderColor = "black";
  overview.style.borderColor = "black";
});
view.addEventListener("mousseout", function () {
  view.style.borderColor = "";
  overview.style.borderColor = "";
});

var curiculum = document.getElementById("curiculum");
curiculum.style.display = "none";
var curi = document.getElementById("curi");
curi.addEventListener("click", function () {
  curiculum.style.display = "block";
  overview.style.display = "none";
  faq.style.display = "none";
  instructor.style.display = "none";
  reviews.style.display = "none";
});

var faq = document.getElementById("faq");
faq.style.display = "none";
var fa = document.getElementById("fa");
fa.addEventListener("click", function () {
  faq.style.display = "block";
  curiculum.style.display = "none";
  overview.style.display = "none";
  instructor.style.display = "none";
  reviews.style.display = "none";
});

var instructor = document.getElementById("instructor");
instructor.style.display = "none";
var inst = document.getElementById("inst");
inst.addEventListener("click", function () {
  faq.style.display = "none";
  curiculum.style.display = "none";
  overview.style.display = "none";
  instructor.style.display = "block";
  reviews.style.display = "none";
});

var reviews = document.getElementById("reviews");
reviews.style.display = "none";
var rev = document.getElementById("rev");
rev.addEventListener("click", function () {
  faq.style.display = "none";
  curiculum.style.display = "none";
  overview.style.display = "none";
  instructor.style.display = "none";
  reviews.style.display = "block";
});
/*Mode nuit*/
const checkbox = document.querySelector(".checkbox");
const body = document.body;
h1 = document.querySelectorAll("h1");
checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    body.style.background = "#26474E";
    for (let i = 0; i < h1.length; i++) {
      h1[i].style.color = "white";
    }
  } else {
    body.style.background = "";
  }
});
/*ee = document.getElementsById("three");
var case1 = document.querySelectorAll(".a");

case1[0].addEventListener("mouseenter", function () {
  case1[0].style.borderColor = "black";
  three.style.borderColor = "black";
});

case1[0].addEventListener("mouseout", function () {
  case1[0].style.borderColor = "";
  three.style.borderColor = "";
});
/*
for (let i = 0; i < case1.length; i++) {
  case1[i].addEventListener("mouseenter", () => {
    case1[i].style.borderColor = "black";
    three.style.borderColor = "black";
  });
}
*/
