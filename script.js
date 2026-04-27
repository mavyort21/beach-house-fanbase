function getParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function loadPage(page) {
    fetch(page + ".html")
        .then(response => {
            if (!response.ok) throw new Error("Page not found");
            return response.text();
        })
        .then(data => {
            document.getElementById("content").innerHTML = data;
        })
        .catch(() => {
            document.getElementById("content").innerHTML = "<h2>Halaman tidak ditemukan</h2>";
        });
}

function setActiveMenu(page) {
    const links = document.querySelectorAll("nav a");
    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "index.html?p=" + page) {
            link.classList.add("active");
        }
    });
}

window.onload = function() {
    let page = getParameter("p");
    if (!page) page = "home"; 
    loadPage(page);
    setActiveMenu(page);
};