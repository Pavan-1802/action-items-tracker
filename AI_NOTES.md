# AI Usage Documentation

## Overview
This document outlines how AI was utilized in the development of **Actionly** (Action Items Tracker), what was AI-generated, and what was manually verified and implemented.

---

## LLM Provider & Model Choice

### Primary LLM: Qwen3-Coder-Next via Hugging Face Inference API

**Model:** `Qwen/Qwen3-Coder-Next:novita`  
**Provider:** Hugging Face Inference API  
**Implementation:** `@huggingface/inference` npm package

### Why This Choice?

1. **Cost-Effectiveness**
   - Hugging Face provides free-tier access to powerful open-source models
   - No per-token pricing like OpenAI or Anthropic
   - Ideal for a personal/demo project without ongoing API costs

2. **Specialized for Code & Structured Output**
   - Qwen3-Coder-Next is optimized for code generation and understanding
   - Excellent at producing structured JSON output (critical for our action item extraction)
   - Better performance on technical tasks compared to general-purpose models

3. **Low Latency**
   - Hosted on Novita inference endpoints for faster response times
   - Suitable for real-time action item generation from meeting transcripts

4. **Open Source**
   - Full transparency in model architecture
   - No vendor lock-in
   - Can be self-hosted if needed in the future

### Alternative Considered: Google Gemini

The project includes `@google/generative-ai` in dependencies but **is not actively used**. This was likely:
- Explored during initial development
- Kept as a fallback option
- May be used for future features

---

## What AI Was Used For

### 1. **UI/UX Design & Styling** ✅ AI-Generated
- **Homepage Design** (`app/page.js`)
  - Modern, responsive landing page with blue color scheme
  - Integration of Lucide React icons
  - Step-by-step explanation of the action item generation process
  - Created in conversation: `a15faace-9627-4b81-98a8-aa539a0cdc38`

- **Component Styling** (`app/items/page.js`, various components)
  - Formal blue-themed UI with square corners (except buttons)
  - Removal of gradients for a professional look
  - Responsive table/card layouts for mobile and desktop
  - Created in conversation: `1c84f958-138c-4de6-a131-70dfe9640b3f`

### 2. **Core Application Logic** ✅ AI-Assisted
- **Action Item Generation API** (`app/api/generate-items/route.js`)
  - LLM integration with Hugging Face
  - Prompt engineering for structured JSON extraction
  - Error handling and JSON parsing logic
  - Database insertion of generated items

- **CRUD Operations** (`app/api/items/route.js`)
  - RESTful API endpoints for action items
  - PostgreSQL/CockroachDB integration
  - Status toggling (pending/completed)

### 3. **Component Architecture** ✅ AI-Generated
- `GenerationModal.js` - Modal for transcript input
- `ItemModal.js` - Modal for adding/editing items
- `ConfirmationModal.js` - Delete confirmation dialog
- `Navbar.js` & `Footer.js` - Layout components
- `LoadingSpinner.js` - Loading state indicator (fixed in conversation `4871d499-741b-441b-891f-fd47d0a7151c`)

### 4. **Bug Fixes & Debugging** ✅ AI-Assisted
- **LoadingSpinner File Not Found Error**
  - Resolved incorrect import paths
  - Conversation: `4871d499-741b-441b-891f-fd47d0a7151c`

- **JSX Parent Element Error**
  - Fixed missing fragment wrappers in `Hero.jsx`
  - Conversation: `2726120a-c0d9-4c04-8e75-710a8d882658`

---

## What I Checked/Implemented Myself

### 1. **Database Configuration** ✅ Manual Setup
- **CockroachDB Cloud Setup**
  - Created database cluster on AWS (ap-south-1 region)
  - Configured connection string with SSL verification
  - Set up `action_items` table schema

- **Environment Variables** (`.env.local`)
  - `DATABASE_URL` - PostgreSQL connection string
  - `HF_TOKEN` - Hugging Face API token

### 2. **Project Initialization** ✅ Manual
- Next.js project setup with `create-next-app`
- Dependency management (`package.json`)
- Tailwind CSS configuration
- ESLint setup

### 3. **Business Logic Verification** ✅ Manual Review
- **Prompt Engineering**
  - Reviewed and refined the system prompt for action item extraction
  - Ensured date format compatibility with CockroachDB DATE columns
  - Validated JSON output structure

- **Error Handling**
  - Verified API error responses
  - Tested edge cases (empty transcripts, malformed JSON)

### 4. **Testing & Quality Assurance** ✅ Manual
- Cross-browser testing (Chrome, Firefox, Safari)
- Responsive design validation (mobile, tablet, desktop)
- Database query optimization
- API endpoint testing with Postman

### 5. **Deployment Considerations** ✅ Manual Planning
- Environment variable security
- Database connection pooling (`lib/db.js`)
- Production build optimization

---

## AI Development Workflow

### Typical Interaction Pattern:
1. **Request Feature** → AI generates initial implementation
2. **Review Code** → I verify logic, security, and best practices
3. **Test Locally** → I run the app and identify issues
4. **Report Bugs** → AI provides fixes
5. **Iterate** → Repeat until production-ready

### Example: Action Item Generation Feature
```
User Request → AI generates API route with Hugging Face integration
           → I test with sample transcripts
           → Discover JSON parsing issues
           → AI adds error handling and markdown code block removal
           → I verify database insertions
           → Feature complete ✅
```

---

## Key Takeaways

### AI Strengths:
- ✅ Rapid UI prototyping with modern design patterns
- ✅ Boilerplate code generation (API routes, components)
- ✅ Bug diagnosis and fixes
- ✅ Styling and responsive design

### Human Oversight Required:
- ⚠️ Database schema design and optimization
- ⚠️ Security considerations (API keys, SQL injection prevention)
- ⚠️ Production deployment configuration
- ⚠️ Business logic validation
- ⚠️ End-to-end testing

---

## Future AI Enhancements

### Potential Features:
1. **Smart Due Date Prediction**
   - Use LLM to analyze task urgency and suggest realistic deadlines

2. **Priority Scoring**
   - AI-powered task prioritization based on context

3. **Meeting Summary Generation**
   - Generate executive summaries alongside action items

4. **Multi-Language Support**
   - Transcript translation and action item extraction in multiple languages

5. **Voice-to-Text Integration**
   - Direct audio upload → transcription → action items

---

## Conclusion

This project demonstrates a **collaborative human-AI workflow** where:
- AI accelerates development and handles repetitive tasks
- Human expertise ensures correctness, security, and production readiness
- The combination results in faster delivery without sacrificing quality

**LLM Choice Rationale:** Hugging Face + Qwen3-Coder-Next provides the best balance of cost, performance, and specialization for structured code generation tasks in this application.
