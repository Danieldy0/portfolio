// Load a .html file into an element on the page
async function loadHTML(id, file) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
}

// Load a normal page (home, about, etc.) with header + footer
function loadPublicPage(page) {
    var content = document.getElementById("content");

    // Layout already loaded? Just swap the page content.
    if (content) {
        loadHTML("content", "./src/pages/" + page + ".html");
        return;
    }

    // First time — load layout, header, footer, then the page
    loadHTML("layout", "./src/layouts/main-layout.html").then(function () {
        loadHTML("header", "./src/components/header.html");
        loadHTML("footer", "./src/components/footer.html");
        loadHTML("content", "./src/pages/" + page + ".html");
    });
}

// Load an admin page — no layout, header, or footer
function loadAdminPage(page) {
    loadHTML("layout", "./src/pages/" + page + ".html");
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
