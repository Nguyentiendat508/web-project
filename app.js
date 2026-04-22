const container = document.querySelector(".library-container");
const prevBtn = document.querySelector(".library-prev");
const nextBtn = document.querySelector(".library-next");

const cardWidth = 435;

function updateButtons() {
  prevBtn.style.display = container.scrollLeft <= 0 ? "none" : "flex";

  nextBtn.style.display =
    container.scrollLeft + container.clientWidth >= container.scrollWidth
      ? "none"
      : "flex";
}

nextBtn.addEventListener("click", () => {
  container.scrollBy({ left: cardWidth, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  container.scrollBy({ left: -cardWidth, behavior: "smooth" });
});

container.addEventListener("scroll", updateButtons);

updateButtons();

const slides = document.getElementById("slides");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

next.onclick = () => {
  slides.scrollBy({ left: 300, behavior: "smooth" });
};

prev.onclick = () => {
  slides.scrollBy({ left: -300, behavior: "smooth" });
};

function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  const icon = document.getElementById("icon-toggle");

  // Bật/tắt class "open"
  menu.classList.toggle("open");

  // Đổi icon từ 3 gạch sang dấu X (tùy chọn)
  if (menu.classList.contains("open")) {
    icon.classList.replace("fa-bars", "fa-times");
  } else {
    icon.classList.replace("fa-times", "fa-bars");
  }
}

// popup
const popup = document.getElementById("popup");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.onclick = () => {
  popup.style.display = "flex";
};

closeBtn.onclick = () => {
  popup.style.display = "none";
};

/* click ra ngoài để đóng */
window.onclick = (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
};

//hiệu ứng nảy số
const counters = document.querySelectorAll(".count");

counters.forEach(counter => {
  let target = +counter.getAttribute("data-target");
  let count = 0;

  let speed = target / 100;

  const hasPlus = counter.dataset.plus === "true";

  let interval = setInterval(() => {
    count += speed;

    if (count >= target) {
      counter.innerText = hasPlus ? target + "+" : target;
      clearInterval(interval);
    } else {
      counter.innerText = hasPlus
        ? Math.floor(count) + "+"
        : Math.floor(count);
    }
  }, 5);
});

//ẩn hiện toggle
const form = document.getElementById("popup-login");
const message = document.getElementById("message");
form.addEventListener("submit", function(e){
  e.preventDefault();
  form.style.display = "none";
  message.style.display = "flex";
});