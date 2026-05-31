const typingElement = document.getElementById("typing");

if(typingElement){
  const words = [
    "Frontend Developer",
    "JavaScript Developer",
    "Building Modern Websites",
    
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect(){
    const currentWord = words[wordIndex];

    if(!isDeleting){
      typingElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if(charIndex === currentWord.length){
        isDeleting = true;
        setTimeout(typeEffect, 1200);
        return;
      }
    } else {
      typingElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if(charIndex === 0){
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
  }

  typeEffect();
}