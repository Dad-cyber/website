
// import { supabase } from "./supabase-config.js";

// const $ = id => document.getElementById(id);
// const state = { submissions: [], authors: new Map(), files: new Map(), busy: new Set() };
// const labels = { submitted: "Submitted", under_review: "Under Review", accepted: "Accepted", rejected: "Rejected", revision_required: "Revision Required" };

// function esc(v = "") { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
// function message(text = "", type = "") { $("message").innerHTML = text ? `<div class="notice ${type}">${esc(text)}</div>` : ""; }
// function date(v) { return v ? new Date(v).toLocaleString() : "Not recorded"; }
// function bytes(v) { if (v == null) return ""; const n = Number(v); return n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`; }

// async function verifyAdmin() {
//     const { data, error } = await supabase.auth.getSession();
//     if (error) throw error;
//     if (!data.session) { location.replace("login.html"); return false; }

//     const { data: isAdmin, error: checkError } = await supabase.rpc("is_admin");
//     if (checkError) throw checkError;

//     if (isAdmin !== true) {
//         $("submissionList").innerHTML = '<div class="empty">Access denied. This account is not authorised to use the admin dashboard.</div>';
//         $("refreshBtn").disabled = $("exportBtn").disabled = true;
//         return false;
//     }

//     return true;
// }

// async function load() {
//     message();
//     $("submissionList").innerHTML = '<div class="empty">Loading submissions…</div>';

//     const { data: subs, error } = await supabase.from("submissions")
//         .select("id,reference_no,author_id,title,category,abstract_text,keywords,status,submitted_at,created_at,reviewer_comments,reviewed_at,reviewed_by")
//         .order("submitted_at", { ascending: false, nullsFirst: false })
//         .order("created_at", { ascending: false });

//     if (error) throw error;

//     state.submissions = subs || [];
//     state.authors.clear();
//     state.files.clear();

//     if (state.submissions.length) {
//         const ids = state.submissions.map(s => s.id);

//         const [ar, fr] = await Promise.all([
//             supabase.from("co_authors")
//                 .select("id,submission_id,full_name,email,affiliation,country,author_order,is_presenting_author")
//                 .in("submission_id", ids)
//                 .order("author_order"),

//             supabase.from("submission_files")
//                 .select("id,submission_id,storage_path,original_filename,file_size,mime_type,version,uploaded_at")
//                 .in("submission_id", ids)
//                 .order("version", { ascending: false })
//         ]);

//         if (ar.error) throw ar.error;
//         if (fr.error) throw fr.error;

//         (ar.data || []).forEach(a => {
//             const list = state.authors.get(a.submission_id) || [];
//             list.push(a);
//             state.authors.set(a.submission_id, list);
//         });

//         const signed = await Promise.all((fr.data || []).map(async f => {
//             const { data, error } = await supabase.storage
//                 .from("abstract-pdfs")
//                 .createSignedUrl(f.storage_path, 300);

//             return { ...f, url: error ? null : data?.signedUrl || null };
//         }));

//         signed.forEach(f => {
//             const list = state.files.get(f.submission_id) || [];
//             list.push(f);
//             state.files.set(f.submission_id, list);
//         });
//     }

//     $("statTotal").textContent = state.submissions.length;
//     $("statSubmitted").textContent = state.submissions.filter(s => s.status === "submitted").length;
//     $("statReview").textContent = state.submissions.filter(s => s.status === "under_review").length;
//     $("statDecision").textContent = state.submissions.filter(s => ["accepted", "rejected"].includes(s.status)).length;

//     const old = $("categoryFilter").value;
//     const cats = [...new Set(state.submissions.map(s => s.category).filter(Boolean))].sort();

//     $("categoryFilter").innerHTML = '<option value="">All categories</option>' +
//         cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");

//     if (cats.includes(old)) $("categoryFilter").value = old;

//     render();
// }

// function filtered() {
//     const q = $("searchInput").value.trim().toLowerCase();
//     const st = $("statusFilter").value;
//     const cat = $("categoryFilter").value;

