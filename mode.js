let body = document.querySelector("body");
let modeBtn = document.querySelector("#mode-btn");
let curMode = "light";

modeBtn.addEventListener("click", () => {
    if (curMode === "light") {
        curMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");

    }
    else {
        curMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    i
})



