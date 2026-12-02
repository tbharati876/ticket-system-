/* ==========================================
   TICKETHUB - SUPPORT TICKET SYSTEM
   JavaScript Functionality
   Storage: Browser LocalStorage
========================================== */

const STORAGE = {
    tickets: "tickethub_tickets",
    agents: "tickethub_agents",
    users: "tickethub_users",
    articles: "tickethub_articles",
    currentUser: "tickethub_current_user"
};

const $ = id => document.getElementById(id);

const getData = (key, fallback = []) => {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
};

const saveData = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

let tickets = getData(STORAGE.tickets);
let agents = getData(STORAGE.agents);
let users = getData(STORAGE.users);
let articles = getData(STORAGE.articles);
let currentUser = getData(STORAGE.currentUser, null);
let selectedTicketId = null;

/* ------------------------------------------
   INITIAL SAMPLE DATA
------------------------------------------ */

function initializeData() {
    if (!localStorage.getItem(STORAGE.users)) {
        users = [
            {
                id: 1,
                name: "Administrator",
                email: "admin@tickethub.com",
                password: "admin123",
                role: "Admin",
                department: "Management"
            },
            {
                id: 2,
                name: "Alice Johnson",
                email: "alice@tickethub.com",
                password: "agent123",
                role: "Agent",
                department: "Technical Support"
            },
            {
                id: 3,
                name: "Bob Williams",
                email: "bob@tickethub.com",
                password: "agent123",
                role: "Agent",
                department: "Customer Service"
            },
            {
                id: 4,
                name: "John Smith",
                email: "john@example.com",
                password: "user123",
                role: "Customer",
                department: "Customer"
            }
        ];
        saveData(STORAGE.users, users);
    }

    if (!localStorage.getItem(STORAGE.agents)) {
        agents = [
            {
                id: 1,
                name: "Alice Johnson",
                email: "alice@tickethub.com",
                department: "Technical Support"
            },
            {
                id: 2,
                name: "Bob Williams",
                email: "bob@tickethub.com",
                department: "Customer Service"
            },
            {
                id: 3,
                name: "Charlie Brown",
                email: "charlie@tickethub.com",
                department: "Billing Support"
            }
        ];
        saveData(STORAGE.agents, agents);
    }

    if (!localStorage.getItem(STORAGE.tickets)) {
        const now = new Date();
        const yesterday = new Date(Date.now() - 86400000);
        const twoDaysAgo = new Date(Date.now() - 172800000);

        tickets = [
            {
                id: 1001,
                subject: "Cannot access my account",
                description: "I have been trying to log in for the past hour but keep getting an error message.",
                category: "Account",
                priority: "High",
                status: "In Progress",
                assignee: "Alice Johnson",
                created_by: "John Smith",
                created_at: twoDaysAgo.toISOString(),
                updated_at: yesterday.toISOString()
            },
            {
                id: 1002,
                subject: "Feature request: Dark mode",
                description: "I would like to request a dark mode feature for better usability at night.",
                category: "Feature",
                priority: "Low",
                status: "New",
                assignee: "Unassigned",
                created_by: "Sarah Johnson",
                created_at: yesterday.toISOString(),
                updated_at: yesterday.toISOString()
            },
            {
                id: 1003,
                subject: "Payment not processed",
                description: "My payment was deducted but the order is still showing as unpaid.",
                category: "Billing",
                priority: "Critical",
                status: "On Hold",
                assignee: "Charlie Brown",
                created_by: "Michael Lee",
                created_at: now.toISOString(),
                updated_at: now.toISOString()
            },
            {
                id: 1004,
                subject: "Application loading slowly",
                description: "The dashboard takes too long to load after signing in.",
                category: "Technical",
                priority: "Medium",
                status: "Resolved",
                assignee: "Bob Williams",
                created_by: "Emma Davis",
                created_at: twoDaysAgo.toISOString(),
                updated_at: now.toISOString()
            }
        ];
        saveData(STORAGE.tickets, tickets);
    }

    if (!localStorage.getItem(STORAGE.articles)) {
        articles = [
            {
                id: 1,
                title: "How to reset your password",
                category: "Account",
                content: "Open the login page, select Forgot Password, enter your registered email address, and follow the instructions sent to your inbox."
            },
            {
                id: 2,
                title: "How to submit a support ticket",
                category: "Support",
                content: "Navigate to Create Ticket, enter a clear subject and description, choose a category and priority, and submit your request."
            },
            {
                id: 3,
                title: "Understanding ticket priorities",
                category: "General",
                content: "Critical tickets require immediate attention. High tickets are urgent, Medium tickets are standard, and Low tickets are general requests."
            },
            {
                id: 4,
                title: "How to track your ticket",
                category: "Support",
                content: "Open All Tickets to view the status of your request. You can see whether it is New, In Progress, On Hold, Resolved, or Closed."
            },
            {
                id: 5,
                title: "Payment and billing support",
                category: "Billing",
                content: "For payment-related problems, create a ticket under Billing and include the transaction details without sharing sensitive payment information."
            },
            {
                id: 6,
                title: "Contacting the support team",
                category: "General",
                content: "Create a ticket with a detailed description of your problem. The support team will review and assign your request to an agent."
            }
        ];
        saveData(STORAGE.articles, articles);
    }

    tickets = getData(STORAGE.tickets);
    agents = getData(STORAGE.agents);
    users = getData(STORAGE.users);
    articles = getData(STORAGE.articles);
}