//     return state.submissions.filter(s => {
//         if (st && s.status !== st) return false;
//         if (cat && s.category !== cat) return false;
//         if (!q) return true;

//         const authors = state.authors.get(s.id) || [];

//         const hay = [
//             s.reference_no, s.title, s.category, s.abstract_text, s.author_id,
//             ...(s.keywords || []),
//             ...authors.flatMap(a => [a.full_name, a.email, a.affiliation, a.country])
//         ].join(" ").toLowerCase();

//         return hay.includes(q);
//     });
// }

// /* -------------------------------------------------------
//    PDF DISPLAY
//    Latest PDF is visible by default.
//    Previous PDF versions are inside a collapsed details
//    section and can be opened when required.
// ------------------------------------------------------- */

// function renderPdfSection(files) {
//     if (!files.length) {
//         return '<p class="meta">No PDF record found.</p>';
//     }

//     // Files are already ordered by version descending.
//     const latest = files[0];
//     const history = files.slice(1);

//     const latestHtml = `
//         <div class="latest-pdf">
//             ${latest.url
//             ? `<a href="${esc(latest.url)}" target="_blank" rel="noopener noreferrer">${esc(latest.original_filename)}</a>`
//             : esc(latest.original_filename + " (link unavailable)")}

//             <span class="meta">
//                 · Latest version (v${esc(latest.version)})
//                 ${latest.file_size ? `· ${esc(bytes(latest.file_size))}` : ""}
//                 · Uploaded: ${esc(date(latest.uploaded_at))}
//             </span>
//         </div>
//     `;

//     if (!history.length) {
//         return latestHtml;
//     }

//     const historyHtml = history.map(f => `
//         <li>
//             ${f.url
//             ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.original_filename)}</a>`
//             : esc(f.original_filename + " (link unavailable)")}

//             <span class="meta">
//                 · v${esc(f.version)}
//                 ${f.file_size ? `· ${esc(bytes(f.file_size))}` : ""}
//                 · Uploaded: ${esc(date(f.uploaded_at))}
//             </span>
//         </li>
//     `).join("");

//     return `
//         ${latestHtml}

//         <details class="pdf-history">
//             <summary>
//                 View PDF History (${history.length} previous ${history.length === 1 ? "version" : "versions"})
//             </summary>

//             <ul class="files pdf-history-list">
//                 ${historyHtml}
//             </ul>
//         </details>
//     `;
// }

// function render() {
//     const rows = filtered();

//     $("resultCount").textContent = `${rows.length} of ${state.submissions.length} submissions`;

//     if (!rows.length) {
//         $("submissionList").innerHTML = '<div class="empty">No submissions match the current search or filters.</div>';
//         return;
//     }

//     $("submissionList").innerHTML = rows.map(s => {
//         const authors = state.authors.get(s.id) || [];
//         const files = state.files.get(s.id) || [];
//         const keywords = s.keywords || [];

//         const opts = Object.entries(labels).map(([v, l]) =>
//             `<option value="${v}" ${s.status === v ? "selected" : ""}>${l}</option>`
//         ).join("");

//         return `<article class="card">
//             <div class="head">
//                 <div>
//                     <div class="ref">${esc(s.reference_no || "Reference pending")}</div>
//                     <h3>${esc(s.title)}</h3>
//                     <div class="meta">Category: ${esc(s.category)} · Submitted: ${esc(date(s.submitted_at || s.created_at))}</div>
//                     <div class="meta">Submitting account UUID: ${esc(s.author_id)}</div>
//                 </div>
//                 <span class="pill ${esc(s.status)}">${esc(labels[s.status] || s.status || "Unknown")}</span>
//             </div>

//             <div class="body">
//                 <div>
//                     <h4 class="section">Abstract</h4>
//                     <div class="abstract">${esc(s.abstract_text)}</div>

//                     <h4 class="section" style="margin-top:14px">Keywords</h4>
//                     ${keywords.length
//                 ? keywords.map(k => `<span class="keyword">${esc(k)}</span>`).join("")
//                 : '<span class="meta">No keywords</span>'}
//                 </div>

//                 <div>
//                     <h4 class="section">Authors</h4>

