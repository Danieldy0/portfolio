// Set up the login form on the login page
function initLoginPage() {
    var form = document.getElementById("login-form");
    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        var email = document.getElementById("login-email").value;
        var password = document.getElementById("login-password").value;
        var message = document.getElementById("login-message");

        var result = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (result.error) {
            message.textContent = result.error.message;
            message.className = "text-error text-sm mt-2";
            return;
        }

        window.location.hash = "#/admin/dashboard";
    });
}

// Protect the dashboard — redirect to login if not signed in
async function initDashboard() {
    var result = await supabaseClient.auth.getSession();

    if (!result.data.session) {
        window.location.hash = "#/admin/auth/login";
        return;
    }

    var welcome = document.getElementById("admin-welcome");
    if (welcome) {
        welcome.textContent = "Welcome, " + result.data.session.user.email;
    }

    var logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }
}

// Sign out and go back to login
async function logout() {
    await supabaseClient.auth.signOut();
    window.location.hash = "#/admin/auth/login";
}