function persistAll() {
    saveData(STORAGE.tickets, tickets);
    saveData(STORAGE.agents, agents);
    saveData(STORAGE.users, users);
    saveData(STORAGE.articles, articles);
}

/* ------------------------------------------
   GENERAL HELPERS
------------------------------------------ */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(value) {
    return new Date(value).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function statusClass(status) {
    return "status-" + status.toLowerCase().replace(/\s+/g, "-");
}

function priorityClass(priority) {
    return "priority-" + priority.toLowerCase();
}

function showToast(message, type = "success") {
    const container = $("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;

    if (type === "error") {
        toast.style.borderLeft = "4px solid #ef4444";
    }

    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function ticketStatus(ticket) {
    return `<span class="status-badge ${statusClass(ticket.status)}">${escapeHTML(ticket.status)}</span>`;
}

function ticketPriority(ticket) {
    return `<span class="priority-badge ${priorityClass(ticket.priority)}">${escapeHTML(ticket.priority)}</span>`;
}

function nextId(items) {
    return items.length
        ? Math.max(...items.map(item => Number(item.id) || 0)) + 1
        : 1;
}

/* ------------------------------------------
   LOGIN AND USER ROLES
------------------------------------------ */

function openLogin() {
    $("login-modal")?.classList.add("show");
}

function closeLogin() {
    $("login-modal")?.classList.remove("show");
}

function updateUserInterface() {
    const name = currentUser?.name || "Administrator";
    const role = currentUser?.role || "Admin";
    const initials = name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase();

    if ($("sidebar-user-name")) $("sidebar-user-name").textContent = name;
    if ($("sidebar-user-role")) $("sidebar-user-role").textContent = role;
    if ($("profile-button")) {
        $("profile-button").querySelector(".profile-name").textContent = name;
        $("profile-button").querySelector(".avatar").textContent = initials;
    }

    if ($("sidebar-user-name")) {
        const avatar = $("sidebar-user-name").parentElement.parentElement.querySelector(".avatar");
        if (avatar) avatar.textContent = initials;
    }

    document.querySelectorAll('[data-section="users"]').forEach(link => {
        link.style.display = role === "Admin" ? "flex" : "none";
    });

    document.querySelectorAll('[data-section="reports"]').forEach(link => {
        link.style.display = role === "Customer" ? "none" : "flex";
    });

    document.querySelectorAll('[data-section="assignments"]').forEach(link => {
        link.style.display = role === "Customer" ? "none" : "flex";
    });
}

function handleLogin(event) {
    event.preventDefault();

    const email = $("login-email").value.trim().toLowerCase();
    const password = $("login-password").value;
    const role = $("login-role").value;

    const user = users.find(item =>
        item.email.toLowerCase() === email &&
        item.password === password &&
        item.role === role
    );

    if (!user) {
        showToast("Invalid login details or role.", "error");
        return;
    }

    currentUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department
    };

    saveData(STORAGE.currentUser, currentUser);
    closeLogin();
    updateUserInterface();
    renderEverything();
    showToast("Welcome, " + user.name + "!");
}

function logout() {
    currentUser = null;
    localStorage.removeItem(STORAGE.currentUser);
    openLogin();
    showToast("You have been logged out.");
}

function requireAdmin() {
    if (currentUser?.role !== "Admin") {
        showToast("Only administrators can perform this action.", "error");
        return false;
    }
    return true;
}

/* ------------------------------------------
   PAGE NAVIGATION
------------------------------------------ */

function navigateTo(sectionId) {
    const target = $(sectionId);
    if (!target) return;

    if (sectionId === "users" && currentUser?.role !== "Admin") {
        showToast("User management is only available to administrators.", "error");
        return;
    }

    if (["reports", "assignments"].includes(sectionId) && currentUser?.role === "Customer") {
        showToast("This section is not available for customers.", "error");
        return;
    }

    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");
    });

    target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.section === sectionId);
    });

    if ($("breadcrumb-current")) {
        const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"] span`);
        $("breadcrumb-current").textContent = activeLink?.textContent || sectionId.replace("-", " ");
    }

    $("sidebar")?.classList.remove("open");
    window.location.hash = sectionId;
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        navigateTo(link.dataset.section);
    });
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        navigateTo(button.dataset.go);
    });
});

