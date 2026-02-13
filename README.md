# Actionly - Action Items Tracker

**Transform meeting transcripts into actionable tasks with AI-powered extraction.**

Actionly is a modern web application that helps teams never miss an action item from their meetings. Simply paste your meeting transcript, and let AI automatically extract tasks, assignees, and deadlines.

---

## 🚀 Features

### 🤖 AI-Powered Action Item Generation
- **Smart Extraction**: Paste meeting transcripts from Zoom, Teams, Google Meet, or manual notes
- **Automatic Parsing**: AI identifies tasks, assignees, and due dates from natural conversation
- **Structured Output**: Generates organized action items ready for tracking

### 📋 Action Item Management
- **Create & Edit**: Manually add or modify action items with a clean modal interface
- **Status Tracking**: Toggle between "Pending" and "Completed" states
- **Filter & Sort**: View all items, or filter by completed/pending status
- **Delete Items**: Remove action items with confirmation dialogs

### 💻 Responsive Design
- **Desktop View**: Full-featured table layout with all details visible
- **Mobile View**: Card-based layout optimized for smaller screens
- **Professional UI**: Formal blue color scheme with modern components

### 🔗 Database Integration
- **PostgreSQL/CockroachDB**: Persistent storage for all action items
- **Real-time Updates**: Instant UI updates after create, edit, or delete operations
- **Connection Pooling**: Optimized database connections for performance

### 🏥 Health Monitoring
- **System Status**: Check backend, database, and LLM connection health
- **API Endpoints**: Dedicated health check routes for monitoring

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 16.1.6** - React framework with App Router
- **React 19.2.3** - UI library
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Modern icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **PostgreSQL (pg)** - Database client
- **CockroachDB Cloud** - Managed PostgreSQL database

### AI/ML
- **Hugging Face Inference API** - LLM integration
- **Qwen3-Coder-Next** - Specialized code/structured output model
- **Provider**: Novita endpoints for low-latency inference

---

## 📦 Installation & Setup

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**
- **PostgreSQL/CockroachDB** database
- **Hugging Face API Token** (free tier available)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd action-items-tracker
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@host:port/database?sslmode=verify-full

# Hugging Face API Token
HF_TOKEN=your_hugging_face_token_here
```

**How to get these values:**
- **DATABASE_URL**: Create a free CockroachDB cluster at [cockroachlabs.cloud](https://cockroachlabs.cloud) or use any PostgreSQL database
- **HF_TOKEN**: Sign up at [huggingface.co](https://huggingface.co) and generate an API token from Settings → Access Tokens

### 4. Set Up Database Schema
Create the `action_items` table in your database:

```sql
CREATE TABLE action_items (
    id SERIAL PRIMARY KEY,
    task TEXT NOT NULL,
    assigned_to VARCHAR(255),
    due_date DATE,
    status VARCHAR(50) DEFAULT 'pending'
);
```

### 5. Run the Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Usage Guide

### Generating Action Items from Transcripts

1. **Navigate to Action Items Page**
   - Click "Start Tracking Action Items" on the homepage
   - Or go directly to `/items`

2. **Click "Generate Action Items"**
   - A modal will appear with a text area

3. **Paste Your Meeting Transcript**
   - Example transcript:
     ```
     John: We need to finalize the Q1 budget by next Friday.
     Sarah: I'll review the marketing expenses and send the report by Wednesday.
     Mike: Can someone update the client presentation? I need it by Thursday.
     John: Sarah, you handle that along with the expense report.
     ```

4. **Submit**
   - AI will extract action items like:
     - **Task**: Finalize Q1 budget | **Assigned To**: John | **Due Date**: [Next Friday]
     - **Task**: Review marketing expenses | **Assigned To**: Sarah | **Due Date**: [Wednesday]
     - **Task**: Update client presentation | **Assigned To**: Sarah | **Due Date**: [Thursday]

### Managing Action Items

#### Add Item Manually
1. Click **"Add Item"** button
2. Fill in:
   - Task description
   - Assigned to (person's name)
   - Due date
3. Click **"Add Item"** to save

#### Edit an Item
1. Click **"Edit"** button on any action item
2. Modify fields as needed
3. Click **"Update Item"** to save changes

#### Toggle Status
- Click the **checkmark icon** to mark as completed
- Click the **X icon** to mark as pending

#### Delete an Item
1. Click **"Delete"** button
2. Confirm deletion in the modal

#### Filter Items
- Use the dropdown to filter:
  - **All** - Show all action items
  - **Completed** - Show only completed items
  - **Pending** - Show only pending items

---

## 🏗️ Project Structure

```
action-items-tracker/
├── app/
│   ├── api/
│   │   ├── generate-items/    # AI generation endpoint
│   │   ├── items/             # CRUD operations for action items
│   │   └── status/            # Health check endpoint
│   ├── components/
│   │   ├── ConfirmationModal.js
│   │   ├── Footer.js
│   │   ├── GenerationModal.js
│   │   ├── ItemModal.js
│   │   ├── LoadingSpinner.js
│   │   └── Navbar.js
│   ├── items/
│   │   └── page.js            # Action items dashboard
│   ├── status/
│   │   └── page.js            # Health status page
│   ├── layout.js
│   ├── page.js                # Homepage
│   └── globals.css
├── lib/
│   └── db.js                  # Database connection pool
├── public/                    # Static assets
├── utils.js                   # Utility functions
├── .env.local                 # Environment variables (not in repo)
├── package.json
└── README.md
```

---

## 🧪 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Run ESLint
npm run lint
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables (`DATABASE_URL`, `HF_TOKEN`)
4. Deploy

### Deploy to Other Platforms
- Ensure Node.js 18+ runtime
- Set environment variables
- Run `npm run build && npm run start`

---

## 🔒 Security Notes

- **Never commit `.env.local`** to version control
- Use SSL connections for database (`sslmode=verify-full`)
- Rotate API tokens regularly
- Validate user inputs on the backend

---

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome! Feel free to:
- Open issues for bugs or feature requests
- Submit pull requests for improvements

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Developer

**Pavan S**  
Full Stack Developer  
📧 sajipavan2002@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/pavan1802) | [GitHub](https://github.com/Pavan-1802)

---

## 📚 Additional Documentation

- **AI_NOTES.md** - Detailed AI usage and LLM choice rationale
- **PROMPTS_USED.md** - Prompts used during development
- **ABOUTME.md** - Developer portfolio and experience

---

**Built with ❤️ using Next.js, React, and AI**
