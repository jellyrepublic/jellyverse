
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


// SIDEBAR CONTROLS

if (openMenu) {
    openMenu.addEventListener("click", openSidebar);
}

if (closeMenu) {
    closeMenu.addEventListener("click", closeSidebar);
}

if (bottomClose) {
    bottomClose.addEventListener("click", closeSidebar);
}

if (overlay) {
    overlay.addEventListener("click", closeSidebar);
}


// PAGE NAVIGATION

function showPage(pageId, updateHistory = true) {

    let selectedPage = document.getElementById(pageId);

    // If page does not exist, return to Home

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        pageId = "home";
        selectedPage = document.getElementById("home");
    }

    // Hide all pages

    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Highlight selected sidebar button

    document.querySelectorAll(".sidebar-nav button").forEach(button => {

        button.classList.toggle(
            "selected",
            button.dataset.page === pageId
        );

    });

    // Close sidebar

    closeSidebar();

    // Scroll to top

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

        showPage(this.dataset.page);

    });

});


// BROWSER BACK AND FORWARD

window.addEventListener("popstate", function() {

    const pageId = location.hash.substring(1) || "home";

    showPage(pageId, false);

});


// INITIAL PAGE

function loadInitialPage() {

    const pageId = location.hash.substring(1) || "home";

    showPage(pageId, false);

}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadInitialPage);
} else {
    loadInitialPage();
}


// ESCAPE KEY CLOSES SIDEBAR

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSidebar();
    }

});
