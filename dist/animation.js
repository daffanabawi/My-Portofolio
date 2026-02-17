const addPinAboutMe = document.getElementById("add-pin-aboutMe");
const addPinProject = document.getElementById("add-pin-project");
const aboutMe = document.getElementById("about-me");
const project = document.getElementById("project");
const containerBgAboutMe = document.getElementById(
  "container-background-aboutMe"
);
const containerBgProject = document.getElementById(
  "container-background-project"
);
const barBgAboutMe = document.getElementById("bar-background-aboutMe");
const barBgProject = document.getElementById("bar-background-project");
const heightBar = containerBgAboutMe.offsetHeight;
const lengthBarAboutMe = containerBgAboutMe.offsetWidth;
const lengthBarProject = containerBgProject.offsetWidth;
let progressAboutMe = 0;
let progressProject = 0;
let directionAboutMe = 0;
let directionProject = 0;
let speed = 2;
const mouseEnter = ["translate-x-1/8", "scale-120"];
const tester = document.getElementById("tester");

const animateAboutMe = () => {
  requestAnimationFrame(animateAboutMe);
  const expandLengthAboutMe = lengthBarAboutMe + (lengthBarAboutMe * 25) / 100;
  progressAboutMe += directionAboutMe * speed;
  progressAboutMe = Math.max(0, Math.min(expandLengthAboutMe, progressAboutMe));
  barBgAboutMe.style.width = `${progressAboutMe}px`;
  barBgAboutMe.style.height = `${heightBar}px`;
  if (progressAboutMe === 0 || progressAboutMe === expandLengthAboutMe) {
    directionAboutMe = 0;
  }
};

const animateProject = () => {
  requestAnimationFrame(animateProject);
  const expandLengthBar = lengthBarProject + (lengthBarProject * 25) / 100;
  progressProject += directionProject * speed;
  progressProject = Math.max(0, Math.min(expandLengthBar, progressProject));
  barBgProject.style.width = `${progressProject}px`;
  barBgProject.style.height = `${heightBar}px`;

  if (progressProject === 0 || progressProject === expandLengthBar) {
    directionProject = 0;
  }
};

animateAboutMe();
animateProject();

// Fungsi untuk pergerakan maju (forward)
const forward = (pin, effect, type) => {
  if (type === "aboutMe") {
    directionAboutMe = 1;
  } else {
    directionProject = 1;
  }

  if (pin === addPinAboutMe && effect === aboutMe) {
    addPinAboutMe.classList.add("opacity-100");
    addPinAboutMe.classList.remove("opacity-0");
    mouseEnter.forEach((item) => aboutMe.classList.add(item));
  } else {
    addPinProject.classList.add("opacity-100");
    addPinProject.classList.remove("opacity-0");
    mouseEnter.forEach((item) => project.classList.add(item));
  }
};

const backward = (pin, effect, type) => {
  if (type === "aboutMe") {
    directionAboutMe = -1;
  } else {
    directionProject = -1;
  }

  if (pin === addPinAboutMe && effect === aboutMe) {
    addPinAboutMe.classList.add("opacity-0");
    addPinAboutMe.classList.remove("opacity-100");
    mouseEnter.forEach((item) => aboutMe.classList.remove(item));
  } else {
    addPinProject.classList.add("opacity-0");
    addPinProject.classList.remove("opacity-100");
    mouseEnter.forEach((item) => project.classList.remove(item));
  }
};

// Event listener untuk hover pada AboutMe
aboutMe.addEventListener("mouseenter", () => {
  forward(addPinAboutMe, aboutMe, "aboutMe");
});

aboutMe.addEventListener("mouseleave", () => {
  backward(addPinAboutMe, aboutMe, "aboutMe");
});

project.addEventListener("mouseenter", () => {
  forward(addPinProject, project, "project");
});

project.addEventListener("mouseleave", () => {
  backward(addPinProject, project, "project");
});

