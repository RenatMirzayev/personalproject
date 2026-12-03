
/* =========================================
   TRANSPLANTLAB - ORGAN MODEL INFORMATION
========================================= */

const organs = {
  heart: {
    name: "Heart",
    category: "CIRCULATORY SYSTEM",
    model: "https://cdn.mint.gg/owned-artifacts/8d176044750daa7a9674dc01a416e8e50bc4294d2c99ee1c87c2587ec9d1dae9",

    description:
      "The heart is a muscular organ in the chest. It works continuously to circulate blood throughout the body.",

    function:
      "The heart pumps blood through two main circulation pathways. It sends oxygen-poor blood to the lungs to receive oxygen, then pumps oxygen-rich blood to the rest of the body. Its four chambers and valves help keep blood moving in the correct direction.",

    reason:
      "When severe heart disease causes advanced heart failure and other treatments are not enough, a heart transplant may be considered for selected patients."
  },

  lungs: {
    name: "Lungs",
    category: "RESPIRATORY SYSTEM",
    model: "https://cdn.mint.gg/owned-artifacts/45c20a575435405cf5592b4bc5ae2dcd8c17fe805dde4573109c03888db29c88",

    description:
      "The lungs are a pair of organs in the chest. They work with the airways to bring oxygen into the body and remove carbon dioxide.",

    function:
      "When we breathe in, air travels through the airways into tiny air sacs called alveoli. Oxygen passes from these air sacs into the blood, while carbon dioxide moves from the blood into the air sacs to be breathed out.",

    reason:
      "A lung transplant may be considered for some people with severe, advanced lung disease when other treatments are no longer sufficient."
  },

  liver: {
    name: "Liver",
    category: "DIGESTIVE AND METABOLIC SYSTEM",
    model: "https://cdn.mint.gg/owned-artifacts/5e6e1fc385326389625cc35b824fcec65e220f5c520adf170bb9075a7101a993",

    description:
      "The liver is a large organ in the upper right part of the abdomen. It carries out hundreds of important processes that support the body.",

    function:
      "The liver processes nutrients absorbed from food, produces bile to help digest fats, stores energy, processes medicines and helps remove waste products from the blood. It also produces important proteins, including proteins involved in blood clotting.",

    reason:
      "A liver transplant may be considered when severe liver disease causes the liver to lose its ability to perform essential functions."
  },

  kidneys: {
    name: "Kidneys",
    category: "URINARY SYSTEM",
    model: "./models/kidneys.glb",

    description:
      "The kidneys are two bean-shaped organs located near the back of the abdomen, on either side of the spine.",

    function:
      "The kidneys filter the blood to remove waste products and extra water, which become urine. They also help regulate blood pressure, balance electrolytes and maintain the body's fluid and chemical balance.",

    reason:
      "A kidney transplant may be an option for some people with kidney failure. A transplanted kidney can take over many of the functions of the failed kidneys."
  }
};


/* =========================================
   ORGAN EXPLORER
========================================= */

const organModel = document.getElementById("organModel");
const organName = document.getElementById("organName");
const organCategory = document.getElementById("organCategory");
const organDescription = document.getElementById("organDescription");
const organFunction = document.getElementById("organFunction");
const organReason = document.getElementById("organReason");

let selectedOrgan = "heart";

function selectOrgan(key) {
  const organ = organs[key];

  if (!organ) return;

  selectedOrgan = key;

  organModel.src = organ.model;
  organModel.alt = `3D model of the ${organ.name}`;

  organName.textContent = organ.name;
  organCategory.textContent = organ.category;
  organDescription.textContent = organ.description;
  organFunction.textContent = organ.function;
  organReason.textContent = organ.reason;

  document.querySelectorAll(".organ-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.organ === key
    );
  });
}

document.querySelectorAll(".organ-button").forEach(button => {
  button.addEventListener("click", () => {
    selectOrgan(button.dataset.organ);
  });
});


/* =========================================
   DISEASE AND FUNCTION LIBRARY
========================================= */

