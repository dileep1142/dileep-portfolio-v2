const loadGitHubBtn = document.getElementById("load-github-btn");
const githubLoading = document.getElementById("github-loading");
const githubError = document.getElementById("github-error");
const githubProfile = document.getElementById("github-profile");

if(loadGitHubBtn){
  loadGitHubBtn.addEventListener("click", fetchGitHubProfile);
}

async function fetchGitHubProfile(){
  const username = "dileep1142";

  githubLoading.style.display = "block";
  githubError.textContent = "";
  githubProfile.style.display = "none";

  try{
    const response = await fetch(`https://api.github.com/users/${username}`);

    if(!response.ok){
      throw new Error("GitHub user not found");
    }

    const data = await response.json();

    localStorage.setItem("githubData", JSON.stringify(data));
    displayGitHubData(data);
  }

  catch(error){
    githubError.textContent = error.message;
  }

  finally{
    githubLoading.style.display = "none";
  }
}

function displayGitHubData(data){
  githubProfile.style.display = "grid";

  document.getElementById("github-avatar").src = data.avatar_url;
  document.getElementById("github-name").textContent = data.name || "No Name";
  document.getElementById("github-bio").textContent = data.bio || "No bio available";
  document.getElementById("github-repos").textContent = data.public_repos;
  document.getElementById("github-followers").textContent = data.followers;
  document.getElementById("github-following").textContent = data.following;
}

window.addEventListener("load", function(){
  const saved = localStorage.getItem("githubData");

  if(saved && githubProfile){
    displayGitHubData(JSON.parse(saved));
  }
});