
import { supabase } from "./supabase-config.js";

// --------------------------------------------------
// 1. FORM ELEMENTS
// --------------------------------------------------

const form = document.getElementById("submissionForm");
const msg = document.getElementById("message");
const btn = document.getElementById("submitButton");
const co = document.getElementById("coauthors");

const categorySelect = document.getElementById("category");

let subcategorySelect = document.getElementById("subcategory");

let user = null;
let n = 0;

// --------------------------------------------------
// 2. APPROVED CATEGORIES AND TOPICS
// --------------------------------------------------

const CATEGORY_TOPICS = {

    "BioMEMS, Microfluidics and Lab-on-a-Chip": [
        "1.1 Microfluidic device design and engineering",
        "1.2 Micro- and nanofluidic transport systems",
        "1.3 Integrated lab-on-a-chip platforms",
        "1.4 Cell sorting, separation and manipulation",
        "1.5 Microreactors for biological and chemical applications",
        "1.6 Organ-on-chip device engineering"
    ],

    "Biosensors, Diagnostics and Biomedical Imaging": [
        "2.1 Biosensors for biomarker and molecular detection",
        "2.2 Electrochemical and electrical biosensors",
        "2.3 Optical biosensors and biomedical imaging",
        "2.4 Flexible, wearable and implantable biosensors",
        "2.5 Molecular diagnostics and liquid biopsy",
        "2.6 Point-of-care diagnostic sensing",
        "2.7 Integrated biosensor readout and signal processing"
    ],

    "Cellular Engineering, Tissue Models and Disease Modelling": [
        "3.1 Single-cell analysis and characterization",
        "3.2 Cell culture systems and functional assays",
        "3.3 Organoids and three-dimensional tissue models",
        "3.4 Vascularization and perfusion in tissue models",
        "3.5 Cell migration, interaction and signalling",
        "3.6 Disease modelling, including cancer and neurological disorders",
        "3.7 Immunology and host-response models"
    ],

    "Biomaterials, Nanomedicine and Therapeutic Technologies": [
        "4.1 Drug delivery and controlled-release systems",
        "4.2 Microneedles and minimally invasive therapeutic devices",
        "4.3 Bioprinting and biofabrication",
        "4.4 Micro- and nanotechnology-enabled therapeutic interventions"
    ],

    "Biomedical Translation and Clinical Technologies": [
        "5.1 Translational development of biomedical devices",
        "5.2 Preclinical testing and performance evaluation",
        "5.3 Biocompatibility, biosafety and risk assessment",
        "5.4 Clinical validation and diagnostic performance",
        "5.5 Regulatory science and standards for biomedical technologies",
        "5.6 Manufacturing scale-up and technology commercialization",
        "5.7 Clinical implementation and healthcare integration"
    ],

    "Microsystems & Nano systems Materials, Fabrication and Packaging": [
        "6.1 New Fabrication Processes for Making Microsystems/Nano systems",
        "6.2 Packaging & Assembly",
        "6.3 Advancement in Conventional Materials for Microsystems & Nano systems",
        "6.4 Digital Micromanufacturing (Laser Micromachining, Additive Manufacturing)",
        "6.5 New & Emerging Materials for Microsystems/Nano systems (e.g., Piezoelectric, Ferroelectric, Wide-Bandgap, 2D Materials, Soft Materials, Heterostructures, Composites, Metamaterials)",
        "6.6 Manufacturing scale-up and technology commercialization",
        "6.7 Generic Microsystems & Nano systems Manufacturing Techniques"
    ],

    "Micro- & Nanofluidics": [
        "7.1 Integrated/Embedded Microfluidics and Nanofluidic Systems & Platforms",
        "7.2 Manufacturing for Micro- and Nanofluidics",
        "7.3 Materials for Micro & Microfluidics",
        "7.4 Modeling of Micro & Nanofluidics",
        "7.5 Generic Microfluidics & Nanofluidics",
        "7.6 Biological and Medical Microfluidics and Nanofluidics"
    ],

    "Bio & Medical Microsystems": [
        "8.1 Tissue Engineering",
        "8.2 Materials for Bio- and Medical Microsystems",
        "8.3 Nanobiotechnology",
        "8.4 Microsystems & BioMicrosystems for Fighting COVID-19 & Future Pandemic",
        "8.5 Flexible and Wearable Devices and Systems (e.g., Electronic/Microsystems Skins and Sensors, etc.)",
        "8.6 Devices & Systems for Cellular and Molecular Studies (e.g., Cancer Cells, Proteomics, Genetics)",
        "8.7 Medical Microsystems (Probes, Implantables, Minimally Invasive, etc.)",
        "8.8 Microsystems & BioMicrosystems for Healthcare and Public Health",
        "8.9 Biosensors and Bioreactors",
        "8.10 Manufacturing for Bio- & Medical Microsystems"
    ],

    "Microsystems/Nano systems for Optical, RF and Electromagnetics": [
        "9.1 Manufacturing for Electromagnetic Transducers",
        "9.2 Infrared (IR) Sensors and Imaging Systems",
        "9.3 Electrical Field and Magnetic Field Sensors and Transducers",
        "9.4 Materials for Electromagnetic Transducers",
        "9.5 Free Space Optical Components & Systems (Displays, Lenses, Detectors)",
        "9.6 Microsystems for Timing & Frequency Control",
        "9.7 DC & Low Frequency Magnetic & Electrochemical Components & Systems",
        "9.8 Photonic Components & Systems",
        "9.9 RF Microsystems Components & Systems (e.g., for 5G Applications)",
        "9.10 Other Electromagnetic Microsystems/Nano systems"
    ]

};