const diseaseData = {
  heart: {
    title: "The Heart",
    category: "CIRCULATORY SYSTEM",

    intro:
      "The heart is a muscular organ that circulates blood, supplying the body with oxygen and nutrients.",

    function:
      "The heart pumps blood through the pulmonary and systemic circulation. The right side sends blood to the lungs, while the left side sends oxygen-rich blood to the rest of the body.",

    transplant:
      "A heart transplant may be considered for selected patients with advanced heart failure when other treatments cannot provide enough improvement.",

    disorders: [
      {
        name: "Coronary heart disease",

        description:
          "This condition develops when fatty deposits called plaque build up in the coronary arteries. The narrowed arteries can reduce the oxygen-rich blood reaching the heart muscle.",

        symptoms:
          "Possible signs: chest discomfort, shortness of breath and tiredness. Some people have no obvious symptoms.",

        link:
          "https://www.nhlbi.nih.gov/health/coronary-heart-disease"
      },

      {
        name: "Heart failure",

        description:
          "Heart failure occurs when the heart cannot pump enough blood to meet the body's needs. It can affect other organs and cause fluid to build up.",

        symptoms:
          "Possible signs: breathlessness, fatigue, weakness and swelling in the legs or ankles.",

        link:
          "https://www.nhlbi.nih.gov/health/heart-failure"
      }
    ]
  },


  lungs: {
    title: "The Lungs",
    category: "RESPIRATORY SYSTEM",

    intro:
      "The lungs allow the body to exchange oxygen and carbon dioxide during breathing.",

    function:
      "Air travels through the airways into tiny air sacs called alveoli. Oxygen moves from the alveoli into nearby blood vessels, while carbon dioxide moves from the blood into the alveoli to be breathed out.",

    transplant:
      "A lung transplant may be considered for some people with severe, advanced lung disease when other treatments are no longer sufficient.",

    disorders: [
      {
        name: "COPD",

        description:
          "Chronic obstructive pulmonary disease is a group of long-term lung conditions that restrict airflow. It includes emphysema and chronic bronchitis.",

        symptoms:
          "Possible signs: persistent coughing, mucus production, wheezing and shortness of breath.",

        link:
          "https://www.nhlbi.nih.gov/health/copd"
      },

      {
        name: "Pulmonary fibrosis",

        description:
          "This condition causes scarring in the tissue surrounding the air sacs. The tissue becomes thicker and stiffer, making oxygen transfer more difficult.",

        symptoms:
          "Possible signs: worsening breathlessness, a dry cough and tiredness.",

        link:
          "https://www.nhlbi.nih.gov/health/idiopathic-pulmonary-fibrosis"
      }
    ]
  },


  liver: {
    title: "The Liver",
    category: "DIGESTIVE AND METABOLIC SYSTEM",

    intro:
      "The liver is a large organ in the upper right part of the abdomen. It carries out many important processes that support the body.",

    function:
      "The liver processes nutrients, produces bile to help digest fats, stores energy, processes medicines and helps remove waste products from the blood. It also produces proteins involved in blood clotting.",

    transplant:
      "A liver transplant may be considered when severe liver disease causes the liver to lose its ability to perform essential functions.",

    disorders: [
      {
        name: "Cirrhosis",

        description:
          "Cirrhosis is long-term scarring of the liver. Healthy liver tissue is replaced by scar tissue, making it harder for the organ to work normally.",

        symptoms:
          "Possible signs: tiredness, itchy skin, poor appetite and swelling. Early cirrhosis may cause no obvious symptoms.",

        link:
          "https://www.niddk.nih.gov/health-information/liver-disease/cirrhosis"
      },

      {
        name: "Hepatitis",

        description:
          "Hepatitis means inflammation of the liver. It can be caused by viruses, certain medicines and other conditions. Some types can become long-term infections.",

        symptoms:
          "Possible signs: tiredness, nausea, abdominal discomfort and yellowing of the skin or eyes.",

        link:
          "https://www.niddk.nih.gov/health-information/liver-disease/viral-hepatitis"
      }
    ]
  },


  kidneys: {
    title: "The Kidneys",
    category: "URINARY SYSTEM",

    intro:
      "The kidneys are two bean-shaped organs located near the back of the abdomen, on either side of the spine.",

    function:
      "The kidneys filter the blood to remove waste products and extra water, which become urine. They also help regulate blood pressure, balance electrolytes and maintain the body's fluid and chemical balance.",

    transplant:
      "A kidney transplant may be an option for some people with kidney failure. A transplanted kidney can take over many of the functions of the failed kidneys.",

    disorders: [
      {
        name: "Chronic kidney disease",

        description:
          "Chronic kidney disease occurs when the kidneys become damaged and gradually lose their ability to filter blood properly. Waste products and extra fluid can build up in the body.",

        symptoms:
          "Early stages may have no obvious symptoms. Advanced disease can cause tiredness, swelling, changes in urination and difficulty concentrating.",

        link:
          "https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd"
      },

      {
        name: "Kidney stones",

        description:
          "Kidney stones are hard deposits that form when minerals and salts in urine collect into solid crystals.",

        symptoms:
          "Possible signs: pain in the back or side, nausea and discomfort when urinating. Small stones may cause no symptoms.",

        link:
          "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones"
      }
    ]
  }
};


const diseaseTitle = document.getElementById("diseaseTitle");
const diseaseCategory = document.getElementById("diseaseCategory");
const diseaseIntro = document.getElementById("diseaseIntro");
const diseaseFunction = document.getElementById("diseaseFunction");
const diseaseModel = document.getElementById("diseaseModel");
const disorderCards = document.getElementById("disorderCards");
const transplantConnection = document.getElementById("transplantConnection");


