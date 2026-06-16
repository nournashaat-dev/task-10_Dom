/***********Theme button********** */
function setUpThemeToggle() {
  var themeToggleButton = document.getElementById("theme-toggle-button");

  themeToggleButton.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");
    // local storage condition
    if (document.documentElement.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}
setUpThemeToggle();

function loadTheme() {
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}
loadTheme();

/***********Nav and Tabs************ */
var filterBtns = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item ");

function showAllItems() {
  for (var j = 0; j < portfolioItems.length; j++) {
    portfolioItems[j].style.display = "block";
  }
}

function filterItems(filterVal) {
  for (var j = 0; j < portfolioItems.length; j++) {
    if (portfolioItems[j].dataset.category === filterVal) {
      portfolioItems[j].style.display = "block";
    } else {
      portfolioItems[j].style.display = "none";
    }
  }
}

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function () {
    var filterVal = this.dataset.filter;
    if (filterVal === "all") {
      showAllItems();
    } else {
      filterItems(filterVal);
    }
  });
}

/***************sidebar************** */
//open and close sidebar
var settingsBtn = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");

settingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
});
closeSettings.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
  document.activeElement.blur();
});

//choose font
var fontOptions = document.querySelectorAll(".font-option");

for (var i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function (e) {
    var selectFont = e.currentTarget.dataset.font;

    // remove all fonts of body
    document.body.classList.remove(
      "font-cairo",
      "font-tajawal",
      "font-alexandria",
    );

    // add fonts which user select
    document.body.classList.add("font-" + selectFont);
    // local storage
    localStorage.setItem("selectedFont", selectFont);
    //highlight
    for (var j = 0; j < fontOptions.length; j++) {
      fontOptions[j].classList.remove("active");
    }
    e.currentTarget.classList.add("active");
  });
}
//
var savedFont = localStorage.getItem("selectedFont");
if (savedFont) {
  document.body.classList.remove(
    "font-cairo",
    "font-tajawal",
    "font-alexandria",
  );
  document.body.classList.add("font-" + savedFont);
}
// theme colors

/************scrollSpy********** */
var links = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    var rect = section.getBoundingClientRect();

    if (rect.top <= 150 && rect.bottom >= 150) {
      var id = section.getAttribute("id");

      // remove active from all links
      for (var j = 0; j < links.length; j++) {
        links[j].classList.remove("active");

        // if link belong to section add class active
        if (links[j].getAttribute("href") === "#" + id) {
          links[j].classList.add("active");
        }
      }
    }
  }
});

/*************scroll to top*********** */
var scrollBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
  }
});

scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/*************carsoual************** */
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var carsoual = document.getElementById("testimonials-carousel");
var card = document.querySelector(".testimonial-card");
