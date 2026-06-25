const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
});

sidebarOverlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
});

document.querySelector(".primary-btn").addEventListener("click", () => {
    console.log("View My Events clicked");
});

document.querySelector(".secondary-btn").addEventListener("click", () => {
    console.log("Create Another clicked");
});