// import { supabase } from "./supabase-config.js";

// /* =========================================================
//    1. DASHBOARD ELEMENTS
// ========================================================= */

// const authorInfo = document.getElementById("authorInfo");
// const dashboardMessage = document.getElementById("dashboardMessage");
// const submissionsList = document.getElementById("submissionsList");
// const refreshBtn = document.getElementById("refreshBtn");
// const logoutBtn = document.getElementById("logoutBtn");

// /* Edit modal elements */
// const editModal = document.getElementById("editModal");
// const editForm = document.getElementById("editForm");
// const editSubmissionId = document.getElementById("editSubmissionId");
// const editTitle = document.getElementById("editTitle");
// let editCategory = document.getElementById("editCategory");
// let editSubcategory = document.getElementById("editSubcategory");
// const editAbstract = document.getElementById("editAbstract");
// const editKeywords = document.getElementById("editKeywords");
// const editAuthorsList = document.getElementById("editAuthorsList");
// const addAuthorBtn = document.getElementById("addAuthorBtn");
// const editFormMessage = document.getElementById("editFormMessage");
// const saveEditBtn = document.getElementById("saveEditBtn");
// const closeEditModalBtn = document.getElementById("closeEditModal");
// const cancelEditBtn = document.getElementById("cancelEditBtn");

// let editModalOpener = null;

// const MAX_PDF_SIZE = 10 * 1024 * 1024;

// const CATEGORY_TOPICS = {
//     "BioMEMS, Microfluidics and Lab-on-a-Chip": [
//         "1.1 Microfluidic device design and engineering",
//         "1.2 Micro- and nanofluidic transport systems",
//         "1.3 Integrated lab-on-a-chip platforms",
//         "1.4 Cell sorting, separation and manipulation",
//         "1.5 Microreactors for biological and chemical applications",
//         "1.6 Organ-on-chip device engineering"
//     ],
//     "Biosensors, Diagnostics and Biomedical Imaging": [
//         "2.1 Biosensors for biomarker and molecular detection",
//         "2.2 Electrochemical and electrical biosensors",
//         "2.3 Optical biosensors and biomedical imaging",
//         "2.4 Flexible, wearable and implantable biosensors",
//         "2.5 Molecular diagnostics and liquid biopsy",
//         "2.6 Point-of-care diagnostic sensing",
//         "2.7 Integrated biosensor readout and signal processing"
//     ],
//     "Cellular Engineering, Tissue Models and Disease Modelling": [
//         "3.1 Single-cell analysis and characterization",
//         "3.2 Cell culture systems and functional assays",
//         "3.3 Organoids and three-dimensional tissue models",
//         "3.4 Vascularization and perfusion in tissue models",
//         "3.5 Cell migration, interaction and signalling",
//         "3.6 Disease modelling, including cancer and neurological disorders",
//         "3.7 Immunology and host-response models"
//     ],
//     "Biomaterials, Nanomedicine and Therapeutic Technologies": [
//         "4.1 Drug delivery and controlled-release systems",
//         "4.2 Microneedles and minimally invasive therapeutic devices",
//         "4.3 Bioprinting and biofabrication",
//         "4.4 Micro- and nanotechnology-enabled therapeutic interventions"
//     ],
//     "Biomedical Translation and Clinical Technologies": [
//         "5.1 Translational development of biomedical devices",
//         "5.2 Preclinical testing and performance evaluation",
//         "5.3 Biocompatibility, biosafety and risk assessment",
//         "5.4 Clinical validation and diagnostic performance",
//         "5.5 Regulatory science and standards for biomedical technologies",
//         "5.6 Manufacturing scale-up and technology commercialization",
//         "5.7 Clinical implementation and healthcare integration"
//     ],
//     "Microsystems & Nano systems Materials, Fabrication and Packaging": [
//         "6.1 New Fabrication Processes for Making Microsystems/Nano systems",
//         "6.2 Packaging & Assembly",
//         "6.3 Advancement in Conventional Materials for Microsystems & Nano systems",
//         "6.4 Digital Micromanufacturing (Laser Micromachining, Additive Manufacturing)",
//         "6.5 New & Emerging Materials for Microsystems/Nano systems (e.g., Piezoelectric, Ferroelectric, Wide-Bandgap, 2D Materials, Soft Materials, Heterostructures, Composites, Metamaterials)",
//         "6.6 Manufacturing scale-up and technology commercialization",
//         "6.7 Generic Microsystems & Nano systems Manufacturing Techniques"
//     ],
//     "Micro- & Nanofluidics": [
//         "7.1 Integrated/Embedded Microfluidics and Nanofluidic Systems & Platforms",
//         "7.2 Manufacturing for Micro- and Nanofluidics",
//         "7.3 Materials for Micro & Microfluidics",
//         "7.4 Modeling of Micro & Nanofluidics",
//         "7.5 Generic Microfluidics & Nanofluidics",
//         "7.6 Biological and Medical Microfluidics and Nanofluidics"
//     ],
//     "Bio & Medical Microsystems": [
//         "8.1 Tissue Engineering",
//         "8.2 Materials for Bio- and Medical Microsystems",
//         "8.3 Nanobiotechnology",
//         "8.4 Microsystems & BioMicrosystems for Fighting COVID-19 & Future Pandemic",
//         "8.5 Flexible and Wearable Devices and Systems (e.g., Electronic/Microsystems Skins and Sensors, etc.)",
//         "8.6 Devices & Systems for Cellular and Molecular Studies (e.g., Cancer Cells, Proteomics, Genetics)",
//         "8.7 Medical Microsystems (Probes, Implantables, Minimally Invasive, etc.)",
//         "8.8 Microsystems & BioMicrosystems for Healthcare and Public Health",
//         "8.9 Biosensors and Bioreactors",
//         "8.10 Manufacturing for Bio- & Medical Microsystems"
//     ],
//     "Microsystems/Nano systems for Optical, RF and Electromagnetics": [
//         "9.1 Manufacturing for Electromagnetic Transducers",
//         "9.2 Infrared (IR) Sensors and Imaging Systems",
//         "9.3 Electrical Field and Magnetic Field Sensors and Transducers",
//         "9.4 Materials for Electromagnetic Transducers",
//         "9.5 Free Space Optical Components & Systems (Displays, Lenses, Detectors)",
//         "9.6 Microsystems for Timing & Frequency Control",
//         "9.7 DC & Low Frequency Magnetic & Electrochemical Components & Systems",
//         "9.8 Photonic Components & Systems",
//         "9.9 RF Microsystems Components & Systems (e.g., for 5G Applications)",
//         "9.10 Other Electromagnetic Microsystems/Nano systems"
//     ]
// };


// /* =========================================================
//    CATEGORY AND SUBCATEGORY CONTROLS
// ========================================================= */

// function populateEditSubcategories(selectedSubcategory = "") {
//     if (!editCategory || !editSubcategory) return;

//     const topics = CATEGORY_TOPICS[editCategory.value] || [];

//     editSubcategory.innerHTML = "";

//     const placeholder = document.createElement("option");
//     placeholder.value = "";
//     placeholder.textContent = topics.length
//         ? "Select a topic / subcategory"
//         : "Select a category first";

//     editSubcategory.appendChild(placeholder);

//     topics.forEach(topic => {
//         const option = document.createElement("option");
//         option.value = topic;
//         option.textContent = topic;
//         editSubcategory.appendChild(option);
//     });

//     editSubcategory.disabled = topics.length === 0;

//     if (selectedSubcategory && topics.includes(selectedSubcategory)) {
//         editSubcategory.value = selectedSubcategory;
//     } else {
//         editSubcategory.value = "";
//     }
// }

// function initializeEditCategoryControls() {
//     if (!editForm || !editCategory) return;

//     if (editCategory.tagName !== "SELECT") {
//         const categorySelect = document.createElement("select");
//         categorySelect.id = editCategory.id || "editCategory";
//         categorySelect.name = editCategory.name || "category";
//         categorySelect.className = editCategory.className || "";
//         categorySelect.required = true;

//         editCategory.replaceWith(categorySelect);
//         editCategory = categorySelect;
//     }

//     editCategory.innerHTML = "";

//     const categoryPlaceholder = document.createElement("option");
//     categoryPlaceholder.value = "";
//     categoryPlaceholder.textContent = "Select a category";
//     editCategory.appendChild(categoryPlaceholder);

//     Object.keys(CATEGORY_TOPICS).forEach(category => {
//         const option = document.createElement("option");
//         option.value = category;
//         option.textContent = category;
//         editCategory.appendChild(option);
//     });

//     editSubcategory = document.getElementById("editSubcategory");

//     if (!editSubcategory) {
//         const subcategoryLabel = document.createElement("label");
//         subcategoryLabel.htmlFor = "editSubcategory";
//         subcategoryLabel.textContent = "Topic / Subcategory";

//         editSubcategory = document.createElement("select");
//         editSubcategory.id = "editSubcategory";
//         editSubcategory.name = "subcategory";
//         editSubcategory.required = true;

//         subcategoryLabel.appendChild(editSubcategory);

//         const categoryContainer =
//             editCategory.closest("label") || editCategory.parentElement;

//         if (categoryContainer && categoryContainer.parentElement) {
//             categoryContainer.insertAdjacentElement("afterend", subcategoryLabel);
//         } else {
//             editForm.insertBefore(
//                 subcategoryLabel,
//                 editAbstract || editForm.firstChild
//             );
//         }
//     } else {
//         editSubcategory.required = true;
//     }

