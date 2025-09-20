function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  const themeToggle = document.getElementById("darklight");
  if (theme === "light") {
    themeToggle.innerHTML = "🌙 Dark Mode";
  } else {
    themeToggle.innerHTML = "☀️ Light Mode";
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

document.getElementById("darklight").addEventListener("click", () => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
});

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

window.onload = function () {
  const greeting = getGreeting();
  alert(`${greeting}, welcome to my personal profile!`);
};

const profilePic = document.querySelector(".profile-pic");
const overlay = document.querySelector(".overlay");
const enlargedImg = document.querySelector(".enlarged-img");

profilePic.addEventListener("click", () => {
  overlay.style.display = "block";
  setTimeout(() => {
    enlargedImg.classList.add("active");
  }, 50);
});

overlay.addEventListener("click", () => {
  enlargedImg.classList.remove("active");
  setTimeout(() => {
    overlay.style.display = "none";
  }, 500);
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  if (name.length < 2) {
    status.textContent = "Please enter a valid name";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    status.textContent = "Please enter a valid email address";
    return;
  }

  if (message.length < 10) {
    status.textContent = "Message must be at least 10 characters long";
    return;
  }

  status.textContent = "Message sent successfully!";
  this.reset();
});

const navToggle = document.getElementById("navToggle"); 
const navClose = document.getElementById("navClose"); 
const navMenu = document.getElementById("navLinks"); 

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("nav-active");
});

navClose.addEventListener("click", () => {
  navMenu.classList.remove("nav-active");
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    navMenu.classList.remove("nav-active"); 
    target.scrollIntoView({ behavior: "smooth" }); 
  });
});