document.querySelectorAll('a[href="#knowledge-base"]').forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        navigateTo("knowledge-base");
    });
});

$("menu-toggle")?.addEventListener("click", () => {
    $("sidebar")?.classList.toggle("open");
});

$("logout-btn")?.addEventListener("click", logout);
$("close-login")?.addEventListener("click", closeLogin);
$("login-form")?.addEventListener("submit", handleLogin);

$("profile-button")?.addEventListener("click", () => {
    showToast("Signed in as " + (currentUser?.role || "Admin"));
});

$("notification-btn")?.addEventListener("click", () => {
    const openCount = tickets.filter(ticket =>
        !["Resolved", "Closed"].includes(ticket.status)
    ).length;
    showToast(`You have ${openCount} open support tickets.`);
});

/* ------------------------------------------
   TICKET MANAGEMENT
------------------------------------------ */

function createTicket(event) {
    event.preventDefault();

    const subject = $("ticket-subject").value.trim();
    const description = $("ticket-description").value.trim();
    const category = $("ticket-category").value;
    const priority = $("ticket-priority").value;
    const createdBy = $("ticket-created-by").value.trim();
    const assignee = $("ticket-assignee").value || "Unassigned";

    if (!subject || !description || !category || !createdBy) {
        showToast("Please complete all required fields.", "error");
        return;
    }

    const now = new Date().toISOString();

    const ticket = {
        id: nextId(tickets) + 1000,
        subject,
        description,
        category,
        priority,
        status: "New",
        assignee,
        created_by: createdBy,
        created_at: now,
        updated_at: now
    };

    tickets.unshift(ticket);
    persistAll();

    $("ticket-form").reset();
    $("ticket-priority").value = "Medium";

    renderEverything();
    navigateTo("tickets");
    showToast(`Ticket #${ticket.id} created successfully.`);
}

$("ticket-form")?.addEventListener("submit", createTicket);

function visibleTickets() {
    if (currentUser?.role === "Customer") {
        return tickets.filter(ticket =>
            ticket.created_by.toLowerCase() === currentUser.name.toLowerCase()
        );
    }

    if (currentUser?.role === "Agent") {
        return tickets.filter(ticket =>
            ticket.assignee === currentUser.name || ticket.created_by === currentUser.name
        );
    }

    return tickets;
}

function renderTickets() {
    const body = $("tickets-table-body");
    if (!body) return;

    const search = ($("ticket-search")?.value || "").toLowerCase();
    const status = $("filter-status")?.value || "";
    const priority = $("filter-priority")?.value || "";
    const assignee = $("filter-assignee")?.value || "";

    const filtered = visibleTickets().filter(ticket => {
        return (
            (String(ticket.id).includes(search) || ticket.subject.toLowerCase().includes(search)) &&
            (!status || ticket.status === status) &&
            (!priority || ticket.priority === priority) &&
            (!assignee || ticket.assignee === assignee)
        );
    });

    body.innerHTML = filtered.map(ticket => `
        <tr>
            <td><span class="ticket-id">#${ticket.id}</span></td>
            <td><span class="ticket-subject">${escapeHTML(ticket.subject)}</span></td>
            <td>${escapeHTML(ticket.category)}</td>
            <td>${escapeHTML(ticket.created_by)}</td>
            <td>${ticketPriority(ticket)}</td>
            <td>${escapeHTML(ticket.assignee)}</td>
            <td>${ticketStatus(ticket)}</td>
            <td><button class="table-action" data-view-ticket="${ticket.id}">View</button></td>
        </tr>
    `).join("");

    $("tickets-empty")?.classList.toggle("show", filtered.length === 0);

    if ($("ticket-result-count")) {
        $("ticket-result-count").textContent = `Showing ${filtered.length} tickets`;
    }

    body.querySelectorAll("[data-view-ticket]").forEach(button => {
        button.addEventListener("click", () => viewTicket(Number(button.dataset.viewTicket)));
    });
}