//     editCategory.addEventListener("change", () => {
//         populateEditSubcategories();
//     });

//     populateEditSubcategories();
// }


// /* =========================================================
//    2. GENERAL HELPER FUNCTIONS
// ========================================================= */

// function escapeHTML(value) {
//     return String(value ?? "").replace(/[&<>"']/g, character => ({
//         "&": "&amp;",
//         "<": "&lt;",
//         ">": "&gt;",
//         '"': "&quot;",
//         "'": "&#039;"
//     })[character]);
// }

// function formatDate(dateValue) {
//     if (!dateValue) return "Not available";

//     const date = new Date(dateValue);

//     if (Number.isNaN(date.getTime())) {
//         return "Not available";
//     }

//     return date.toLocaleString("en-IN", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit"
//     });
// }

// function displayStatus(status) {
//     const value = String(status || "submitted")
//         .replaceAll("_", " ")
//         .toLowerCase();

//     if (value === "submitted") return "Submitted";

//     return value.replace(/\b\w/g, letter => letter.toUpperCase());
// }

// function showDashboardMessage(message, isError = false) {
//     if (!dashboardMessage) return;

//     dashboardMessage.style.display = "block";
//     dashboardMessage.textContent = message;
//     dashboardMessage.classList.toggle("dashboard-error", isError);
// }

// function hideDashboardMessage() {
//     if (dashboardMessage) {
//         dashboardMessage.style.display = "none";
//     }
// }


// /* =========================================================
//    3. AUTHOR AND CO-AUTHOR DISPLAY
// ========================================================= */

// function displayCoAuthors(authors) {
//     if (!authors || authors.length === 0) {
//         return `
//             <p class="submission-meta">
//                 No co-author details available.
//             </p>
//         `;
//     }

//     const sortedAuthors = [...authors].sort(
//         (a, b) => (a.author_order || 0) - (b.author_order || 0)
//     );

//     const authorCards = sortedAuthors.map(author => {
//         const name = escapeHTML(author.full_name);
//         const email = escapeHTML(author.email || "Not provided");
//         const affiliation = escapeHTML(author.affiliation || "Not provided");
//         const country = escapeHTML(author.country || "Not provided");
//         const order = escapeHTML(author.author_order ?? "");

//         const presenterBadge = author.is_presenting_author
//             ? `<span class="status-badge">Presenting Author</span>`
//             : "";

//         return `
//             <div class="co-author-card"
//                  style="border:1px solid #e1e6ed;
//                         border-radius:8px;
//                         padding:15px;
//                         margin:12px 0;">

//                 <div class="submission-top">
//                     <strong>Author ${order}: ${name}</strong>
//                     ${presenterBadge}
//                 </div>

//                 <p class="submission-meta">
//                     <strong>Email:</strong> ${email}
//                 </p>

//                 <p class="submission-meta">
//                     <strong>Affiliation:</strong> ${affiliation}
//                 </p>

//                 <p class="submission-meta">
//                     <strong>Country:</strong> ${country}
//                 </p>

//             </div>
//         `;
//     }).join("");

//     return `
//         <div class="co-authors-section" style="margin-top:25px;">
//             <h3>Author and Co-author Details</h3>
//             ${authorCards}
//         </div>
//     `;
// }


// /* =========================================================
//    4. REVIEWER COMMENTS
// ========================================================= */

// function displayReviewerComments(submission) {
//     const comments = String(
//         submission.reviewer_comments ?? ""
//     ).trim();

//     if (!comments) {
//         return `
//             <section class="reviewer-comments"
//                      style="margin-top:22px;
//                             padding:16px;
//                             border:1px solid #e1e6ed;
//                             border-radius:8px;
//                             background:#f8fafc;">

//                 <h3 style="margin-top:0;">Reviewer Comments</h3>

//                 <p class="submission-meta">
//                     No reviewer comments have been added yet.
//                 </p>

//             </section>
//         `;
//     }

//     const reviewDate = submission.reviewed_at
//         ? escapeHTML(formatDate(submission.reviewed_at))
//         : "Not available";

//     return `
//         <section class="reviewer-comments"
//                  style="margin-top:22px;
//                         padding:16px;
//                         border:1px solid #cbd5e1;
//                         border-left:4px solid #2563eb;
//                         border-radius:8px;
//                         background:#f8fafc;">

//             <h3 style="margin-top:0;">Reviewer Comments</h3>

//             <p class="abstract-content"
//                style="white-space:pre-wrap; margin-bottom:12px;">
//                 ${escapeHTML(comments)}
//             </p>

//             <p class="submission-meta">
//                 <strong>Review Date:</strong> ${reviewDate}
//             </p>

//         </section>
//     `;
// }


// /* =========================================================
//    5. MODIFY / CORRECT ELIGIBILITY
// ========================================================= */

// function canModifySubmission(status) {
//     const allowedStatuses = [
//         "submitted",
//         "under_review",
//         "revision_required"
//     ];

//     return allowedStatuses.includes(
//         String(status || "").trim().toLowerCase()
//     );
// }


// /* =========================================================
//    6. RESUBMISSION ELIGIBILITY
// ========================================================= */

// function canResubmitPDF(status) {
//     return String(status || "")
//         .trim()
//         .toLowerCase() !== "accepted";
// }


// /* =========================================================
//    7. DISPLAY SUBMISSION CARD
// ========================================================= */

// function displaySubmission(submission) {
//     const keywords = Array.isArray(submission.keywords)
//         ? submission.keywords.join(", ")
//         : "";

//     const reference = escapeHTML(
//         submission.reference_no || "Reference pending"
//     );

//     const title = escapeHTML(submission.title);
//     const category = escapeHTML(submission.category);
//     const subcategory = escapeHTML(submission.subcategory || "");
//     const abstractText = escapeHTML(submission.abstract_text);

//     const date = escapeHTML(
//         formatDate(submission.submitted_at)
//     );

//     const status = escapeHTML(
//         displayStatus(submission.status)
//     );

//     const safeKeywords = escapeHTML(keywords);

//     const pdfSection =
//         submission.pdfViewUrl && submission.pdfDownloadUrl
//             ? `
//                 <div class="dashboard-actions">

//                     <a class="primary-action"
//                        href="${escapeHTML(submission.pdfViewUrl)}"
//                        target="_blank"
//                        rel="noopener noreferrer">
//                         View PDF
//                     </a>

//                     <a class="secondary-action"
//                        href="${escapeHTML(submission.pdfDownloadUrl)}"
//                        target="_blank"
//                        rel="noopener noreferrer">
//                         Download PDF
//                     </a>

//                 </div>
//             `
//             : `
//                 <p class="submission-meta">
//                     PDF link is currently unavailable.
//                 </p>
//             `;

//     const authorsSection = displayCoAuthors(
//         submission.coAuthors
//     );

//     const reviewerSection = displayReviewerComments(
//         submission
//     );

//     const modifyButton = canModifySubmission(submission.status)
//         ? `
//             <div class="dashboard-actions"
//                  style="margin-top:15px;">

//                 <button type="button"
//                         class="primary-action"
//                         data-edit-submission-id="${escapeHTML(submission.id)}">
//                     Modify / Correct
//                 </button>

//             </div>
//         `
//         : "";

//     const resubmitButton = canResubmitPDF(submission.status)
//         ? `
//             <div class="dashboard-actions"
//                  style="margin-top:12px;">

//                 <button type="button"
//                         class="secondary-action"
//                         data-resubmit-submission-id="${escapeHTML(submission.id)}">
//                     Resubmit Revised PDF
//                 </button>

//             </div>
//           `
//         : `
//             <p class="submission-meta"
//                style="margin-top:15px;">
//                 PDF updates are not available after acceptance.
//             </p>
//           `;

//     return `
//         <article class="submission-card">

//             <div class="submission-top">

//                 <div class="reference-number">
//                     Reference Number: ${reference}
//                 </div>

//                 <span class="status-badge">
//                     ${status}
//                 </span>

//             </div>

//             <h2>${title}</h2>

//             <p class="submission-meta">
//                 <strong>Category:</strong>
//                 ${category || "Not specified"}
//             </p>

//             <p class="submission-meta">
//                 <strong>Topic / Subcategory:</strong>
//                 ${subcategory || "Not specified"}
//             </p>

//             <p class="submission-meta">
//                 <strong>Submission Date:</strong>
//                 ${date}
//             </p>

//             <div>
//                 <strong>Abstract:</strong>

//                 <p class="abstract-content">
//                     ${abstractText}
//                 </p>
//             </div>

//             <p class="keywords">
//                 <strong>Keywords:</strong>
//                 ${safeKeywords || "Not specified"}
//             </p>

//             ${authorsSection}

//             ${pdfSection}

//             ${reviewerSection}

//             ${modifyButton}

//             ${resubmitButton}

//         </article>
//     `;
// }


// /* =========================================================
//    8. LOAD SUBMISSION DETAILS
// ========================================================= */

// async function loadDashboard() {
//     try {
//         showDashboardMessage("Loading your submissions...");
//         submissionsList.innerHTML = "";

//         const {
//             data: { session },
//             error: sessionError
//         } = await supabase.auth.getSession();

//         if (sessionError || !session) {
//             window.location.href = "login.html";
//             return;
//         }

//         const user = session.user;

//         const authorName =
//             user.user_metadata?.full_name ||
//             user.user_metadata?.name ||
//             "Author";

//         authorInfo.textContent =
//             `Welcome, ${authorName} | ${user.email}`;

