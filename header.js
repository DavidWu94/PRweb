async function loadHeader() {
    const mountPoint = document.getElementById("site-header");
    if (!mountPoint) return;

    try {
        const response = await fetch("header.html", { cache: "no-store" });
        if (!response.ok) {
            throw new Error("無法載入 header.html");
        }

        mountPoint.innerHTML = await response.text();

        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        const currentLink = mountPoint.querySelector(`.nav-list a[data-page="${currentPage}"]`);
        if (currentLink) {
            currentLink.classList.add("active");
        }
    } catch (error) {
        mountPoint.innerHTML = "";
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", loadHeader);
