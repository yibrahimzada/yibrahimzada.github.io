(() => {
    function normalizePath(path) {
        return path.replace(/\/+$/, "") || "/index.html";
    }

    function updateActiveNavigation() {
        const pathname = window.location.pathname.endsWith("/")
            ? `${window.location.pathname}index.html`
            : window.location.pathname;
        const currentPath = normalizePath(pathname);
        const links = document.querySelectorAll(".site-header .nav-links a[href]");

        links.forEach((link) => {
            const linkPath = normalizePath(new URL(link.href, window.location.href).pathname);
            const isCurrentPage = linkPath === currentPath;

            link.classList.toggle("active", isCurrentPage);
            if (isCurrentPage) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function updateCopyrightYear() {
        const year = String(new Date().getFullYear());
        document.querySelectorAll("[data-current-year]").forEach((element) => {
            element.textContent = year;
        });
    }

    function addBackToTopButton() {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "back-to-top";
        button.textContent = "Back to top";
        button.setAttribute("aria-label", "Back to top");
        button.setAttribute("aria-hidden", "true");
        button.tabIndex = -1;
        document.body.append(button);

        function updateVisibility() {
            const isVisible = window.scrollY > 320;
            button.classList.toggle("is-visible", isVisible);
            button.setAttribute("aria-hidden", String(!isVisible));
            button.tabIndex = isVisible ? 0 : -1;
        }

        let frameRequested = false;
        window.addEventListener("scroll", () => {
            if (frameRequested) {
                return;
            }

            frameRequested = true;
            window.requestAnimationFrame(() => {
                updateVisibility();
                frameRequested = false;
            });
        }, { passive: true });

        button.addEventListener("click", () => {
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });

        updateVisibility();
    }

    function enableProjectPreviews() {
        const dialog = document.querySelector("#project-lightbox");
        const projectGrid = document.querySelector(".project-grid");

        if (!dialog || typeof dialog.showModal !== "function" || !projectGrid) {
            return;
        }

        const previewImage = dialog.querySelector(".lightbox-image");
        const caption = dialog.querySelector(".lightbox-caption");
        const closeButton = dialog.querySelector(".lightbox-close");
        if (!previewImage || !caption || !closeButton) {
            return;
        }

        projectGrid.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) {
                return;
            }

            const previewLink = event.target.closest(".project-preview");
            if (!previewLink) {
                return;
            }

            const image = previewLink.querySelector("img");
            const card = previewLink.closest(".project-card");
            const title = card ? card.querySelector("h2") : null;
            if (!image || !title) {
                return;
            }

            event.preventDefault();
            previewImage.src = previewLink.href;
            previewImage.alt = image.alt;
            caption.textContent = title.textContent;
            dialog.showModal();
        });

        closeButton.addEventListener("click", () => {
            dialog.close();
        });

        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });

        dialog.addEventListener("close", () => {
            previewImage.removeAttribute("src");
            previewImage.alt = "";
            caption.textContent = "";
        });
    }

    updateActiveNavigation();
    updateCopyrightYear();
    addBackToTopButton();
    enableProjectPreviews();
})();