const ANIMATION_SHORT = 200;
const ANIMATION_LONG = 500;
const btnContact = document.getElementById("click-here");
const sectionUp = document.getElementById("up");
const sectionContact = document.getElementById("contact");
const btnConfirm = document.getElementById("oke");
const btnBackArrow = document.getElementById("imgArrowBack");
const pointLeft = document.getElementById("pointLeft");
const pointMid = document.getElementById("pointMid");
const pointRight = document.getElementById("pointRight");
const menuList = document.getElementById("listMenu");
const sectionTop = document.getElementById("top");
const noHoverImg = document.getElementById("noHoverImg");
const hoverImg = document.getElementById("hoverImg");
const sectionIntroBottom = document.getElementById("introBottom");
const sectionIntroduce = document.getElementById("introduce");
const sectionDescription = document.getElementById("description");
const sectionBottom = document.getElementById("bottom");
const divBtnCancel = document.getElementById("divButtonCancel");
const btnCancel = document.getElementById("buttonCancel");
const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const menu = document.getElementById("menu");
const textHome = document.getElementById("textHome");
const textAboutMe = document.getElementById("textAboutMe");
const pageAboutMe = document.getElementById("pageAboutMe");
const pageProject = document.getElementById("pageProject");
const containerCardMproj = document.getElementById("containerCardMproj");

const show = (el) => el.classList.replace("hidden", "flex");
const hide = (el) => el.classList.replace("flex", "hidden");
const toggleClass = (el, oldClass, newClass) => {
  el.classList.remove(oldClass);
  el.classList.add(newClass);
};

const bgChangerHover = (el) =>
  el.classList.replace("bg-[#004030]", "bg-[#FC6B3F]");
const bgChanger = (el) => el.classList.replace("bg-[#FC6B3F]", "bg-[#004030]");
const colorBtnCancel = (el) =>
  el.classList.replace("bg-[#FC6B3F]", "bg-[#0046FF]");
const colorBtnCancelHover = (el) =>
  el.classList.replace("bg-[#0046FF]", "bg-[#FC6B3F]");
sectionTop.addEventListener("mouseenter", () => {
  noHoverImg.classList.replace("block", "hidden");
  hoverImg.classList.replace("hidden", "block");
  bgChangerHover(pointLeft);
  bgChangerHover(pointMid);
  bgChangerHover(pointRight);
  bgChangerHover(btnCancel);
  colorBtnCancel(line1);
  colorBtnCancel(line2);
});

sectionTop.addEventListener("mouseleave", () => {
  noHoverImg.classList.replace("hidden", "block");
  hoverImg.classList.replace("block", "hidden");
  bgChanger(pointLeft);
  bgChanger(pointMid);
  bgChanger(pointRight);
  bgChanger(btnCancel);
  colorBtnCancelHover(line1);
  colorBtnCancelHover(line2);
});

const setAnimationPageProject = () => {
  hide(menuList);
  divBtnCancel.classList.remove("hidden");
  hide(sectionIntroduce);
  sectionDescription.classList.add("hidden");
  hide(sectionBottom);

  setTimeout(() => {
    show(containerCardMproj);
  }, ANIMATION_SHORT);
};
const setAnimationAboutMe = () => {
  hide(menuList);
  divBtnCancel.classList.remove("hidden");
  hide(sectionIntroduce);
  sectionDescription.classList.add("hidden");
  hide(sectionBottom);
  setTimeout(() => show(pageAboutMe), ANIMATION_SHORT);
  // hide(sectionIntroBottom)
};

const setAnimationHome = () => {
  menu.classList.remove("animate-upMenu");
  menu.classList.add("animate-downMenu");
  setTimeout(() => hide(menu), ANIMATION_SHORT);
};

const setAnimationsForCancel = () => {
  toggleClass(line1, "animate-rotate1", "animate-rotate1Back");
  toggleClass(line2, "animate-rotate2", "animate-rotate2Back");
  toggleClass(btnCancel, "animate-scale", "animate-scaleBack");
  pointLeft.classList.add("animate-midToLeftMenu");
  pointRight.classList.add("animate-midToRightMenu");
};

const updateUIAfterCancel = () => {
  setTimeout(() => {
    pointLeft.classList.remove("animate-leftToMidMenu");
    pointRight.classList.remove("animate-rightToMidMenu");
    divBtnCancel.classList.add("hidden");
    show(menuList);
    show(sectionIntroduce);
    sectionDescription.classList.remove("hidden");
    show(sectionBottom);
  }, ANIMATION_SHORT);
};

const setAnimationsForMenu = () => {
  pointLeft.classList.remove("animate-midToLeftMenu");
  pointRight.classList.remove("animate-midToRightMenu");
  pointLeft.classList.add("animate-leftToMidMenu");
  pointRight.classList.add("animate-rightToMidMenu");
};