function viewTicket(id) {
    const ticket = tickets.find(item => item.id === id);
    if (!ticket) return;

    selectedTicketId = id;

    $("ticket-detail-content").innerHTML = `
        <article class="panel">
            <div class="ticket-detail-header">
                <div>
                    <span class="ticket-id">TICKET #${ticket.id}</span>
                    <h2>${escapeHTML(ticket.subject)}</h2>
                    ${ticketPriority(ticket)} ${ticketStatus(ticket)}
                </div>
                <button class="outline-button" id="delete-current-ticket">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>

            <p class="ticket-description">${escapeHTML(ticket.description)}</p>

            <div class="detail-meta">
                <div><span>Category</span><strong>${escapeHTML(ticket.category)}</strong></div>
                <div><span>Created By</span><strong>${escapeHTML(ticket.created_by)}</strong></div>
                <div><span>Assignee</span><strong>${escapeHTML(ticket.assignee)}</strong></div>
                <div><span>Created At</span><strong>${formatDate(ticket.created_at)}</strong></div>
                <div><span>Last Updated</span><strong>${formatDate(ticket.updated_at)}</strong></div>
                <div><span>Priority</span><strong>${escapeHTML(ticket.priority)}</strong></div>
            </div>

            <div class="ticket-update-form">
                <h3>Update Ticket</h3>
                <form id="ticket-update-form">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="detail-status">Status</label>
                            <select id="detail-status">
                                ${["New", "In Progress", "On Hold", "Resolved", "Closed"].map(value =>
                                    `<option ${ticket.status === value ? "selected" : ""}>${value}</option>`
                                ).join("")}
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="detail-priority">Priority</label>
                            <select id="detail-priority">
                                ${["Critical", "High", "Medium", "Low"].map(value =>
                                    `<option ${ticket.priority === value ? "selected" : ""}>${value}</option>`
                                ).join("")}
                            </select>
                        </div>
                        <div class="form-group full-width">
                            <label for="detail-assignee">Assign Agent</label>
                            <select id="detail-assignee">
                                <option value="Unassigned">Unassigned</option>
                                ${agents.map(agent =>
                                    `<option value="${escapeHTML(agent.name)}" ${ticket.assignee === agent.name ? "selected" : ""}>${escapeHTML(agent.name)}</option>`
                                ).join("")}
                            </select>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="primary-button">Save Changes</button>
                    </div>
                </form>
            </div>
        </article>
    `;

    $("ticket-update-form").addEventListener("submit", event => {
        event.preventDefault();

        if (currentUser?.role === "Customer") {
            showToast("Customers cannot update ticket status.", "error");
            return;
        }

        ticket.status = $("detail-status").value;
        ticket.priority = $("detail-priority").value;
        ticket.assignee = $("detail-assignee").value;
        ticket.updated_at = new Date().toISOString();

        persistAll();
        renderEverything();
        viewTicket(id);
        showToast("Ticket updated successfully.");
    });

    $("delete-current-ticket").addEventListener("click", () => {
        if (!requireAdmin()) return;

        if (!confirm(`Delete ticket #${id}?`)) return;

        tickets = tickets.filter(item => item.id !== id);
        persistAll();
        renderEverything();
        navigateTo("tickets");
        showToast("Ticket deleted successfully.");
    });

    navigateTo("ticket-detail");
}

function populateAssigneeFilters() {
    const options = agents.map(agent =>
        `<option value="${escapeHTML(agent.name)}">${escapeHTML(agent.name)}</option>`
    ).join("");

    if ($("filter-assignee")) {
        const selected = $("filter-assignee").value;
        $("filter-assignee").innerHTML = `<option value="">All Assignees</option>${options}`;
        $("filter-assignee").value = selected;
    }

    if ($("ticket-assignee")) {
        const selected = $("ticket-assignee").value || "Unassigned";
        $("ticket-assignee").innerHTML = `<option value="Unassigned">Unassigned</option>${options}`;
        $("ticket-assignee").value = selected;
    }
}

["ticket-search", "filter-status", "filter-priority", "filter-assignee"].forEach(id => {
    $(id)?.addEventListener("input", renderTickets);
});

$("clear-filters")?.addEventListener("click", () => {
    $("ticket-search").value = "";
    $("filter-status").value = "";
    $("filter-priority").value = "";
    $("filter-assignee").value = "";
    renderTickets();
});