//                     ${authors.length
//                 ? `<ol class="authors">${authors.map(a => `
//                             <li>
//                                 <strong>${esc(a.full_name)}</strong>
//                                 ${a.is_presenting_author ? '<span class="presenter">· PRESENTING AUTHOR</span>' : ""}
//                                 ${a.email ? `<br><span class="meta">${esc(a.email)}</span>` : ""}
//                                 ${a.affiliation ? `<br><span class="meta">${esc(a.affiliation)}</span>` : ""}
//                                 ${a.country ? `<br><span class="meta">${esc(a.country)}</span>` : ""}
//                             </li>
//                         `).join("")}</ol>`
//                 : '<p class="meta">No author records found.</p>'}

//                     <h4 class="section" style="margin-top:14px">Submitted PDF</h4>

//                     ${renderPdfSection(files)}
//                 </div>
//             </div>

//             <div class="review">
//                 <h4 class="section">Review decision and comments</h4>

//                 <form class="review-form" data-id="${esc(s.id)}">
//                     <div class="reviewgrid">
//                         <div class="field">
//                             <label>Status</label>
//                             <select name="status" required>${opts}</select>
//                         </div>

//                         <div class="field">
//                             <label>Reviewer comments</label>
//                             <textarea name="comments" placeholder="Enter feedback for the author…">${esc(s.reviewer_comments || "")}</textarea>
//                         </div>

//                         <button class="primary" type="submit" ${state.busy.has(s.id) ? "disabled" : ""}>
//                             ${state.busy.has(s.id) ? "Saving…" : "Save review"}
//                         </button>
//                     </div>
//                 </form>

//                 <div class="meta">
//                     ${s.reviewed_at
//                 ? `Last reviewed: ${esc(date(s.reviewed_at))} · Reviewer UUID: ${esc(s.reviewed_by || "Unavailable")}`
//                 : "Not reviewed yet"}
//                 </div>
//             </div>
//         </article>`;
//     }).join("");
// }

// async function save(form) {
//     const id = form.dataset.id;

//     if (state.busy.has(id)) return;

//     const status = form.elements.status.value;
//     const comments = form.elements.comments.value.trim();

//     state.busy.add(id);
//     render();

//     const { data, error } = await supabase.rpc("admin_update_submission", {
//         p_submission_id: id,
//         p_new_status: status,
//         p_reviewer_comments: comments || null
//     });

//     state.busy.delete(id);

//     if (error) {
//         message("Review could not be saved: " + error.message, "error");
//         render();
//         return;
//     }

//     if (!data?.success) {
//         message("Database did not confirm the review update.", "error");
//         render();
//         return;
//     }

//     await load();
//     message(`Review saved. New status: ${labels[data.new_status] || data.new_status}.`, "success");
// }

// function csvCell(v) {
//     return '"' + String(v ?? "").replace(/"/g, '""') + '"';
// }

// function exportCSV() {
//     const header = [
//         "Reference Number", "Title", "Category", "Status", "Submitted At",
//         "Submitting Account UUID", "Authors", "Author Emails", "Keywords",
//         "Abstract", "Reviewer Comments", "Reviewed At", "Reviewer UUID"
//     ];

//     const rows = state.submissions.map(s => {
//         const a = state.authors.get(s.id) || [];

//         return [
//             s.reference_no, s.title, s.category, s.status,
//             s.submitted_at || s.created_at, s.author_id,
//             a.map(x => x.full_name).join("; "),
//             a.map(x => x.email || "").filter(Boolean).join("; "),
//             (s.keywords || []).join("; "),
//             s.abstract_text, s.reviewer_comments, s.reviewed_at, s.reviewed_by
//         ];
//     });

//     const csv = [header, ...rows].map(r => r.map(csvCell).join(",")).join("\r\n");

//     const url = URL.createObjectURL(
//         new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" })
//     );

//     const link = document.createElement("a");
//     link.href = url;
//     link.download = "BIO-LOC-2027-submissions.csv";
//     link.click();

//     URL.revokeObjectURL(url);
// }

