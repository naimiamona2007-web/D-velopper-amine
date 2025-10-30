class TypeWriter {
  constructor(txtElement, words, wait = 3000) {
    this.txtElement = txtElement;
    this.words = words;
    this.txt = "";
    this.wordIndex = 0;
    this.wait = parseInt(wait, 10);
    this.type();
    this.isDeleting = false;
  }

  type() {
    const current = this.wordIndex % this.words.length;
    const fullTxt = this.words[current];

    if (this.isDeleting) {
      this.txt = fullTxt.substring(0, this.txt.length - 1);
    } else {
      this.txt = fullTxt.substring(0, this.txt.length + 1);
    }

    this.txtElement.innerHTML = `<span class="txt">${this.txt}</span>`;

    let typeSpeed = 100;

    if (this.isDeleting) {
      typeSpeed /= 2;
    }

    if (!this.isDeleting && this.txt === fullTxt) {
      typeSpeed = this.wait;
      this.isDeleting = true;
    } else if (this.isDeleting && this.txt === "") {
      this.isDeleting = false;
      this.wordIndex++;
      typeSpeed = 500;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// تهيئة تأثير الكتابة
document.addEventListener("DOMContentLoaded", init);

function init() {
  const txtElement = document.querySelector(".typed-text");
  const words = JSON.parse(txtElement.getAttribute("data-words"));
  const wait = txtElement.getAttribute("data-wait");
  new TypeWriter(txtElement, words, wait);
}

// التنقل السلس
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// تغيير الشريط العلوي عند التمرير
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(15, 15, 15, 0.98)";
    navbar.style.padding = "0.8rem 0";
  } else {
    navbar.style.background = "rgba(15, 15, 15, 0.95)";
    navbar.style.padding = "1rem 0";
  }
});

// نسخ اسم الديسكورد
document.querySelector(".discord-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const discordUsername = "Amine#1234";

  navigator.clipboard.writeText(discordUsername).then(() => {
    const originalHTML = this.innerHTML;
    this.innerHTML = '<i class="fas fa-check"></i>';

    setTimeout(() => {
      this.innerHTML = originalHTML;
    }, 2000);
  });
});

// إضافة class للروابط النشطة
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// تأثيرات الظهور عند التمرير
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// مراقبة العناصر لإضافة تأثيرات
document
  .querySelectorAll(".skill-category, .info-item, .contact-item")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

// تهيئة البيانات
document.addEventListener("DOMContentLoaded", function () {
  // تعيين كلمات تأثير الكتابة
  const typedText = document.querySelector(".typed-text");
  typedText.setAttribute(
    "data-words",
    JSON.stringify([
      "JavaScript Developer",
      "Full Stack Developer",
      "Web Developer",
      "React Developer",
    ])
  );
  typedText.setAttribute("data-wait", "2000");

  // تهيئة تأثير الكتابة
  init();

  // إضافة تأثيرات للعناصر
  const animatedElements = document.querySelectorAll(
    ".profile-img, .hi-text, .name, .title, .bio, .cta-buttons"
  );
  animatedElements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = `all 0.6s ease ${index * 0.2}s`;

    setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 100 + index * 200);
  });
});
