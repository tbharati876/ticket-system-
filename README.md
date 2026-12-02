# TicketHub – Support Ticket Management System

## Deployed website Link:
https://ticket-system-beryl-eta.vercel.app/

## Project Overview

TicketHub is a web-based Support Ticket Management System designed to help organizations manage customer complaints, technical issues, and service requests efficiently.

The system provides a centralized dashboard where administrators and support agents can create, track, assign, update, and resolve customer support tickets.

## Features

- **Dashboard:** Displays total tickets, open tickets, in-progress tickets, and resolved tickets.
- **Ticket Management:** Create, view, search, filter, update, and manage support tickets.
- **Ticket Assignment:** Assign tickets to available support agents.
- **Priority Management:** Categorize tickets by Critical, High, Medium, and Low priority.
- **Status Tracking:** Track tickets through New, In Progress, On Hold, Resolved, and Closed statuses.
- **Agent Management:** Manage support agents and monitor their performance.
- **Knowledge Base:** Store and manage helpful articles and solutions.
- **Reports:** View ticket statistics and performance information.
- **User Management:** Manage system users and their roles.
- **Login System:** Demonstration login for Admin, Agent, and Customer roles.
- **Local Storage:** Store application data in the browser.
- **Responsive Design:** Supports desktop, tablet, and mobile screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality and data management |
| Font Awesome | Icons |
| Google Fonts | Typography |
| Local Storage | Browser-based data persistence |

## Project Structure

```text
TicketHub/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. The TicketHub application will open in your browser.
5. Log in using one of the demonstration accounts.

## Demo Login Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@tickethub.com | admin123 |
| Agent | alice@tickethub.com | agent123 |
| Customer | john@example.com | user123 |

## Application Workflow

1. The user logs into the application.
2. The dashboard displays ticket statistics.
3. Customers can create support tickets.
4. Administrators can view and assign tickets to agents.
5. Agents can update ticket status and manage assigned issues.
6. Users can search and filter tickets.
7. Administrators can monitor reports and agent performance.

## Data Management

This project uses JavaScript arrays and browser Local Storage to manage application data. Ticket information, users, agents, and knowledge base articles are stored locally in the browser.

**Note:** This is a frontend demonstration project. Authentication and role management are simulated using JavaScript and Local Storage. It does not include a backend server or database.

## Future Enhancements

- Backend integration using Java, Node.js, or another server technology.
- Database integration for permanent centralized storage.
- Secure authentication and authorization.
- Email notifications for ticket updates.
- File attachments for support tickets.
- Real-time communication between customers and support agents.

## Conclusion

TicketHub provides a simple and organized platform for managing customer support requests. It demonstrates frontend development, interactive dashboard design, ticket management, role-based interfaces, and browser-based data persistence.
