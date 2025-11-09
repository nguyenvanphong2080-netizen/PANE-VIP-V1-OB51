function checkLogin() {
    let ans = document.getElementById("answer").value;
    if (ans === "2462008") {
        document.getElementById("login-box").style.display = "none";
        document.getElementById("main-menu").style.display = "block";
    } else {
        alert("Sai rồi! Không phải Admin.");
    }
}

function closeMenu() {
    alert("Menu đã đóng");
}

let toggles = document.querySelectorAll(".fn");
toggles.forEach(t => {
    t.addEventListener("change", () => {
        let count = document.querySelectorAll(".fn:checked").length;
        if (count > 2) {
            alert("Bạn bật quá số chức năng → Bị Out sảnh!");
            t.checked = false;
        }
    });
});