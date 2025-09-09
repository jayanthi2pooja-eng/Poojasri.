// Example: simple interactive feature

document.addEventListener("DOMContentLoaded", () => {

  const skills = document.querySelectorAll(".skills li");

  skills.forEach(skill => {

    skill.addEventListener("click", () => {

      alert(`Skill Selected: ${skill.textContent}`);

    });

  });

});