//         const { data: submissions, error } = await supabase
//             .from("submissions")
//             .select(`
//                 id,
//                 reference_no,
//                 title,
//                 category,
//                 subcategory,
//                 abstract_text,
//                 keywords,
//                 status,
//                 submitted_at,
//                 reviewer_comments,
//                 reviewed_at
//             `)
//             .eq("author_id", user.id)
//             .order("submitted_at", { ascending: false });

//         if (error) {
//             console.error("Dashboard query error:", error);

//             showDashboardMessage(
//                 "Unable to load submissions. Please refresh the page.",
//                 true
//             );

//             return;
//         }

//         if (!submissions || submissions.length === 0) {
//             showDashboardMessage(
//                 "You have not submitted any abstracts yet. Select 'Submit New Abstract' to begin."
//             );

//             return;
//         }

//         const completeSubmissions = await Promise.all(
//             submissions.map(async submission => {

//                 const {
//                     data: authors,
//                     error: authorError
//                 } = await supabase
//                     .from("co_authors")
//                     .select(`
//                         full_name,
//                         email,
//                         affiliation,
//                         country,
//                         author_order,
//                         is_presenting_author
//                     `)
//                     .eq("submission_id", submission.id)
//                     .order("author_order", { ascending: true });

//                 if (authorError) {
//                     console.error(
//                         "Co-author query error:",
//                         authorError
//                     );
//                 }

//                 const {
//                     data: fileRecord,
//                     error: fileError
//                 } = await supabase
//                     .from("submission_files")
//                     .select(`
//                         storage_path,
//                         original_filename,
//                         version
//                     `)
//                     .eq("submission_id", submission.id)
//                     .order("version", { ascending: false })
//                     .limit(1)
//                     .maybeSingle();

//                 if (fileError) {
//                     console.error("PDF record error:", fileError);
//                 }

//                 let pdfViewUrl = null;
//                 let pdfDownloadUrl = null;

//                 if (fileRecord) {

//                     const {
//                         data: viewData,
//                         error: viewError
//                     } = await supabase.storage
//                         .from("abstract-pdfs")
//                         .createSignedUrl(
//                             fileRecord.storage_path,
//                             300
//                         );

//                     if (viewError) {
//                         console.error(
//                             "PDF viewing link error:",
//                             viewError
//                         );
//                     } else {
//                         pdfViewUrl = viewData.signedUrl;
//                     }

//                     const {
//                         data: downloadData,
//                         error: downloadError
//                     } = await supabase.storage
//                         .from("abstract-pdfs")
//                         .createSignedUrl(
//                             fileRecord.storage_path,
//                             300,
//                             {
//                                 download:
//                                     fileRecord.original_filename || true
//                             }
//                         );

//                     if (downloadError) {
//                         console.error(
//                             "PDF download link error:",
//                             downloadError
//                         );
//                     } else {
//                         pdfDownloadUrl = downloadData.signedUrl;
//                     }
//                 }

//                 return {
//                     ...submission,
//                     coAuthors: authorError ? [] : (authors || []),
//                     pdfViewUrl,
//                     pdfDownloadUrl
//                 };
//             })
//         );

//         hideDashboardMessage();

//         submissionsList.innerHTML = completeSubmissions
//             .map(displaySubmission)
//             .join("");

//     } catch (error) {
//         console.error("Unexpected dashboard error:", error);

//         showDashboardMessage(
//             "An unexpected error occurred while loading your dashboard.",
//             true
//         );
//     }
// }


// /* =========================================================
//    9. EDIT MODAL MESSAGE
// ========================================================= */

// function showEditMessage(message, isError = false) {
//     if (!editFormMessage) return;

//     editFormMessage.style.display = "block";
//     editFormMessage.textContent = message;

//     editFormMessage.style.color = isError ? "#b91c1c" : "#166534";
//     editFormMessage.style.background = isError ? "#fef2f2" : "#f0fdf4";
//     editFormMessage.style.padding = "12px";
//     editFormMessage.style.borderRadius = "6px";
//     editFormMessage.style.marginTop = "12px";
// }

// function clearEditMessage() {
//     if (!editFormMessage) return;

//     editFormMessage.style.display = "none";
//     editFormMessage.textContent = "";
// }


// /* =========================================================
//    10. AUTHOR ROW CREATION
// ========================================================= */

// function createAuthorRow(author = {}) {
//     const row = document.createElement("div");

//     row.className = "edit-author-row";

//     row.style.cssText = `
//         border: 1px solid #dbe2ea;
//         padding: 14px;
//         margin: 12px 0;
//         border-radius: 8px;
//         display: grid;
//         gap: 9px;
//     `;

//     row.innerHTML = `
//         <label>
//             Author Full Name
//             <input type="text"
//                    class="author-name"
//                    data-field="full_name"
//                    maxlength="200"
//                    required>
//         </label>

//         <label>
//             Email
//             <input type="email"
//                    class="author-email"
//                    data-field="email"
//                    maxlength="254">
//         </label>

//         <label>
//             Affiliation
//             <input type="text"
//                    class="author-affiliation"
//                    data-field="affiliation"
//                    maxlength="300">
//         </label>

//         <label>
//             Country
//             <input type="text"
//                    class="author-country"
//                    data-field="country"
//                    maxlength="100">
//         </label>

//         <label>
//             Presenting Author
//             <select class="author-presenter"
//                     data-field="is_presenting_author">
//                 <option value="false">No</option>
//                 <option value="true">Yes</option>
//             </select>
//         </label>

//         <button type="button"
//                 class="remove-author-btn secondary-action">
//             Remove Author
//         </button>
//     `;

//     row.querySelector('[data-field="full_name"]').value =
//         author.full_name || "";

//     row.querySelector('[data-field="email"]').value =
//         author.email || "";

//     row.querySelector('[data-field="affiliation"]').value =
//         author.affiliation || "";

//     row.querySelector('[data-field="country"]').value =
//         author.country || "";

//     row.querySelector('[data-field="is_presenting_author"]').value =
//         author.is_presenting_author ? "true" : "false";

//     return row;
// }


// /* =========================================================
//    11. OPEN EDIT MODAL
// ========================================================= */

// function openEditModal(submission, opener) {
//     if (!editModal || !editForm) {
//         alert("Edit modal elements are missing from dashboard.html.");
//         return;
//     }

//     if (!canModifySubmission(submission.status)) {
//         alert("This submission cannot currently be modified.");
//         return;
//     }

//     editModalOpener = opener || null;

//     clearEditMessage();

//     editSubmissionId.value = submission.id;
//     editTitle.value = submission.title || "";
//     editCategory.value = submission.category || "";

//     populateEditSubcategories(submission.subcategory || "");

//     editAbstract.value = submission.abstract_text || "";

//     editKeywords.value = Array.isArray(submission.keywords)
//         ? submission.keywords.join(", ")
//         : "";

//     editAuthorsList.innerHTML = "";

//     const authors = submission.coAuthors || [];

//     if (authors.length > 0) {
//         [...authors]
//             .sort((a, b) => (a.author_order || 0) - (b.author_order || 0))
//             .forEach(author => {
//                 editAuthorsList.appendChild(createAuthorRow(author));
//             });
//     } else {
//         editAuthorsList.appendChild(createAuthorRow());
//     }

//     editModal.classList.add("open");
//     editModal.setAttribute("aria-hidden", "false");

//     document.body.style.overflow = "hidden";

//     setTimeout(() => {
//         editTitle.focus();
//     }, 0);
// }


// /* =========================================================
//    12. CLOSE EDIT MODAL
// ========================================================= */

// function closeEditModal() {
//     if (!editModal) return;

//     if (
//         editModalOpener &&
//         document.contains(editModalOpener)
//     ) {
//         editModalOpener.focus();
//     } else if (document.activeElement instanceof HTMLElement) {
//         document.activeElement.blur();
//     }

//     editModal.classList.remove("open");
//     editModal.setAttribute("aria-hidden", "true");

//     document.body.style.overflow = "";

//     clearEditMessage();

//     editModalOpener = null;
// }


// /* =========================================================
//    13. ADD / REMOVE AUTHORS
// ========================================================= */

// if (addAuthorBtn && editAuthorsList) {
//     addAuthorBtn.addEventListener("click", () => {
//         const currentRows =
//             editAuthorsList.querySelectorAll(".edit-author-row");

//         if (currentRows.length >= 20) {
//             showEditMessage(
//                 "A maximum of 20 authors is allowed.",
//                 true
//             );
//             return;
//         }

//         editAuthorsList.appendChild(createAuthorRow());
//     });
// }

// if (editAuthorsList) {
//     editAuthorsList.addEventListener("click", event => {
//         const removeButton = event.target.closest(".remove-author-btn");

//         if (!removeButton) return;

//         const rows =
//             editAuthorsList.querySelectorAll(".edit-author-row");

//         if (rows.length <= 1) {
//             showEditMessage(
//                 "At least one author must remain.",
//                 true
//             );
//             return;
//         }

//         removeButton.closest(".edit-author-row").remove();

//         clearEditMessage();
//     });
// }


// /* =========================================================
//    14. COLLECT AUTHOR INFORMATION
// ========================================================= */

// function collectAuthors() {
//     const rows = [
//         ...editAuthorsList.querySelectorAll(".edit-author-row")
//     ];

//     return rows.map(row => ({
//         full_name: row.querySelector('[data-field="full_name"]').value.trim(),

//         email: row.querySelector('[data-field="email"]').value.trim(),