/* ------------------------------------------
   ASSIGNMENTS
------------------------------------------ */

function renderAssignments() {
    const body = $("assignments-table-body");
    if (!body) return;

    const list = currentUser?.role === "Agent"
        ? tickets.filter(ticket => ticket.assignee === currentUser.name)
        : tickets;

    body.innerHTML = list.map(ticket => `
        <tr>
            <td><span class="ticket-id">#${ticket.id}</span></td>
            <td>${escapeHTML(ticket.subject)}</td>
            <td>${ticketPriority(ticket)}</td>
            <td>${escapeHTML(ticket.assignee)}</td>
            <td>
                <select data-assign-select="${ticket.id}">
                    <option value="Unassigned">Unassigned</option>
                    ${agents.map(agent => `
                        <option value="${escapeHTML(agent.name)}" ${ticket.assignee === agent.name ? "selected" : ""}>
                            ${escapeHTML(agent.name)}
                        </option>
                    `).join("")}
                </select>
            </td>
            <td><button class="table-action" data-save-assignment="${ticket.id}">Save</button></td>
        </tr>
    `).join("");

    body.querySelectorAll("[data-save-assignment]").forEach(button => {
        button.addEventListener("click", () => {
            if (!requireAdmin()) return;

            const id = Number(button.dataset.saveAssignment);
            const ticket = tickets.find(item => item.id === id);
            const newAssignee = body.querySelector(`[data-assign-select="${id}"]`).value;

            ticket.assignee = newAssignee;
            ticket.updated_at = new Date().toISOString();

            persistAll();
            renderEverything();
            showToast("Ticket assignment updated.");
        });
    });
}

/* ------------------------------------------
   DASHBOARD
------------------------------------------ */

function renderDashboard() {
    const list = visibleTickets();
    const open = list.filter(ticket => !["Resolved", "Closed"].includes(ticket.status));
    const progress = list.filter(ticket => ticket.status === "In Progress");
    const resolved = list.filter(ticket => ticket.status === "Resolved");

    $("total-tickets").textContent = list.length;
    $("open-tickets").textContent = open.length;
    $("progress-tickets").textContent = progress.length;
    $("resolved-tickets").textContent = resolved.length;
    $("sidebar-ticket-count").textContent = list.length;

    const recentBody = $("recent-tickets-body");
    const recent = list.slice(0, 5);

    recentBody.innerHTML = recent.map(ticket => `
        <tr>
            <td><span class="ticket-id">#${ticket.id}</span><br>${escapeHTML(ticket.subject)}</td>
            <td>${escapeHTML(ticket.created_by)}</td>
            <td>${ticketPriority(ticket)}</td>
            <td>${ticketStatus(ticket)}</td>
            <td>${escapeHTML(ticket.assignee)}</td>
        </tr>
    `).join("");

    $("recent-empty")?.classList.toggle("show", recent.length === 0);

    renderDistribution("priority-distribution", list, ["Critical", "High", "Medium", "Low"], "priority");
    renderDistribution("status-distribution", list, ["New", "In Progress", "On Hold", "Resolved", "Closed"], "status");
    renderAgentPerformance();
}

function renderDistribution(elementId, list, values, field) {
    const container = $(elementId);
    if (!container) return;

    container.innerHTML = values.map((value, index) => {
        const count = list.filter(ticket => ticket[field] === value).length;
        const percent = list.length ? count / list.length * 100 : 0;
        const colors = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981", "#8b5cf6"];

        return `
            <div class="distribution-row">
                <div class="distribution-label">
                    <span class="distribution-dot" style="background:${colors[index]}"></span>
                    <span>${value}</span>
                </div>
                <div class="distribution-track">
                    <div class="distribution-fill" style="width:${percent}%;background:${colors[index]}"></div>
                </div>
                <strong>${count}</strong>
            </div>
        `;
    }).join("");
}

function renderAgentPerformance() {
    const container = $("dashboard-agent-performance");
    if (!container) return;

    container.innerHTML = agents.map(agent => {
        const workload = tickets.filter(ticket =>
            ticket.assignee === agent.name &&
            !["Resolved", "Closed"].includes(ticket.status)
        ).length;

        const width = Math.min(workload * 20, 100);

        return `
            <div class="agent-performance-row">
                <div class="avatar">${escapeHTML(agent.name.split(" ").map(p => p[0]).join(""))}</div>
                <div class="agent-details">
                    <strong>${escapeHTML(agent.name)}</strong>
                    <span>${escapeHTML(agent.department)}</span>
                    <div class="workload-track">
                        <div class="workload-fill" style="width:${width}%"></div>
                    </div>
                </div>
                <span class="agent-workload-count">${workload}</span>
            </div>
        `;
    }).join("");

    if (!agents.length) {
        container.innerHTML = `<div class="empty-state">No agents available.</div>`;
    }
}

