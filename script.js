
/* ========================================
   1. CONFIGURATION
======================================== */

// Address where our FastAPI backend runs.
const API_BASE_URL = "http://127.0.0.1:8000";


/* ========================================
   2. SELECT HTML ELEMENTS
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeBtn = document.getElementById("themeBtn");

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const contactForm = document.getElementById("contactForm");
const sendButton = document.getElementById("sendButton");
const formStatus = document.getElementById("formStatus");

const currentYear = document.getElementById("currentYear");


/* ========================================
   3. MOBILE NAVIGATION
======================================== */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu after clicking a navigation link.

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


/* ========================================
   4. DARK AND LIGHT THEME
======================================== */

if (themeBtn) {

    // Restore previously selected theme.

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

    }


    // Update button text.

    function updateThemeButton() {

        const isLight = document.body.classList.contains("light-mode");

        themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";

    }

    updateThemeButton();


    // Switch theme when button is clicked.

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

        updateThemeButton();

    });

}


/* ========================================
   5. CURRENT YEAR IN FOOTER
======================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ========================================
   6. LOAD PROJECTS FROM FASTAPI
======================================== */

let allProjects = [];


async function loadProjects() {

    if (!projectsGrid) {
        return;
    }

    try {

        projectsGrid.innerHTML = "<p>Loading projects...</p>";

        const response = await fetch(`${API_BASE_URL}/projects`);

        if (!response.ok) {

            throw new Error("Could not load projects.");

        }

        const projects = await response.json();

        if (!Array.isArray(projects)) {

            throw new Error("Invalid project data received.");

        }

        allProjects = projects;

        displayProjects(allProjects);

    } catch (error) {

        console.error("Project loading error:", error);

        projectsGrid.innerHTML = `
            <p class="muted">
                Unable to load projects. Please check whether
                the backend server is running.
            </p>
        `;

    }

}


/* ========================================
   7. DISPLAY PROJECT CARDS
======================================== */

function displayProjects(projects) {

    if (!projectsGrid) {
        return;
    }

    if (projects.length === 0) {

        projectsGrid.innerHTML = `
            <p class="muted">No projects found.</p>
        `;

        return;

    }

    projectsGrid.innerHTML = "";

    projects.forEach((project) => {

        const card = document.createElement("article");

        card.className = "project-card";


        const title = document.createElement("h3");

        title.textContent = project.title;


        const description = document.createElement("p");

        description.textContent = project.description;


        const category = document.createElement("p");

        category.textContent = `Category: ${project.category}`;


        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(category);


        if (project.link) {

            const link = document.createElement("a");

            link.href = project.link;

            link.textContent = "View Project";

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            card.appendChild(link);

        }


        projectsGrid.appendChild(card);

    });

}


/* ========================================
   8. FILTER PROJECTS
======================================== */

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class from every filter.

        filterButtons.forEach((item) => {

            item.classList.remove("active");

        });


        // Activate selected filter.

        button.classList.add("active");


        const selectedCategory = button.dataset.filter;


        // Show all projects or only selected category.

        if (selectedCategory === "all") {

            displayProjects(allProjects);

        } else {

            const filteredProjects = allProjects.filter((project) => {

                return project.category.toLowerCase() === selectedCategory;

            });

            displayProjects(filteredProjects);

        }

    });

});


/* ========================================
   9. CONTACT FORM SUBMISSION
======================================== */

if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        // Stop the browser from refreshing the page.

        event.preventDefault();


        // Read values entered by the visitor.

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        // Basic validation.

        if (!name || !email || !message) {

            formStatus.textContent = "Please fill in all fields.";

            return;

        }


        // Disable button while sending.

        sendButton.disabled = true;

        sendButton.textContent = "Sending...";

        formStatus.textContent = "";


        try {

            // Send data to FastAPI.

            const response = await fetch(`${API_BASE_URL}/contact`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name: name,

                    email: email,

                    message: message

                })

            });


            const result = await response.json();


            if (!response.ok) {

    let errorMessage = "Message could not be sent.";

    if (Array.isArray(result.detail)) {

        errorMessage = result.detail
            .map(error => error.msg)
            .join(", ");

    } else if (typeof result.detail === "string") {

        errorMessage = result.detail;

    }

    throw new Error(errorMessage);

}

            // Success message.

            formStatus.textContent = "Message sent successfully!";

            contactForm.reset();


        } catch (error) {

            console.error("Contact form error:", error);

            formStatus.textContent =
                error.message || "Something went wrong. Please try again.";

        } finally {

            // Enable button again.

            sendButton.disabled = false;

            sendButton.textContent = "Send Message";

        }

    });

}


/* ========================================
   10. START THE WEBSITE
======================================== */

// Load projects when the page opens.

loadProjects();