// --------------------------------------------------
// 3. CREATE TOPIC DROPDOWN IF NOT PRESENT IN HTML
// --------------------------------------------------

if (!categorySelect) {
    throw new Error(
        'The category dropdown with id="category" was not found.'
    );
}

if (!subcategorySelect) {

    const wrapper = document.createElement("div");
    wrapper.className = "form-group";
    wrapper.id = "subcategoryWrapper";

    const label = document.createElement("label");
    label.htmlFor = "subcategory";
    label.textContent = "Select Research Topic / Subcategory *";

    subcategorySelect = document.createElement("select");
    subcategorySelect.id = "subcategory";
    subcategorySelect.name = "subcategory";
    subcategorySelect.required = true;
    subcategorySelect.disabled = true;
    subcategorySelect.className = categorySelect.className;

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "First select a main category";

    subcategorySelect.appendChild(placeholder);

    wrapper.appendChild(label);
    wrapper.appendChild(subcategorySelect);

    categorySelect.insertAdjacentElement("afterend", wrapper);
}

// --------------------------------------------------
// 4. POPULATE MAIN CATEGORY DROPDOWN
// --------------------------------------------------

function populateCategories() {

    categorySelect.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select Main Category";
    categorySelect.appendChild(placeholder);

    Object.keys(CATEGORY_TOPICS).forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categorySelect.appendChild(option);
    });
}

// --------------------------------------------------
// 5. UPDATE TOPICS WHEN CATEGORY CHANGES
// --------------------------------------------------

function updateSubcategories() {

    const selectedCategory = categorySelect.value;

    subcategorySelect.innerHTML = "";

    const placeholder = document.createElement("option");

    placeholder.value = "";

    if (!selectedCategory) {

        placeholder.textContent = "First select a main category";

        subcategorySelect.appendChild(placeholder);
        subcategorySelect.disabled = true;

        return;
    }

    placeholder.textContent = "Select Research Topic";

    subcategorySelect.appendChild(placeholder);

    const topics = CATEGORY_TOPICS[selectedCategory] || [];

    topics.forEach(topic => {

        const option = document.createElement("option");

        option.value = topic;
        option.textContent = topic;

        subcategorySelect.appendChild(option);
    });

    subcategorySelect.disabled = false;
}

// Initialize dropdowns
populateCategories();

updateSubcategories();

categorySelect.addEventListener(
    "change",
    updateSubcategories
);

// --------------------------------------------------
// 6. VERIFY LOGGED-IN AUTHOR
// --------------------------------------------------

async function init() {

    const {
        data: { user: u },
        error,
    } = await supabase.auth.getUser();

    if (error || !u) {

        location.replace("login.html");

        return;
    }

    user = u;

    document.getElementById("presenterName").value =
        u.user_metadata?.full_name || "";

    document.getElementById("presenterEmail").value =
        u.email || "";
}

init();

// --------------------------------------------------
// 7. ADD CO-AUTHOR
// --------------------------------------------------

document.getElementById("addCoauthor").addEventListener(
    "click",
    () => {

        n++;

        const d = document.createElement("div");

        d.className = "author-entry";
        d.dataset.author = "1";

        d.innerHTML = `
            <h3>Co-author ${n}</h3>

            <label>Full name</label>
            <input class="name" required>

            <label>Email</label>
            <input class="email" type="email">

            <label>Affiliation</label>
            <input class="affiliation">

            <label>Country</label>
            <input class="country">

            <button type="button" class="button secondary remove">
                Remove
            </button>
        `;

        d.querySelector(".remove").onclick = () => d.remove();

        co.appendChild(d);
    }
);