/* ------------------------------------------
   AGENT MANAGEMENT
------------------------------------------ */

function renderAgents() {
    const container = $("agents-grid");
    if (!container) return;

    $("total-agents").textContent = agents.length;

    const assigned = tickets.filter(ticket => ticket.assignee !== "Unassigned").length;
    $("assigned-tickets").textContent = assigned;
    $("unassigned-tickets").textContent = tickets.length - assigned;

    container.innerHTML = agents.map(agent => {
        const workload = tickets.filter(ticket =>
            ticket.assignee === agent.name &&
            !["Resolved", "Closed"].includes(ticket.status)
        ).length;

        return `
            <article class="agent-card">
                <div class="agent-card-top">
                    <div class="avatar">${escapeHTML(agent.name.split(" ").map(p => p[0]).join(""))}</div>
                    <div>
                        <h3>${escapeHTML(agent.name)}</h3>
                        <p>${escapeHTML(agent.department)}</p>
                    </div>
                </div>
                <div class="agent-card-info">
                    <span>${escapeHTML(agent.email)}</span>
                    <strong>${workload} active tickets</strong>
                </div>
                ${currentUser?.role === "Admin" ? `
                    <div style="margin-top:14px">
                        <button class="outline-button" data-delete-agent="${agent.id}">Remove Agent</button>
                    </div>
                ` : ""}
            </article>
        `;
    }).join("");

    container.querySelectorAll("[data-delete-agent]").forEach(button => {
        button.addEventListener("click", () => {
            if (!requireAdmin()) return;

            const id = Number(button.dataset.deleteAgent);
            const agent = agents.find(item => item.id === id);

            if (!confirm(`Remove ${agent.name} from the agent list?`)) return;

            agents = agents.filter(item => item.id !== id);

            tickets.forEach(ticket => {
                if (ticket.assignee === agent.name) ticket.assignee = "Unassigned";
            });

            users = users.filter(user => user.email !== agent.email);

            persistAll();
            renderEverything();
            showToast("Agent removed.");
        });
    });
}

$("add-agent-btn")?.addEventListener("click", () => {
    if (!requireAdmin()) return;
    $("agent-form-panel").classList.toggle("hidden");
});

$("cancel-agent")?.addEventListener("click", () => {
    $("agent-form").reset();
    $("agent-form-panel").classList.add("hidden");
});

$("agent-form")?.addEventListener("submit", event => {
    event.preventDefault();
    if (!requireAdmin()) return;

    const name = $("agent-name").value.trim();
    const email = $("agent-email").value.trim().toLowerCase();
    const department = $("agent-department").value.trim();

    if (users.some(user => user.email.toLowerCase() === email)) {
        showToast("This email is already registered.", "error");
        return;
    }

    agents.push({ id: nextId(agents), name, email, department });

    users.push({
        id: nextId(users),
        name,
        email,
        password: "agent123",
        role: "Agent",
        department
    });

    persistAll();
    $("agent-form").reset();
    $("agent-form-panel").classList.add("hidden");
    renderEverything();
    showToast("Agent added. Demo password: agent123");
});

/* ------------------------------------------
   KNOWLEDGE BASE
------------------------------------------ */

function renderArticles() {
    const container = $("knowledge-articles");
    if (!container) return;

    const search = ($("article-search")?.value || "").toLowerCase();

    const filtered = articles.filter(article =>
        article.title.toLowerCase().includes(search) ||
        article.category.toLowerCase().includes(search) ||
        article.content.toLowerCase().includes(search)
    );

    const icons = {
        Account: "fa-user-shield",
        Support: "fa-headset",
        Billing: "fa-credit-card",
        General: "fa-circle-info",
        Technical: "fa-laptop-code"
    };

    container.innerHTML = filtered.map(article => `
        <article class="knowledge-card">
            <i class="fas ${icons[article.category] || "fa-book"}"></i>
            <small>${escapeHTML(article.category)}</small>
            <h3>${escapeHTML(article.title)}</h3>
            <p>${escapeHTML(article.content)}</p>
            ${currentUser?.role === "Admin" ? `
                <button class="table-action" data-delete-article="${article.id}">Delete article</button>
            ` : ""}
        </article>
    `).join("");

    if (!filtered.length) {
        container.innerHTML = `<div class="empty-state">No matching articles found.</div>`;
    }

    container.querySelectorAll("[data-delete-article]").forEach(button => {
        button.addEventListener("click", () => {
            if (!requireAdmin()) return;
            const id = Number(button.dataset.deleteArticle);
            articles = articles.filter(article => article.id !== id);
            persistAll();
            renderArticles();
            showToast("Article deleted.");
        });
    });
}

