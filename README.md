# 🌿 SortAI — Smart Waste Segregation & Circular Economy Companion

**SortAI** is an AI-powered sustainability dashboard designed to tackle municipal solid waste mismanagement, directly addressing **UN SDG 12 (Responsible Consumption and Production)** and **SDG 11 (Sustainable Cities and Communities)**. It helps citizens classify waste items, understand local recycling policies, track their environmental impact, and learn upcycling alternatives.

Developed as a final project for the **1M1B AI for Sustainability Virtual Internship** (In Collaboration with IBM SkillsBuild & AICTE).

---

## 🎨 Design Theme: "Nature meets Technology"
SortAI features a premium dark-mode eco-tech user interface with:
*   **Glassmorphism Cards:** Frosted panels with `backdrop-filter: blur(20px)` and soft glowing green borders.
*   **Animated Gradients:** Sweeping colors (Green, Teal, Blue, Orange) highlighting active tabs and stats.
*   **Eco Particle Canvas:** A custom background canvas rendering floating organic particles.
*   **Visual Charts:** Responsive, glowing canvas bar and donut charts representing segregation metrics.

---

## 🔬 Core Features

### 📊 1. Eco-Dashboard
*   **Metric Logs:** Tracks logged waste items, kg of CO₂ avoided, liters of water saved, and kWh of energy saved.
*   **Visual Data:** Renders a donut breakdown of classified waste types (recyclable, organic, hazardous, e-waste, landfill) and a bar chart showing weekly CO₂ savings.
*   **LocalStorage Persistence:** Automatically persists logged statistics and recent activity history across browser sessions.

### 🔬 2. AI Waste Classifier
*   **Interactive Scanner:** Features an upload scanner zone with animated dash lines and pulse rings.
*   **Preset Selector:** Includes quick-select test buttons for common items (plastics, CFL bulb, CFL batteries, cardboard boxes).
*   **AI Reasoning Output:** Outputs classifications, bin coloring, decomposition times, impact statistics, and Indian waste rule citations (simulating the IBM Granite AI model).
*   **Upcycling Tips:** Provides circular economy recommendations to reuse items at home.

### 💬 3. Waste Policy RAG Chatbot
*   **Grounded Context:** Retrieval-Augmented Generation (RAG) assistant grounded in a database of 10 Indian solid waste, plastic waste, and e-waste policy rulebooks.
*   **RAG Pipeline Info:** Visualizes the RAG query indexing workflow (Query -> Keyword Scoring -> Context Extraction -> Granite Synthesis -> Citations).

### 🛡️ 4. Responsible AI Lifecycle
*   Detailed considerations mapping out the project's commitment to:
    *   **Fairness:** Parity between urban and village-level composting guidelines.
    *   **Transparency:** Openly displaying confidence scores, citing rule documents, and explaining AI classifications.
    *   **Ethics:** Highlighting safety warnings and red alert labels for hazardous items.
    *   **Privacy:** 100% browser-only client-side storage; no chat logs or personal data are sent to external servers.

---

## 🛠️ Tech Stack & Technologies
*   **Structure:** Semantic HTML5
*   **Styling:** Custom Vanilla CSS (Dark eco-theme, keyframes, transitions)
*   **Logic:** Vanilla ES6+ JavaScript
*   **Visualization:** HTML5 Canvas (Charts, particles, typing indicators)
*   **Storage:** LocalStorage API (Browser persistence)

---

## 🚀 How to Run Locally

You can launch the dashboard instantly in any browser by running a simple local server.

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/Avi10jana/SortAI-1M1B-Internship.git
    cd SortAI-1M1B-Internship
    ```
2.  **Start a Python Local Server:**
    ```bash
    python -m http.server 8080
    ```
3.  **Open in Browser:**
    Open [http://localhost:8080](http://localhost:8080) to interact with SortAI!

---

## 📑 Virtual Internship Deliverables
The slide presentation content required by the 1M1B guidelines is documented separately in [deliverables.md](deliverables.md).
