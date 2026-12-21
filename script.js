
const pages = document.querySelectorAll(".page");

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const bottomClose = document.getElementById("sidebarCloseBottom");


// SIDEBAR

function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
    document.body.classList.add("sidebar-open");
}

function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
    document.body.classList.remove("sidebar-open");
}

if (openMenu) openMenu.addEventListener("click", openSidebar);
if (closeMenu) closeMenu.addEventListener("click", closeSidebar);
if (bottomClose) bottomClose.addEventListener("click", closeSidebar);
if (overlay) overlay.addEventListener("click", closeSidebar);


// PAGE NAVIGATION

function showPage(pageId, updateHistory = true) {

    let selectedPage = document.getElementById(pageId);

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        pageId = "home";
        selectedPage = document.getElementById("home");
    }

    pages.forEach(page => {
        page.classList.remove("active");
    });

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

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

    if (updateHistory) {
        history.pushState(
            { page: pageId },
            "",
            "#" + pageId
        );
    }
}


// NAVIGATION BUTTONS AND CARDS

document.querySelectorAll("[data-page]").forEach(element => {

    element.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});


// KEYBOARD SUPPORT FOR CLICKABLE CARDS

document.querySelectorAll(
    '.community-card[role="button"]'
).forEach(card => {

    card.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            showPage(this.dataset.page);

        }

    });

});


// BACK AND FORWARD BUTTONS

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

    document.addEventListener(
        "DOMContentLoaded",
        loadInitialPage
    );

} else {

    loadInitialPage();

}


// ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSidebar();
    }

});
