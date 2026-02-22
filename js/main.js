/* ========= بيانات الحرفيين ========= */
const craftsmen = [
    {
        id: 1,
        name: "أحمد منصور",
        category: "electricity",
        categoryLabel: "كهرباء",
        city: "غزة - الرمال",
        phone: "0599000001",
        whatsapp: "970599000001",
        rating: 4.9,
        experience: "7 سنوات",
        services: ["فحص أعطال", "تمديدات منزلية", "لوحات كهرباء", "قواطع وأحمال"],
        desc: "خبرة في صيانة أعطال المنازل وتنظيم التمديدات مع حلول آمنة ومرتبة.",
        img: "assets/images/electrician.jpg"
    },
    {
        id: 2,
        name: "محمد العطار",
        category: "plumbing",
        categoryLabel: "سباكة",
        city: "خانيونس - وسط البلد",
        phone: "0599000002",
        whatsapp: "970599000002",
        rating: 4.7,
        experience: "9 سنوات",
        services: ["إصلاح تسريب", "صيانة خلاط", "تمديد مياه", "تنظيف مصارف"],
        desc: "معالجة تسريبات وانسدادات بشكل سريع مع فحص مصدر المشكلة قبل الإصلاح.",
        img: "assets/images/plumber2.jpg"
    },
    {
        id: 3,
        name: "سليم النجار",
        category: "carpentry",
        categoryLabel: "نجارة",
        city: "رفح - الشابورة",
        phone: "0599000003",
        whatsapp: "970599000003",
        rating: 4.8,
        experience: "11 سنة",
        services: ["أبواب", "خزائن", "مطابخ", "صيانة أثاث"],
        desc: "تفصيل وتركيب أثاث وخزائن وتشطيبات خشبية بدقة عالية وبما يناسب المساحة.",
        img: "assets/images/carpenter.jpg"
    },
    {
        id: 4,
        name: "ياسر الدهان",
        category: "painting",
        categoryLabel: "دهان",
        city: "غزة - الشجاعية",
        phone: "0599000004",
        whatsapp: "970599000004",
        rating: 4.6,
        experience: "6 سنوات",
        services: ["دهان داخلي", "دهان خارجي", "معجون", "ترميم شقوق"],
        desc: "تشطيب نظيف مع تجهيز السطح ومعالجة الشقوق قبل الدهان لضمان نتيجة ممتازة.",
        img: "assets/images/painter.jpg"
    },
    {
        id: 5,
        name: "رامي أبو الخير",
        category: "electricity",
        categoryLabel: "كهرباء",
        city: "جباليا - النزلة",
        phone: "0599000005",
        whatsapp: "970599000005",
        rating: 4.5,
        experience: "5 سنوات",
        services: ["تركيب إنارة", "إصلاح مفاتيح", "تبديل أسلاك", "حماية منزلية"],
        desc: "مناسب للأعمال السريعة مع تنظيم ممتاز وأسعار واضحة حسب تفاصيل الخدمة.",
        img: "assets/images/electrician2.jpg"
    },
    {
        id: 6,
        name: "محمود العرجا",
        category: "plumbing",
        categoryLabel: "سباكة",
        city: "دير البلح - البركة",
        phone: "0599000007",
        whatsapp: "970599000007",
        rating: 4.6,
        experience: "10 سنوات",
        services: ["تمديد صرف", "صيانة خزانات", "تركيب سخان", "كشف تسريب"],
        desc: "خبرة في تمديدات الصرف والخزانات وتركيب السخانات مع فحص شامل قبل وبعد.",
        img: "assets/images/plumber.jpg"
    }
];