function showDiseaseOrgan(key) {
  const organ = diseaseData[key];

  if (!organ) return;

  diseaseTitle.textContent = organ.title;
  diseaseCategory.textContent = organ.category;
  diseaseIntro.textContent = organ.intro;
  diseaseFunction.textContent = organ.function;
  transplantConnection.textContent = organ.transplant;

  diseaseModel.src = organs[key].model;
  diseaseModel.alt = `3D anatomical model of ${organ.title}`;

  disorderCards.innerHTML = "";

  organ.disorders.forEach(disorder => {
    const card = document.createElement("article");
    card.className = "disorder-card";

    const title = document.createElement("h5");
    title.textContent = disorder.name;

    const description = document.createElement("p");
    description.textContent = disorder.description;

    const symptoms = document.createElement("p");
    symptoms.className = "symptom-line";
    symptoms.textContent = disorder.symptoms;

    const link = document.createElement("a");
    link.href = disorder.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Read medical information ↗";

    card.append(title, description, symptoms, link);
    disorderCards.appendChild(card);
  });

  document.querySelectorAll(".disease-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.disease === key
    );
  });
}


document.querySelectorAll(".disease-button").forEach(button => {
  button.addEventListener("click", () => {
    showDiseaseOrgan(button.dataset.disease);
  });
});


/* =========================================
   VIRTUAL TRANSPLANT LAB
========================================= */

const labOrgan = document.getElementById("labOrgan");
const donorModel = document.getElementById("donorModel");
const labMessage = document.getElementById("labMessage");
const organStatus = document.getElementById("organStatus");

const bodyStatus = {
  heart: "Present",
  lungs: "Present",
  liver: "Present",
  kidneys: "Present"
};


function selectedLabOrgan() {
  return labOrgan.value;
}


function updateDonorPreview() {
  const key = selectedLabOrgan();

  donorModel.src = organs[key].model;
  donorModel.alt = `Donor ${organs[key].name} model`;
}


function showLabMessage(message) {
  labMessage.textContent = message;
}


function renderOrganStatus() {
  organStatus.innerHTML = "";

  Object.entries(bodyStatus).forEach(([key, status]) => {
    const item = document.createElement("div");
    item.className = "status-item";

    const name = document.createElement("strong");
    name.textContent = organs[key].name;

    const state = document.createElement("span");
    state.textContent = status;

    if (status === "Removed") {
      state.classList.add("removed");
    }

    item.append(name, state);
    organStatus.appendChild(item);
  });
}


labOrgan.addEventListener("change", updateDonorPreview);


// REMOVE
document.getElementById("removeBtn").addEventListener("click", () => {
  const key = selectedLabOrgan();
  const organ = organs[key];

  if (bodyStatus[key] === "Removed") {
    showLabMessage(
      `${organ.name} is already marked as removed in this simulation.`
    );
    return;
  }

  bodyStatus[key] = "Removed";
  renderOrganStatus();

  showLabMessage(
    `The ${organ.name.toLowerCase()} has been marked as removed in the virtual body. ` +
    `The donor preview is ready. This is a conceptual educational simulation.`
  );
});


// REPLACE
document.getElementById("replaceBtn").addEventListener("click", () => {
  const key = selectedLabOrgan();
  const organ = organs[key];

  bodyStatus[key] = "Replaced";
  renderOrganStatus();

  showLabMessage(
    `A simulated donor ${organ.name.toLowerCase()} has been assigned to the virtual patient. ` +
    `Real transplantation requires compatibility testing and specialist medical assessment.`
  );
});


// ADD
document.getElementById("addBtn").addEventListener("click", () => {
  const key = selectedLabOrgan();
  const organ = organs[key];

  if (bodyStatus[key] === "Present" || bodyStatus[key] === "Replaced") {
    showLabMessage(
      `The ${organ.name.toLowerCase()} is already present in the virtual body.`
    );
    return;
  }

  bodyStatus[key] = "Replaced";
  renderOrganStatus();

  showLabMessage(
    `A simulated donor ${organ.name.toLowerCase()} has been added to the virtual body status.`
  );
});


/* =========================================
   MODEL LOADING AND ERROR MESSAGES
========================================= */

function addModelErrorHandler(modelElement, label) {
  modelElement.addEventListener("error", () => {
    console.error(`Could not load model: ${label}`);

    if (label === "kidney") {
      showLabMessage(
        "The kidney model could not load. Check that models/kidneys.glb exists and is a valid GLB file."
      );
    }
  });
}

addModelErrorHandler(organModel, "organ");
addModelErrorHandler(diseaseModel, "disease");
addModelErrorHandler(donorModel, "donor");
addModelErrorHandler(https://github.com/RenatMirzayev/personalproject/new/main
  document.getElementById("bodyModel"),
  "torso"
);
addModelErrorHandler(
  document.getElementById("labBodyModel"),
  "lab torso"
);


// Log successful model loading
document.querySelectorAll("model-viewer").forEach(viewer => {
  viewer.addEventListener("load", () => {
    console.log("3D model loaded:", viewer.id);
  });
});


/* =========================================
   INITIAL PAGE SETUP
========================================= */

selectOrgan("heart");
showDiseaseOrgan("heart");
updateDonorPreview();
renderOrganStatus();

console.log("TransplantLab initialized successfully.");
