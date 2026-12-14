
// AUTOMATIC COPYRIGHT YEAR
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});

// PORTFOLIO FILTER FUNCTION
function filterProjects(category, button) {

    const projects = document.querySelectorAll(".project-item");
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    projects.forEach(project => {

        const projectCategory = project.getAttribute("data-category");

        if (category === "all" || category === projectCategory) {
            project.style.display = "block";
        } else {
            project.style.display = "none";
        }

    });

}