$("article-search")?.addEventListener("input", renderArticles);

$("add-article-btn")?.addEventListener("click", () => {
    if (!requireAdmin()) return;
    $("article-form-panel").classList.toggle("hidden");
});

$("cancel-article")?.addEventListener("click", () => {
    $("article-form").reset();
    $("article-form-panel").classList.add("hidden");
});

$("article-form")?.addEventListener("submit", event => {
    event.preventDefault();
    if (!requireAdmin()) return;

    articles.push({
        id: nextId(articles),
        title: $("article-title").value.trim(),
        category: $("article-category").value.trim(),
        content: $("article-content").value.trim()
    });

    persistAll();
    $("article-form").reset();
    $("article-form-panel").classList.add("hidden");
    renderArticles();
    showToast("Knowledge article added.");
});

/* ------------------------------------------
   REPORTS AND CSV EXPORT
------------------------------------------ */

function renderReports() {
    const total = tickets.length;
    const resolved = tickets.filter(ticket => ticket.status === "Resolved").length;
    const pending = tickets.filter(ticket => !["Resolved", "Closed"].includes(ticket.status)).length;
    const rate = total ? Math.round(resolved / total * 100) : 0;

    $("report-total").textContent = total;
    $("report-resolved").textContent = resolved;
    $("report-pending").textContent = pending;
    $("resolution-rate").textContent = rate + "%";

    renderReportBars("report-priority-chart", ["Critical", "High", "Medium", "Low"], "priority");
    renderReportBars("report-status-chart", ["New", "In Progress", "On Hold", "Resolved", "Closed"], "status");

    $("agent-report").innerHTML = `
        <div class="table-responsive">
            <table>
                <thead><tr><th>Agent</th><th>Department</th><th>Total Assigned</th><th>Active Tickets</th><th>Resolved</th></tr></thead>
                <tbody>
                    ${agents.map(agent => {
                        const assigned = tickets.filter(ticket => ticket.assignee === agent.name);
                        return `
                            <tr>
                                <td>${escapeHTML(agent.name)}</td>
                                <td>${escapeHTML(agent.department)}</td>
                                <td>${assigned.length}</td>
                                <td>${assigned.filter(ticket => !["Resolved", "Closed"].includes(ticket.status)).length}</td>
                                <td>${assigned.filter(ticket => ticket.status === "Resolved").length}</td>
                            </tr>
                        `;
                    }).join("")}
                </tbody>
            </table>
        </div>
    `;
}

function renderReportBars(elementId, values, field) {
    const container = $(elementId);
    if (!container) return;

    container.innerHTML = values.map(value => {
        const count = tickets.filter(ticket => ticket[field] === value).length;
        const width = tickets.length ? count / tickets.length * 100 : 0;

        return `
            <div class="report-bar-row">
                <span>${escapeHTML(value)}</span>
                <div class="distribution-track">
                    <div class="distribution-fill" style="width:${width}%"></div>
                </div>
                <strong>${count}</strong>
            </div>
        `;
    }).join("");
}

