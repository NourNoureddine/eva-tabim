// 1. Select your elements
const tabimSection = document.getElementById("tabim");
const tabimImage = document.getElementById("tabim-sequence");
const totalFrames = 8;

// 2. The main function
function syncSequenceToScroll() {
  if (!tabimSection || !tabimImage) return;
  // --- THE TRACK BOUNDARIES ---
  const physicalStart = tabimSection.offsetTop;
  const scrollDelay = 150;

  // The NEW starting line (150px after the section starts)
  const animationStart = physicalStart + scrollDelay;

  // The physical end of the section
  const physicalEnd =
    physicalStart + tabimSection.offsetHeight - window.innerHeight;

  // The NEW ending line (150px before the section physically ends)
  const animationEnd = physicalEnd - scrollDelay;

  const currentY = window.scrollY;

  // --- STEP B: Handle Edge Cases ---
  if (currentY <= animationStart) {
    tabimImage.src = "imgs/secuencia-tabim-1.jpg";
    return;
  }

  if (currentY >= animationEnd) {
    tabimImage.src = "imgs/secuencia-tabim-8.jpg";
    return;
  }

  // --- STEP C: The Magic Math ---
  // Make sure to use animationStart and animationEnd here so the math matches your new boundaries!
  const progress =
    (currentY - animationStart) / (animationEnd - animationStart);
  const frame = 1 + progress * (totalFrames - 1);
  const roundedFrame = Math.round(frame);

  tabimImage.src = `imgs/secuencia-tabim-${roundedFrame}.jpg`;
}

// 3. Listen to the scroll
window.addEventListener("scroll", syncSequenceToScroll);