// --------------------------------------------------
// 8. SUBMIT ABSTRACT
// --------------------------------------------------

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    show("", "");

    if (!user) {
        return show("Please sign in again.", "error");
    }

    const title = document
        .getElementById("title")
        .value.trim();

    const category = categorySelect.value.trim();

    const subcategory = subcategorySelect.value.trim();

    const abstract_text = document
        .getElementById("abstractText")
        .value.trim();

    const keywords = document
        .getElementById("keywords")
        .value
        .split(",")
        .map(x => x.trim())
        .filter(Boolean);

    const pdf = document
        .getElementById("pdf")
        .files[0];

    // ----------------------------------------------
    // VALIDATE TITLE
    // ----------------------------------------------

    if (!title || title.length > 300) {
        return show(
            "Enter a valid abstract title (maximum 300 characters).",
            "error"
        );
    }

    // ----------------------------------------------
    // VALIDATE CATEGORY
    // ----------------------------------------------

    if (!Object.prototype.hasOwnProperty.call(
        CATEGORY_TOPICS,
        category
    )) {
        return show(
            "Please select a valid main category.",
            "error"
        );
    }

    // ----------------------------------------------
    // VALIDATE ONE SUBCATEGORY
    // ----------------------------------------------

    if (
        !subcategory ||
        !CATEGORY_TOPICS[category].includes(subcategory)
    ) {
        return show(
            "Please select one valid research topic from the selected category.",
            "error"
        );
    }

    // ----------------------------------------------
    // VALIDATE ABSTRACT
    // ----------------------------------------------

    if (
        abstract_text.length < 50 ||
        abstract_text.length > 10000
    ) {
        return show(
            "Abstract must be 50–10,000 characters.",
            "error"
        );
    }

    // ----------------------------------------------
    // VALIDATE KEYWORDS
    // ----------------------------------------------

    if (
        keywords.length < 1 ||
        keywords.length > 10 ||
        keywords.some(keyword => keyword.length > 60)
    ) {
        return show(
            "Enter 1–10 valid keywords (maximum 60 characters each).",
            "error"
        );
    }

    // ----------------------------------------------
    // VALIDATE PDF
    // ----------------------------------------------

    if (!pdf || !pdf.name.toLowerCase().endsWith(".pdf")) {
        return show("Choose a PDF file.", "error");
    }

    if (pdf.size === 0 || pdf.size > 10 * 1024 * 1024) {
        return show(
            "PDF must be larger than 0 and must not exceed 10 MB.",
            "error"
        );
    }

    // ----------------------------------------------
    // COLLECT AUTHOR DETAILS
    // ----------------------------------------------

    const authors = [

        {
            full_name: document
                .getElementById("presenterName")
                .value.trim(),

            email: user.email || "",

            affiliation: document
                .getElementById("presenterAffiliation")
                .value.trim(),

            country: document
                .getElementById("presenterCountry")
                .value.trim(),

            is_presenting_author: true,
        },

    ];

    if (!authors[0].full_name) {
        return show(
            "Enter the presenting author's name.",
            "error"
        );
    }

    for (const r of co.querySelectorAll("[data-author]")) {

        const full_name = r
            .querySelector(".name")
            .value.trim();

        if (!full_name) {
            return show(
                "Complete or remove each co-author entry.",
                "error"
            );
        }

        authors.push({

            full_name,

            email: r.querySelector(".email").value.trim(),

            affiliation: r
                .querySelector(".affiliation")
                .value.trim(),

            country: r
                .querySelector(".country")
                .value.trim(),

            is_presenting_author: false,

        });
    }

    // ----------------------------------------------
    // PREPARE FORM DATA
    // ----------------------------------------------

    const fd = new FormData();

    fd.append("title", title);

    fd.append("category", category);

    fd.append("subcategory", subcategory);

    fd.append("abstract_text", abstract_text);

    fd.append("keywords", JSON.stringify(keywords));

    fd.append("authors", JSON.stringify(authors));

    fd.append("pdf", pdf);

    // ----------------------------------------------
    // SUBMIT TO SUPABASE EDGE FUNCTION
    // ----------------------------------------------

    btn.disabled = true;
    btn.textContent = "Submitting…";

    try {

        const { data, error } =
            await supabase.functions.invoke(
                "submit-abstract",
                {
                    body: fd,
                }
            );

        if (error) throw error;

        if (!data?.success) {
            throw new Error(
                data?.error || "Submission failed."
            );
        }

        const referenceNumber =
            data.submission?.reference_no ||
            data.reference_no ||
            "returned by server";

        show(
            `Submitted successfully. Reference number: ${referenceNumber}`,
            "success"
        );

        // ------------------------------------------
        // RESET FORM AFTER SUCCESS
        // ------------------------------------------

        form.reset();

        co.innerHTML = "";

        n = 0;

        categorySelect.value = "";

        updateSubcategories();

        document.getElementById("presenterName").value =
            user.user_metadata?.full_name || "";

        document.getElementById("presenterEmail").value =
            user.email || "";

    } catch (err) {

        let errorMessage =
            err.message || "Submission failed.";

        if (err.context) {

            try {

                const response = await err.context.json();

                errorMessage =
                    response.error ||
                    response.message ||
                    JSON.stringify(response);

            } catch {
                // Keep original error message.
            }
        }

        console.error(
            "Abstract submission error:",
            err
        );

        show(errorMessage, "error");

    } finally {

        btn.disabled = false;

        btn.textContent = "Submit abstract";
    }
});

// --------------------------------------------------
// 9. MESSAGE DISPLAY
// --------------------------------------------------

function show(t, c) {

    msg.textContent = t;

    msg.className = "message " + c;
}
