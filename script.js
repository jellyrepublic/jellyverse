
const pages = document.querySelectorAll(".page");

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const bottomClose = document.getElementById("sidebarCloseBottom");


// OPEN SIDEBAR

function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
    document.body.classList.add("sidebar-open");
}


// CLOSE SIDEBAR

function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
    document.body.classList.remove("sidebar-open");
}


// SIDEBAR BUTTONS

openMenu.addEventListener("click", openSidebar);

closeMenu.addEventListener("click", closeSidebar);

bottomClose.addEventListener("click", closeSidebar);

overlay.addEventListener("click", closeSidebar);


// PAGE NAVIGATION

function showPage(pageId, updateHistory = true) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    } else {
        pageId = "home";
        document.getElementById("home").classList.add("active");
    }

    // Highlight current sidebar section

    document.querySelectorAll(".sidebar-nav button").forEach(button => {

        button.classList.toggle(
            "selected",
            button.dataset.page === pageId
        );

    });

    closeSidebar();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Update browser URL

    if (updateHistory) {
        history.pushState(
            { page: pageId },
            "",
            "#" + pageId
        );
    }

}


// NAVIGATION BUTTONS

document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const pageId = this.dataset.page;

        showPage(pageId);

    });

});


// BROWSER BACK AND FORWARD

window.addEventListener("popstate", function() {

    const pageId = location.hash.substring(1) || "home";

    showPage(pageId, false);

});


// INITIAL PAGE

window.addEventListener("DOMContentLoaded", function() {

    const pageId = location.hash.substring(1) || "home";

    showPage(pageId, false);

});


// ESCAPE KEY CLOSES SIDEBAR

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSidebar();
    }

});
