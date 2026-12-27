const rotatingWord = document.querySelector(".rotating-word");

const rotatingWordItems = [
  "Craft",
  "Innovation",
  "Creativity",
  "Design",
  "Better",
  "Change",
  "Future",
  "Next",
  "Life",
  "Betterment",
  "Progress",
  "Evolution",
  "Growth",
  "Development",
  "Improvement",
  "Advancement",
  "Transformation",
  "Revolution",
  "Breakthrough",
  "Discovery",
  "Exploration",
  "Inspiration",
  "Imagination",
  "Vision",
  "Intention",
  "PURPOSE",
  "Impact",
  "Influence",
  "Leadership",
  "Entrepreneurship",
  "Critical-Thinking",
  "Self-Development",
  "Self-Improvement",
  "Self-Growth",
  "Problem-Solving",
  "Change-Making",
  "Game-Changing",
  "Trailblazing",
  "Pioneering",
  "Visionary-Thinking",
  "Mindfulness",
  "Awareness",
  "Moments",
  "Graphic-Wizardry",
  "No-Imposters",
  "Next-Generation",
  "Next-Wave",
  "The-Next-Generation",
  "The-Next-Wave",
  "Knowledge",
  "Skill",
  "CraftX",
  "Nexus Institute",
  "Sheet Metal Guru",
  "MaskOff",
  "Intelligence",
  "Our Next Generation",
  "We, Us, Ours",
  "Love",
  "The-Wave",
  "The-Future",
  {
    prefix: "The-Future-of-",
    endings: [
      "Craft",
      "Design",
      "Creativity",
      "Innovation",
      "Technology",
      "Art",
      "Entrepreneurship",
      "Leadership",
      "Problem-Solving",
      "Change-Making",
      "Game-Changing",
      "Trailblazing",
      "Pioneering",
      "Visionary-Thinking",
      "Mindfulness",
      "Awareness",
      "Moments",
      "Graphic-Wizardry",
      "No-Imposters",
    ],
  },
  {
    prefix: "The-Future-of-the-",
    endings: ["Next-Generation", "Next-Wave"],
  },
  "The-Next-Generation",
  {
    prefix: "The-Next-Generation-of-",
    endings: [
      "Designers",
      "Creators",
      "Innovators",
      "Thinkers",
      "Makers",
      "Builders",
      "Dreamers",
      "Leaders",
      "Visionaries",
      "Artists",
      "Entrepreneurs",
      "Problem-Solvers",
      "Change-Makers",
      "Game-Changers",
      "Trailblazers",
      "Pioneers",
    ],
  },
];
const rotatingWords = rotatingWordItems.flatMap((item) =>
  typeof item === "string"
    ? [item]
    : item.endings.map((ending) => `${item.prefix}${ending}`)
);
const identityWords = ["You", "Us", "We", "I", "Ours"];
const rotationInterval = 1440;
let rotationCount = 4;
let rotatingWordIndex = 0;
let identityWordIndex = 0;

if (rotatingWord && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => {
    rotationCount += 1;
    if (rotationCount % 4 === 1) {
      identityWordIndex = (identityWordIndex + 1) % identityWords.length;
      rotatingWord.textContent = identityWords[identityWordIndex];
      return;
    }

    rotatingWord.textContent = rotatingWords[rotatingWordIndex];
    rotatingWordIndex = (rotatingWordIndex + 1) % rotatingWords.length;
  }, rotationInterval);
}