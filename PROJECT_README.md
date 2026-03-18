# IssueTracker - InsForge-Powered Issue Management System

A modern, full-featured issue tracking system built with React, Vite, and InsForge backend services.

## Features

### Dashboard
- Overview of all projects
- Recent issues view
- Issues assigned to current user
- Quick statistics and summaries

### Project Management
- Create and manage projects
- View all issues in a project
- Filter issues by status
- Create new issues with priority levels

### Issue Management
- Detailed issue views with full context
- Status tracking (Open, In Progress, Done, Closed)
- Priority levels (Low, Medium, High, Critical)
- Issue assignment to team members
- Comment threads for collaboration

### AI Assistant
- Embedded chat interface
- Context-aware assistance
- Conversation history tracking
- Real-time responses

### Authentication
- Email/Password authentication
- OAuth support (Google, GitHub)
- User profiles with avatars
- Session management

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS 3.4
- **Backend**: InsForge (Backend-as-a-Service)
  - PostgreSQL database
  - PostgREST API
  - Email/OAuth authentication
  - Real-time WebSocket support
  - AI integration (OpenAI-compatible)
- **Package Manager**: npm
- **Router**: React Router v6

## Getting Started

### Prerequisites

- Node.js 20.10.0+
- npm 10.4.0+
- An InsForge account with backend services configured

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   
   The `.env` file is pre-configured with InsForge credentials:
   ```env
   VITE_INSFORGE_BASE_URL=https://5hp79iz6.ap-southeast.insforge.app
   VITE_INSFORGE_ANON_KEY=your-anon-key-here
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.tsx      # Navigation header
│   ├── IssueForm.tsx   # Create/edit issue form
│   ├── CommentSection.tsx # Comments display and form
│   └── AIAssistant.tsx # AI chat panel
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── ProjectPage.tsx # Project view
│   ├── IssuePage.tsx   # Issue detail view
│   └── AuthPage.tsx    # Authentication page
├── services/           # Database and API services
│   └── database.ts     # CRUD operations for all entities
├── types/              # TypeScript type definitions
│   └── index.ts        # All data models
├── lib/                # Utility and configuration files
│   └── insforge.ts     # InsForge client setup
├── App.tsx             # Main app router
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## Database Schema

### Tables

**Profiles** (extends auth.users)
- id, email, full_name, avatar_url, timestamps

**Projects**
- id, name, description, owner_id, timestamps

**Project Members**
- id, project_id, user_id, role, created_at

**Issues**
- id, project_id, title, description, status, priority, assigned_to, created_by, timestamps

**Comments**
- id, issue_id, user_id, content, timestamps

**AI Conversations**
- id, user_id, project_id, issue_id, created_at

**AI Messages**
- id, conversation_id, role, content, created_at

## API Services

### Project Service
- `createProject(name, description)` - Create new project
- `getProjects()` - List all projects
- `getProjectById(id)` - Get single project
- `updateProject(id, updates)` - Update project

### Issue Service
- `createIssue(issue)` - Create new issue
- `getIssuesByProject(projectId)` - List project issues
- `getIssueById(id)` - Get single issue
- `updateIssue(id, updates)` - Update issue
- `getAssignedIssues(userId)` - Get user's assigned issues

### Comment Service
- `createComment(issueId, userId, content)` - Add comment
- `getCommentsByIssue(issueId)` - Get issue comments
- `updateComment(id, content)` - Update comment
- `deleteComment(id)` - Delete comment

### AI Service
- `createConversation(userId, projectId?, issueId?)` - Start conversation
- `addMessage(conversationId, role, content)` - Add message
- `getConversationMessages(conversationId)` - Get conversation history

## Authentication

The app uses InsForge's hosted authentication pages:

1. User clicks "Sign In" or "Sign Up"
2. Redirected to InsForge auth page
3. After authentication, redirected back to app
4. User session is automatically managed

Protected routes:
- Dashboard and all sub-pages require authentication
- Auth page shown to unauthenticated users

## Running the Application

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port)

### Preview Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## Troubleshooting

### Issues not loading
- Check `.env` file has correct InsForge credentials
- Verify database tables are created
- Check browser console for API errors

### Authentication not working
- Ensure anon key is valid
- Check CallbackURL matches your InsForge configuration
- Clear browser cookies and try again

### Comments not saving
- Verify user is authenticated
- Check database permissions (RLS policies)
- Check browser console for detailed errors

## Deployment

Deploy to InsForge hosting using the deployment tool:

```bash
# Prerequisites: built project and API key
npx insforge deploy
```

Or use the built-in MCP tool:
```
mcp_insforge_create-deployment
```

## Future Enhancements

- Real-time collaboration with WebSockets
- File attachments and storage integration
- Advanced AI features with context awareness
- Email notifications
- Team management and permissions
- Issue templates and workflows
- Reporting and analytics
- Mobile app (React Native)

## Support

For issues or questions:
1. Check InsForge documentation: https://insforge.dev
2. Review error messages in browser console
3. Check server logs with: `mcp_insforge_get-container-logs`

## License

MIT