const updateUIAfterMenu = () => {
  setTimeout(() => {
    hide(menuList);
    divBtnCancel.classList.remove("hidden");
    hide(sectionIntroduce);
    sectionDescription.classList.add("hidden");
    hide(sectionBottom);

    toggleClass(btnCancel, "animate-scaleBack", "animate-scale");
    toggleClass(line1, "animate-rotate1Back", "animate-rotate1");
    toggleClass(line2, "animate-rotate2Back", "animate-rotate2");

    menu.classList.remove("animate-downMenu");
    menu.classList.add("animate-upMenu");
  }, ANIMATION_SHORT);
};

const updateUiAfterContactInfo = () => {
  setTimeout(() => {
    sectionContact.classList.add("animate-opacityAppear");
  }, ANIMATION_SHORT);

  setTimeout(() => {
    sectionContact.classList.remove("hidden");
    sectionContact.classList.add("flex");
  }, ANIMATION_LONG);
};

const setAnimationBackFromContact = () => {
  toggleClass(sectionContact, "animate-opacityAppear", "animate-opacity");
  btnBackArrow.classList.add("animate-opacity");
  toggleClass(btnContact, "animate-opacity", "animate-opacityAppear");
};

const updateUiAfterBackFromContact = () => {
  setTimeout(() => {
    sectionContact.classList.add("hidden");
    btnContact.classList.remove("hidden");
    btnBackArrow.classList.add("hidden");
  }, ANIMATION_SHORT);

  setTimeout(() => {
    sectionUp.classList.add("hidden");
  }, ANIMATION_LONG);
};

const cardMprojOrder = [
  {
    id: "miniProject0",
    idCover: "coverMiniProject0",
    title: "Polindrome Checker",
    order: "Mini Project I",
    github: "https://github.com/daffanabawi/polindromeChecker.git",
    liveTest: "https://daffanabawi.github.io/polindromeChecker/",
  },
  {
    id: "miniProject1",
    idCover: "coverMiniProject1",
    title: "Roman Converter",
    order: "Mini Project II",
    github: "https://github.com/daffanabawi/RomanConverter.git",
    liveTest: "https://daffanabawi.github.io/RomanConverter/",
  },
  {
    id: "miniProject2",
    idCover: "coverMiniProject2",
    title: "Telephone Number Validator",
    order: "Mini Project III",
    github: "https://github.com/daffanabawi/Telephone-Number-Validator.git",
    liveTest: "https://daffanabawi.github.io/Telephone-Number-Validator/",
  },
  {
    id: "miniProject3",
    idCover: "coverMiniProject3",
    title: "Cash Registers",
    order: "Mini Project IV",
    github: "https://github.com/daffanabawi/Cash-Register.git",
    liveTest: "https://daffanabawi.github.io/Cash-Register/",
  },
  {
    id: "miniProject4",
    idCover: "coverMiniProject4",
    title: " RPG Creature Search App",
    order: "Mini Project V",
    github: "https://github.com/daffanabawi/RomanConverter.git",
    liveTest: "https://daffanabawi.github.io/Character-Search/",
  },
];
const mainCardMproj = () => {
  const container = document.getElementById("containerCardMproj");

  for (let i = 0; i < cardMprojOrder.length; i++) {
    const inp = `
    <div id="stack${i}" class="relative flex justify-center">
      <div id="${cardMprojOrder[i].id}" 
           class="relative w-[300px] h-[200px] border pt-[10%] bg-[#FC6B3F] shadow-lg rounded-xl">
        <div id="orderId${i}" class="absolute rounded-tl-xl rounded-br-xl top-0 mb-5 p-1 w-[50%] bg-[#004030] z-10">
          <p class="font-Futura font-bold text-xl text-[#FFFFDD]">${cardMprojOrder[i].order}</p>
        </div>
        <div class="flex justify-center mx-auto items-center h-full">
          <span class="font-Futura text-2xl text-center text-[#004030]">
            ${cardMprojOrder[i].title}
          </span>
        </div>
      </div>
    </div>
    `;
    const replace = `<div id="${cardMprojOrder[i].idCover}" 
              class="relative w-[300px] h-[200px] pt-[10%] bg-[#2d2b32] shadow-lg rounded-xl hidden z-20 items-center">
            <div class="mx-5">
              <span class="text-[#FFFFDD] text-xl text-start font-Futura">${cardMprojOrder[i].title}</span>
              <div class="flex flex-row gap-1 mt-2">
                <span class="text-[#004030] bg-[#FFFFDD] p-1 font-Futura rounded-xl"><a href="${cardMprojOrder[i].liveTest}" target="_blank">live test</a></span>
                <span class="text-[#004030] bg-[#FFFFDD] p-1 font-Futura rounded-xl">
                  <a href="${cardMprojOrder[i].github}" target="_blank">github</a>
                </span>
              </div>
            </div>
          </div>`;

    container.insertAdjacentHTML("beforeend", inp);
    const el = document.getElementById(`stack${i}`);
    const orderId = document.getElementById(`orderId${i}`);
    el.insertAdjacentHTML("beforeend", replace);

    el.style.zIndex = `${10 + i}`;

    const card = document.getElementById(cardMprojOrder[i].id);
    const cover = document.getElementById(cardMprojOrder[i].idCover);
    let loweredIndex = null;

    const mediaQuery = window.matchMedia("(max-width: 640px)");
    const handleMedia = (e) => {
      if (e.matches) {
        el.style.marginTop = i > 0 ? "-165px" : el.style.marginTop;
        orderId.classList.remove("rounded-tl-xl");
      } else {
        el.style.marginTop = "10px";
      }
    };

    mediaQuery.addEventListener("change", handleMedia);
    handleMedia(mediaQuery);
    card.addEventListener("click", () => {
      if (mediaQuery.matches) {
        // MOBILE behavior
        const nextIndex = i + 1;
        if (nextIndex < cardMprojOrder.length) {
          const downCard = document.getElementById(`stack${nextIndex}`);
          show(cover);
          card.classList.add("hidden");
          downCard.style.marginTop = "10px";
          loweredIndex = nextIndex;
        } else {
          card.classList.add("hidden");
          show(cover);
        }
      } else {
        // DESKTOP behavior
        show(cover);
        card.classList.add("hidden");
      }
    });

    cover.addEventListener("click", () => {
      if (loweredIndex !== null) {
        const upCard = document.getElementById(`stack${loweredIndex}`);
        upCard.style.marginTop = "-165px";
        loweredIndex = null;
      }
      hide(cover);
      show(card);
    });
  }
};
mainCardMproj();

