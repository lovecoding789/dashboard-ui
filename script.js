const menuItems = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".content-section");

menuItems.forEach((item) => {

    item.addEventListener("click", () => {

        /* Remove Active Menu */
        menuItems.forEach((menu) => {
            menu.classList.remove("active");
        });

        /* Active Current Menu */
        item.classList.add("active");

        /* Hide All Sections */
        sections.forEach((section) => {
            section.classList.remove("active-section");
        });

        /* Show Selected Section */
        const target = item.getAttribute("data-section");

        document.getElementById(target)
            .classList.add("active-section");

    });

});

//SALES CHART 

const salesChart = document.getElementById("salesChart");

new Chart(salesChart, {

    type: "line",

    data: {

        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

        datasets: [{
            label: "Sales",

            data: [1200, 1900, 3000, 2500, 4200, 5000],

            borderColor: "#3b3bf6",

            backgroundColor: "rgba(59,130,246,0.2)",

            tension: 0.4,

            fill: true
        }]
    },

    options: {

        responsive: true,

        plugins: {
            legend: {
                labels: {
                    color: "white"
                }
            }
        },

        scales: {

            x: {
                ticks: {
                    color: "white"
                }
            },

            y: {
                ticks: {
                    color: "white"
                }
            }

        }

    }

});

//USERS CHART 

const usersChart = document.getElementById("usersChart");

new Chart(usersChart, {

    type: "doughnut",

    data: {

        labels: ["Desktop", "Mobile", "Tablet"],

        datasets: [{

            label: "Users",

            data: [55, 30, 15],

            backgroundColor: [
                "#3b82f6",
                "#10b981",
                "#f59e0b"
            ]

        }]
    },

    options: {

        responsive: true,

        plugins: {

            legend: {
                labels: {
                    color: "white"
                }
            }

        }

    }

});

//MOBILE SIDEBAR 

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

//THEME TOGGLE

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    /* Change Icon */
    if (document.body.classList.contains("light-mode")) {

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

    } else {

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

    }

});