// async function signOut() {
//     const { error } = await supabase.auth.signOut();

//     if (error) {
//         message(error.message, "error");
//         return;
//     }

//     location.replace("login.html");
// }

// $("searchInput").addEventListener("input", render);
// $("statusFilter").addEventListener("change", render);
// $("categoryFilter").addEventListener("change", render);

// $("submissionList").addEventListener("submit", e => {
//     const form = e.target.closest(".review-form");

//     if (form) {
//         e.preventDefault();
//         save(form);
//     }
// });

// $("refreshBtn").addEventListener("click", async () => {
//     try {
//         await load();
//         message("Submission list refreshed.", "success");
//     } catch (e) {
//         message(e.message, "error");
//     }
// });

// $("exportBtn").addEventListener("click", exportCSV);
// $("signOutBtn").addEventListener("click", signOut);

// (async () => {
//     try {
//         if (await verifyAdmin()) await load();
//     } catch (e) {
//         message(e.message || "Dashboard initialisation failed.", "error");
//         $("submissionList").innerHTML = '<div class="empty">Unable to load the admin dashboard. Check the error above.</div>';
//     }
// })();


import { supabase } from "./supabase-config.js";

const $ = id => document.getElementById(id);
const state = { submissions: [], authors: new Map(), files: new Map(), withdrawals: new Map(), busy: new Set() };
const labels = { submitted: "Submitted", under_review: "Under Review", accepted: "Accepted", rejected: "Rejected", revision_required: "Revision Required", withdrawn: "Withdrawn" };

