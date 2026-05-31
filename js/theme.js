const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme){
  if(theme === "light-theme"){
    document.body.classList.add("light-theme");
    if(themeToggle) themeToggle.textContent = "☀️";
  } else {
    document.body.classList.remove("light-theme");
    if(themeToggle) themeToggle.textContent = "🌙";
  }

  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "";
applyTheme(savedTheme);

if(themeToggle){
  themeToggle.addEventListener("click", function(){
    const isLight = document.body.classList.contains("light-theme");
    applyTheme(isLight ? "" : "light-theme");
  });
}