/* ========= بيانات معرض الأعمال ========= */
const works = [
    {
        id: 101,
        title: "تركيب لوحة قواطع وتنظيم الأحمال",
        categoryLabel: "كهرباء",
        badge: "تنظيم",
        img: "assets/images/work-electric.jpg",
        desc: "تجهيز لوحة قواطع مع ترتيب الأسلاك ورفع السلامة وتقليل الأعطال.",
        notes: ["تحديد الأحمال حسب الغرف", "ترتيب داخل اللوحة", "اختبار بعد التشغيل"]
    },
    {
        id: 102,
        title: "معالجة تسريب أسفل المغسلة",
        categoryLabel: "سباكة",
        badge: "صيانة",
        img: "assets/images/work-plumbing.jpg",
        desc: "فحص مصدر التسريب واستبدال القطعة التالفة مع اختبار التدفق.",
        notes: ["تغيير وصلة تالفة", "إحكام الربط", "اختبار لمدة 10 دقائق"]
    },
    {
        id: 103,
        title: "تفصيل خزائن مطبخ حسب المقاس",
        categoryLabel: "نجارة",
        badge: "تفصيل",
        img: "assets/images/work-carpentry.jpg",
        desc: "تنفيذ خزائن مطبخ بتوزيع عملي ومساحات تخزين إضافية.",
        notes: ["تصميم حسب المساحة", "مفصلات قوية", "تشطيب نظيف"]
    },
    {
        id: 104,
        title: "دهان غرفة مع معالجة الشقوق",
        categoryLabel: "دهان",
        badge: "تشطيب",
        img: "assets/images/work-paint.jpg",
        desc: "تجهيز السطح، معجون ومعالجة الشقوق، ثم دهان بطبقتين لتناسق اللون.",
        notes: ["تنظيف وتجهيز", "معجون وتنعيم", "طبقتان دهان"]
    }
];

/* ========= حالة الفلاتر ========= */
let activeCategory = "all";
let activeSearch = "";