function esc(v = "") { return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function message(text = "", type = "") { $("message").innerHTML = text ? `<div class="notice ${type}">${esc(text)}</div>` : ""; }
function date(v) { return v ? new Date(v).toLocaleString() : "Not recorded"; }
function bytes(v) { if (v == null) return ""; const n = Number(v); return n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`; }

async function verifyAdmin() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!data.session) { location.replace("login.html"); return false; }

    const { data: isAdmin, error: checkError } = await supabase.rpc("is_admin");
    if (checkError) throw checkError;

    if (isAdmin !== true) {
        $("submissionList").innerHTML = '<div class="empty">Access denied. This account is not authorised to use the admin dashboard.</div>';
        $("refreshBtn").disabled = $("exportBtn").disabled = true;
        return false;
    }

    return true;
}

async function load() {
    message();
    $("submissionList").innerHTML = '<div class="empty">Loading submissions…</div>';

    const { data: subs, error } = await supabase.from("submissions")
        .select("id,reference_no,author_id,title,category,abstract_text,keywords,status,submitted_at,created_at,reviewer_comments,reviewed_at,reviewed_by")
        .order("submitted_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });

    if (error) throw error;

    state.submissions = subs || [];
    state.authors.clear();
    state.files.clear();
    state.withdrawals.clear();

    if (state.submissions.length) {
        const ids = state.submissions.map(s => s.id);
        const withdrawnIds = state.submissions.filter(s => s.status === "withdrawn").map(s => s.id);

        const requests = [
            supabase.from("co_authors")
                .select("id,submission_id,full_name,email,affiliation,country,author_order,is_presenting_author")
                .in("submission_id", ids)
                .order("author_order"),

            supabase.from("submission_files")
                .select("id,submission_id,storage_path,original_filename,file_size,mime_type,version,uploaded_at")
                .in("submission_id", ids)
                .order("version", { ascending: false })
        ];

        // Fetch withdrawal audit details only for withdrawn submissions.
        if (withdrawnIds.length) {
            requests.push(
                supabase.from("submission_history")
                    .select("submission_id,action,old_status,new_status,details,performed_by,created_at")
                    .in("submission_id", withdrawnIds)
                    .eq("action", "author_withdrew")
                    .order("created_at", { ascending: false })
            );
        }

        const results = await Promise.all(requests);
        const [ar, fr, ...historyResults] = results;
        const hr = historyResults[0] || null;

        if (ar.error) throw ar.error;
        if (fr.error) throw fr.error;
        if (hr?.error) throw new Error("Unable to load withdrawal history. Check the admin SELECT policy on submission_history: " + hr.error.message);

        (ar.data || []).forEach(a => {
            const list = state.authors.get(a.submission_id) || [];
            list.push(a);
            state.authors.set(a.submission_id, list);
        });

        const signed = await Promise.all((fr.data || []).map(async f => {
            const { data, error } = await supabase.storage
                .from("abstract-pdfs")
                .createSignedUrl(f.storage_path, 300);

            return { ...f, url: error ? null : data?.signedUrl || null };
        }));

        signed.forEach(f => {
            const list = state.files.get(f.submission_id) || [];
            list.push(f);
            state.files.set(f.submission_id, list);
        });

        (hr?.data || []).forEach(h => {
            // Query is newest-first; retain the latest withdrawal event per submission.
            if (!state.withdrawals.has(h.submission_id)) {
                state.withdrawals.set(h.submission_id, h);
            }
        });
    }

    // Ensure withdrawn submissions can be filtered even if the HTML did not
    // originally include this status option.
    const statusFilter = $("statusFilter");
    if (statusFilter && ![...statusFilter.options].some(o => o.value === "withdrawn")) {
        statusFilter.add(new Option("Withdrawn", "withdrawn"));
    }

    $("statTotal").textContent = state.submissions.length;
    $("statSubmitted").textContent = state.submissions.filter(s => s.status === "submitted").length;
    $("statReview").textContent = state.submissions.filter(s => s.status === "under_review").length;
    $("statDecision").textContent = state.submissions.filter(s => ["accepted", "rejected"].includes(s.status)).length;

    const old = $("categoryFilter").value;
    const cats = [...new Set(state.submissions.map(s => s.category).filter(Boolean))].sort();

    $("categoryFilter").innerHTML = '<option value="">All categories</option>' +
        cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");

    if (cats.includes(old)) $("categoryFilter").value = old;

    render();
}

function filtered() {
    const q = $("searchInput").value.trim().toLowerCase();
    const st = $("statusFilter").value;
    const cat = $("categoryFilter").value;

    return state.submissions.filter(s => {
        if (st && s.status !== st) return false;
        if (cat && s.category !== cat) return false;
        if (!q) return true;

        const authors = state.authors.get(s.id) || [];
        const withdrawal = state.withdrawals.get(s.id);

        const hay = [
            s.reference_no, s.title, s.category, s.abstract_text, s.author_id,
            withdrawal?.details?.reason,
            ...(s.keywords || []),
            ...authors.flatMap(a => [a.full_name, a.email, a.affiliation, a.country])
        ].join(" ").toLowerCase();

        return hay.includes(q);
    });
}

/* -------------------------------------------------------
   PDF DISPLAY
   Latest PDF is visible by default.
   Previous PDF versions are inside a collapsed details
   section and can be opened when required.
------------------------------------------------------- */

function renderPdfSection(files) {
    if (!files.length) {
        return '<p class="meta">No PDF record found.</p>';
    }

    // Files are already ordered by version descending.
    const latest = files[0];
    const history = files.slice(1);

    const latestHtml = `
        <div class="latest-pdf">
            ${latest.url
            ? `<a href="${esc(latest.url)}" target="_blank" rel="noopener noreferrer">${esc(latest.original_filename)}</a>`
            : esc(latest.original_filename + " (link unavailable)")}

            <span class="meta">
                · Latest version (v${esc(latest.version)})
                ${latest.file_size ? `· ${esc(bytes(latest.file_size))}` : ""}
                · Uploaded: ${esc(date(latest.uploaded_at))}
            </span>
        </div>
    `;

    if (!history.length) {
        return latestHtml;
    }

    const historyHtml = history.map(f => `
        <li>
            ${f.url
            ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.original_filename)}</a>`
            : esc(f.original_filename + " (link unavailable)")}

            <span class="meta">
                · v${esc(f.version)}
                ${f.file_size ? `· ${esc(bytes(f.file_size))}` : ""}
                · Uploaded: ${esc(date(f.uploaded_at))}
            </span>
        </li>
    `).join("");

    return `
        ${latestHtml}

        <details class="pdf-history">
            <summary>
                View PDF History (${history.length} previous ${history.length === 1 ? "version" : "versions"})
            </summary>

            <ul class="files pdf-history-list">
                ${historyHtml}
            </ul>
        </details>
    `;
}

