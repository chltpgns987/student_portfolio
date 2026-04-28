// 모바일 메뉴 버튼 기능
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

// Contact 버튼 클릭 시 메시지 출력
const contactBtn = document.getElementById("contactBtn");
const message = document.getElementById("message");

contactBtn.addEventListener("click", function () {
    message.textContent = "포트폴리오를 방문해주셔서 감사합니다!";
});