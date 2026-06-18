# 1M1B AI for Sustainability Virtual Internship
## Final Project Deliverables Slide Deck Document
**(In Collaboration with IBM SkillsBuild & AICTE)**

---

### 📇 Slide 1: Title & Project Description
*   **Project Title:** SortAI — Smart Waste Segregation & Circular Economy Companion
*   **Student Name(s):** Avijit Jana
*   **College Name:** State Institute of Technology
*   **Program Name:** 1M1B AI for Sustainability Virtual Internship
*   **Core Goal:** Transform how urban citizens segregate waste at source using real-time AI classification prompts combined with localized municipal policy guidance.

---

### 🎯 Slide 2: SDG Alignment
*   **Primary SDG:** **SDG 12: Responsible Consumption and Production**
    *   *Target 12.5:* By 2030, substantially reduce waste generation through prevention, reduction, recycling, and reuse.
    *   *SortAI Integration:* Encourages source segregation and circular upcycling alternatives directly at the point of waste disposal.
*   **Secondary SDG:** **SDG 11: Sustainable Cities and Communities**
    *   *Target 11.6:* By 2030, reduce the adverse per capita environmental impact of cities, including by paying special attention to municipal and other waste management.
    *   *SortAI Integration:* Cuts down local municipality processing and sorting labor costs by providing clean, pre-segregated waste feedstocks.

---

### ⚠️ Slide 3: Problem Statement
*   **The Civic Challenge:** Urban India generates over 62 million tonnes of municipal solid waste annually, but less than 30% is segregated and recycled. The remaining 70% is dumped mixed into landfill sites, causing severe landfill fires, toxic leachates contaminating local groundwater, and heavy greenhouse gas emissions.
*   **"How Might We" Frame (Define Phase):**
    > *"How might we use AI to guide citizens in real-time waste classification and municipal recycling guidelines, so that cities can reduce landfill loads and transition toward circular resource management?"*

---

### 🏡 Slide 4: Target Users & Stakeholders
1.  **Urban Households:** Primary users who segregate daily domestic waste but face confusion regarding colored bins and changing municipal regulations.
2.  **Waste Collectors & Municipalities:** Direct beneficiaries of pre-sorted waste, saving labor cost, processing time, and landfill usage.
3.  **Recycling Centers:** Benefit from clean, dry, uncontaminated recyclable inputs (such as PET, metal, cardboard).
4.  **Students & Educators:** A resource to learn hands-on upcycling actions and study municipal solid waste rules (SWM Rules, 2016).

---

### 🔄 Slide 5: Design Thinking Process
1.  **Empathize:** Interviewed resident households; found that while they want to recycle, complex rulebooks (e.g. SWM Rules 2016) leave them confused about which bin to use.
2.  **Define:** Framed the problem around accessibility and local policy grounding for household waste.
3.  **Ideate:** Selected local client-side AI image classification (IBM Granite simulation) and municipal policy grounding.
4.  **Prototype:** Built a responsive, single-page application dashboard featuring a preset classifier and policy keyword chatbot.
5.  **Test:** Iterated on card elements, particle dynamics, and asset version parameters to ensure zero-cache instant reloading.

---

### 🤖 Slide 6: AI Solution Overview
*   **AI Waste Classifier:** Employs image classification prompts (simulating IBM Granite) to return bin color, decomposition timelines, CO₂ savings, and upcycling ideas.
*   **Policy RAG Chatbot:** Grounded in Indian solid waste and e-waste rules, enabling reliable context retrieval for citizen queries.
*   **Eco-Dashboard:** Persistent local storage metrics tracker displaying logged data via visual graphs (weekly trend and category breakdown).

---

### 🔬 Slide 7: Prototype & RAG Pipeline Workflow
1.  **User Input:** User submits a waste question or uploads/picks an item.
2.  **RAG Context Search:** System scans the embedded policy database (SWM Rules 2016, E-Waste Rules 2022) using weighted client-side semantic matching.
3.  **Synthesis:** Simulates IBM Granite to output grounded answers referencing actual CPCB guidelines.
4.  **Gamification Engine:** Logs metrics to LocalStorage, immediately updating the bar and donut charts.

---

### 🛡️ Slide 8: Responsible AI Considerations
*   **Fairness:** Includes village-level composting and informal kabadiwala rules to remain inclusive of rural/non-metro contexts.
*   **Transparency:** Cites source documents (SWM Rules, CPCB guidelines) for chatbot answers and displays prediction confidence scores.
*   **Ethics:** Displays red safety alerts and disposal warnings for hazardous items (paints, battery cells, CFL bulbs).
*   **Privacy:** Client-side architecture; zero user images, chat logs, or dashboard metrics leave the local browser.

---

### 📈 Slide 9: Expected Impact
*   **Environmental:** Preserves natural resources (water, energy) and avoids CO₂ emissions by diverting recycling fractions from landfills.
*   **Municipal:** Optimizes waste collection routes and reduces municipal ULB landfill maintenance overheads.
*   **Economic:** Fuels the local circular economy by keeping recyclables in the production cycle and promoting home upcycling.

---

### 🗺️ Slide 10: Conclusion & Future Roadmap
*   **Current State:** Fully interactive mock environment running in the browser, featuring LocalStorage analytics and responsive policy grounding.
*   **Phase 2:** Integrate live WatsonX AI endpoints for real-time camera-based open-domain object classification.
*   **Phase 3:** Introduce multilingual support (Hindi, Tamil, Bengali, Telugu) for broader community reach.
*   **Phase 4:** Partner with local scrap networks to connect source-segregated homes directly with recycler logistics.