function render() {
    const rows = filtered();

    $("resultCount").textContent = `${rows.length} of ${state.submissions.length} submissions`;

    if (!rows.length) {
        $("submissionList").innerHTML = '<div class="empty">No submissions match the current search or filters.</div>';
        return;
    }

    $("submissionList").innerHTML = rows.map(s => {
        const authors = state.authors.get(s.id) || [];
        const files = state.files.get(s.id) || [];
        const keywords = s.keywords || [];
        const withdrawal = state.withdrawals.get(s.id);

        const opts = Object.entries(labels)
            .filter(([v]) => v !== "withdrawn")
            .map(([v, l]) =>
                `<option value="${v}" ${s.status === v ? "selected" : ""}>${l}</option>`
            ).join("");

        const withdrawalHtml = s.status === "withdrawn"
            ? `<div class="notice" style="margin-bottom:12px;">
                    <strong>Abstract withdrawn by author</strong>
                    ${withdrawal
                ? `<div style="margin-top:6px;"><strong>Reason:</strong> ${esc(withdrawal.details?.reason || "No reason recorded")}</div>
                           <div class="meta" style="margin-top:4px;">Withdrawn on: ${esc(date(withdrawal.created_at))}</div>
                           <div class="meta">Author account UUID: ${esc(withdrawal.performed_by || s.author_id || "Unavailable")}</div>`
                : `<div class="meta" style="margin-top:6px;">Withdrawal history record is not available.</div>`}
                    <div class="meta" style="margin-top:6px;">Review actions are disabled for withdrawn submissions.</div>
                </div>`
            : "";

        const reviewFormHtml = s.status === "withdrawn"
            ? ""
            : `<form class="review-form" data-id="${esc(s.id)}">
                    <div class="reviewgrid">
                        <div class="field">
                            <label>Status</label>
                            <select name="status" required>${opts}</select>
                        </div>

                        <div class="field">
                            <label>Reviewer comments</label>
                            <textarea name="comments" placeholder="Enter feedback for the author…">${esc(s.reviewer_comments || "")}</textarea>
                        </div>

                        <button class="primary" type="submit" ${state.busy.has(s.id) ? "disabled" : ""}>
                            ${state.busy.has(s.id) ? "Saving…" : "Save review"}
                        </button>
                    </div>
                </form>`;

        return `<article class="card">
            <div class="head">
                <div>
                    <div class="ref">${esc(s.reference_no || "Reference pending")}</div>
                    <h3>${esc(s.title)}</h3>
                    <div class="meta">Category: ${esc(s.category)} · Submitted: ${esc(date(s.submitted_at || s.created_at))}</div>
                    <div class="meta">Submitting account UUID: ${esc(s.author_id)}</div>
                </div>
                <span class="pill ${esc(s.status)}">${esc(labels[s.status] || s.status || "Unknown")}</span>
            </div>

            <div class="body">
                <div>
                    <h4 class="section">Abstract</h4>
                    <div class="abstract">${esc(s.abstract_text)}</div>

                    <h4 class="section" style="margin-top:14px">Keywords</h4>
                    ${keywords.length
                ? keywords.map(k => `<span class="keyword">${esc(k)}</span>`).join("")
                : '<span class="meta">No keywords</span>'}
                </div>

                <div>
                    <h4 class="section">Authors</h4>

                    ${authors.length
                ? `<ol class="authors">${authors.map(a => `
                            <li>
                                <strong>${esc(a.full_name)}</strong>
                                ${a.is_presenting_author ? '<span class="presenter">· PRESENTING AUTHOR</span>' : ""}
                                ${a.email ? `<br><span class="meta">${esc(a.email)}</span>` : ""}
                                ${a.affiliation ? `<br><span class="meta">${esc(a.affiliation)}</span>` : ""}
                                ${a.country ? `<br><span class="meta">${esc(a.country)}</span>` : ""}
                            </li>
                        `).join("")}</ol>`
                : '<p class="meta">No author records found.</p>'}

                    <h4 class="section" style="margin-top:14px">Submitted PDF</h4>

                    ${renderPdfSection(files)}
                </div>
            </div>

            <div class="review">
                <h4 class="section">Review decision and comments</h4>
                ${withdrawalHtml}
                ${reviewFormHtml}

                <div class="meta">
                    ${s.reviewed_at
                ? `Last reviewed: ${esc(date(s.reviewed_at))} · Reviewer UUID: ${esc(s.reviewed_by || "Unavailable")}`
                : "Not reviewed yet"}
                </div>
            </div>
        </article>`;
    }).join("");
}

