/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll("[data-target]"),
  tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = document.querySelector(tab.dataset.target);

    tabContents.forEach((tabContent) => {
      tabContent.classList.remove("qualification__active");
    });
    target.classList.add("qualification__active");

    tabs.forEach((tab) => {
      tab.classList.remove("qualification__active");
    });
    tab.classList.add("qualification__active");
  });
});

/*==================== SERVICES MODAL ====================*/

const modalViews = document.querySelectorAll(".services__modal"),
  modalBtns = document.querySelectorAll(".services__button"),
  modalCloses = document.querySelectorAll(".services__modal-close");

let modal = function (modalClick) {
  modalViews[modalClick].classList.add("active-modal");
  document.body.classList.add("disable-scroll");
};

modalBtns.forEach((modalBtn, i) => {
  modalBtn.addEventListener("click", () => {
    modal(i);
  });
});

modalCloses.forEach((modalClose) => {
  modalClose.addEventListener("click", () => {
    modalViews.forEach((modalView) => {
      modalView.classList.remove("active-modal");
      document.body.classList.remove("disable-scroll");
    });
  });
});

/*==================== PORTFOLIO SWIPER ====================*/

let swiper = new Swiper(".portfolio__container", {
  cssMode: true,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

/*==================== PROJECTS SWIPER ====================*/

let projectsSwiper = new Swiper(".projects__slider-container", {
  loop: true,
  grabCursor: true,
  spaceBetween: 30,
  slidesPerView: 1,
  centeredSlides: false,
  noSwiping: true,
  noSwipingSelector: "button, a, .project__btn, .project__actions, .project__overlay",
  preventClicks: false,
  preventClicksPropagation: false,
  touchStartPreventDefault: false,
  navigation: {
    nextEl: ".projects__slider-container .swiper-button-next",
    prevEl: ".projects__slider-container .swiper-button-prev",
  },
  pagination: {
    el: ".projects__slider-container .swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  effect: "slide",
  speed: 800,
  watchOverflow: true,
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  a11y: {
    prevSlideMessage: "Previous project",
    nextSlideMessage: "Next project",
  },
});

/*==================== CERTIFICATES SWIPER ====================*/

let certificatesSwiper = new Swiper(".certificates__slider-container", {
  loop: true,
  grabCursor: true,
  spaceBetween: 30,
  slidesPerView: 1,
  centeredSlides: false,
  noSwiping: true,
  noSwipingSelector: "button, a, .certificate__btn, .certificate__actions",
  preventClicks: false,
  preventClicksPropagation: false,
  touchStartPreventDefault: false,
  navigation: {
    nextEl: ".certificates__slider-container .swiper-button-next",
    prevEl: ".certificates__slider-container .swiper-button-prev",
  },
  pagination: {
    el: ".certificates__slider-container .swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  effect: "slide",
  speed: 700,
  watchOverflow: true,
});

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 50;
    sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(".nav__menu a[href*=" + sectionId + "]")
        .classList.add("active-link");
    } else {
      document
        .querySelector(".nav__menu a[href*=" + sectionId + "]")
        .classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

// Highlight home section on page load
window.addEventListener("load", () => {
  const homeLink = document.querySelector(".nav__menu a[href='#home']");
  if (homeLink) {
    homeLink.classList.add("active-link");
  }
});

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
  const nav = document.getElementById("header");
  // When the scroll is greater than 80 viewport height, add the scroll-header class to the header tag
  if (this.scrollY >= 80) nav.classList.add("scroll-header");
  else nav.classList.remove("scroll-header");
}
window.addEventListener("scroll", scrollHeader);

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
  const scrollUp = document.getElementById("scroll-up");
  // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
  if (this.scrollY >= 560) scrollUp.classList.add("show-scroll");
  else scrollUp.classList.remove("show-scroll");
}
window.addEventListener("scroll", scrollUp);

/*==================== DARK LIGHT THEME ====================*/

const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";
const iconTheme = "uil-sun";

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem("selected-theme");
const selectedIcon = localStorage.getItem("selected-icon");

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? "dark" : "light";
const getCurrentIcon = () =>
  themeButton.classList.contains(iconTheme) ? "uil-moon" : "uil-sun";

//validate if user previously chose a theme
if (selectedTheme) {
  // if theme selected by user previously then we add/remove classes again based on localStorage
  document.body.classList[selectedTheme === "dark" ? "add" : "remove"](
    darkTheme,
  );
  themeButton.classList[selectedIcon === "uil-moon" ? "add" : "remove"](
    iconTheme,
  );
}
//if initially there is no local storage ie. user has not made a choice and this is first time loading
//then we check if browser/OS is in dark mode and then add dark theme if required by default
else if (
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
) {
  console.log("found dark mode for browser/OS");
  // add dark theme by setting dark theme flags in localStorage
  localStorage.setItem("selected-theme", "dark");
  localStorage.setItem("selected-icon", "uil-moon");
  // add classes for dark theme in DOM
  document.body.classList.add(darkTheme);
  themeButton.classList.add(iconTheme);
}

const homeImg = document.getElementById("home-img");

const githubUsername = "cjaayy";
const githubYearButtons = Array.from(
  document.querySelectorAll(".skills__github-year-option"),
);
const githubMainYearButton = document.querySelector(".skills__github-year");
const githubTitle = document.querySelector(".skills__github-title");
const githubHeatmap = document.getElementById("skillsGitHubHeatmap");

const formatContributionCount = (count) => {
  if (!Number.isFinite(count)) return "0";
  return new Intl.NumberFormat("en-US").format(count);
};

const getContributionLevel = (count) => {
  if (!count || count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 8) return 3;
  return 4;
};

const renderGitHubHeatmapFromData = (weeks) => {
  if (!githubHeatmap) return;

  const cells = [];

  if (!Array.isArray(weeks) || weeks.length === 0) {
    githubHeatmap.replaceChildren();
    return;
  }

  for (const week of weeks) {
    const days = week.contributionDays || week.days || week;
    if (!Array.isArray(days)) continue;

    for (const day of days) {
      const cell = document.createElement("span");
      if (day.empty) {
        cell.className = "skills__github-cell is-empty";
        cell.setAttribute("aria-hidden", "true");
        cells.push(cell);
        continue;
      }

      const count = Number(day.count || 0);
      const level = getContributionLevel(count);
      cell.className = `skills__github-cell level-${level}`;
      cell.title = `${day.date}: ${count} contributions`;
      cells.push(cell);
    }
  }

  githubHeatmap.replaceChildren(...cells);
};

const getGitHubContributionsUrl = (username, year) => {
  const url = new URL(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}`,
  );
  url.searchParams.set("y", String(year));
  return url;
};

const normalizeGitHubData = (data, year) => {
  const total = Number(data?.total?.[year]);
  if (
    !Number.isFinite(total) ||
    total < 0 ||
    !Array.isArray(data?.contributions)
  ) {
    throw new Error("The contribution API returned an invalid response.");
  }

  const days = data.contributions
    .filter(
      (day) =>
        typeof day?.date === "string" && day.date.startsWith(`${year}-`),
    )
    .map((day) => {
      const count = Number(day.count);
      if (!Number.isFinite(count) || count < 0) {
        throw new Error(
          `The contribution API returned an invalid count for ${day.date}.`,
        );
      }
      return { date: day.date, count };
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const expectedDayCount =
    (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86400000;
  if (days.length !== expectedDayCount) {
    throw new Error(`The contribution API returned incomplete data for ${year}.`);
  }

  days.forEach((day, index) => {
    const expectedDate = new Date(Date.UTC(year, 0, index + 1))
      .toISOString()
      .slice(0, 10);
    if (day.date !== expectedDate) {
      throw new Error(
        `The contribution API returned an invalid date for ${year}.`,
      );
    }
  });

  const mondayFirstOffset =
    (new Date(Date.UTC(year, 0, 1)).getUTCDay() + 6) % 7;
  const calendarDays = [...Array(mondayFirstOffset).fill(null), ...days];
  while (calendarDays.length % 7 !== 0) calendarDays.push(null);

  const weeks = [];
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push({
      contributionDays: calendarDays
        .slice(i, i + 7)
        .map((day) => day || { empty: true }),
    });
  }

  return { total, weeks };
};

let githubRequestId = 0;
const updateGitHubCard = async (year) => {
  if (!githubTitle || !githubMainYearButton) return;

  githubMainYearButton.textContent = year;
  githubTitle.innerHTML = `Loading contributions in <span>${year}</span>`;
  githubHeatmap?.setAttribute("aria-busy", "true");
  githubHeatmap?.replaceChildren();

  githubYearButtons.forEach((button) => {
    const isActive = Number(button.textContent.trim()) === Number(year);
    button.classList.toggle("active", isActive);
  });

  const requestId = ++githubRequestId;

  try {
    const response = await fetch(
      getGitHubContributionsUrl(githubUsername, year),
      {
        headers: { Accept: "application/json" },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const normalized = normalizeGitHubData(data, year);
    if (requestId !== githubRequestId) return;

    githubTitle.innerHTML = `${formatContributionCount(normalized.total)} contributions in <span>${year}</span>`;
    renderGitHubHeatmapFromData(normalized.weeks);
    githubHeatmap?.removeAttribute("aria-busy");
  } catch (error) {
    if (requestId !== githubRequestId) return;
    console.error("Unable to load GitHub contributions:", error);
    githubTitle.innerHTML = `Unable to load contributions in <span>${year}</span>`;
    githubHeatmap?.removeAttribute("aria-busy");
  }
};

const githubYears = githubYearButtons.map(
  (_, index) => new Date().getFullYear() - index,
);
if (githubYearButtons.length) {
  githubYearButtons.forEach((button, index) => {
    const year = githubYears[index];
    button.textContent = year;
    button.addEventListener("click", () => {
      const selectedYear = Number(button.textContent.trim());
      updateGitHubCard(selectedYear);
    });
  });
}

if (githubMainYearButton && githubYears.length) {
  githubMainYearButton.textContent = githubYears[0];
  githubMainYearButton.addEventListener("click", () => {
    const year = Number(githubMainYearButton.textContent.trim());
    updateGitHubCard(year);
  });
}

if (githubYears.length) updateGitHubCard(githubYears[0]);
const aboutImg = document.getElementById("about-img");

function setHomeImage(theme) {
  if (!homeImg) return;
  if (theme === "dark") {
    homeImg.src = "assets/MyImages/CJay.png";
  } else {
    homeImg.src = "assets/MyImages/image1.jpg";
  }
}

function setAboutImage(theme) {
  if (!aboutImg) return;
  if (theme === "dark") {
    aboutImg.src = "assets/MyImages/night.png";
  } else {
    aboutImg.src = "assets/MyImages/day.png";
  }
}

// Check localStorage for theme preference
// Set home image on load
setHomeImage(getCurrentTheme());
setAboutImage(getCurrentTheme());

// Activate / deactivate the theme manually with the button
themeButton.addEventListener("click", () => {
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle(iconTheme);
  localStorage.setItem("selected-theme", getCurrentTheme());
  localStorage.setItem("selected-icon", getCurrentIcon());
  setHomeImage(getCurrentTheme());
  setAboutImage(getCurrentTheme());
});

/*==================== PREVENT SWIPER SLIDE ON BUTTON CLICK ====================*/
const projectInteractiveEls = document.querySelectorAll(
  ".project__btn, .project__actions, .project__overlay, .certificate__btn",
);

projectInteractiveEls.forEach((el) => {
  ["touchstart", "touchend", "mousedown", "pointerdown"].forEach((evt) => {
    el.addEventListener(
      evt,
      (e) => {
        e.stopPropagation();
      },
      { passive: true },
    );
  });
});

/*==================== MOBILE PROJECT TOGGLES ====================*/
const projectToggleBtns = document.querySelectorAll(".project__toggle-btn");

projectToggleBtns.forEach((btn) => {
  // Prevent touch events from triggering swiper
  btn.addEventListener(
    "touchstart",
    (e) => {
      e.stopPropagation();
    },
    { passive: true },
  );

  btn.addEventListener(
    "touchend",
    (e) => {
      e.stopPropagation();
    },
    { passive: true },
  );

  btn.addEventListener("mousedown", (e) => {
    e.stopPropagation();
  });

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const target = btn.dataset.target;
    const projectCard = btn.closest(".project__card");

    if (target === "description") {
      const description = projectCard.querySelector(".project__description");
      description.classList.toggle("show");
      btn.classList.toggle("active");
    } else if (target === "tech") {
      const tech = projectCard.querySelector(".project__tech");
      tech.classList.toggle("show");
      btn.classList.toggle("active");
    }
  });
});

// Auto close tech stack and description on scroll
window.addEventListener("scroll", () => {
  const descriptions = document.querySelectorAll(".project__description.show");
  const techStacks = document.querySelectorAll(".project__tech.show");
  const activeButtons = document.querySelectorAll(
    ".project__toggle-btn.active",
  );

  descriptions.forEach((desc) => desc.classList.remove("show"));
  techStacks.forEach((tech) => tech.classList.remove("show"));
  activeButtons.forEach((btn) => btn.classList.remove("active"));
});