//         affiliation: row.querySelector('[data-field="affiliation"]').value.trim(),

//         country: row.querySelector('[data-field="country"]').value.trim(),

//         is_presenting_author:
//             row.querySelector('[data-field="is_presenting_author"]').value === "true"
//     }));
// }


// /* =========================================================
//    15. READ EDGE FUNCTION ERROR DETAILS
// ========================================================= */

// async function getFunctionErrorDetails(error) {
//     if (!error) return "";

//     console.error("Edge Function error object:", error);

//     if (error.context) {
//         try {
//             const response = error.context.clone
//                 ? error.context.clone()
//                 : error.context;

//             if (typeof response.json === "function") {
//                 const body = await response.json();

//                 console.error("Edge Function error response:", body);

//                 return (
//                     body.error ||
//                     body.message ||
//                     body.details ||
//                     JSON.stringify(body)
//                 );
//             }

//             return String(response);
//         } catch (parseError) {
//             console.error(
//                 "Could not parse Edge Function error response:",
//                 parseError
//             );
//         }
//     }

//     return error.message || "Unknown server error.";
// }


// /* =========================================================
//    16. SAVE CORRECTIONS
// ========================================================= */

// async function saveCorrections(event) {
//     event.preventDefault();

//     if (!editForm) return;

//     clearEditMessage();

//     const originalButtonText = saveEditBtn
//         ? saveEditBtn.textContent
//         : "Save Corrections";

//     try {
//         const submissionId = editSubmissionId.value.trim();

//         const title = editTitle.value.trim();
//         const category = editCategory.value.trim();
//         const subcategory = editSubcategory?.value.trim() || "";
//         const abstractText = editAbstract.value.trim();

//         const keywords = editKeywords.value
//             .split(/[,;\n]/)
//             .map(keyword => keyword.trim())
//             .filter(Boolean);

//         const authors = collectAuthors();

//         if (!submissionId) {
//             throw new Error("Submission reference is missing.");
//         }

//         if (!title || title.length > 300) {
//             throw new Error(
//                 "Title is required and must not exceed 300 characters."
//             );
//         }

//         if (!category || !Object.prototype.hasOwnProperty.call(CATEGORY_TOPICS, category)) {
//             throw new Error("Please select a valid category.");
//         }

//         if (!subcategory || !CATEGORY_TOPICS[category].includes(subcategory)) {
//             throw new Error("Please select a valid topic / subcategory for the chosen category.");
//         }

//         if (abstractText.length < 50 || abstractText.length > 10000) {
//             throw new Error(
//                 "Abstract must contain between 50 and 10,000 characters."
//             );
//         }

//         if (keywords.length < 1 || keywords.length > 10) {
//             throw new Error(
//                 "Please provide between 1 and 10 keywords."
//             );
//         }

//         if (keywords.some(keyword => keyword.length > 60)) {
//             throw new Error(
//                 "Each keyword must not exceed 60 characters."
//             );
//         }

//         if (authors.length < 1 || authors.length > 20) {
//             throw new Error(
//                 "Please provide between 1 and 20 authors."
//             );
//         }

//         if (authors.some(author => !author.full_name)) {
//             throw new Error(
//                 "Please enter the full name of every author."
//             );
//         }

//         if (authors.some(author =>
//             author.email &&
//             !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(author.email)
//         )) {
//             throw new Error(
//                 "Please check the email address entered for each author."
//             );
//         }

//         const presenterCount = authors.filter(
//             author => author.is_presenting_author
//         ).length;

//         if (presenterCount !== 1) {
//             throw new Error(
//                 "Exactly one author must be selected as the Presenting Author."
//             );
//         }

//         if (saveEditBtn) {
//             saveEditBtn.disabled = true;
//             saveEditBtn.textContent = "Saving Corrections...";
//         }

//         showEditMessage("Saving your corrections. Please wait...");

//         const { data, error } = await supabase.functions.invoke(
//             "modify-abstract",
//             {
//                 body: {
//                     submission_id: submissionId,
//                     title,
//                     category,
//                     subcategory,
//                     abstract_text: abstractText,
//                     keywords,
//                     authors
//                 }
//             }
//         );

//         console.log("MODIFY FUNCTION RESPONSE:", data);
//         console.log("MODIFY FUNCTION ERROR:", error);

//         if (error) {
//             const details = await getFunctionErrorDetails(error);

//             throw new Error(
//                 details || "The server could not save your corrections."
//             );
//         }

//         if (!data) {
//             throw new Error(
//                 "The server returned an empty response. Please check the Edge Function logs."
//             );
//         }

//         if (data.success !== true) {
//             console.error("Unexpected function response:", data);

//             throw new Error(
//                 data.error ||
//                 data.message ||
//                 "The server did not confirm that the corrections were saved."
//             );
//         }

//         showEditMessage(
//             "Your corrections have been saved successfully."
//         );

//         console.log(
//             "Submission corrections saved:",
//             submissionId
//         );

//         setTimeout(async () => {
//             closeEditModal();
//             await loadDashboard();
//         }, 900);

//     } catch (error) {
//         console.error("Correction error:", error);

//         showEditMessage(
//             error.message || "The corrections could not be saved.",
//             true
//         );

//     } finally {
//         if (saveEditBtn) {
//             saveEditBtn.disabled = false;
//             saveEditBtn.textContent = originalButtonText;
//         }
//     }
// }


// /* =========================================================
//    17. REVISED PDF VALIDATION
// ========================================================= */

// async function validateRevisedPDF(file) {
//     if (!(file instanceof File)) {
//         throw new Error("Please select a PDF file.");
//     }

//     if (file.size <= 0 || file.size > MAX_PDF_SIZE) {
//         throw new Error(
//             "PDF must be greater than 0 and no larger than 10 MB."
//         );
//     }

//     if (file.type !== "application/pdf") {
//         throw new Error("Only PDF files are allowed.");
//     }

//     const firstBytes = await file.slice(0, 5).arrayBuffer();

//     const signature = new TextDecoder().decode(firstBytes);

//     if (signature !== "%PDF-") {
//         throw new Error("The selected file is not a valid PDF.");
//     }
// }


// /* =========================================================
//    18. RESUBMIT REVISED PDF
// ========================================================= */

// async function resubmitRevisedPDF(submissionId, button) {
//     if (!submissionId) {
//         alert("Submission reference is missing.");
//         return;
//     }

//     const fileInput = document.createElement("input");

//     fileInput.type = "file";
//     fileInput.accept = ".pdf,application/pdf";
//     fileInput.style.display = "none";

//     document.body.appendChild(fileInput);

//     fileInput.addEventListener("change", async () => {
//         const selectedFile = fileInput.files?.[0];

//         if (!selectedFile) {
//             fileInput.remove();
//             return;
//         }

//         const originalButtonText = button.textContent;

//         try {
//             button.disabled = true;
//             button.textContent = "Validating PDF...";

//             await validateRevisedPDF(selectedFile);

//             const confirmation = window.confirm(
//                 "You are about to upload a revised PDF for this abstract.\n\n" +
//                 "The new PDF will become the latest version and the submission " +
//                 "status will change to Submitted.\n\n" +
//                 "Do you want to continue?"
//             );

//             if (!confirmation) {
//                 return;
//             }

//             button.textContent = "Uploading PDF...";

//             const formData = new FormData();

//             formData.append("submission_id", submissionId);
//             formData.append("pdf", selectedFile);

//             const { data, error } = await supabase.functions.invoke(
//                 "resubmit-abstract",
//                 {
//                     body: formData
//                 }
//             );

//             console.log("RESUBMIT FUNCTION RESPONSE:", data);
//             console.log("RESUBMIT FUNCTION ERROR:", error);

//             if (error) {
//                 const details = await getFunctionErrorDetails(error);

//                 throw new Error(
//                     details || "The revised PDF could not be uploaded."
//                 );
//             }

//             if (!data) {
//                 throw new Error(
//                     "The server returned an empty response."
//                 );
//             }

//             if (data.success !== true) {
//                 throw new Error(
//                     data.message ||
//                     data.error ||
//                     "The server did not confirm the PDF upload."
//                 );
//             }

//             const version = data.submission?.version;

//             alert(
//                 "Revised PDF uploaded successfully.\n\n" +
//                 (version ? `PDF Version: ${version}\n` : "") +
//                 "Submission Status: Submitted"
//             );

//             await loadDashboard();

//         } catch (error) {
//             console.error("PDF resubmission error:", error);

//             alert(
//                 error.message ||
//                 "An error occurred while uploading the revised PDF."
//             );

//         } finally {
//             button.disabled = false;
//             button.textContent = originalButtonText;
//             fileInput.remove();
//         }
//     });

//     fileInput.addEventListener("cancel", () => {
//         fileInput.remove();
//     });

//     fileInput.click();
// }


// /* =========================================================
//    19. EDIT FORM EVENT
// ========================================================= */

// initializeEditCategoryControls();

// if (editForm) {
//     editForm.addEventListener("submit", saveCorrections);
// }


// /* =========================================================
//    20. SUBMISSION BUTTON EVENTS
// ========================================================= */

// if (submissionsList) {
//     submissionsList.addEventListener("click", async event => {

//         const editButton = event.target.closest(
//             "[data-edit-submission-id]"
//         );

//         if (editButton) {
//             const submissionId =
//                 editButton.getAttribute("data-edit-submission-id");

//             editButton.disabled = true;