async function save(form) {
    const id = form.dataset.id;

    if (state.busy.has(id)) return;
    const currentSubmission = state.submissions.find(s => s.id === id);
    if (currentSubmission?.status === "withdrawn") {
        message("Withdrawn submissions cannot be changed through the review form.", "error");
        return;
    }

    const status = form.elements.status.value;
    const comments = form.elements.comments.value.trim();

    state.busy.add(id);
    render();

    const { data, error } = await supabase.rpc("admin_update_submission", {
        p_submission_id: id,
        p_new_status: status,
        p_reviewer_comments: comments || null
    });

    state.busy.delete(id);

    if (error) {
        message("Review could not be saved: " + error.message, "error");
        render();
        return;
    }

    if (!data?.success) {
        message("Database did not confirm the review update.", "error");
        render();
        return;
    }

    await load();
    message(`Review saved. New status: ${labels[data.new_status] || data.new_status}.`, "success");
}

function csvCell(v) {
    return '"' + String(v ?? "").replace(/"/g, '""') + '"';
}

function exportCSV() {
    const header = [
        "Reference Number", "Title", "Category", "Status", "Submitted At",
        "Submitting Account UUID", "Authors", "Author Emails", "Keywords",
        "Abstract", "Reviewer Comments", "Reviewed At", "Reviewer UUID",
        "Withdrawal Reason", "Withdrawn At", "Withdrawal Performed By"
    ];

    const rows = state.submissions.map(s => {
        const a = state.authors.get(s.id) || [];
        const withdrawal = state.withdrawals.get(s.id);

        return [
            s.reference_no, s.title, s.category, s.status,
            s.submitted_at || s.created_at, s.author_id,
            a.map(x => x.full_name).join("; "),
            a.map(x => x.email || "").filter(Boolean).join("; "),
            (s.keywords || []).join("; "),
            s.abstract_text, s.reviewer_comments, s.reviewed_at, s.reviewed_by,
            withdrawal?.details?.reason || "",
            withdrawal?.created_at || "",
            withdrawal?.performed_by || ""
        ];
    });

    const csv = [header, ...rows].map(r => r.map(csvCell).join(",")).join("\r\n");

    const url = URL.createObjectURL(
        new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "BIO-LOC-2027-submissions.csv";
    link.click();

    URL.revokeObjectURL(url);
}

async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
        message(error.message, "error");
        return;
    }

    location.replace("login.html");
}

$("searchInput").addEventListener("input", render);
$("statusFilter").addEventListener("change", render);
$("categoryFilter").addEventListener("change", render);

$("submissionList").addEventListener("submit", e => {
    const form = e.target.closest(".review-form");

    if (form) {
        e.preventDefault();
        save(form);
    }
});

$("refreshBtn").addEventListener("click", async () => {
    try {
        await load();
        message("Submission list refreshed.", "success");
    } catch (e) {
        message(e.message, "error");
    }
});

$("exportBtn").addEventListener("click", exportCSV);
$("signOutBtn").addEventListener("click", signOut);

(async () => {
    try {
        if (await verifyAdmin()) await load();
    } catch (e) {
        message(e.message || "Dashboard initialisation failed.", "error");
        $("submissionList").innerHTML = '<div class="empty">Unable to load the admin dashboard. Check the error above.</div>';
    }
})();
