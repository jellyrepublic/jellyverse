// JELLYVERSE PAGE NAVIGATION

const pages = document.querySelectorAll(".page");

function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    history.pushState(
        { page: pageId },
        "",
        "#" + pageId
    );
}


// ALL NAVIGATION BUTTONS

document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", function() {

        const pageId = this.getAttribute("data-page");

        showPage(pageId);

    });

});


// BROWSER BACK BUTTON

window.addEventListener("popstate", function() {

    const pageId = location.hash.replace("#", "") || "home";

    showPageWithoutHistory(pageId);

});

function showPageWithoutHistory(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    } else {
        document.getElementById("home").classList.add("active");
    }

    window.scrollTo(0, 0);
}


// OPEN CORRECT PAGE WHEN WEBSITE LOADS

window.addEventListener("load", function() {

    const pageId = location.hash.replace("#", "") || "home";

    showPageWithoutHistory(pageId);

});