//             try {
//                 const { data: submission, error } = await supabase
//                     .from("submissions")
//                     .select(`
//                         id,
//                         title,
//                         category,
//                         subcategory,
//                         abstract_text,
//                         keywords,
//                         status
//                     `)
//                     .eq("id", submissionId)
//                     .single();

//                 if (error) throw error;

//                 const {
//                     data: authors,
//                     error: authorsError
//                 } = await supabase
//                     .from("co_authors")
//                     .select(`
//                         full_name,
//                         email,
//                         affiliation,
//                         country,
//                         author_order,
//                         is_presenting_author
//                     `)
//                     .eq("submission_id", submissionId)
//                     .order("author_order", { ascending: true });

//                 if (authorsError) throw authorsError;

//                 submission.coAuthors = authors || [];

//                 openEditModal(submission, editButton);

//             } catch (error) {
//                 console.error(
//                     "Unable to open submission for editing:",
//                     error
//                 );

//                 alert(
//                     error.message ||
//                     "Unable to open this submission for editing."
//                 );

//             } finally {
//                 editButton.disabled = false;
//             }

//             return;
//         }

//         const resubmitButton = event.target.closest(
//             "[data-resubmit-submission-id]"
//         );

//         if (resubmitButton) {
//             const submissionId =
//                 resubmitButton.getAttribute(
//                     "data-resubmit-submission-id"
//                 );

//             await resubmitRevisedPDF(
//                 submissionId,
//                 resubmitButton
//             );
//         }
//     });
// }


// /* =========================================================
//    21. CLOSE MODAL BUTTONS
// ========================================================= */

// if (closeEditModalBtn) {
//     closeEditModalBtn.addEventListener("click", closeEditModal);
// }

// if (cancelEditBtn) {
//     cancelEditBtn.addEventListener("click", closeEditModal);
// }

// if (editModal) {
//     editModal.addEventListener("click", event => {
//         if (event.target === editModal) {
//             closeEditModal();
//         }
//     });
// }

// document.addEventListener("keydown", event => {
//     if (
//         event.key === "Escape" &&
//         editModal &&
//         editModal.classList.contains("open")
//     ) {
//         closeEditModal();
//     }
// });


// /* =========================================================
//    22. REFRESH DASHBOARD
// ========================================================= */

// if (refreshBtn) {
//     refreshBtn.addEventListener("click", loadDashboard);
// }


// /* =========================================================
//    23. SIGN OUT
// ========================================================= */

// if (logoutBtn) {
//     logoutBtn.addEventListener("click", async () => {
//         logoutBtn.disabled = true;

//         try {
//             const { error } = await supabase.auth.signOut();

//             if (error) {
//                 console.error("Sign-out error:", error);

//                 alert("Unable to sign out. Please try again.");

//                 logoutBtn.disabled = false;
//                 return;
//             }

//             window.location.href = "login.html";

//         } catch (error) {
//             console.error("Unexpected sign-out error:", error);

//             alert("An unexpected error occurred while signing out.");

//             logoutBtn.disabled = false;
//         }
//     });
// }


// /* =========================================================
//    24. INITIALIZE DASHBOARD
// ========================================================= */

// loadDashboard();

import { supabase } from "./supabase-config.js";

/* =========================================================
   1. DASHBOARD ELEMENTS
========================================================= */

const authorInfo = document.getElementById("authorInfo");
const dashboardMessage = document.getElementById("dashboardMessage");
const submissionsList = document.getElementById("submissionsList");
const refreshBtn = document.getElementById("refreshBtn");
const logoutBtn = document.getElementById("logoutBtn");

/* Edit modal elements */
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");
const editSubmissionId = document.getElementById("editSubmissionId");
const editTitle = document.getElementById("editTitle");
let editCategory = document.getElementById("editCategory");
let editSubcategory = document.getElementById("editSubcategory");
const editAbstract = document.getElementById("editAbstract");
const editKeywords = document.getElementById("editKeywords");
const editAuthorsList = document.getElementById("editAuthorsList");
const addAuthorBtn = document.getElementById("addAuthorBtn");
const editFormMessage = document.getElementById("editFormMessage");
const saveEditBtn = document.getElementById("saveEditBtn");
const closeEditModalBtn = document.getElementById("closeEditModal");
const cancelEditBtn = document.getElementById("cancelEditBtn");

let editModalOpener = null;

const MAX_PDF_SIZE = 10 * 1024 * 1024;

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


/* =========================================================
   CATEGORY AND SUBCATEGORY CONTROLS
========================================================= */

function populateEditSubcategories(selectedSubcategory = "") {
    if (!editCategory || !editSubcategory) return;

    const topics = CATEGORY_TOPICS[editCategory.value] || [];

    editSubcategory.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = topics.length
        ? "Select a topic / subcategory"
        : "Select a category first";

    editSubcategory.appendChild(placeholder);

    topics.forEach(topic => {
        const option = document.createElement("option");
        option.value = topic;
        option.textContent = topic;
        editSubcategory.appendChild(option);
    });

    editSubcategory.disabled = topics.length === 0;

    if (selectedSubcategory && topics.includes(selectedSubcategory)) {
        editSubcategory.value = selectedSubcategory;
    } else {
        editSubcategory.value = "";
    }
}

function initializeEditCategoryControls() {
    if (!editForm || !editCategory) return;

    if (editCategory.tagName !== "SELECT") {
        const categorySelect = document.createElement("select");
        categorySelect.id = editCategory.id || "editCategory";
        categorySelect.name = editCategory.name || "category";
        categorySelect.className = editCategory.className || "";
        categorySelect.required = true;

        editCategory.replaceWith(categorySelect);
        editCategory = categorySelect;
    }

    editCategory.innerHTML = "";

    const categoryPlaceholder = document.createElement("option");
    categoryPlaceholder.value = "";
    categoryPlaceholder.textContent = "Select a category";
    editCategory.appendChild(categoryPlaceholder);

    Object.keys(CATEGORY_TOPICS).forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        editCategory.appendChild(option);
    });

    editSubcategory = document.getElementById("editSubcategory");

    if (!editSubcategory) {
        const subcategoryLabel = document.createElement("label");
        subcategoryLabel.htmlFor = "editSubcategory";
        subcategoryLabel.textContent = "Topic / Subcategory";

        editSubcategory = document.createElement("select");
        editSubcategory.id = "editSubcategory";
        editSubcategory.name = "subcategory";
        editSubcategory.required = true;

        subcategoryLabel.appendChild(editSubcategory);

        const categoryContainer =
            editCategory.closest("label") || editCategory.parentElement;

        if (categoryContainer && categoryContainer.parentElement) {
            categoryContainer.insertAdjacentElement("afterend", subcategoryLabel);
        } else {
            editForm.insertBefore(
                subcategoryLabel,
                editAbstract || editForm.firstChild
            );
        }
    } else {
        editSubcategory.required = true;
    }

    editCategory.addEventListener("change", () => {
        populateEditSubcategories();
    });

    populateEditSubcategories();
}


/* =========================================================
   2. GENERAL HELPER FUNCTIONS
========================================================= */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function formatDate(dateValue) {
    if (!dateValue) return "Not available";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Not available";
    }

    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function displayStatus(status) {
    const value = String(status || "submitted")
        .replaceAll("_", " ")
        .toLowerCase();

    if (value === "submitted") return "Submitted";

    return value.replace(/\b\w/g, letter => letter.toUpperCase());
}

function showDashboardMessage(message, isError = false) {
    if (!dashboardMessage) return;

    dashboardMessage.style.display = "block";
    dashboardMessage.textContent = message;
    dashboardMessage.classList.toggle("dashboard-error", isError);
}

function hideDashboardMessage() {
    if (dashboardMessage) {
        dashboardMessage.style.display = "none";
    }
}


/* =========================================================
   3. AUTHOR AND CO-AUTHOR DISPLAY
========================================================= */

function displayCoAuthors(authors) {
    if (!authors || authors.length === 0) {
        return `
            <p class="submission-meta">
                No co-author details available.
            </p>
        `;
    }

    const sortedAuthors = [...authors].sort(
        (a, b) => (a.author_order || 0) - (b.author_order || 0)
    );

    const authorCards = sortedAuthors.map(author => {
        const name = escapeHTML(author.full_name);
        const email = escapeHTML(author.email || "Not provided");
        const affiliation = escapeHTML(author.affiliation || "Not provided");
        const country = escapeHTML(author.country || "Not provided");
        const order = escapeHTML(author.author_order ?? "");

        const presenterBadge = author.is_presenting_author
            ? `<span class="status-badge">Presenting Author</span>`
            : "";

        return `
            <div class="co-author-card"
                 style="border:1px solid #e1e6ed;
                        border-radius:8px;
                        padding:15px;
                        margin:12px 0;">

                <div class="submission-top">
                    <strong>Author ${order}: ${name}</strong>
                    ${presenterBadge}
                </div>

                <p class="submission-meta">
                    <strong>Email:</strong> ${email}
                </p>

                <p class="submission-meta">
                    <strong>Affiliation:</strong> ${affiliation}
                </p>

                <p class="submission-meta">
                    <strong>Country:</strong> ${country}
                </p>

            </div>
        `;
    }).join("");

    return `
        <div class="co-authors-section" style="margin-top:25px;">
            <h3>Author and Co-author Details</h3>
            ${authorCards}
        </div>
    `;
}


/* =========================================================
   4. REVIEWER COMMENTS
========================================================= */