pageProject.addEventListener("click", () => {
  setAnimationPageProject();
  setAnimationHome();
});
project.addEventListener("click",()=>{
  setAnimationHome();
  setAnimationsForMenu();
  updateUIAfterMenu();
  setTimeout(() => show(containerCardMproj), ANIMATION_SHORT);
})
textAboutMe.addEventListener("click", () => {
  setAnimationAboutMe();
  setAnimationHome();
});
aboutMe.addEventListener("click", () => {
  setAnimationHome();
  setAnimationsForMenu();
  updateUIAfterMenu();
  setTimeout(() => show(pageAboutMe), ANIMATION_SHORT);
});
textHome.addEventListener("click", () => {
  setAnimationHome();
  setAnimationsForCancel();
  updateUIAfterCancel();
});
btnCancel.addEventListener("click", () => {
  if (pageAboutMe.classList.contains("flex")) {
    hide(pageAboutMe);
    show(menu);
    menu.classList.remove("animate-downMenu");
    menu.classList.add("animate-upMenu");
  } else if (!containerCardMproj.classList.contains("hidden")) {
    hide(containerCardMproj);
    show(menu);
    menu.classList.remove("animate-downMenu");
    menu.classList.add("animate-upMenu");
  } else if (!sectionContact.classList.contains("hidden")) {
    hide(sectionContact);
    show(menu);
    menu.classList.remove("animate-downMenu");
    menu.classList.add("animate-upMenu");
  } else {
    setAnimationHome();
    setAnimationsForCancel();
    updateUIAfterCancel();
  }
});
menuList.addEventListener("click", () => {
  setAnimationsForMenu();
  updateUIAfterMenu();
  setTimeout(() => show(menu), ANIMATION_SHORT);
});
btnContact.addEventListener("click", () => {
  updateUiAfterContactInfo();
  setAnimationHome();
});
tester.addEventListener("mouseleave", () => {
  directionRotation = -1; // pastikan variabel ini didefinisikan
});
