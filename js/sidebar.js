const sidebarToggle = document.getElementById("sidebar-toggle");
const dashboardContainer = document.querySelector(".dashboard-container");

if(sidebarToggle && dashboardContainer){
  sidebarToggle.addEventListener("click", function(){
    dashboardContainer.classList.toggle("sidebar-collapsed");
  });
}