$("export-report")?.addEventListener("click", () => {
    if (!requireAdmin()) return;

    const headers = ["Ticket ID", "Subject", "Description", "Category", "Priority", "Status", "Assignee", "Created By", "Created At"];

    const rows = tickets.map(ticket => [
        ticket.id,
        ticket.subject,
        ticket.description,
        ticket.category,
        ticket.priority,
        ticket.status,
        ticket.assignee,
        ticket.created_by,
        formatDate(ticket.created_at)
    ]);

    const csv = [headers, ...rows]
        .map(row => row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
        .join("\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tickethub-ticket-report.csv";
    link.click();

    URL.revokeObjectURL(url);
    showToast("Report exported successfully.");
});

/* ------------------------------------------
   USER MANAGEMENT
------------------------------------------ */

function renderUsers() {
    const body = $("users-table-body");
    if (!body) return;

    const search = ($("user-search")?.value || "").toLowerCase();
    const role = $("user-role-filter")?.value || "";

    const filtered = users.filter(user =>
        (user.name.toLowerCase().includes(search) || user.email.toLowerCase().includes(search)) &&
        (!role || user.role === role)
    );

    body.innerHTML = filtered.map(user => `
        <tr>
            <td>${escapeHTML(user.name)}</td>
            <td>${escapeHTML(user.email)}</td>
            <td><span class="role-badge role-${user.role.toLowerCase()}">${escapeHTML(user.role)}</span></td>
            <td>${escapeHTML(user.department || "-")}</td>
            <td>
                ${user.id !== currentUser?.id
                    ? `<button class="table-action" data-delete-user="${user.id}">Delete</button>`
                    : `<span class="text-muted">Current user</span>`
                }
            </td>
        </tr>
    `).join("");

    $("users-empty")?.classList.toggle("show", filtered.length === 0);

    body.querySelectorAll("[data-delete-user]").forEach(button => {
        button.addEventListener("click", () => {
            if (!requireAdmin()) return;

            const id = Number(button.dataset.deleteUser);
            const user = users.find(item => item.id === id);

            if (!confirm(`Delete user ${user.name}?`)) return;

            users = users.filter(item => item.id !== id);

            if (user.role === "Agent") {
                agents = agents.filter(agent => agent.email !== user.email);
                tickets.forEach(ticket => {
                    if (ticket.assignee === user.name) ticket.assignee = "Unassigned";
                });
            }

            persistAll();
            renderEverything();
            showToast("User deleted.");
        });
    });
}

$("user-search")?.addEventListener("input", renderUsers);
$("user-role-filter")?.addEventListener("change", renderUsers);

$("add-user-btn")?.addEventListener("click", () => {
    if (!requireAdmin()) return;

    const name = prompt("Enter the user's full name:");
    if (!name?.trim()) return;

    const email = prompt("Enter the user's email address:")?.trim().toLowerCase();
    if (!email) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Enter a valid email address.", "error");
        return;
    }

    if (users.some(user => user.email.toLowerCase() === email)) {
        showToast("This email is already registered.", "error");
        return;
    }

    const role = prompt("Enter role: Admin, Agent, or Customer", "Customer");
    if (!["Admin", "Agent", "Customer"].includes(role)) {
        showToast("Invalid role.", "error");
        return;
    }

    const department = prompt("Enter department:", role === "Agent" ? "Support" : role) || role;
    const password = prompt("Set a demo password:") || "welcome123";

    users.push({
        id: nextId(users),
        name: name.trim(),
        email,
        password,
        role,
        department
    });

    if (role === "Agent") {
        agents.push({
            id: nextId(agents),
            name: name.trim(),
            email,
            department
        });
    }

    persistAll();
    renderEverything();
    showToast("User created successfully.");
});

/* ------------------------------------------
   GLOBAL SEARCH
------------------------------------------ */

$("global-search")?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        $("ticket-search").value = event.target.value;
        navigateTo("tickets");
        renderTickets();
    }
});

/* ------------------------------------------
   RENDER ALL COMPONENTS
------------------------------------------ */

function renderEverything() {
    populateAssigneeFilters();
    renderDashboard();
    renderTickets();
    renderAssignments();
    renderAgents();
    renderArticles();
    renderReports();
    renderUsers();
    updateUserInterface();
}

/* ------------------------------------------
   INITIALIZATION
------------------------------------------ */

function initializeApp() {
    initializeData();

    currentUser = getData(STORAGE.currentUser, null);

    if (currentUser) {
        const savedUser = users.find(user => user.id === currentUser.id);

        if (!savedUser) {
            currentUser = null;
            localStorage.removeItem(STORAGE.currentUser);
        } else {
            currentUser = {
                id: savedUser.id,
                name: savedUser.name,
                email: savedUser.email,
                role: savedUser.role,
                department: savedUser.department
            };
        }
    }

    renderEverything();

    if (!currentUser) {
        openLogin();
    } else {
        const initialSection = window.location.hash.replace("#", "");
        const validSections = [
            "dashboard", "tickets", "create-ticket", "ticket-detail",
            "assignments", "knowledge-base", "agents", "reports", "users"
        ];

        navigateTo(validSections.includes(initialSection) ? initialSection : "dashboard");
    }

    console.log("TicketHub initialized successfully.");
    console.log("Demo Admin: admin@tickethub.com / admin123");
    console.log("Demo Agent: alice@tickethub.com / agent123");
    console.log("Demo Customer: john@example.com / user123");
}

initializeApp();
