// Load a .html file into an element on the page
async function loadHTML(id, file) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
}

// Stop any running 3D backdrop
function stopPage3D() {
    if (window.stopServices3D) window.stopServices3D();
    if (window.stopAbout3D) window.stopAbout3D();
}

// Run page-specific code after a public page loads
function afterPublicPageLoad(page) {
    requestAnimationFrame(function () {
        if (page === "services" && window.initServices3D) {
            window.initServices3D();
        }
        if (page === "about" && window.initAbout3D) {
            window.initAbout3D();
        }
    });
}

// Load a normal page (home, about, etc.) with header + footer
function loadPublicPage(page) {
    stopPage3D();

    var content = document.getElementById("content");

    // Layout already loaded? Just swap the page content.
    if (content) {
        loadHTML("content", "./src/pages/" + page + ".html").then(function () {
            afterPublicPageLoad(page);
        });
        return;
    }

    // First time — load layout, header, footer, then the page
    loadHTML("layout", "./src/layouts/main-layout.html").then(function () {
        loadHTML("header", "./src/components/header.html");
        loadHTML("footer", "./src/components/footer.html");
        loadHTML("content", "./src/pages/" + page + ".html").then(function () {
            afterPublicPageLoad(page);
        });
    });
}

// Load an admin page — no layout, header, or footer
function loadAdminPage(page) {
    stopPage3D();

    loadHTML("layout", "./src/pages/" + page + ".html").then(function () {
        if (page === "admin/auth/login") {
            initLoginPage();
        }
        if (page === "admin/dashboard") {
            initDashboard();
        }
    });
}

// Read the hash from the URL and load the matching page
function loadPageFromHash() {
    var page = window.location.hash.replace("#/", "");

    if (page === "") {
        page = "home";
    }

    // Admin pages skip the normal layout
    if (page.startsWith("admin/")) {
        loadAdminPage(page);
    } else {
        loadPublicPage(page);
    }
}

window.addEventListener("hashchange", loadPageFromHash);
loadPageFromHash();
