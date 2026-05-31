const projectFilterButtons = document.querySelectorAll(".project-filters .filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if(projectFilterButtons.length > 0 && projectCards.length > 0){
  projectFilterButtons.forEach(function(button){
    button.addEventListener("click", function(){
      projectFilterButtons.forEach(function(btn){
        btn.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      projectCards.forEach(function(card){
        const category = card.dataset.category;

        if(filter === "all" || filter === category){
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}