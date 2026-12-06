//Initializing type text
let typeCode;
const valueProps = [
    "// more consistent",
    "// more reliable",
    "// more scalable",
    "// more compliant",
];
const delay = 100;

//Run the type text when the DOM loads
document.addEventListener("DOMContentLoaded", function () {
    typeCode = document.getElementById("typeCode");
    //typeStrings(valueProps, delay);

    setTimeout(() => {
        document.getElementById("loaderOverlay").classList.toggle("active");
    }, 1000);

    AOS.init();

    document.getElementById("current-year").textContent = new Date().getFullYear();
});

//Type text functions
function typeStrings(strings, delay) {
    let index = 0;

    function typeNext() {
        // Erase
        typeCode.textContent = "";
        if (index < strings.length) {
            const string = strings[index];
            typeString(string, 0);
            index++;
        }
        else if (index == strings.length) {
            index = 0;
            typeNext();
        }
    }

    function typeString(string, charIndex) {
        if (charIndex < string.length) {
            // Output one character of the string
            typeCode.textContent += string[charIndex];
            setTimeout(() => {
                typeString(string, charIndex + 1);
            }, delay);
        } 
        else {
            
            // Move to the next string
            setTimeout(() => {
                typeNext();
            }, delay*10);
            
        }
    }

    // Start typing the first string
    typeNext();
}

//Nav
function toggleNav(force) {
  const siteNav = document.getElementById("siteNav");
  const toggle = document.getElementById("siteNavToggle");
  if (!siteNav || !toggle) return;
  const open = siteNav.classList.toggle("is-open", force);
  document.documentElement.classList.toggle("nav-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") toggleNav(false);
});

// Mobile accordion: one section open at a time; links close the menu
(function () {
  const menu = document.getElementById("siteNavMenu");
  if (!menu) return;
  const triggers = menu.querySelectorAll(".site-nav__acc-trigger");
  triggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const willOpen = btn.getAttribute("aria-expanded") !== "true";
      triggers.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.parentElement.classList.remove("is-expanded");
      });
      btn.setAttribute("aria-expanded", String(willOpen));
      btn.parentElement.classList.toggle("is-expanded", willOpen);
    });
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { toggleNav(false); });
  });
})();

// Close the mobile menu if the viewport grows to desktop size
window.matchMedia("(min-width: 821px)").addEventListener("change", function (e) {
  if (e.matches) toggleNav(false);
});

// Mega menu: show the panel for the last top-level item hovered/focused
(function () {
  const siteNav = document.getElementById("siteNav");
  if (!siteNav) return;
  siteNav.querySelectorAll(".site-nav__link[data-menu]").forEach(function (link) {
    const select = function () { siteNav.dataset.menu = link.dataset.menu; };
    link.addEventListener("mouseenter", select);
    link.addEventListener("focus", select);
  });
})();

//Clipboard
function copyToClipboard() {
    document.getElementById('my-email').select();
    document.execCommand("Copy");
    alert("Copied the text: rushil@radien.app");
}