/* ========= أدوات صغيرة ========= */
function escapeHtml(str) {
    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function normalize(str) {
    return String(str || "").toLowerCase().trim();
}

function matchesCraftFilters(item) {
    const inCat = (activeCategory === "all") || (item.category === activeCategory);
    const haystack = normalize([item.name, item.city, item.categoryLabel, ...(item.services || [])].join(" "));
    const q = normalize(activeSearch);
    const inSearch = q ? haystack.includes(q) : true;
    return inCat && inSearch;
}

/* ========= عرض الحرفيين ========= */
function renderCraftsmen() {
    const $grid = $("#craftGrid");
    $grid.empty();

    const filtered = craftsmen.filter(matchesCraftFilters);
    $("#resultsCount").text(filtered.length);
    $("#statCount").text(craftsmen.length);

    if (filtered.length === 0) {
        $grid.append(`
      <div class="col-12">
        <div class="alert alert-warning mb-0">لا توجد نتائج مطابقة. جرّب تعديل البحث أو اختيار تخصص آخر.</div>
      </div>
    `);
        return;
    }

    filtered.forEach(item => {
        const services = (item.services || []).slice(0, 4)
            .map(s => `<span class="badge text-bg-light">${escapeHtml(s)}</span>`)
            .join(" ");

        const card = `
      <div class="col-sm-6 col-lg-4">
        <div class="craft-card h-100">
          <img class="craft-img" src="${escapeHtml(item.img)}" alt="صورة ${escapeHtml(item.name)}">
          <div class="craft-body">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <div>
                <h5 class="craft-name">${escapeHtml(item.name)}</h5>
                <div class="craft-meta">
                  <i class="fa-solid fa-briefcase me-1"></i>${escapeHtml(item.categoryLabel)}
                  <span class="mx-2">•</span>
                  <i class="fa-solid fa-location-dot me-1"></i>${escapeHtml(item.city)}
                </div>
              </div>
              <span class="badge text-bg-primary">${escapeHtml(item.rating)} ★</span>
            </div>

            <div class="pills d-flex flex-wrap gap-1 mt-3">
              ${services}
            </div>

            <div class="d-flex flex-wrap gap-2 mt-3">
              <button class="btn btn-soft flex-grow-1 btn-details" data-id="${item.id}" type="button">
                <i class="fa-solid fa-circle-info me-1"></i> التفاصيل
              </button>

              <button class="btn btn-outline-secondary btn-slide" data-id="${item.id}" type="button" title="نبذة سريعة">
                <i class="fa-solid fa-chevron-down"></i>
              </button>
            </div>

            <div class="quick-details mt-3 d-none" id="quick-${item.id}">
              <div class="p-3 rounded-4" style="background: rgba(148,163,184,.10); border: 1px solid rgba(148,163,184,.18);">
                <div class="small text-muted mb-1">الخبرة</div>
                <div class="fw-bold mb-2">${escapeHtml(item.experience)}</div>
                <div class="small text-muted mb-1">نبذة</div>
                <div class="small">${escapeHtml(item.desc)}</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    `;
        $grid.append(card);
    });
}

/* ========= عرض معرض الأعمال ========= */
function renderPortfolio() {
    const $grid = $("#portfolioGrid");
    $grid.empty();

    works.forEach(w => {
        const card = `
      <div class="col-sm-6 col-lg-3">
        <div class="work-card h-100">
          <img class="work-img" src="${escapeHtml(w.img)}" alt="${escapeHtml(w.title)}">
          <div class="p-3">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge text-bg-light border">${escapeHtml(w.categoryLabel)}</span>
              <span class="badge text-bg-primary">${escapeHtml(w.badge)}</span>
            </div>
            <h6 class="fw-bold mb-2">${escapeHtml(w.title)}</h6>
            <p class="text-muted mb-3 small">${escapeHtml(w.desc)}</p>
            <button class="btn btn-outline-primary w-100 btn-work" data-id="${w.id}" type="button">
              <i class="fa-solid fa-up-right-from-square me-1"></i> عرض التفاصيل
            </button>
          </div>
        </div>
      </div>
    `;
        $grid.append(card);
    });
}

/* ========= فتح نافذة تفاصيل الحرفي ========= */
function openCraftModal(id) {
    const item = craftsmen.find(x => x.id === id);
    if (!item) return;

    $("#modalTitle").text(`${item.name} — ${item.categoryLabel}`);
    $("#modalImg").attr("src", item.img);

    $("#modalBadges").html(`
    <span class="badge text-bg-primary">${escapeHtml(item.rating)} ★</span>
    <span class="badge text-bg-light border">${escapeHtml(item.city)}</span>
    <span class="badge text-bg-light border">${escapeHtml(item.experience)}</span>
  `);

    $("#modalDesc").text(item.desc);

    $("#modalServices").html(
        item.services.map(s => `<span class="badge text-bg-light border">${escapeHtml(s)}</span>`).join(" ")
    );

    $("#modalCall").attr("href", `tel:${item.phone}`);
    $("#modalWhats").attr("href", `https://wa.me/${item.whatsapp}`);

    bootstrap.Modal.getOrCreateInstance(document.getElementById("detailsModal")).show();
}

/* ========= فتح نافذة تفاصيل العمل ========= */
function openWorkModal(id) {
    const w = works.find(x => x.id === id);
    if (!w) return;

    $("#pTitle").text(w.title);
    $("#pImg").attr("src", w.img);

    $("#pBadges").html(`
    <span class="badge text-bg-light border">${escapeHtml(w.categoryLabel)}</span>
    <span class="badge text-bg-primary">${escapeHtml(w.badge)}</span>
  `);

    $("#pDesc").text(w.desc);

    const $notes = $("#pNotes");
    $notes.empty();
    (w.notes || []).forEach(n => $notes.append(`<li>${escapeHtml(n)}</li>`));

    bootstrap.Modal.getOrCreateInstance(document.getElementById("portfolioModal")).show();
}

/* ========= الوضع الليلي ========= */
function applyDarkMode(isDark) {
    $("body").toggleClass("dark", isDark);
    const $btn = $("#darkModeBtn");
    $btn.attr("aria-pressed", isDark ? "true" : "false");
    $btn.find("i").toggleClass("fa-moon", !isDark).toggleClass("fa-sun", isDark);
}

/* ========= تحقق نموذج التواصل ========= */
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}
function validatePhone(p) {
    const v = String(p).trim();
    return v.length >= 8;
}
function showFormAlert(type, msg) {
    const $a = $("#formAlert");
    $a.removeClass("d-none alert-success alert-danger")
        .addClass(`alert-${type}`)
        .text(msg);
}

