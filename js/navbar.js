const navLinks = document.querySelectorAll(".nav-links a");

if(navLinks.length > 0){
  navLinks.forEach(function(link){
    link.addEventListener("click", function(){
      navLinks.forEach(function(item){
        item.classList.remove("active-link");
      });

      link.classList.add("active-link");
    });
  });
}