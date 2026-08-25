window.addEventListener("load", () => {
            setTimeout(() => {
                document.getElementById("loader").classList.add("hidden");
            }, 1600);
        });

        const roles = [
            "Data Science Enthusiast",
            "Machine Learning Explorer",
            "AI Developer",
            "Python Developer",
            "Full-Stack Developer"
        ];

        const typingText = document.getElementById("typingText");

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                typingText.textContent =
                    currentRole.substring(0, characterIndex + 1);

                characterIndex++;

                if (characterIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1500);
                    return;
                }

            } else {

                typingText.textContent =
                    currentRole.substring(0, characterIndex - 1);

                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }

            }

            setTimeout(typeEffect, deleting ? 45 : 90);
        }

        typeEffect();

        const navbar = document.getElementById("navbar");
        const scrollTopBtn = document.getElementById("scrollTop");

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }

            if (window.scrollY > 500) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }

        });

        const menuBtn = document.getElementById("menuBtn");
        const navLinks = document.getElementById("navLinks");

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("show");

            const icon = menuBtn.querySelector("i");

            if (navLinks.classList.contains("show")) {
                icon.className = "fa-solid fa-xmark";
            } else {
                icon.className = "fa-solid fa-bars";
            }

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");

                menuBtn.querySelector("i").className =
                    "fa-solid fa-bars";

            });

        });

        const themeToggle = document.getElementById("themeToggle");

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            const icon = themeToggle.querySelector("i");

            if (document.body.classList.contains("light-mode")) {
                icon.className = "fa-solid fa-sun";
            } else {
                icon.className = "fa-solid fa-moon";
            }

        });

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        document.querySelectorAll(".reveal").forEach(element => {
            observer.observe(element);
        });

        const sections = document.querySelectorAll("section[id]");
        const navItems = document.querySelectorAll(".nav-links a");

        window.addEventListener("scroll", () => {

            let current = "";

            sections.forEach(section => {

                const sectionTop = section.offsetTop - 150;
                const sectionHeight = section.offsetHeight;

                if (
                    window.scrollY >= sectionTop &&
                    window.scrollY < sectionTop + sectionHeight
                ) {
                    current = section.getAttribute("id");
                }

            });

            navItems.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${current}`) {
                    link.classList.add("active");
                }

            });

        });

        const filterButtons =
            document.querySelectorAll(".filter-btn");

        const projectCards =
            document.querySelectorAll(".project-card");

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                filterButtons.forEach(btn =>
                    btn.classList.remove("active")
                );

                button.classList.add("active");

                const filter =
                    button.getAttribute("data-filter");

                projectCards.forEach(card => {

                    const category =
                        card.getAttribute("data-category");

                    if (
                        filter === "all" ||
                        category === filter
                    ) {

                        card.style.display = "block";

                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "translateY(0)";
                        }, 50);

                    } else {

                        card.style.opacity = "0";
                        card.style.transform = "translateY(20px)";

                        setTimeout(() => {
                            card.style.display = "none";
                        }, 300);

                    }

                });

            });

        });

        const contributionGrid =
            document.getElementById("contributionGrid");

        for (let i = 0; i < 150; i++) {

            const cell =
                document.createElement("div");

            cell.classList.add("contribution");

            const randomLevel =
                Math.floor(Math.random() * 7);

            if (randomLevel >= 3) {

                cell.classList.add(
                    `level-${Math.min(randomLevel - 2, 4)}`
                );

            }

            contributionGrid.appendChild(cell);

        }

        const contactForm =
            document.getElementById("contactForm");

        const formMessage =
            document.getElementById("formMessage");

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const subject =
                document.getElementById("subject").value.trim();

            const message =
                document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                return;
            }

            formMessage.style.display = "block";

            contactForm.reset();

            setTimeout(() => {
                formMessage.style.display = "none";
            }, 5000);

        });

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