function displayReviewerComments(submission) {
    const comments = String(
        submission.reviewer_comments ?? ""
    ).trim();

    if (!comments) {
        return `
            <section class="reviewer-comments"
                     style="margin-top:22px;
                            padding:16px;
                            border:1px solid #e1e6ed;
                            border-radius:8px;
                            background:#f8fafc;">

                <h3 style="margin-top:0;">Reviewer Comments</h3>

                <p class="submission-meta">
                    No reviewer comments have been added yet.
                </p>

            </section>
        `;
    }

    const reviewDate = submission.reviewed_at
        ? escapeHTML(formatDate(submission.reviewed_at))
        : "Not available";

    return `
        <section class="reviewer-comments"
                 style="margin-top:22px;
                        padding:16px;
                        border:1px solid #cbd5e1;
                        border-left:4px solid #2563eb;
                        border-radius:8px;
                        background:#f8fafc;">

            <h3 style="margin-top:0;">Reviewer Comments</h3>

            <p class="abstract-content"
               style="white-space:pre-wrap; margin-bottom:12px;">
                ${escapeHTML(comments)}
            </p>

            <p class="submission-meta">
                <strong>Review Date:</strong> ${reviewDate}
            </p>

        </section>
    `;
}


/* =========================================================
   5. MODIFY / CORRECT ELIGIBILITY
========================================================= */

function canModifySubmission(status) {
    const allowedStatuses = [
        "submitted",
        "under_review",
        "revision_required"
    ];

    return allowedStatuses.includes(
        String(status || "").trim().toLowerCase()
    );
}


/* =========================================================
   6. RESUBMISSION ELIGIBILITY
========================================================= */

function canResubmitPDF(status) {
    const normalizedStatus = String(status || "")
        .trim()
        .toLowerCase();

    return normalizedStatus !== "accepted" &&
        normalizedStatus !== "withdrawn";
}


/* =========================================================
   6A. WITHDRAWAL ELIGIBILITY
========================================================= */

function canWithdrawSubmission(status) {
    return String(status || "")
        .trim()
        .toLowerCase() !== "withdrawn";
}


/* =========================================================
   7. DISPLAY SUBMISSION CARD
========================================================= */

function displaySubmission(submission) {
    const keywords = Array.isArray(submission.keywords)
        ? submission.keywords.join(", ")
        : "";

    const reference = escapeHTML(
        submission.reference_no || "Reference pending"
    );

    const title = escapeHTML(submission.title);
    const category = escapeHTML(submission.category);
    const subcategory = escapeHTML(submission.subcategory || "");
    const abstractText = escapeHTML(submission.abstract_text);

    const date = escapeHTML(
        formatDate(submission.submitted_at)
    );

    const status = escapeHTML(
        displayStatus(submission.status)
    );

    const safeKeywords = escapeHTML(keywords);

    const pdfSection =
        submission.pdfViewUrl && submission.pdfDownloadUrl
            ? `
                <div class="dashboard-actions">

                    <a class="primary-action"
                       href="${escapeHTML(submission.pdfViewUrl)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        View PDF
                    </a>

                    <a class="secondary-action"
                       href="${escapeHTML(submission.pdfDownloadUrl)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Download PDF
                    </a>

                </div>
            `
            : `
                <p class="submission-meta">
                    PDF link is currently unavailable.
                </p>
            `;

    const authorsSection = displayCoAuthors(
        submission.coAuthors
    );

    const reviewerSection = displayReviewerComments(
        submission
    );

    const modifyButton = canModifySubmission(submission.status)
        ? `
            <div class="dashboard-actions"
                 style="margin-top:15px;">

                <button type="button"
                        class="primary-action"
                        data-edit-submission-id="${escapeHTML(submission.id)}">
                    Modify / Correct
                </button>

            </div>
        `
        : "";

    const resubmitButton = canResubmitPDF(submission.status)
        ? `
            <div class="dashboard-actions"
                 style="margin-top:12px;">

                <button type="button"
                        class="secondary-action"
                        data-resubmit-submission-id="${escapeHTML(submission.id)}">
                    Resubmit Revised PDF
                </button>

            </div>
          `
        : String(submission.status || "").trim().toLowerCase() === "withdrawn"
            ? `
                <p class="submission-meta" style="margin-top:15px;">
                    PDF resubmission is unavailable because this abstract has been withdrawn.
                </p>
              `
            : `
                <p class="submission-meta"
                   style="margin-top:15px;">
                    PDF updates are not available after acceptance.
                </p>
              `;

    const withdrawButton = canWithdrawSubmission(submission.status)
        ? `
            <div class="dashboard-actions" style="margin-top:12px;">
                <button type="button"
                        class="secondary-action"
                        data-withdraw-submission-id="${escapeHTML(submission.id)}">
                    Withdraw Abstract
                </button>
            </div>
          `
        : `
            <p class="submission-meta" style="margin-top:15px;">
                This abstract has been withdrawn.
            </p>
          `;

    return `
        <article class="submission-card">

            <div class="submission-top">

                <div class="reference-number">
                    Reference Number: ${reference}
                </div>

                <span class="status-badge">
                    ${status}
                </span>

            </div>

            <h2>${title}</h2>

            <p class="submission-meta">
                <strong>Category:</strong>
                ${category || "Not specified"}
            </p>

            <p class="submission-meta">
                <strong>Topic / Subcategory:</strong>
                ${subcategory || "Not specified"}
            </p>

            <p class="submission-meta">
                <strong>Submission Date:</strong>
                ${date}
            </p>

            <div>
                <strong>Abstract:</strong>

                <p class="abstract-content">
                    ${abstractText}
                </p>
            </div>

            <p class="keywords">
                <strong>Keywords:</strong>
                ${safeKeywords || "Not specified"}
            </p>

            ${authorsSection}

            ${pdfSection}

            ${reviewerSection}

            ${modifyButton}

            ${resubmitButton}

            ${withdrawButton}

        </article>
    `;
}


/* =========================================================
   8. LOAD SUBMISSION DETAILS
========================================================= */

async function loadDashboard() {
    try {
        showDashboardMessage("Loading your submissions...");
        submissionsList.innerHTML = "";

        const {
            data: { session },
            error: sessionError
        } = await supabase.auth.getSession();

        if (sessionError || !session) {
            window.location.href = "login.html";
            return;
        }

        const user = session.user;

        const authorName =
            user.user_metadata?.full_name ||
            user.user_metadata?.name ||
            "Author";

        authorInfo.textContent =
            `Welcome, ${authorName} | ${user.email}`;

        const { data: submissions, error } = await supabase
            .from("submissions")
            .select(`
                id,
                reference_no,
                title,
                category,
                subcategory,
                abstract_text,
                keywords,
                status,
                submitted_at,
                reviewer_comments,
                reviewed_at
            `)
            .eq("author_id", user.id)
            .order("submitted_at", { ascending: false });

        if (error) {
            console.error("Dashboard query error:", error);

            showDashboardMessage(
                "Unable to load submissions. Please refresh the page.",
                true
            );

            return;
        }

        if (!submissions || submissions.length === 0) {
            showDashboardMessage(
                "You have not submitted any abstracts yet. Select 'Submit New Abstract' to begin."
            );

            return;
        }

        const completeSubmissions = await Promise.all(
            submissions.map(async submission => {

                const {
                    data: authors,
                    error: authorError
                } = await supabase
                    .from("co_authors")
                    .select(`
                        full_name,
                        email,
                        affiliation,
                        country,
                        author_order,
                        is_presenting_author
                    `)
                    .eq("submission_id", submission.id)
                    .order("author_order", { ascending: true });

                if (authorError) {
                    console.error(
                        "Co-author query error:",
                        authorError
                    );
                }

                const {
                    data: fileRecord,
                    error: fileError
                } = await supabase
                    .from("submission_files")
                    .select(`
                        storage_path,
                        original_filename,
                        version
                    `)
                    .eq("submission_id", submission.id)
                    .order("version", { ascending: false })
                    .limit(1)
                    .maybeSingle();

                if (fileError) {
                    console.error("PDF record error:", fileError);
                }

                let pdfViewUrl = null;
                let pdfDownloadUrl = null;

                if (fileRecord) {

                    const {
                        data: viewData,
                        error: viewError
                    } = await supabase.storage
                        .from("abstract-pdfs")
                        .createSignedUrl(
                            fileRecord.storage_path,
                            300
                        );

                    if (viewError) {
                        console.error(
                            "PDF viewing link error:",
                            viewError
                        );
                    } else {
                        pdfViewUrl = viewData.signedUrl;
                    }

                    const {
                        data: downloadData,
                        error: downloadError
                    } = await supabase.storage
                        .from("abstract-pdfs")
                        .createSignedUrl(
                            fileRecord.storage_path,
                            300,
                            {
                                download:
                                    fileRecord.original_filename || true
                            }
                        );

                    if (downloadError) {
                        console.error(
                            "PDF download link error:",
                            downloadError
                        );
                    } else {
                        pdfDownloadUrl = downloadData.signedUrl;
                    }
                }

                return {
                    ...submission,
                    coAuthors: authorError ? [] : (authors || []),
                    pdfViewUrl,
                    pdfDownloadUrl
                };
            })
        );

        hideDashboardMessage();

        submissionsList.innerHTML = completeSubmissions
            .map(displaySubmission)
            .join("");

    } catch (error) {
        console.error("Unexpected dashboard error:", error);

        showDashboardMessage(
            "An unexpected error occurred while loading your dashboard.",
            true
        );
    }
}