/* ========= جاهزية الصفحة ========= */
$(function () {
    $("#year").text(new Date().getFullYear());

    // Dark mode load
    const saved = localStorage.getItem("darkMode");
    applyDarkMode(saved === "1");

    $("#darkModeBtn").on("click", function () {
        const isDark = !$("body").hasClass("dark");
        applyDarkMode(isDark);
        localStorage.setItem("darkMode", isDark ? "1" : "0");
    });

    // Initial render
    renderCraftsmen();
    renderPortfolio();

    // Filters
    $(".filter-btn").on("click", function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
        activeCategory = $(this).data("category");
        renderCraftsmen();
    });

    // Search (craft)
    $("#craftSearch").on("input", function () {
        activeSearch = $(this).val();
        renderCraftsmen();
    });

    // Quick search in hero -> craft search
    $("#quickSearch").on("input", function () {
        const v = $(this).val();
        $("#craftSearch").val(v).trigger("input");
    });

    $("#goCraftsmen").on("click", function () {
        document.querySelector("#craftsmen").scrollIntoView({ behavior: "smooth" });
    });

    // Delegated details click
    $("#craftGrid").on("click", ".btn-details", function () {
        openCraftModal(Number($(this).data("id")));
    });

    // jQuery Slide for quick details
    $("#craftGrid").on("click", ".btn-slide", function () {
        const id = Number($(this).data("id"));
        const $box = $(`#quick-${id}`);

        if ($box.hasClass("d-none")) {
            $box.hide().removeClass("d-none").slideDown(220);
        } else {
            $box.slideUp(220, function () {
                $box.addClass("d-none").show();
            });
        }
    });

    // Portfolio modal
    $("#portfolioGrid").on("click", ".btn-work", function () {
        openWorkModal(Number($(this).data("id")));
    });

    // FAQ animation enhancement
    $("#faqAccordion").on("show.bs.collapse", function (e) {
        $(e.target).hide().slideDown(200);
    });

    // Contact submit
    $("#contactForm").on("submit", function (e) {
        e.preventDefault();

        const name = $("#name").val().trim();
        const phone = $("#phone").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();

        $("#name,#phone,#email,#message").removeClass("is-invalid");

        let ok = true;
        if (!name) { $("#name").addClass("is-invalid"); ok = false; }
        if (!validatePhone(phone)) { $("#phone").addClass("is-invalid"); ok = false; }
        if (!validateEmail(email)) { $("#email").addClass("is-invalid"); ok = false; }
        if (!message) { $("#message").addClass("is-invalid"); ok = false; }

        if (!ok) {
            showFormAlert("danger", "يرجى التأكد من تعبئة البيانات بشكل صحيح.");
            return;
        }

        showFormAlert("success", "تم استلام طلبك بنجاح. سنقوم بالتواصل معك قريبًا.");
        $("#formAlert").hide().fadeIn(220);
        this.reset();
    });

    // Scroll Top buttons
    const $fab = $("#fabTop");
    function toggleFab() {
        if (window.scrollY > 550) $fab.addClass("show");
        else $fab.removeClass("show");
    }
    toggleFab();
    window.addEventListener("scroll", toggleFab);

    $("#fabTop, #scrollTopBtn").on("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
