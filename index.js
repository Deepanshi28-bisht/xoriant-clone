const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("mobileMenu");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("overlay");
menuBtn.addEventListener("click", () => {
    drawer.classList.remove("translate-x-full");
    drawer.classList.add("translate-x-0");
    overlay.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
})
closeBtn.addEventListener("click", () => {
    drawer.classList.add("translate-x-full");
    drawer.classList.remove("translate-x-0");
    overlay.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
})

//accordian
const accordionButtons = document.querySelectorAll(".accordion-btn");
accordionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const content = document.getElementById(targetId);
        const icon = btn.querySelector(".accordion-icon");
        const isOpen = content.classList.contains("flex");
        accordionButtons.forEach((otherBtn) => {
            const otherTarget = otherBtn.dataset.target;
            const otherContent = document.getElementById(otherTarget);
            const otherIcon = otherBtn.querySelector(".accordion-icon");
            otherContent.classList.remove("flex");
            otherContent.classList.add("hidden");
            otherIcon.textContent = "+";
        })
        if (!isOpen) {
            content.classList.remove("hidden");
            content.classList.add("flex");
            icon.textContent = "-";
        }
    })
})
const industryData = [
    {
        heading: "Industries",
        description:
            "Turning ideas into solutions that keep delivering real-world value in a fast-changing world.",
        images: [
            "./images/industries-card1.png",
            "./images/industries-card2.png",
            "./images/industries-card3.png",
            "./images/industries-card4.png",
            "./images/industries-card5.png",
            "./images/industries-card6.png",
        ],
    },
];
const competenciesData = [
    {
        heading: "Competencies",
        description:
            "Discover how our left and right brain training, amplified by specialized skills sets create synergy.",
        images: [
            "./images/competencies-card1.png",
            "./images/industries-card2.png",
            "./images/industries-card3.png",
            "./images/industries-card4.png",
            "./images/industries-card5.png",
            "./images/industries-card6.png",
        ],
    },
];
const aboutData = [
    {
        heading: "About",
        description:
            "Discover the impact of our HI/AI‑powered competencies on what you New Horizon.",
        images: [
            "./images/industries-card2.png",
            "./images/industries-card3.png",
            "./images/industries-card4.png",
            "./images/industries-card5.png",
            "./images/industries-card6.png",
        ],
    },
];

const dropdownData = {
    industries: industryData,
    competencies: competenciesData,
    about: aboutData,
};
const dropDown = document.getElementById("dropDown");
const header = document.getElementById("header");
const dropdownItems = document.querySelectorAll("#dropDownList li");
const dropDownContent = document.getElementById("dropDown__content");
let activeMenu = null;
dropdownItems.forEach((item) => {
    item.addEventListener("click", (e) => {
        const currentMenu = e.currentTarget.dataset.target;
        const currentLi = e.target;
        console.log("currentLi", currentLi);
        dropdownItems.forEach((li) => {
            li.classList.remove("underline");
        });
        currentLi.classList.add("underline");
        if (currentMenu === "firstData") {
            dropDown.classList.add("-translate-y-full");
            overlay.classList.add("hidden");
            currentLi.classList.remove("underline");
            header.classList.remove("active");
            document.body.classList.remove("overflow-hidden");
            return;
        }
        if (
            !dropDown.classList.contains("-translate-y-full") &&
            activeMenu === currentMenu
        ) {
            dropDown.classList.add("-translate-y-full");
            overlay.classList.add("hidden");
            header.classList.remove("active");
            activeMenu = null;
            currentLi.classList.remove("underline");
            document.body.classList.remove("overflow-hidden");
            return;
        }
        const data = dropdownData[currentMenu];
        if (!data) return;

        dropDownContent.innerHTML = `
        <div class="flex gap-[42px] justify-center">
          <div class="flex flex-col items-start gap-4 max-w-[234px] w-full">
          <h4 class="text-2xl font-semibold leading-[21px] text-[#242424]">${data[0].heading}</h4>
          <p class="text-[#242424] text-[17px] font-normal leading-[150%]">${data[0].description}</p>
          </div>
          <div class="flex gap-4 justify-center">
           ${data[0].images
                .map(
                    (image) => `
                <div class="overflow-hidden rounded-xl max-w[156px] w-full">
                  <img
                    src="${image}"
                    alt="${data[0].heading}"
                    class="w-full h-full object-cover"
                  />
                  </div>
              `
                ).join("")}
            </div>
        </div>
        `
        dropDown.classList.remove("-translate-y-full");
        header.classList.add("active");
        activeMenu = currentMenu;
        overlay.classList.remove("hidden");
        document.body.classList.add("overflow-hidden");
    })
})