/* =========================================================
   9. EDIT MODAL MESSAGE
========================================================= */

function showEditMessage(message, isError = false) {
    if (!editFormMessage) return;

    editFormMessage.style.display = "block";
    editFormMessage.textContent = message;

    editFormMessage.style.color = isError ? "#b91c1c" : "#166534";
    editFormMessage.style.background = isError ? "#fef2f2" : "#f0fdf4";
    editFormMessage.style.padding = "12px";
    editFormMessage.style.borderRadius = "6px";
    editFormMessage.style.marginTop = "12px";
}

function clearEditMessage() {
    if (!editFormMessage) return;

    editFormMessage.style.display = "none";
    editFormMessage.textContent = "";
}


/* =========================================================
   10. AUTHOR ROW CREATION
========================================================= */

function createAuthorRow(author = {}) {
    const row = document.createElement("div");

    row.className = "edit-author-row";

    row.style.cssText = `
        border: 1px solid #dbe2ea;
        padding: 14px;
        margin: 12px 0;
        border-radius: 8px;
        display: grid;
        gap: 9px;
    `;

    row.innerHTML = `
        <label>
            Author Full Name
            <input type="text"
                   class="author-name"
                   data-field="full_name"
                   maxlength="200"
                   required>
        </label>

        <label>
            Email
            <input type="email"
                   class="author-email"
                   data-field="email"
                   maxlength="254">
        </label>

        <label>
            Affiliation
            <input type="text"
                   class="author-affiliation"
                   data-field="affiliation"
                   maxlength="300">
        </label>

        <label>
            Country
            <input type="text"
                   class="author-country"
                   data-field="country"
                   maxlength="100">
        </label>

        <label>
            Presenting Author
            <select class="author-presenter"
                    data-field="is_presenting_author">
                <option value="false">No</option>
                <option value="true">Yes</option>
            </select>
        </label>

        <button type="button"
                class="remove-author-btn secondary-action">
            Remove Author
        </button>
    `;

    row.querySelector('[data-field="full_name"]').value =
        author.full_name || "";

    row.querySelector('[data-field="email"]').value =
        author.email || "";

    row.querySelector('[data-field="affiliation"]').value =
        author.affiliation || "";

    row.querySelector('[data-field="country"]').value =
        author.country || "";

    row.querySelector('[data-field="is_presenting_author"]').value =
        author.is_presenting_author ? "true" : "false";

    return row;
}


/* =========================================================
   11. OPEN EDIT MODAL
========================================================= */

function openEditModal(submission, opener) {
    if (!editModal || !editForm) {
        alert("Edit modal elements are missing from dashboard.html.");
        return;
    }

    if (!canModifySubmission(submission.status)) {
        alert("This submission cannot currently be modified.");
        return;
    }

    editModalOpener = opener || null;

    clearEditMessage();

    editSubmissionId.value = submission.id;
    editTitle.value = submission.title || "";
    editCategory.value = submission.category || "";

    populateEditSubcategories(submission.subcategory || "");

    editAbstract.value = submission.abstract_text || "";

    editKeywords.value = Array.isArray(submission.keywords)
        ? submission.keywords.join(", ")
        : "";

    editAuthorsList.innerHTML = "";

    const authors = submission.coAuthors || [];

    if (authors.length > 0) {
        [...authors]
            .sort((a, b) => (a.author_order || 0) - (b.author_order || 0))
            .forEach(author => {
                editAuthorsList.appendChild(createAuthorRow(author));
            });
    } else {
        editAuthorsList.appendChild(createAuthorRow());
    }

    editModal.classList.add("open");
    editModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    setTimeout(() => {
        editTitle.focus();
    }, 0);
}


/* =========================================================
   12. CLOSE EDIT MODAL
========================================================= */

function closeEditModal() {
    if (!editModal) return;

    if (
        editModalOpener &&
        document.contains(editModalOpener)
    ) {
        editModalOpener.focus();
    } else if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
    }

    editModal.classList.remove("open");
    editModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    clearEditMessage();

    editModalOpener = null;
}


/* =========================================================
   13. ADD / REMOVE AUTHORS
========================================================= */

if (addAuthorBtn && editAuthorsList) {
    addAuthorBtn.addEventListener("click", () => {
        const currentRows =
            editAuthorsList.querySelectorAll(".edit-author-row");

        if (currentRows.length >= 20) {
            showEditMessage(
                "A maximum of 20 authors is allowed.",
                true
            );
            return;
        }

        editAuthorsList.appendChild(createAuthorRow());
    });
}

if (editAuthorsList) {
    editAuthorsList.addEventListener("click", event => {
        const removeButton = event.target.closest(".remove-author-btn");

        if (!removeButton) return;

        const rows =
            editAuthorsList.querySelectorAll(".edit-author-row");

        if (rows.length <= 1) {
            showEditMessage(
                "At least one author must remain.",
                true
            );
            return;
        }

        removeButton.closest(".edit-author-row").remove();

        clearEditMessage();
    });
}


/* =========================================================
   14. COLLECT AUTHOR INFORMATION
========================================================= */

function collectAuthors() {
    const rows = [
        ...editAuthorsList.querySelectorAll(".edit-author-row")
    ];

    return rows.map(row => ({
        full_name: row.querySelector('[data-field="full_name"]').value.trim(),

        email: row.querySelector('[data-field="email"]').value.trim(),

        affiliation: row.querySelector('[data-field="affiliation"]').value.trim(),

        country: row.querySelector('[data-field="country"]').value.trim(),

        is_presenting_author:
            row.querySelector('[data-field="is_presenting_author"]').value === "true"
    }));
}


/* =========================================================
   15. READ EDGE FUNCTION ERROR DETAILS
========================================================= */

async function getFunctionErrorDetails(error) {
    if (!error) return "";

    console.error("Edge Function error object:", error);

    if (error.context) {
        try {
            const response = error.context.clone
                ? error.context.clone()
                : error.context;

            if (typeof response.json === "function") {
                const body = await response.json();

                console.error("Edge Function error response:", body);

                return (
                    body.error ||
                    body.message ||
                    body.details ||
                    JSON.stringify(body)
                );
            }

            return String(response);
        } catch (parseError) {
            console.error(
                "Could not parse Edge Function error response:",
                parseError
            );
        }
    }

    return error.message || "Unknown server error.";
}


/* =========================================================
   16. SAVE CORRECTIONS
========================================================= */

async function saveCorrections(event) {
    event.preventDefault();

    if (!editForm) return;

    clearEditMessage();

    const originalButtonText = saveEditBtn
        ? saveEditBtn.textContent
        : "Save Corrections";

    try {
        const submissionId = editSubmissionId.value.trim();

        const title = editTitle.value.trim();
        const category = editCategory.value.trim();
        const subcategory = editSubcategory?.value.trim() || "";
        const abstractText = editAbstract.value.trim();

        const keywords = editKeywords.value
            .split(/[,;\n]/)
            .map(keyword => keyword.trim())
            .filter(Boolean);

        const authors = collectAuthors();

        if (!submissionId) {
            throw new Error("Submission reference is missing.");
        }

        if (!title || title.length > 300) {
            throw new Error(
                "Title is required and must not exceed 300 characters."
            );
        }

        if (!category || !Object.prototype.hasOwnProperty.call(CATEGORY_TOPICS, category)) {
            throw new Error("Please select a valid category.");
        }

        if (!subcategory || !CATEGORY_TOPICS[category].includes(subcategory)) {
            throw new Error("Please select a valid topic / subcategory for the chosen category.");
        }

        if (abstractText.length < 50 || abstractText.length > 10000) {
            throw new Error(
                "Abstract must contain between 50 and 10,000 characters."
            );
        }

        if (keywords.length < 1 || keywords.length > 10) {
            throw new Error(
                "Please provide between 1 and 10 keywords."
            );
        }

        if (keywords.some(keyword => keyword.length > 60)) {
            throw new Error(
                "Each keyword must not exceed 60 characters."
            );
        }

        if (authors.length < 1 || authors.length > 20) {
            throw new Error(
                "Please provide between 1 and 20 authors."
            );
        }

        if (authors.some(author => !author.full_name)) {
            throw new Error(
                "Please enter the full name of every author."
            );
        }

        if (authors.some(author =>
            author.email &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(author.email)
        )) {
            throw new Error(
                "Please check the email address entered for each author."
            );
        }

        const presenterCount = authors.filter(
            author => author.is_presenting_author
        ).length;

        if (presenterCount !== 1) {
            throw new Error(
                "Exactly one author must be selected as the Presenting Author."
            );
        }

        if (saveEditBtn) {
            saveEditBtn.disabled = true;
            saveEditBtn.textContent = "Saving Corrections...";
        }

        showEditMessage("Saving your corrections. Please wait...");

        const { data, error } = await supabase.functions.invoke(
            "modify-abstract",
            {
                body: {
                    submission_id: submissionId,
                    title,
                    category,
                    subcategory,
                    abstract_text: abstractText,
                    keywords,
                    authors
                }
            }
        );

        console.log("MODIFY FUNCTION RESPONSE:", data);
        console.log("MODIFY FUNCTION ERROR:", error);

        if (error) {
            const details = await getFunctionErrorDetails(error);

            throw new Error(
                details || "The server could not save your corrections."
            );
        }

        if (!data) {
            throw new Error(
                "The server returned an empty response. Please check the Edge Function logs."
            );
        }

        if (data.success !== true) {
            console.error("Unexpected function response:", data);

            throw new Error(
                data.error ||
                data.message ||
                "The server did not confirm that the corrections were saved."
            );
        }

        showEditMessage(
            "Your corrections have been saved successfully."
        );

        console.log(
            "Submission corrections saved:",
            submissionId
        );

        setTimeout(async () => {
            closeEditModal();
            await loadDashboard();
        }, 900);

    } catch (error) {
        console.error("Correction error:", error);

        showEditMessage(
            error.message || "The corrections could not be saved.",
            true
        );

    } finally {
        if (saveEditBtn) {
            saveEditBtn.disabled = false;
            saveEditBtn.textContent = originalButtonText;
        }
    }
}


/* =========================================================
   17. AUTHOR ABSTRACT WITHDRAWAL
========================================================= */

async function withdrawSubmission(submissionId, button) {
    if (!submissionId) {
        alert("Submission reference is missing.");
        return;
    }

    const reasonInput = window.prompt(
        "Please enter the reason for withdrawing this abstract.\n\n" +
        "Your reason will be recorded in the submission history."
    );

    if (reasonInput === null) return;

    const reason = reasonInput.trim();

    if (!reason) {
        alert("A withdrawal reason is required. The abstract has not been withdrawn.");
        return;
    }

    if (reason.length > 1000) {
        alert("The withdrawal reason must not exceed 1,000 characters.");
        return;
    }

    const confirmation = window.confirm(
        "Are you sure you want to withdraw this abstract?\n\n" +
        "The status will change to Withdrawn immediately.\n" +
        "You will no longer be able to modify the abstract or resubmit its PDF.\n\n" +
        "The abstract and its PDF records will be retained for audit purposes.\n\n" +
        "This action cannot be undone."
    );

    if (!confirmation) return;

    const originalButtonText = button?.textContent || "Withdraw Abstract";

    try {
        if (button) {
            button.disabled = true;
            button.textContent = "Withdrawing...";
        }

        const { data, error } = await supabase.functions.invoke(
            "withdraw-abstract",
            {
                body: {
                    submission_id: submissionId,
                    reason
                }
            }
        );

        console.log("WITHDRAW FUNCTION RESPONSE:", data);
        console.log("WITHDRAW FUNCTION ERROR:", error);

        if (error) {
            const details = await getFunctionErrorDetails(error);
            throw new Error(
                details || "The abstract could not be withdrawn."
            );
        }

        if (!data || data.success !== true) {
            throw new Error(
                data?.error ||
                data?.message ||
                "The server did not confirm the withdrawal."
            );
        }

        alert(
            "Your abstract has been withdrawn successfully.\n\n" +
            "Withdrawal reason has been submitted for the record."
        );

        await loadDashboard();

    } catch (error) {
        console.error("Abstract withdrawal error:", error);

        alert(
            error.message ||
            "An error occurred while withdrawing the abstract."
        );

    } finally {
        if (button) {
            button.disabled = false;
            button.textContent = originalButtonText;
        }
    }
}


/* =========================================================
   18. REVISED PDF VALIDATION
========================================================= */

async function validateRevisedPDF(file) {
    if (!(file instanceof File)) {
        throw new Error("Please select a PDF file.");
    }

    if (file.size <= 0 || file.size > MAX_PDF_SIZE) {
        throw new Error(
            "PDF must be greater than 0 and no larger than 10 MB."
        );
    }

    if (file.type !== "application/pdf") {
        throw new Error("Only PDF files are allowed.");
    }

    const firstBytes = await file.slice(0, 5).arrayBuffer();

    const signature = new TextDecoder().decode(firstBytes);

    if (signature !== "%PDF-") {
        throw new Error("The selected file is not a valid PDF.");
    }
}


/* =========================================================
   19. RESUBMIT REVISED PDF
========================================================= */

async function resubmitRevisedPDF(submissionId, button) {
    if (!submissionId) {
        alert("Submission reference is missing.");
        return;
    }

    const fileInput = document.createElement("input");

    fileInput.type = "file";
    fileInput.accept = ".pdf,application/pdf";
    fileInput.style.display = "none";

    document.body.appendChild(fileInput);

    fileInput.addEventListener("change", async () => {
        const selectedFile = fileInput.files?.[0];

        if (!selectedFile) {
            fileInput.remove();
            return;
        }

        const originalButtonText = button.textContent;

        try {
            button.disabled = true;
            button.textContent = "Validating PDF...";

            await validateRevisedPDF(selectedFile);

            const confirmation = window.confirm(
                "You are about to upload a revised PDF for this abstract.\n\n" +
                "The new PDF will become the latest version and the submission " +
                "status will change to Submitted.\n\n" +
                "Do you want to continue?"
            );

            if (!confirmation) {
                return;
            }

            button.textContent = "Uploading PDF...";

            const formData = new FormData();

            formData.append("submission_id", submissionId);
            formData.append("pdf", selectedFile);

            const { data, error } = await supabase.functions.invoke(
                "resubmit-abstract",
                {
                    body: formData
                }
            );

            console.log("RESUBMIT FUNCTION RESPONSE:", data);
            console.log("RESUBMIT FUNCTION ERROR:", error);

            if (error) {
                const details = await getFunctionErrorDetails(error);

                throw new Error(
                    details || "The revised PDF could not be uploaded."
                );
            }

            if (!data) {
                throw new Error(
                    "The server returned an empty response."
                );
            }

            if (data.success !== true) {
                throw new Error(
                    data.message ||
                    data.error ||
                    "The server did not confirm the PDF upload."
                );
            }

            const version = data.submission?.version;

            alert(
                "Revised PDF uploaded successfully.\n\n" +
                (version ? `PDF Version: ${version}\n` : "") +
                "Submission Status: Submitted"
            );

            await loadDashboard();

        } catch (error) {
            console.error("PDF resubmission error:", error);

            alert(
                error.message ||
                "An error occurred while uploading the revised PDF."
            );

        } finally {
            button.disabled = false;
            button.textContent = originalButtonText;
            fileInput.remove();
        }
    });

    fileInput.addEventListener("cancel", () => {
        fileInput.remove();
    });

    fileInput.click();
}


/* =========================================================
   20. EDIT FORM EVENT
========================================================= */

initializeEditCategoryControls();

if (editForm) {
    editForm.addEventListener("submit", saveCorrections);
}


/* =========================================================
   21. SUBMISSION BUTTON EVENTS
========================================================= */

if (submissionsList) {
    submissionsList.addEventListener("click", async event => {

        const editButton = event.target.closest(
            "[data-edit-submission-id]"
        );

        if (editButton) {
            const submissionId =
                editButton.getAttribute("data-edit-submission-id");

            editButton.disabled = true;

            try {
                const { data: submission, error } = await supabase
                    .from("submissions")
                    .select(`
                        id,
                        title,
                        category,
                        subcategory,
                        abstract_text,
                        keywords,
                        status
                    `)
                    .eq("id", submissionId)
                    .single();

                if (error) throw error;

                const {
                    data: authors,
                    error: authorsError
                } = await supabase
                    .from("co_authors")
                    .select(`
                        full_name,
                        email,
                        affiliation,
                        country,
                        author_order,
                        is_presenting_author
                    `)
                    .eq("submission_id", submissionId)
                    .order("author_order", { ascending: true });

                if (authorsError) throw authorsError;

                submission.coAuthors = authors || [];

                openEditModal(submission, editButton);

            } catch (error) {
                console.error(
                    "Unable to open submission for editing:",
                    error
                );

                alert(
                    error.message ||
                    "Unable to open this submission for editing."
                );

            } finally {
                editButton.disabled = false;
            }

            return;
        }

        const resubmitButton = event.target.closest(
            "[data-resubmit-submission-id]"
        );

        if (resubmitButton) {
            const submissionId =
                resubmitButton.getAttribute(
                    "data-resubmit-submission-id"
                );

            await resubmitRevisedPDF(
                submissionId,
                resubmitButton
            );

            return;
        }

        const withdrawButton = event.target.closest(
            "[data-withdraw-submission-id]"
        );

        if (withdrawButton) {
            const submissionId =
                withdrawButton.getAttribute(
                    "data-withdraw-submission-id"
                );

            await withdrawSubmission(
                submissionId,
                withdrawButton
            );
        }
    });
}


/* =========================================================
   22. CLOSE MODAL BUTTONS
========================================================= */

if (closeEditModalBtn) {
    closeEditModalBtn.addEventListener("click", closeEditModal);
}

if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", closeEditModal);
}

if (editModal) {
    editModal.addEventListener("click", event => {
        if (event.target === editModal) {
            closeEditModal();
        }
    });
}

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        editModal &&
        editModal.classList.contains("open")
    ) {
        closeEditModal();
    }
});


/* =========================================================
   23. REFRESH DASHBOARD
========================================================= */

if (refreshBtn) {
    refreshBtn.addEventListener("click", loadDashboard);
}


/* =========================================================
   24. SIGN OUT
========================================================= */

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        logoutBtn.disabled = true;

        try {
            const { error } = await supabase.auth.signOut();

            if (error) {
                console.error("Sign-out error:", error);

                alert("Unable to sign out. Please try again.");

                logoutBtn.disabled = false;
                return;
            }

            window.location.href = "login.html";

        } catch (error) {
            console.error("Unexpected sign-out error:", error);

            alert("An unexpected error occurred while signing out.");

            logoutBtn.disabled = false;
        }
    });
}


/* =========================================================
   25. INITIALIZE DASHBOARD
========================================================= */

loadDashboard();