-- A/L ICT (English medium) enriched study notes: 13 units, 63 subtopics
-- Totals: 189 Worked examples, 189 Checkpoints, 7 interactive Formula labs

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-1-1-1', 'al-nie-2017-ict-1-1', '1.1.1 Data, Information, and Knowledge', 'Distinguishing raw data, processed information, and actionable knowledge, plus quality attributes of valuable information.', 'Core concept
• **Data:** Unprocessed raw facts, figures, symbols, or observations that carry no standalone meaning (e.g., `38.5`, `Colombo`, `102`).
• **Information:** Data that has been collected, organised, validated, and processed within a context so it becomes meaningful for decision-making (e.g., "Patient body temperature is 38.5 °C — fever detected").
• **Knowledge:** The application of information, rules, patterns, and experience to make decisions or predictions (e.g., prescribing antipyretics and ordering a dengue NS1 test when fever persists).
• **Characteristics of Valuable Information:** Accurate, Timely, Relevant, Complete, Cost-effective, Verifiable, and Understandable.

Exam tip
In structured questions, never define information merely as "processed data" — always include **context, meaning, and usefulness for decision-making**.

Common pitfalls
• Confusing *data* with *numbers only*: text, audio, images, and video can all be raw data before interpretation.
• Assuming more information is always better: irrelevant or late information reduces decision quality (*information overload*).

Worked example
Problem: A supermarket POS terminal scans barcodes to record `Item: 4791002, Qty: 3, Price: 180` across 500 customers. Classify the raw scan records, a daily sales total report, and a decision to double stock before Avurudu into Data, Information, and Knowledge.
Solution:
• Raw scan records (`4791002, 3, 180`): **Data** (unprocessed transaction facts).
• Daily sales summary showing item 4791002 sold 420 units (+65% over last week): **Information** (processed and contextualised).
• Purchasing manager ordering 2× stock ahead of the festive season based on historical trends: **Knowledge** (insight applied to action).

Checkpoint
Q: A weather station logs `32, 85, 1008` every hour. Which transformation converts these values into **information**?
A) Storing them in a binary file
B) Labelling them as Temperature 32 °C, Humidity 85%, Pressure 1008 hPa for Colombo at 14:00
C) Increasing the sampling rate to every 5 minutes
D) Backing up the log onto cloud storage
Answer: B
Explain: Adding labels, units, location, and time provides context and meaning, turning raw numbers into information.

Worked example
Problem: Explain why a stock price alert delivered 24 hours after market close fails a key quality characteristic of valuable information.
Solution:
• It fails **Timeliness**. Although the price may be accurate and complete, information delivered after the decision window has passed has zero operational value for trading.

Checkpoint
Q: Which characteristic of valuable information is compromised if a financial report omits pending loan liabilities?
A) Timeliness
B) Completeness
C) Cost-effectiveness
D) Format
Answer: B
Explain: Omitting material facts makes the information incomplete and can lead to flawed financial decisions.

Deep dive
• **DIKW Pyramid (Data → Information → Knowledge → Wisdom):**
  - *Data:* Discrete symbols without relationships (`180`, `2026-12-01`).
  - *Information:* Data linked with who/what/where/when (`"180 units of Milk sold at Kandy branch on 2026-12-01"`).
  - *Knowledge:* Pattern recognition + domain rules (`"Holiday weeks increase milk demand by 30%"`).
  - *Wisdom:* Strategic judgement balancing ethics, cost, and long-term impact.
• **Qualitative vs Quantitative Data:** Quantitative is numerical (continuous: height/temp; discrete: student count). Qualitative is descriptive (feedback comments, colours).

Worked example
Problem: A hospital emergency room records `BP: 165/105`, `Age: 58`, `Chest pain: Yes`. Show how a triage system turns this into Information and Knowledge.
Solution:
• **Information:** Patient #402 (age 58) presents with Stage-2 hypertension (165/105 mmHg) and acute chest pain at 10:15 AM.
• **Knowledge:** Clinical protocol rules flag high myocardial infarction risk, triggering immediate ECG and Priority-1 emergency doctor alert.

Checkpoint
Q: Which term describes **discrete, unorganised facts** before any context, calculation, or labelling is applied?
A) Information
B) Knowledge
C) Data
D) Wisdom
Answer: C
Explain: Data consists of raw, unprocessed facts or symbols lacking context.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-1-1-2', 'al-nie-2017-ict-1-1', '1.1.2 Information Processing Life Cycle', 'Input, Processing, Storage, Output, and Control/Feedback stages in manual and computerised information systems.', 'Core concept
The **Information Processing Life Cycle (IPLC)** describes how raw data is transformed into usable output:
1. **Input:** Capturing and encoding data (keyboard, barcode scanner, sensors, OMR/OCR).
2. **Processing:** Performing arithmetic, logical comparisons, sorting, classifying, or summarising via CPU/software.
3. **Storage:** Retaining data and intermediate/final results temporarily (RAM) or permanently (SSD/HDD/Cloud).
4. **Output:** Presenting processed information in human-readable or machine-usable form (monitor, printer, actuator).
5. **Control & Feedback:** Monitoring outputs against targets to adjust inputs or processing (e.g., thermostat feedback loop).

Exam tip
Always distinguish **Data Validation** (checking format, range, type, or presence — e.g., age between 0 and 120) from **Data Verification** (checking accurate transcription — e.g., double-entry password confirmation).

Common pitfalls
• Believing validation guarantees data is *true*: validation only checks plausibility (e.g., `25` is valid for age even if the person is `52`).

Worked example
Problem: An online university admission form rejects a phone number `07712AB` and asks the applicant to re-type their email address twice. Identify which check is validation and which is verification.
Solution:
• Rejecting `07712AB`: **Data validation** (type/format check ensuring only digits and correct length).
• Re-typing email twice: **Data verification** (confirming the user did not make a typing mistake).

Checkpoint
Q: Which validation check ensures that a student''s A/L Z-score entered into a form lies between `-4.0` and `+4.0`?
A) Presence check
B) Range check
C) Format check
D) Check digit
Answer: B
Explain: A range check verifies that a numeric value falls within predefined minimum and maximum bounds.

Worked example
Problem: Trace the IPLC stages in an automated greenhouse irrigation system using a soil moisture sensor.
Solution:
• **Input:** Soil moisture sensor reads analog moisture level (converted via ADC).
• **Processing:** Microcontroller compares reading against threshold (e.g., <30%).
• **Storage:** Logs timestamped moisture readings to flash memory.
• **Output:** Activates water pump solenoid valve.
• **Feedback:** Sensor detects rising moisture and switches off the pump once target is reached.

Checkpoint
Q: What is the primary role of a **check digit** at the end of an ISBN or barcode?
A) Encrypting the product price
B) Detecting single-digit transcription or transposition errors during input
C) Compressing the barcode width
D) Increasing storage capacity
Answer: B
Explain: A check digit is calculated from the preceding digits using a mathematical algorithm to detect scanning or typing errors.

Deep dive
• **Batch vs Real-Time (Online) Processing:**
  - *Batch Processing:* Collects transactions over a period and processes them together off-peak (e.g., monthly utility billing, payroll).
  - *Real-Time / Online Processing:* Processes each input immediately to update state within seconds/milliseconds (e.g., ATM withdrawal, airline seat booking, ICU monitor).
• **Common Validation Rules:** Presence check (not blank), Type check (numeric vs text), Length check (12-digit NIC), Range check (`0–100`), Format/Pattern check (`regex` email), Lookup check (valid district code), Check digit (ISBN/Luhn).

Worked example
Problem: An online railway booking portal must prevent two passengers from buying the exact same seat simultaneously. Should it use Batch or Real-Time processing, and what validation checks apply to the passenger''s NIC and seat count?
Solution:
• **Processing Mode:** **Real-Time (Online Transaction Processing)** so seat availability locks and updates immediately.
• **Validation:** Format/Length check on NIC (12 digits or 9 digits + `V/X`), Range check on seat count (`1 <= seats <= 6`), and Presence check on passenger name.

Checkpoint
Q: Which processing mode is most appropriate for generating monthly electricity bills for 5 million households overnight?
A) Hard real-time processing
B) Batch processing
C) Manual tallying
D) Interactive gaming loop
Answer: B
Explain: Monthly utility billing groups millions of meter readings and processes them efficiently in scheduled off-peak batches.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-1-1-3', 'al-nie-2017-ict-1-1', '1.1.3 Applications of ICT in Society', 'ICT applications in e-Government, education, healthcare, agriculture, and industry, plus digital divide and ethical issues.', 'Core concept
ICT transforms major societal sectors:
• **e-Government:** G2C (online birth certificates, e-Revenue license), G2B (tax filing, company registration), G2G (inter-departmental data sharing).
• **Education:** LMS (Moodle), interactive simulations, distance learning, Computer-Based Testing (CBT).
• **Healthcare:** Electronic Health Records (EHR), telemedicine, MRI/CT imaging, robotic surgery.
• **Agriculture:** Precision farming (IoT soil sensors, drone crop monitoring, automated drip irrigation, weather forecasting).
• **Challenges:** **Digital divide** (unequal access by region, income, or literacy), privacy risks, cybercrime, e-waste, and automation job displacement.

Exam tip
When asked for e-Government models, give concrete Sri Lankan examples (e.g., G2C: online NIC/passport booking; G2B: RAMIS tax portal).

Common pitfalls
• Treating the *digital divide* as only lacking internet speed — it also includes device affordability, electricity, language localisation, and digital literacy.

Worked example
Problem: Classify (a) a citizen renewing a driving licence online and (b) a hospital sharing patient lab results with a national health registry under G2C, G2B, or G2G.
Solution:
• (a) Citizen renewing licence online: **G2C (Government-to-Citizen)**.
• (b) Public hospital sharing data with Ministry of Health: **G2G (Government-to-Government)**.

Checkpoint
Q: Using GPS-guided drones and soil moisture sensors to apply fertiliser only where crops need it is an example of ICT in:
A) Telemedicine
B) Precision agriculture
C) e-Commerce
D) CAD/CAM manufacturing
Answer: B
Explain: Precision agriculture uses sensors, GIS/GPS, and data analytics to optimise water, fertiliser, and pesticide usage.

Worked example
Problem: Suggest two practical measures to bridge the digital divide in rural Sri Lankan schools.
Solution:
1. Provide affordable broadband connectivity and solar-backed computer labs with Sinhala/Tamil localised content.
2. Conduct teacher ICT training and community digital literacy programmes.

Checkpoint
Q: Which term describes the gap between individuals or regions that have access to modern ICT tools and those that do not?
A) Bandwidth throttling
B) Digital divide
C) Cloud migration
D) Data redundancy
Answer: B
Explain: The digital divide refers to socioeconomic and geographic disparities in access to, and ability to use, ICT.

Deep dive
• **Telecommuting & Virtual Collaboration:** Cloud docs, video conferencing, and VPNs allow remote work — reducing commute traffic and carbon emissions, though requiring self-discipline and cybersecurity hygiene.
• **e-Learning & LMS Features:** Content delivery, timed quizzes, plagiarism checkers (Turnitin), discussion forums, and automated gradebooks.
• **Assistive ICT Technologies:** Screen readers (NVDA/JAWS) for visually impaired users, speech-to-text for motor disabilities, and captioning for hearing-impaired learners.

Worked example
Problem: A rural clinic in Monaragala lacks a resident cardiologist. Explain how **Telemedicine** solves this using ICT.
Solution:
• A local nurse captures the patient''s digital ECG and vitals, uploads them via secure broadband/EHR to a specialist at Colombo National Hospital, and conducts a live video consultation for diagnosis and prescription.

Checkpoint
Q: Which assistive technology converts on-screen text and UI elements into spoken audio for blind computer users?
A) OMR scanner
B) Screen reader
C) 3D printer
D) Firewall
Answer: B
Explain: Screen readers (like NVDA or VoiceOver) read digital text and interface controls aloud or output them to a Braille display.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-1-1-4', 'al-nie-2017-ict-1-1', '1.1.4 Legal, Ethical, and Security Issues in ICT', 'Copyright, software licensing (proprietary vs FOSS), plagiarism, cybercrimes, and data protection principles.', 'Core concept
• **Intellectual Property (IP):** Copyright protects original code, writing, and media; Patents protect inventions; Trademarks protect brand names/logos.
• **Software Licensing:**
  - *Proprietary:* Source code closed; paid licence restricts copying/modification.
  - *Free and Open-Source Software (FOSS):* Source code open; users may study, modify, and redistribute (e.g., Linux, Python, LibreOffice; GPL copyleft vs MIT permissive).
• **Plagiarism vs Piracy:** Plagiarism is presenting someone else''s work/ideas as your own without attribution; software piracy is unauthorised copying/distribution of copyrighted software.
• **Cybercrimes & Threats:** Phishing (deceptive emails/sites), Malware (viruses, ransomware, spyware), DoS/DDoS attacks, Identity theft, Social engineering.
• **Sri Lankan Legal Context:** Computer Crimes Act No. 24 of 2007; Electronic Transactions Act No. 19 of 2006; Personal Data Protection Act.

Exam tip
Differentiate **Freeware** (free of cost, source code usually closed) from **Free/Open-Source Software (FOSS)** (freedom to view, modify, and share source code).

Common pitfalls
• Assuming anything found on the internet is in the *public domain* — most web content is copyrighted by default even without a `©` symbol.

Worked example
Problem: A school installs one licensed copy of a proprietary photo-editing suite onto 30 lab PCs without purchasing a multi-user site licence. Identify the violation and suggest an ethical alternative.
Solution:
• Violation: **Software piracy** (breach of End User Licence Agreement / copyright).
• Ethical alternative: Purchase a 30-seat educational volume licence or switch to FOSS such as **GIMP** or **Krita**.

Checkpoint
Q: Which type of malware encrypts a victim''s files and demands payment for the decryption key?
A) Spyware
B) Adware
C) Ransomware
D) Trojan horse
Answer: C
Explain: Ransomware locks or encrypts user data and extorts money (ransom) in exchange for restoring access.

Worked example
Problem: An employee receives an urgent email appearing to be from their bank asking them to click a link and "verify" their PIN. Name the attack and two defences.
Solution:
• Attack: **Phishing** (social engineering).
• Defences: Check sender domain carefully, never enter credentials via email links (navigate directly to the official URL), and enable Multi-Factor Authentication (MFA).

Checkpoint
Q: Which statement accurately describes **Open-Source Software**?
A) It must always be sold for a high fee
B) Its source code is available to inspect, modify, and redistribute under its licence terms
C) It cannot be used by commercial companies
D) It never receives security updates
Answer: B
Explain: Open-source software grants access to the source code so users and developers can audit, improve, and share it.

Deep dive
• **Creative Commons (CC) Licences:** Allow creators to share work legally with conditions: `BY` (Attribution), `NC` (Non-Commercial), `ND` (No Derivatives), `SA` (ShareAlike).
• **Ergonomics & Health Risks of ICT:** Repetitive Strain Injury (RSI — ergonomic keyboard/wrist rest), Computer Vision Syndrome (20-20-20 rule, anti-glare), poor posture (lumbar support, monitor at eye level).
• **Social Engineering Tactics:** *Phishing* (fake email), *Smishing* (SMS), *Vishing* (voice call), *Shoulder surfing* (watching PIN entry).

Worked example
Problem: A teacher finds an educational diagram marked **`CC BY-NC-SA 4.0`** and wants to include it in a free school handout, translating the labels into Tamil. Is this permitted?
Solution:
• **Yes:** `NC` allows non-commercial educational handouts; `SA` (no `ND` restriction) allows translating/adapting the diagram provided the teacher **credits the author (`BY`)** and shares the translated diagram under the **same `CC BY-NC-SA` licence (`SA`)**.

Checkpoint
Q: Which Creative Commons condition forbids others from making **commercial profit** from your shared work?
A) `BY`
B) `NC` (NonCommercial)
C) `SA`
D) `CC0`
Answer: B
Explain: `NC` restricts usage to non-commercial purposes unless separate permission is obtained.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-2-1-1', 'al-nie-2017-ict-1-2', '2.1.1 Evolution and Classification of Computers', 'Generations of computers (1st to 5th) and classification by size, purpose, and processing capability.', 'Core concept
• **Five Generations of Computers:**
  1. *1st Gen (1940s–1950s):* Vacuum tubes, magnetic drums, machine language (ENIAC, UNIVAC) — huge, hot, slow.
  2. *2nd Gen (1950s–1960s):* Transistors, magnetic core memory, assembly & early high-level languages (FORTRAN, COBOL).
  3. *3rd Gen (1960s–1970s):* Integrated Circuits (ICs — SSI/MSI), keyboards/monitors, OS multitasking.
  4. *4th Gen (1970s–present):* Microprocessors (VLSI/ULSI — millions/billions of transistors on a single chip), PCs, GUI, internet.
  5. *5th Gen (Present & beyond):* AI, parallel/quantum computing, natural language processing, ULSI/neuromorphic chips.
• **Classification by Size/Power:** Supercomputers (climate modelling, genomics), Mainframes (banking core systems), Minicomputers/Mid-range servers, Microcomputers (desktops, laptops, smartphones, embedded systems).

Exam tip
Memorise the **key switching component** for each generation: Vacuum tube $\rightarrow$ Transistor $\rightarrow$ IC $\rightarrow$ Microprocessor (VLSI) $\rightarrow$ AI / Parallelism.

Common pitfalls
• Confusing *Mainframes* (high I/O throughput, millions of concurrent transactions) with *Supercomputers* (maximum floating-point FLOPS for scientific simulation).

Worked example
Problem: Why did replacing vacuum tubes with transistors in the 2nd generation dramatically improve computer reliability and size?
Solution:
• Vacuum tubes were bulky glass bulbs with heated filaments that burned out frequently and consumed massive power.
• Solid-state transistors were tiny, consumed far less power, generated little heat, and switched much faster with far higher reliability.

Checkpoint
Q: Which hardware technology defines the **Third Generation** of computers?
A) Vacuum tubes
B) Integrated Circuits (ICs)
C) Discrete transistors
D) Quantum qubits
Answer: B
Explain: The 3rd generation replaced individual discrete transistors with Integrated Circuits (ICs) fabricated on silicon wafers.

Worked example
Problem: Match each scenario to Supercomputer, Mainframe, or Embedded system: (a) Washing machine controller, (b) Global weather forecasting, (c) Core banking clearinghouse.
Solution:
• (a) Washing machine controller: **Embedded system** (dedicated real-time control).
• (b) Global weather forecasting: **Supercomputer** (massive parallel numerical simulation).
• (c) Core banking clearinghouse: **Mainframe** (ultra-reliable high-volume transaction processing).

Checkpoint
Q: Which category of computer is specifically engineered for maximum floating-point calculation speed (FLOPS) in scientific simulations?
A) Embedded computer
B) Microcomputer
C) Supercomputer
D) Netbook
Answer: C
Explain: Supercomputers use thousands of parallel processors to achieve extreme FLOPS for weather, physics, and molecular simulations.

Deep dive
• **Moore''s Law (Gordon Moore, 1965):** Observed that the number of transistors on an integrated circuit doubles roughly every 18–24 months, driving exponential gains in compute density and cost reduction.
• **Parallel & Multicore Evolution:** Because single-core clock speeds hit thermal/power limits (~4–5 GHz), modern CPUs pack 4–128+ **cores** on one die, while GPUs pack thousands of smaller cores for matrix/AI workloads.

Worked example
Problem: Contrast a **GPU (Graphics Processing Unit)** and a **CPU** when training a deep learning image classifier.
Solution:
• A **CPU** has a few powerful cores optimised for complex sequential branching and OS tasks.
• A **GPU** has thousands of simpler parallel cores (SIMD) capable of multiplying huge matrices simultaneously, training neural networks 10–100× faster.

Checkpoint
Q: Why do modern processors increase the number of **CPU cores** rather than continually raising clock frequencies to 10+ GHz?
A) Binary numbers stop working above 5 GHz
B) Higher clock frequencies cause excessive power consumption and heat dissipation (thermal wall)
C) RAM becomes too large
D) Operating systems only support 1 GHz
Answer: B
Explain: Dynamic power scales rapidly with clock frequency and voltage, creating heat that cannot be cooled cheaply, so multi-core parallelism is used instead.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-2-1-2', 'al-nie-2017-ict-1-2', '2.1.2 Von Neumann Architecture and CPU Components', 'Stored-program concept, ALU, Control Unit, Registers (PC, MAR, MDR, IR, ACC), Buses, and Fetch-Decode-Execute cycle.', 'Core concept
• **Von Neumann Architecture:** Both **program instructions** and **data** are stored together in the same main memory (RAM), allowing a computer to be reprogrammed without rewiring hardware.
• **CPU Subsystems:**
  - *ALU (Arithmetic Logic Unit):* Performs arithmetic (`+`, `-`, `*`, `/`) and logic (`AND`, `OR`, `NOT`, comparisons).
  - *Control Unit (CU):* Directs timing, decodes instructions, and coordinates data flow using control signals.
  - *Registers (ultra-fast CPU storage):* **PC** (Program Counter — holds address of next instruction), **MAR** (Memory Address Register), **MDR** (Memory Data Register), **IR** (Instruction Register), **ACC** (Accumulator).
• **System Buses:** Address bus (unidirectional CPU $\rightarrow$ RAM), Data bus (bidirectional), Control bus (read/write/clock/interrupt signals).
• **Fetch–Decode–Execute Cycle:**
  1. *Fetch:* `PC` $\rightarrow$ `MAR`; read memory $\rightarrow$ `MDR` $\rightarrow$ `IR`; `PC` increments.
  2. *Decode:* `CU` interprets opcode and operand in `IR`.
  3. *Execute:* `ALU` or `CU` performs the operation and stores result in `ACC` or memory.

Exam tip
Always note that the **Address Bus is unidirectional** (from CPU to memory/I/O), whereas the **Data Bus is bidirectional**. Width of the address bus ($n$ bits) determines maximum addressable memory ($2^n$ locations).

Common pitfalls
• Mixing up `PC` and `IR`: `PC` holds the *memory address* of the next instruction; `IR` holds the *actual instruction* currently being decoded/executed.

Worked example
Problem: A CPU has a 32-bit address bus and each memory address stores 1 byte. What is the maximum RAM capacity it can directly address?
Solution:
• Addressable locations $= 2^{32} = 4,294,967,296\text{ bytes}$.
• $\frac{2^{32}}{2^{30}} = 2^2 = \mathbf{4\text{ GiB (4 GB)}}$.

Checkpoint
Q: During the Fetch phase of the instruction cycle, which register receives the instruction directly from RAM via the Data Bus?
A) Program Counter (PC)
B) Memory Data Register (MDR)
C) Accumulator (ACC)
D) Memory Address Register (MAR)
Answer: B
Explain: The MAR holds the address placed on the address bus, and the fetched instruction/data returns over the data bus into the MDR before moving to the IR.

Worked example
Problem: Why does increasing CPU clock speed (GHz) beyond a certain point not linearly double real-world performance?
Solution:
• Main memory (RAM) is much slower than CPU registers (**memory wall**), so the CPU stalls waiting for data unless cache memory hits.
• Higher clock speeds also increase heat dissipation exponentially, leading to thermal throttling; modern CPUs therefore add **multiple cores** instead of just raising GHz.

Checkpoint
Q: Which CPU component decodes the opcode in the Instruction Register and generates timing signals for other units?
A) ALU
B) Control Unit (CU)
C) Program Counter
D) Cache memory
Answer: B
Explain: The Control Unit decodes instructions and issues control signals across the control bus to coordinate execution.

Deep dive
• **Instruction Pipelining:** Modern CPUs overlap Fetch, Decode, and Execute of consecutive instructions (like an assembly line) so throughput approaches 1 instruction per clock cycle.
• **Memory Bandwidth & Bus Width:** A wider Data Bus (e.g., 64-bit = 8 bytes vs 32-bit = 4 bytes) transfers twice as many bytes per memory clock cycle.
• **Interrupts:** Hardware (keyboard press, timer) or software signals that pause the current CPU task, save state, run an **Interrupt Service Routine (ISR)**, and resume cleanly.

Formula lab
Title: Bus Data Transfer Rate (Bandwidth)
Formula: Rate = Width_B × Clock_MHz
Op: mul
Out: Peak Bandwidth|MB/s
Var: Width_B|Data Bus Width (Bytes)|B|1|16|1|8
Var: Clock_MHz|Bus Clock (MHz)|MHz|100|3200|100|1600

Worked example
Problem: A 64-bit (8-byte) memory bus operates at an effective clock of $1600\text{ MHz}$. Calculate its peak data transfer rate in MB/s.
Solution:
• $\text{Peak Rate} = 8\text{ B} \times 1600\text{ MHz} = \mathbf{12,800\text{ MB/s}}$ ($12.8\text{ GB/s}$).

Checkpoint
Q: What mechanism allows a keyboard keypress or disk completion signal to gain immediate CPU attention without constant polling?
A) Pipelining
B) Hardware Interrupt
C) Cache miss
D) Clock throttling
Answer: B
Explain: An interrupt alerts the CPU asynchronously so it can suspend the current task, service the I/O event via an ISR, and resume.', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-2-1-3', 'al-nie-2017-ict-1-2', '2.1.3 Memory Hierarchy: Primary, Cache, and Secondary Storage', 'RAM (SRAM vs DRAM), ROM (PROM, EPROM, EEPROM), Cache levels (L1–L3), and Magnetic, Optical, Solid-State storage.', 'Core concept
Computers balance **speed, capacity, volatility, and cost per bit** using a memory hierarchy (fastest/smallest at top $\rightarrow$ slowest/largest at bottom):
1. **Registers** (inside CPU, fastest, volatile).
2. **Cache Memory (SRAM):** L1 (inside each core, smallest/fastest), L2, L3 (shared). Uses 6-transistor flip-flops; no refresh needed.
3. **Main Memory (DRAM):** Volatile working memory for active OS and programs; stores each bit in a tiny capacitor + transistor (needs periodic refresh).
4. **ROM (Non-volatile):** Stores firmware/BIOS/UEFI bootstrap loader. Variants: PROM, EPROM (UV-erasable), EEPROM / Flash.
5. **Secondary Storage (Non-volatile):**
   - *Magnetic:* HDD (spinning platters, read/write heads — high capacity, mechanical latency).
   - *Optical:* CD (700 MB), DVD (4.7 GB), Blu-ray (25 GB+) — laser pits/lands.
   - *Solid-State:* SSD, NVMe, USB flash, SD cards — NAND flash, no moving parts, very fast random access.

Exam tip
Compare **SRAM vs DRAM** cleanly: SRAM is faster and used for **Cache** (expensive, lower density); DRAM is slower, needs constant refreshing, and is used for **Main RAM** (cheaper, higher density).

Common pitfalls
• Thinking ROM is completely unchangeable in modern PCs: modern UEFI BIOS uses **Flash/EEPROM**, allowing firmware updates while remaining non-volatile.

Worked example
Problem: When a computer is powered on, explain why it cannot immediately load the Operating System from the SSD without ROM.
Solution:
• At power-on, RAM is empty (volatile) and the OS drivers on the SSD are not yet loaded.
• The CPU therefore starts executing at a fixed address in **ROM (BIOS/UEFI)**, which runs POST (Power-On Self-Test) and executes the bootstrap loader to load the OS kernel from SSD into RAM.

Checkpoint
Q: Which type of memory is volatile, requires periodic electrical refreshing to retain data, and is used for main system RAM?
A) SRAM
B) DRAM
C) EEPROM
D) Magnetic tape
Answer: B
Explain: Dynamic RAM (DRAM) stores bits as charge in tiny capacitors that leak over milliseconds, so it must be refreshed continuously.

Worked example
Problem: A video editor chooses a 1 TB NVMe SSD over a 1 TB 7200 RPM HDD for active 4K editing. Give two hardware reasons for this choice.
Solution:
1. NVMe SSD uses NAND flash with no mechanical seek time or rotational latency, delivering vastly higher sequential and random read/write speeds.
2. SSDs are silent, shock-resistant, and consume less power than spinning magnetic platters.

Checkpoint
Q: Which statement correctly orders memory types from **fastest access speed** to **slowest**?
A) RAM $\rightarrow$ Cache $\rightarrow$ Registers $\rightarrow$ SSD
B) Registers $\rightarrow$ Cache $\rightarrow$ RAM $\rightarrow$ SSD
C) Cache $\rightarrow$ Registers $\rightarrow$ SSD $\rightarrow$ RAM
D) SSD $\rightarrow$ RAM $\rightarrow$ Cache $\rightarrow$ Registers
Answer: B
Explain: CPU registers are fastest, followed by SRAM cache (L1/L2/L3), DRAM main memory, and finally non-volatile secondary storage like SSDs.

Deep dive
• **Locality of Reference (Why Cache Works):**
  - *Temporal Locality:* Recently accessed data/instructions are likely to be needed again soon (e.g., loop variables).
  - *Spatial Locality:* Memory locations near recently accessed addresses are likely to be accessed next (e.g., array elements).
• **Cache Hit vs Miss:** If requested data is in Cache (**Hit**), CPU gets it in ~1–4 ns; if absent (**Miss**), CPU stalls ~50–100 ns to fetch a cache line from DRAM.

Worked example
Problem: A CPU has L1 cache hit rate of `90%` (1 ns access) and DRAM miss penalty of `50 ns`. Calculate the Average Memory Access Time (AMAT).
Solution:
• $\text{AMAT} = (0.90 \times 1\text{ ns}) + (0.10 \times 50\text{ ns}) = 0.9 + 5.0 = \mathbf{5.9\text{ ns}}$.

Checkpoint
Q: Which principle explains why storing consecutive elements of an array in adjacent RAM addresses improves CPU cache performance?
A) Spatial locality
B) Virtualisation
C) Clock gating
D) Thrashing
Answer: A
Explain: Spatial locality means accessing one address predicts nearby addresses will be needed soon, so the cache preloads an entire neighbouring cache line.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-2-1-4', 'al-nie-2017-ict-1-2', '2.1.4 Input, Output, and Peripheral Interfaces', 'Input devices (OMR, OCR, MICR, sensors), Output devices (LCD/OLED, laser/inkjet printers), and ports (USB, HDMI, PCIe).', 'Core concept
• **Input Devices:**
  - *Manual:* Keyboard, mouse, touchscreen (capacitive/resistive), graphics tablet.
  - *Direct Data Entry:* **OMR** (Optical Mark Recognition — MCQ answer sheets), **OCR** (Optical Character Recognition — scanned text to editable text), **MICR** (Magnetic Ink Character Recognition — bank cheques), Barcode/QR scanners, RFID readers, Biometric scanners.
• **Output Devices:**
  - *Visual:* LCD/LED, OLED (self-emissive pixels, high contrast), Projectors.
  - *Hard Copy:* **Laser printer** (toner + electrostatic drum + fuser — fast, sharp text), **Inkjet printer** (liquid ink droplets — photo quality), **Thermal printer** (POS receipts), **3D printer** (additive manufacturing).
  - *Audio/Actuators:* Speakers, motors, relays.
• **Ports & Interfaces:** USB-C (data + power + display), HDMI/DisplayPort (digital video/audio), Ethernet (RJ-45), Audio jack.

Exam tip
Know the exact bank/exam use cases: **OMR** = shaded MCQ bubbles; **MICR** = cheque routing numbers (resistant to tampering/smudges); **OCR** = converting printed pages into searchable text.

Common pitfalls
• Confusing *OMR* with *OCR*: OMR only detects the *position* of a pencil/pen mark, not the shape of letters; OCR recognises actual character shapes.

Worked example
Problem: Why do banks print cheque numbers using magnetic ink (MICR) instead of relying solely on OCR?
Solution:
• Cheques are frequently folded, stamped, or smudged with ink; OCR can misread characters under marks, whereas **MICR** reads the magnetic iron-oxide signature reliably at high speed and prevents easy forgery.

Checkpoint
Q: Which input technology is used to grade thousands of A/L Paper I multiple-choice answer sheets rapidly?
A) MICR
B) OMR (Optical Mark Recognition)
C) Plotter
D) Capacitive sensor
Answer: B
Explain: OMR shines light onto the sheet and detects reflected light differences at predefined bubble coordinates.

Worked example
Problem: Compare a Laser printer and an Inkjet printer for a busy school office printing 2,000 text pages per week.
Solution:
• A **Laser printer** is better suited because it has a much faster page-per-minute (PPM) rate, crisp waterproof toner text, and a significantly lower cost per page at high volume (even though initial hardware cost is higher).

Checkpoint
Q: Which display technology emits light directly from each organic pixel without requiring a separate backlight, yielding true blacks?
A) TN LCD
B) OLED
C) CRT
D) Dot-matrix
Answer: B
Explain: Organic Light-Emitting Diode (OLED) pixels generate their own light and can switch off completely for pure black.

Deep dive
• **Touchscreen Technologies:**
  - *Resistive:* Two flexible layers touch under pressure (works with gloved finger or stylus, lower clarity).
  - *Capacitive:* Detects electrostatic field change from a conductive finger (supports multi-touch, crisp glass display — used in modern smartphones).
• **3D Printing (Additive Manufacturing):** Builds 3D physical prototypes layer-by-layer from CAD `.stl` files using PLA/ABS filament or resin.

Worked example
Problem: A delivery courier needs a rugged signature pad that works outdoors in the rain even when wearing thick gloves. Which touchscreen type is better: Resistive or Capacitive?
Solution:
• **Resistive touchscreen** — it responds to physical pressure from any stylus or gloved hand and is unaffected by water droplets, whereas capacitive screens fail with non-conductive gloves and misfire in rain.

Checkpoint
Q: Which direct-data-entry technology uses radio waves to read tags on library books or highway toll passes without requiring line-of-sight?
A) Barcode
B) RFID (Radio-Frequency Identification)
C) OMR
D) MICR
Answer: B
Explain: RFID readers communicate wirelessly with passive or active tags via radio waves, even through cardboard or book covers without optical line-of-sight.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-2-1-5', 'al-nie-2017-ict-1-2', '2.1.5 Computer Software and Licensing Categories', 'System software (OS, utilities, device drivers, translators) vs Application software, and firmware.', 'Core concept
• **System Software:** Manages hardware and provides a platform for applications:
  - *Operating System (OS):* Resource, memory, process, file, and security management.
  - *Device Drivers:* Software translators allowing the OS to communicate with specific hardware (printer, GPU).
  - *Utility Software:* Antivirus, disk defragmenter/TRIM, backup, file compression (ZIP).
  - *Language Translators:* **Compiler** (translates entire source code to machine code at once), **Interpreter** (translates and executes line by line), **Assembler** (assembly $\rightarrow$ machine code).
• **Application Software:** General-purpose (word processor, spreadsheet, browser) vs Special-purpose/Bespoke (hospital billing, airline reservation).
• **Firmware:** Permanent low-level software stored in ROM/Flash on hardware devices (BIOS/UEFI, router OS, SSD controller).

Exam tip
Be ready to compare **Compiler vs Interpreter**: Compiled programs run faster once built and hide source code, while Interpreters make debugging easier line-by-line and are more portable across platforms.

Common pitfalls
• Calling an *Antivirus* or *Device Driver* an "application software" — both are **system software** (utility and driver respectively).

Worked example
Problem: A student writes a Python script and a C program. Explain why the C program requires a compilation step before execution, whereas Python executes directly via an interpreter.
Solution:
• C is translated ahead of time by a **Compiler** into native CPU machine code (`.exe` / binary), which runs directly on the processor.
• Python source code is read and executed statement-by-statement by the Python **Interpreter** (via bytecode), allowing immediate testing without a separate build step.

Checkpoint
Q: Which software acts as an intermediary enabling an Operating System to control a newly connected graphics card?
A) Compiler
B) Device driver
C) Spreadsheet
D) Disk compressor
Answer: B
Explain: A device driver translates generic OS calls into hardware-specific commands for that exact peripheral.

Worked example
Problem: Classify the following into System Software or Application Software: (a) Linux Kernel, (b) LibreOffice Calc, (c) Disk Backup Utility, (d) School Attendance System.
Solution:
• System Software: (a) Linux Kernel (OS), (c) Disk Backup Utility (Utility).
• Application Software: (b) LibreOffice Calc (General-purpose), (d) School Attendance System (Bespoke/Custom).

Checkpoint
Q: Which translator converts the entire high-level program into an executable machine-code file before the program is run?
A) Interpreter
B) Compiler
C) Linker only
D) BIOS
Answer: B
Explain: A compiler parses, optimises, and translates the whole source program into machine code prior to execution.

Deep dive
• **Bytecode & Virtual Machines (Hybrid Translation):** Languages like **Java** and **C#** compile source code into platform-independent **Bytecode** (`.class`), which is then executed by a **JVM (Java Virtual Machine)** using **JIT (Just-In-Time)** compilation — combining portability ("Write Once, Run Anywhere") with near-native speed.
• **Utility Tools in Practice:** Compression (`ZIP` lossless vs `JPEG/MP3` lossy), Disk Imaging, Checksum tools (`SHA-256`).

Worked example
Problem: Contrast **Lossless compression** (e.g., ZIP, PNG) and **Lossy compression** (e.g., JPEG, MP3), giving one mandatory use case for Lossless.
Solution:
• **Lossless:** Reconstructs the *exact* original bit-for-bit data (essential for **executable programs, source code, text documents, and medical X-rays**).
• **Lossy:** Permanently discards less-perceptible visual/audio frequencies to achieve much smaller file sizes for photos, music, and streaming video.

Checkpoint
Q: Why must **lossless** compression (such as ZIP) always be used instead of lossy compression when compressing a Python program or financial spreadsheet?
A) Lossless makes files larger
B) Losing even a single bit would corrupt the code or numbers
C) Lossy compression only works on text
D) ZIP encrypts the file automatically
Answer: B
Explain: Program binaries and numeric spreadsheets require 100% bit-exact reconstruction; any discarded data breaks them.', 11, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-3-1-1', 'al-nie-2017-ict-1-3', '3.1.1 Number Systems: Binary, Octal, Decimal, and Hexadecimal', 'Positional notation, conversions between base-2, base-8, base-10, and base-16, and why hexadecimal is used in computing.', 'Core concept
Computers operate in **Binary (Base 2)** because digital transistors represent two stable voltage states (`0` = LOW, `1` = HIGH).
• **Positional Value:** Any number in base $b$ has digit weights $b^n \dots b^2, b^1, b^0$.
• **Conversions:**
  - *Decimal $\rightarrow$ Binary/Octal/Hex:* Repeated division by base ($2$, $8$, or $16$), reading remainders bottom-to-top.
  - *Binary $\leftrightarrow$ Octal:* Group bits in **3s** from right ($2^3 = 8$).
  - *Binary $\leftrightarrow$ Hexadecimal:* Group bits in **4s** from right ($2^4 = 16$; `10=A..15=F`).
• **Why Hexadecimal?** Hex is compact (1 hex digit = 4 bits, 2 hex digits = 1 byte), making memory addresses, MAC addresses, and RGB colour codes (`#FF5733`) far easier for humans to read than long binary strings.

Exam tip
To convert **Octal $\leftrightarrow$ Hexadecimal**, always pass through **Binary** as an intermediate step (3 bits per octal digit $\rightarrow$ regroup into 4 bits per hex digit) rather than converting to decimal!

Common pitfalls
• Reading remainders top-to-bottom instead of **bottom-to-top** (MSB is the *last* remainder).
• Grouping binary bits from the left instead of from the **right (LSB)** when converting to octal/hex.

Worked example
Problem: Convert the decimal number $219_{10}$ into Binary, Octal, and Hexadecimal.
Solution:
• $219 \div 2$: remainders bottom-to-top $\rightarrow$ $11011011_2$.
• Binary $\rightarrow$ Hex (group by 4): `1101` (`13 = D`) and `1011` (`11 = B`) $\rightarrow$ $\mathbf{DB_{16}}$.
• Binary $\rightarrow$ Octal (group by 3): `011` (`3`), `011` (`3`), `011` (`3`) $\rightarrow$ $\mathbf{333_8}$.

Checkpoint
Q: What is the hexadecimal equivalent of the binary number `10110110`?
A) `B6`
B) `A6`
C) `B5`
D) `C6`
Answer: A
Explain: Splitting into 4-bit nibbles from right: `1011` $= 8+2+1 = 11 = \text{B}$, and `0110` $= 4+2 = 6$, giving `B6`$_{16}$.

Worked example
Problem: Convert $57_8$ (Octal) directly to Hexadecimal using binary grouping.
Solution:
• Octal `5` = `101`, `7` = `111` $\rightarrow$ Binary `101111`$_2$.
• Regroup into 4s from right: `0010` (`2`) and `1111` (`15 = F`) $\rightarrow$ $\mathbf{2F_{16}}$.

Checkpoint
Q: Why are MAC addresses (48-bit) and memory dumps usually displayed in hexadecimal instead of binary?
A) CPUs process hexadecimal natively
B) Each hex digit compactly represents 4 bits, reducing human reading errors
C) Hexadecimal uses less RAM than binary
D) Binary cannot represent addresses above 255
Answer: B
Explain: Every 4 bits maps to 1 hex digit (e.g., 48 bits = 12 hex digits), making values compact and readable while still mapping trivially to binary.

Deep dive
• **Fractional Binary to Decimal:** Bit positions right of the binary point have negative powers of 2: $2^{-1} = 0.5$, $2^{-2} = 0.25$, $2^{-3} = 0.125$, $2^{-4} = 0.0625$.
• **Decimal Fraction to Binary:** Repeatedly **multiply the fractional part by 2** and record the integer bit (`0` or `1`) from top to bottom! (Note: `0.1` in decimal is a repeating fraction `0.000110011...` in binary — which is why floating-point `0.1 + 0.2 != 0.3` in IEEE 754!).

Worked example
Problem: Convert $13.625_{10}$ into Binary.
Solution:
• Integer part: $13_{10} = 1101_2$.
• Fractional part: $0.625 \times 2 = 1.25$ (`1`); $0.25 \times 2 = 0.5$ (`0`); $0.5 \times 2 = 1.0$ (`1`) $\rightarrow$ `.101`$_2$.
• Combined: $\mathbf{1101.101_2}$.

Checkpoint
Q: What is the decimal value of the binary number `101.01`$_2$?
A) $5.1$
B) $5.25$
C) $5.5$
D) $6.25$
Answer: B
Explain: $1\times 4 + 0\times 2 + 1\times 1 + 0\times 0.5 + 1\times 0.25 = 5 + 0.25 = 5.25$.', 14, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-3-1-2', 'al-nie-2017-ict-1-3', '3.1.2 Signed Integers and Binary Arithmetic', 'Sign-Magnitude, One''s Complement, Two''s Complement representation, binary addition/subtraction, and overflow.', 'Core concept
• **Unsigned 8-bit range:** $0$ to $255$ ($2^8 - 1$).
• **Signed 8-bit Representations:**
  1. *Sign-Magnitude:* MSB is sign (`0` = `+`, `1` = `-`). Has two zeros (`+0` and `-0`); hardware subtraction is complex.
  2. *One''s Complement:* Flip all bits for negative numbers. Still has two zeros (`00000000` and `11111111`).
  3. *Two''s Complement (Standard in CPUs):* Flip all bits and **add 1**. Only **one zero**; range for $n$ bits is $-2^{n-1}$ to $+(2^{n-1}-1)$ (for 8 bits: **$-128$ to $+127$**). Subtraction $A - B$ is computed as $A + (-B)$.
• **Overflow:** Occurs in Two''s Complement when adding two positive numbers yields a negative sign bit, or adding two negative numbers yields a positive sign bit (result exceeds representable range).

Exam tip
Quick shortcut for **Two''s Complement**: copy bits from right-to-left up to and including the **first `1`**, then flip all remaining bits to the left!

Common pitfalls
• Forgetting that an extra carry-out beyond the 8th bit in Two''s Complement addition is **ignored** (discarded) — it is NOT overflow unless the sign bit flips unexpectedly when both operands have the same sign.

Worked example
Problem: Using 8-bit Two''s Complement arithmetic, compute $25 - 42$.
Solution:
• $+25 = 00011001_2$.
• $+42 = 00101010_2 \rightarrow$ One''s comp $= 11010101 \rightarrow$ Two''s comp ($-42$) $= 11010110_2$.
• Add: $00011001 + 11010110 = 11101111_2$.
• Check value (MSB is `1`, negative): Two''s comp of `11101111` $= 00010001_2 = 17 \rightarrow \mathbf{-17}$.

Checkpoint
Q: What is the 8-bit Two''s Complement representation of $-18_{10}$?
A) `10010010`
B) `11101101`
C) `11101110`
D) `11101100`
Answer: C
Explain: $+18 = 00010010_2$. Flipping all bits gives `11101101`, and adding 1 gives `11101110`.

Worked example
Problem: In 8-bit Two''s Complement, add $+100$ (`01100100`) and $+50$ (`00110010`). Explain the result.
Solution:
• $01100100 + 00110010 = 10010110_2$.
• Adding two positive numbers produced MSB = `1` (negative $-106$)! This is **overflow** because $+150$ exceeds the 8-bit Two''s Complement maximum of $+127$.

Checkpoint
Q: What is the valid decimal range of a **4-bit Two''s Complement** signed integer?
A) $-7$ to $+7$
B) $-8$ to $+7$
C) $0$ to $+15$
D) $-8$ to $+8$
Answer: B
Explain: For $n=4$ bits, Two''s Complement range is $-2^{3}$ to $+(2^{3}-1)$, which is $-8$ to $+7$.

Deep dive
• **Sign Extension:** When widening a Two''s Complement number from 4 bits to 8 bits, copy the **sign bit (MSB)** into all new upper bits (`0101` [+5] $\rightarrow$ `00000101`; `1101` [-3] $\rightarrow$ `11111101`) so the numeric value stays unchanged.
• **Logical vs Arithmetic Shift:** Shifting left by 1 bit multiplies by $2$; **Arithmetic Right Shift** preserves the sign bit (copies MSB) when dividing negative Two''s Complement integers by $2$.

Worked example
Problem: Sign-extend the 4-bit Two''s Complement number `1011` ($-5$) to 8 bits and verify its value.
Solution:
• Copy MSB (`1`) four times on the left: **`11111011`**.
• Check: Two''s comp of `11111011` = `00000101` = `5` $\rightarrow$ **`-5`**.

Checkpoint
Q: What decimal number does the 8-bit Two''s Complement value `11111001` represent?
A) $-7$
B) $-9$
C) $+249$
D) $-6$
Answer: A
Explain: Flip bits $\rightarrow$ `00000110`, add 1 $\rightarrow$ `00000111` $= 7$, and since MSB was `1`, the value is $-7$.', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-3-1-3', 'al-nie-2017-ict-1-3', '3.1.3 Data Storage Units and Character Encoding', 'Bits, bytes, SI vs IEC prefixes (KB vs KiB), ASCII, Extended ASCII, and Unicode (UTF-8, UTF-16).', 'Core concept
• **Storage Units:**
  - $1\text{ nibble} = 4\text{ bits}$; $1\text{ byte (B)} = 8\text{ bits}$.
  - *Binary (IEC) prefixes (powers of 2, used by RAM/OS):* $1\text{ KiB} = 1024\text{ B}$, $1\text{ MiB} = 1024\text{ KiB}$, $1\text{ GiB} = 1024\text{ MiB}$.
  - *Decimal (SI) prefixes (powers of 10, used by storage manufacturers & networking):* $1\text{ kB} = 1000\text{ B}$, $1\text{ MB} = 1000\text{ kB}$, $1\text{ GB} = 1000\text{ MB}$.
• **Character Encoding:**
  - *ASCII:* 7-bit code ($2^7 = 128$ characters: English letters, digits, control codes; `''A''=65`, `''a''=97`, `''0''=48`). Stored in 8 bits (1 byte).
  - *Extended ASCII:* 8-bit ($256$ characters) — still insufficient for world scripts.
  - *Unicode:* Universal standard supporting >149,000 characters including **Sinhala (`U+0D80–U+0DFF`)** and **Tamil (`U+0B80–U+0BFF`)**. **UTF-8** is variable-length (1–4 bytes, backwards-compatible with ASCII); **UTF-16** uses 2 or 4 bytes.

Exam tip
Notice why a "1 TB" HDD shows as `~931 GiB` in Windows: manufacturers use $10^{12}$ bytes, whereas the OS divides by $2^{40} / 2^{30}$ ($1024^3$).

Common pitfalls
• Mixing up **Bytes (B)** and **bits (b)**: $1\text{ MB/s} = 8\text{ Mbps}$.

Formula lab
Title: File Size in Bits Calculator
Formula: Bits = Bytes × 8
Op: mul
Out: Total Bits|bits
Var: Bytes|File Size (Bytes)|B|1|1024|1|64
Var: k|Bits per Byte|bits/B|8|8|0|8

Worked example
Problem: How many bytes are required to store the word `"ICT2026"` in standard 8-bit ASCII vs fixed 16-bit UTF-16?
Solution:
• `"ICT2026"` has 7 characters.
• 8-bit ASCII: $7 \times 1\text{ byte} = \mathbf{7\text{ bytes}}$ ($56\text{ bits}$).
• 16-bit UTF-16: $7 \times 2\text{ bytes} = \mathbf{14\text{ bytes}}$ ($112\text{ bits}$).

Checkpoint
Q: Why is **Unicode (UTF-8)** preferred over ASCII for Sri Lankan government web portals?
A) ASCII is slower to transmit
B) Unicode supports Sinhala, Tamil, and English scripts simultaneously in one encoding standard
C) ASCII cannot represent numbers
D) UTF-8 encrypts all text automatically
Answer: B
Explain: ASCII only encodes 128 English/control characters, whereas Unicode assigns unique code points to Sinhala, Tamil, and virtually all world scripts.

Worked example
Problem: If ASCII `''A''` is $65_{10}$, find the binary ASCII code for `''D''`.
Solution:
• `''A''=65`, `''B''=66`, `''C''=67`, `''D''=68`.
• $68_{10} = 64 + 4 = \mathbf{01000100_2}$ (8-bit).

Checkpoint
Q: How many bytes are in $2\text{ KiB}$ (Kibibytes)?
A) $2000\text{ B}$
B) $2048\text{ B}$
C) $1024\text{ B}$
D) $16384\text{ B}$
Answer: B
Explain: $1\text{ KiB} = 2^{10}\text{ bytes} = 1024\text{ bytes}$, so $2\text{ KiB} = 2048\text{ bytes}$.

Deep dive
• **UTF-8 Variable-Length Encoding:**
  - `1 byte` (`0xxxxxxx`): All 128 ASCII characters (`U+0000–U+007F`).
  - `2 bytes`: Latin extended, Greek, Arabic, Cyrillic.
  - `3 bytes`: **Sinhala (`U+0D80–U+0DFF`)**, **Tamil (`U+0B80–U+0BFF`)**, Devanagari, CJK.
  - `4 bytes`: Emoji (`😀`) and historic scripts.
• **Parity Bit (Error Detection):** Adds 1 bit to a 7-bit ASCII byte so total `1`s are Even (Even parity) or Odd (Odd parity) to catch single-bit transmission flips.

Worked example
Problem: A 7-bit ASCII character `''A''` (`1000001`) is transmitted using **Even Parity** (MSB = parity bit). Write the 8-bit transmitted byte.
Solution:
• `1000001` already has **2** ones (an even count).
• Therefore, Even Parity bit = **`0`** $\rightarrow$ Transmitted byte = **`01000001`**.

Checkpoint
Q: How many bytes per character does **UTF-8** typically require to encode Sinhala or Tamil Unicode characters?
A) 1 byte
B) 2 bytes
C) 3 bytes
D) 8 bytes
Answer: C
Explain: Sinhala (`U+0D80–U+0DFF`) and Tamil (`U+0B80–U+0BFF`) code points fall in the `U+0800–U+FFFF` range, which UTF-8 encodes in 3 bytes.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-3-1-4', 'al-nie-2017-ict-1-3', '3.1.4 Binary Coded Decimal (BCD) and Multimedia Representation', 'BCD encoding vs pure binary, and basics of raster image (resolution × colour depth) and audio representation.', 'Core concept
• **BCD (Binary Coded Decimal):** Each decimal digit (`0–9`) is encoded separately using a **4-bit nibble** (`0000` to `1001`; `1010–1111` are invalid in BCD).
  - *Example:* $59_{10}$ in pure binary is `111011`$_2$ (6 bits), whereas in BCD it is `0101 1001` (8 bits).
  - *Use case:* Seven-segment displays, digital clocks, financial systems (avoids binary floating-point rounding errors for decimals).
• **Image Representation (Bitmap/Raster):** Divided into pixels; $\text{Uncompressed size} = \text{Width} \times \text{Height} \times \text{Colour depth (bits)}$.
• **Audio Representation:** Analog sound wave sampled at **Sampling Rate (Hz)** and **Bit Depth (bits/sample)**; $\text{Size} = \text{Sample rate} \times \text{Bit depth} \times \text{Duration (s)} \times \text{Channels}$.

Exam tip
In BCD, never convert the whole number as one binary value — convert **each decimal digit individually** into 4 bits!

Common pitfalls
• Writing `1010`–`1111` as a valid BCD digit: in BCD, `10` requires *two* 4-bit nibbles (`0001 0000`).

Worked example
Problem: Encode $308_{10}$ in BCD and compare the bit count with pure binary.
Solution:
• BCD: `3` $\rightarrow$ `0011`, `0` $\rightarrow$ `0000`, `8` $\rightarrow$ `1000` $\rightarrow$ **`0011 0000 1000`** (12 bits).
• Pure binary: $308 = 256 + 32 + 16 + 4 = \mathbf{100110100_2}$ (9 bits). BCD uses more bits but simplifies decimal display.

Checkpoint
Q: Which 8-bit sequence is a **valid** 2-digit BCD representation?
A) `1010 0011`
B) `0111 1001`
C) `1100 0101`
D) `0010 1111`
Answer: B
Explain: `0111` = `7` and `1001` = `9` (both $\le 9$), representing $79_{10}$. The other options contain nibbles $\ge 10$, which are invalid in BCD.

Worked example
Problem: Calculate the uncompressed file size in KiB of a $512 \times 256$ pixel image using 16-bit colour depth.
Solution:
• Total bits $= 512 \times 256 \times 16 = 2,097,152\text{ bits}$.
• Bytes $= \frac{2,097,152}{8} = 262,144\text{ B}$.
• $\text{KiB} = \frac{262,144}{1024} = \mathbf{256\text{ KiB}}$.

Checkpoint
Q: What happens to a digital audio recording if the **sampling rate** is doubled while bit depth and duration remain constant?
A) File size halves and quality improves
B) File size doubles and higher-frequency sounds are captured more accurately
C) File size stays unchanged
D) Audio becomes mono
Answer: B
Explain: Doubling the samples per second doubles the data stored per second and increases fidelity according to the Nyquist theorem.

Deep dive
• **RGB Colour Model:** Each pixel combines Red, Green, and Blue channels (`0–255` each in 24-bit True Colour $\rightarrow$ $2^{24} \approx 16.7\text{ million colours}$).
• **Vector vs Raster Graphics:** *Raster* (JPEG, PNG) stores a pixel grid (becomes pixelated when zoomed); *Vector* (SVG) stores mathematical shapes/equations (scales infinitely without blurring, tiny file size for logos/diagrams).

Formula lab
Title: Uncompressed Image File Size (Bits)
Formula: Bits = Pixels × Depth
Op: mul
Out: Image Size|bits
Var: Pixels|Total Pixels (e.g. 1000×)|pixels|1000|2000000|10000|100000
Var: Depth|Colour Depth (bits/pixel)|bpp|1|32|1|24

Worked example
Problem: Convert the BCD value `1001 0100 0010` into Decimal and Pure Binary.
Solution:
• Nibble-by-nibble: `1001` = `9`, `0100` = `4`, `0010` = `2` $\rightarrow$ **`942`$_{10}$**.
• Pure binary: $942 = 512 + 256 + 128 + 32 + 8 + 4 + 2 = \mathbf{1110101110_2}$.

Checkpoint
Q: Which image format is **resolution-independent** (never blurs when zoomed to billboard size) because it stores geometric paths instead of pixels?
A) BMP
B) JPEG
C) SVG (Scalable Vector Graphics)
D) GIF
Answer: C
Explain: SVG is a vector graphics format defined by mathematical curves and coordinates rather than a fixed pixel grid.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-4-1-1', 'al-nie-2017-ict-1-4', '4.1.1 Basic and Derived Logic Gates', 'Truth tables, Boolean symbols, and logic diagrams for NOT, AND, OR, NAND, NOR, XOR, and XNOR gates.', 'Core concept
Digital circuits process binary voltage signals (`0` = FALSE, `1` = TRUE) using **logic gates**:
• **Basic Gates:**
  - **NOT ($\overline{A}$):** Inverts input (`0→1`, `1→0`).
  - **AND ($A \cdot B$):** Output is `1` **only when all** inputs are `1`.
  - **OR ($A + B$):** Output is `1` **when at least one** input is `1`.
• **Derived / Universal Gates:**
  - **NAND ($\overline{A \cdot B}$):** Inverted AND (`0` only when all inputs are `1`).
  - **NOR ($\overline{A + B}$):** Inverted OR (`1` only when all inputs are `0`).
  - **XOR ($A \oplus B$):** Output is `1` when inputs are **different** (`A''B + AB''`).
  - **XNOR ($\overline{A \oplus B}$):** Output is `1` when inputs are **identical** (`AB + A''B''`).

Exam tip
**NAND and NOR** are called **Universal Gates** because any basic gate (NOT, AND, OR) or Boolean circuit can be built using *only* NAND gates or *only* NOR gates.

Common pitfalls
• Confusing `XOR` with `OR` when both inputs are `1`: `1 OR 1 = 1`, whereas `1 XOR 1 = 0`.

Worked example
Problem: A car seatbelt alarm ($F = 1$) sounds when the ignition is ON ($A = 1$) AND the driver seatbelt is NOT fastened ($B = 0$). Write the Boolean expression and verify the truth table.
Solution:
• Boolean expression: $F = A \cdot \overline{B}$.
• Truth table: only $(A=1, B=0) \Rightarrow F = 1$; for $(0,0), (0,1), (1,1) \Rightarrow F = 0$.

Checkpoint
Q: A 2-input logic gate outputs `1` only when its two inputs are **different** (`0,1` or `1,0`). Which gate is this?
A) XNOR
B) NAND
C) XOR
D) NOR
Answer: C
Explain: Exclusive-OR (XOR) outputs `1` when the inputs have opposite truth values and `0` when they are equal.

Worked example
Problem: How can you construct a **NOT gate** using a single 2-input **NAND** gate?
Solution:
• Tie both inputs of the NAND gate together to input $A$: $\overline{A \cdot A} = \overline{A}$ (by idempotent law $A \cdot A = A$).

Checkpoint
Q: Which pair of gates are known as **universal gates** in digital electronics?
A) AND and OR
B) XOR and XNOR
C) NAND and NOR
D) NOT and AND
Answer: C
Explain: Either NAND alone or NOR alone can implement NOT, AND, and OR, and therefore any combinational logic function.

Deep dive
• **Active-Low vs Active-High & Bubbles:** A small circle (bubble) at a gate''s input or output represents logical inversion (`NOT`).
• **Multi-input Gates:** A 3-input AND gate outputs `1` only when all 3 inputs are `1`; a 3-input XOR (odd parity detector) outputs `1` when an **odd number** of inputs are `1`.

Worked example
Problem: Build an **OR gate** using only 2-input **NAND** gates.
Solution:
• By De Morgan''s Law: $A + B = \overline{\overline{A} \cdot \overline{B}}$.
• Use 2 NAND gates wired as NOT gates to form $\overline{A}$ and $\overline{B}$, then feed both into a 3rd NAND gate $\rightarrow$ **3 NAND gates total**.

Checkpoint
Q: How many 2-input **NAND** gates are required to implement a single 2-input **AND** gate?
A) 1
B) 2
C) 3
D) 4
Answer: B
Explain: Feed $A, B$ into a NAND gate to get $\overline{A \cdot B}$, then invert that output using a second NAND gate wired as a NOT gate to obtain $A \cdot B$.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-4-1-2', 'al-nie-2017-ict-1-4', '4.1.2 Boolean Algebra Laws and Simplification', 'Identity, Null, Idempotent, Complement, Distributive, Absorption, and De Morgan''s Laws for simplifying logic expressions.', 'Core concept
Boolean algebra simplifies logic expressions so circuits need fewer gates (lower cost, less power, faster propagation):
• **Key Laws:**
  - *Identity:* $A + 0 = A$; $A \cdot 1 = A$
  - *Null/Annulment:* $A + 1 = 1$; $A \cdot 0 = 0$
  - *Idempotent:* $A + A = A$; $A \cdot A = A$
  - *Complement:* $A + \overline{A} = 1$; $A \cdot \overline{A} = 0$
  - *Double Negation:* $\overline{\overline{A}} = A$
  - *Absorption:* $A + (A \cdot B) = A$; $A \cdot (A + B) = A$
  - *Distributive:* $A + (B \cdot C) = (A + B)(A + C)$
• **De Morgan''s Theorems:**
  1. $\overline{A \cdot B} = \overline{A} + \overline{B}$ ("break the bar, change the sign")
  2. $\overline{A + B} = \overline{A} \cdot \overline{B}$

Exam tip
When applying De Morgan''s Law, remember: **break the bar over the operator, AND flip $\cdot \leftrightarrow +$**! Never leave the two terms joined by the same operator.

Common pitfalls
• Wrongly simplifying $A + \overline{A}B$ to $A$: the correct identity is $A + \overline{A}B = (A + \overline{A})(A + B) = 1 \cdot (A + B) = \mathbf{A + B}$.

Worked example
Problem: Simplify $F = A \cdot B + A \cdot \overline{B} + \overline{A} \cdot B$ using Boolean algebra.
Solution:
1. Factor $A$ from the first two terms: $F = A(B + \overline{B}) + \overline{A}B$.
2. Apply Complement Law ($B + \overline{B} = 1$): $F = A \cdot 1 + \overline{A}B = A + \overline{A}B$.
3. Apply Distributive Law: $F = (A + \overline{A})(A + B) = 1 \cdot (A + B) = \mathbf{A + B}$.

Checkpoint
Q: By De Morgan''s theorem, what is the equivalent expression for $\overline{X + \overline{Y}}$?
A) $\overline{X} + Y$
B) $\overline{X} \cdot Y$
C) $X \cdot \overline{Y}$
D) $\overline{X} \cdot \overline{Y}$
Answer: B
Explain: Breaking the bar flips $+$ to $\cdot$: $\overline{X} \cdot \overline{\overline{Y}} = \overline{X} \cdot Y$.

Worked example
Problem: Simplify $F = \overline{(\overline{A} + B) \cdot (A + B)}$ using De Morgan''s Law and Absorption.
Solution:
1. $F = \overline{(\overline{A} + B)} + \overline{(A + B)} = (A \cdot \overline{B}) + (\overline{A} \cdot \overline{B})$.
2. Factor $\overline{B}$: $F = \overline{B}(A + \overline{A}) = \overline{B} \cdot 1 = \mathbf{\overline{B}}$.

Checkpoint
Q: What does the expression $X + X \cdot Y$ simplify to according to the Absorption Law?
A) $Y$
B) $X$
C) $X \cdot Y$
D) $1$
Answer: B
Explain: $X + XY = X(1 + Y) = X \cdot 1 = X$.

Deep dive
• **Consensus Theorem:** $AB + \overline{A}C + BC = AB + \overline{A}C$ (the $BC$ term is redundant because whenever $B=1$ and $C=1$, either $A=1$ triggers $AB$ or $A=0$ triggers $\overline{A}C$).
• **Duality Principle:** Every Boolean identity remains valid if you swap all `AND` ($\cdot$) $\leftrightarrow$ `OR` ($+$) and `0` $\leftrightarrow$ `1`.

Worked example
Problem: Prove algebraically that $(A + B)(A + C) = A + BC$.
Solution:
• Expand: $AA + AC + AB + BC$.
• Since $AA = A$: $A + AC + AB + BC = A(1 + C + B) + BC$.
• Since $1 + C + B = 1$: $\mathbf{A + BC}$.

Checkpoint
Q: Simplify the Boolean expression $F = (A + \overline{A}) \cdot (B \cdot 1 + 0)$.
A) $A + B$
B) $B$
C) $0$
D) $1$
Answer: B
Explain: $A + \overline{A} = 1$, and $B \cdot 1 + 0 = B$, so $1 \cdot B = B$.', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-4-1-3', 'al-nie-2017-ict-1-4', '4.1.3 SOP, POS, and Karnaugh Maps (K-Maps)', 'Sum of Products (SOP), Product of Sums (POS), Gray code ordering, and 2/3/4-variable K-map minimisation.', 'Core concept
• **SOP (Sum of Products):** OR of AND minterms where output $F = 1$ (e.g., $\overline{A}B + A\overline{B}$).
• **POS (Product of Sums):** AND of OR maxterms where output $F = 0$ (e.g., $(A+B)(\overline{A}+\overline{B})$).
• **Karnaugh Maps (K-Maps):** Visual grid for minimising Boolean expressions up to 4 variables.
  - Adjacent cells must follow **Gray code** (`00, 01, 11, 10`) so only **one variable changes** between adjacent cells (including wrap-around edges!).
  - Group `1`s (for SOP) in powers of 2 (**8, 4, 2, 1**), making groups as **large as possible** and **as few as possible**; overlapping is allowed if it makes a larger group.

Exam tip
Always double-check the column/row headers of a 3- or 4-variable K-map: `00, 01, 11, 10` — **`11` comes BEFORE `10`**!

Common pitfalls
• Grouping 3 or 6 ones together — only powers of 2 ($1, 2, 4, 8, 16$) are valid K-map groups.
• Forgetting wrap-around adjacency (top row is adjacent to bottom row; left column is adjacent to right column; four corners form a group of 4).

Worked example
Problem: Minimise $F(A,B,C) = \sum m(0, 2, 4, 6)$ using a 3-variable K-map.
Solution:
• Minterms `0 (000), 2 (010), 4 (100), 6 (110)` all lie in the two columns where $C = 0$ (`00` and `10` wrap around!).
• Forming a single group of 4 across $(A=0,1; B=0,1; C=0)$ eliminates both $A$ and $B$, leaving $F = \mathbf{\overline{C}}$.

Checkpoint
Q: In a 4-variable K-map, a valid rectangular group of **4 adjacent `1`s** eliminates how many variables from that product term?
A) 1 variable
B) 2 variables
C) 3 variables
D) 4 variables
Answer: B
Explain: A group of $2^k$ cells eliminates $k$ variables; for $4 = 2^2$, 2 variables change across the group and are eliminated, leaving $4 - 2 = 2$ variables.

Worked example
Problem: Write the canonical SOP expression for a 2-input truth table where $F = 1$ at $(A=0, B=1)$ and $(A=1, B=1)$, then minimise it.
Solution:
• Canonical SOP: $F = \overline{A}B + AB$.
• In a 2-variable K-map, these two cells are adjacent in column $B=1$, eliminating $A$ $\rightarrow$ $F = \mathbf{B}$.

Checkpoint
Q: Why do K-map axes use the sequence `00, 01, 11, 10` instead of `00, 01, 10, 11`?
A) To make binary addition faster
B) So adjacent cells differ by exactly one bit (Gray code), allowing variable elimination
C) To prevent overflow
D) It is only a convention with no mathematical effect
Answer: B
Explain: Gray code guarantees a 1-bit change between neighbouring cells so that a variable appearing as both $X$ and $\overline{X}$ cancels out ($X + \overline{X} = 1$).

Deep dive
• **Don''t-Care Conditions (`X` or `d`):** Combinations of inputs that never occur in real operation (e.g., `1010–1111` in a 4-bit BCD detector!). In a K-map, you may treat an `X` as `1` *only* if it helps form a larger group of 2, 4, or 8; otherwise leave it as `0`.
• **POS from K-Map:** To get simplified POS, group **`0`s** instead of `1`s, write each maxterm, or invert the simplified SOP of $\overline{F}$ via De Morgan''s Law!

Worked example
Problem: In a 4-variable K-map, `1`s appear at the four corners: $m(0, 2, 8, 10)$ (`0000, 0010, 1000, 1010`). What single simplified term covers all four corners?
Solution:
• Because both top/bottom rows AND left/right columns wrap around, the four corners form one **group of 4**.
• Across `0000, 0010, 1000, 1010`: $B = 0$ and $D = 0$ stay constant while $A$ and $C$ change $\rightarrow$ **$\overline{B}\overline{D}$**.

Checkpoint
Q: In a 4-variable K-map for a BCD circuit, how should **Don''t-Care (`X`)** cells (`1010–1111`) be treated when minimising SOP?
A) Always include every `X` even if it forms a separate group
B) Include an `X` in a group **only** if it allows a larger power-of-2 group with existing `1`s
C) Never include `X` in any group
D) Replace all `1`s with `X`
Answer: B
Explain: Including `X` only to enlarge groups of `1`s reduces gate count further without ever creating unnecessary extra product terms.', 14, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-4-1-4', 'al-nie-2017-ict-1-4', '4.1.4 Combinational and Sequential Logic Circuits', 'Half Adder, Full Adder, and introduction to Flip-Flops (SR, D) as 1-bit memory elements.', 'Core concept
• **Combinational Circuits:** Output depends *only* on current inputs (no memory).
  - **Half Adder:** Adds 2 bits ($A, B$): $\text{Sum } S = A \oplus B$, $\text{Carry } C = A \cdot B$.
  - **Full Adder:** Adds 3 bits ($A, B, C_{\text{in}}$): $\text{Sum } S = A \oplus B \oplus C_{\text{in}}$, $\text{Carry } C_{\text{out}} = AB + C_{\text{in}}(A \oplus B)$. Built from two Half Adders + an OR gate.
• **Sequential Circuits:** Output depends on *current inputs AND previous state* (contain **memory** + clock).
  - **SR Flip-Flop / Latch:** Set ($S=1, R=0 \rightarrow Q=1$), Reset ($S=0, R=1 \rightarrow Q=0$), Hold ($0,0 \rightarrow$ unchanged), Invalid ($1,1$ avoided).
  - **D Flip-Flop:** Stores 1 bit on clock edge ($Q_{\text{next}} = D$); building block of CPU **registers** and **SRAM**.

Exam tip
Know the exact gate composition of a **Half Adder** (1 XOR + 1 AND) and **Full Adder** (2 XOR + 2 AND + 1 OR).

Common pitfalls
• Confusing Half Adder with Full Adder: a Half Adder has *no Carry-in* input, so it cannot be chained for multi-bit addition beyond the LSB.

Worked example
Problem: Trace the outputs $S$ and $C_{\text{out}}$ of a Full Adder when $A = 1$, $B = 1$, and $C_{\text{in}} = 1$.
Solution:
• $S = 1 \oplus 1 \oplus 1 = 0 \oplus 1 = \mathbf{1}$.
• $C_{\text{out}} = (1 \cdot 1) + 1 \cdot (1 \oplus 1) = 1 + 0 = \mathbf{1}$ (representing $1+1+1 = 3_{10} = 11_2$).

Checkpoint
Q: How many bits can a single **D Flip-Flop** store?
A) 1 byte
B) 1 bit
C) 4 bits
D) 8 bits
Answer: B
Explain: A flip-flop is a bistable sequential circuit capable of storing 1 binary digit (`0` or `1`).

Worked example
Problem: How many Full Adders are needed to build an 8-bit ripple-carry binary adder?
Solution:
• **8 Full Adders** (or 1 Half Adder for the LSB + 7 Full Adders for bits 1–7), where each stage''s $C_{\text{out}}$ connects to the next stage''s $C_{\text{in}}$.

Checkpoint
Q: Which combinational circuit produces $\text{Sum} = A \oplus B$ and $\text{Carry} = A \cdot B$?
A) Full Adder
B) Half Adder
C) Multiplexer
D) SR Latch
Answer: B
Explain: A Half Adder adds two single bits without a carry-in, using an XOR gate for Sum and an AND gate for Carry.

Deep dive
• **Multiplexer (MUX — Data Selector):** $2^n$-to-1 MUX uses $n$ select lines to route one of $2^n$ inputs to a single output.
• **Decoder:** $n$-to-$2^n$ decoder activates exactly one of $2^n$ output lines corresponding to an $n$-bit binary input (used in RAM address decoding and 7-segment displays).
• **Edge-Triggered Clock:** Flip-flops sample inputs only on the rising (or falling) clock edge, synchronising the entire CPU.

Worked example
Problem: How many select lines are needed for an **8-to-1 Multiplexer**?
Solution:
• Since $2^n = 8 = 2^3$, **$n = 3$ select lines** ($S_2, S_1, S_0$) are required.

Checkpoint
Q: Which combinational circuit takes an $n$-bit binary code and activates **exactly one** of its $2^n$ output lines?
A) Multiplexer
B) Decoder
C) Half Adder
D) SR Flip-Flop
Answer: B
Explain: An $n$-to-$2^n$ decoder (e.g., 3-to-8 decoder) asserts the single output line matching the binary input value.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-5-1-1', 'al-nie-2017-ict-1-5', '5.1.1 Functions and Types of Operating Systems', 'Core OS responsibilities, single-user vs multi-user, multitasking, real-time (RTOS), and distributed OS.', 'Core concept
An **Operating System (OS)** is the core system software managing hardware resources and providing services to applications and users.
• **Core Functions:** Process management, Memory management, File system management, Device/I/O management (via drivers), Security & access control, and User Interface (GUI / CLI).
• **Types of OS:**
  - *Single-user, Single-tasking:* Early mobile/embedded OS.
  - *Single-user, Multitasking:* Windows, macOS — runs multiple apps concurrently via rapid CPU time-slicing.
  - *Multi-user / Time-sharing:* Linux/Unix servers — multiple remote users share CPU/RAM fairly with isolation.
  - *Real-Time OS (RTOS):* Guarantees deterministic response within strict deadlines (medical ventilators, ABS brakes, spacecraft).
  - *Embedded OS:* Lightweight OS inside routers, smart TVs, ATMs.

Exam tip
When describing **Real-Time OS**, emphasise **deterministic deadline guarantees**, not merely "very fast".

Common pitfalls
• Thinking an OS *only* provides a desktop GUI: servers and embedded controllers often run headless with no GUI at all.

Worked example
Problem: Why is a general-purpose desktop OS (like standard Windows) unsuitable for controlling an aircraft''s fly-by-wire flight surfaces?
Solution:
• A desktop OS schedules background updates and non-critical tasks without hard real-time guarantees.
• An aircraft flight controller requires a **Hard Real-Time OS (RTOS)** that guarantees sensor-to-actuator responses within strict millisecond deadlines under all loads.

Checkpoint
Q: Which OS category is designed so multiple users can log in simultaneously and share CPU time fairly?
A) Single-user single-tasking OS
B) Multi-user time-sharing OS
C) Batch-only loader
D) Firmware BIOS
Answer: B
Explain: Multi-user time-sharing OSs (e.g., Linux servers) allocate time slices across active user sessions while isolating each user''s memory and files.

Worked example
Problem: Contrast a **CLI (Command-Line Interface)** and a **GUI (Graphical User Interface)** for a network server administrator.
Solution:
• **CLI** consumes minimal RAM/CPU, enables fast automation via shell scripts, and works cleanly over low-bandwidth SSH links.
• **GUI** is intuitive for visual tasks and beginners (WIMP: Windows, Icons, Menus, Pointer) but consumes more system resources.

Checkpoint
Q: Which component of the OS stays resident in RAM at all times to handle CPU scheduling, interrupts, and hardware access?
A) Desktop wallpaper manager
B) Kernel
C) File explorer
D) Disk defragmenter
Answer: B
Explain: The kernel is the privileged core of the operating system loaded at boot to manage CPU, memory, and hardware interrupts.

Deep dive
• **Kernel Architectures:** *Monolithic kernel* (Linux — fast IPC, all drivers in kernel space) vs *Microkernel* (minimal core in kernel space, drivers/file systems in user space for fault isolation).
• **System Calls:** Controlled gateway (`open`, `read`, `fork`, `exec`) allowing user-mode apps to request privileged kernel services safely.

Worked example
Problem: Why does an OS enforce a strict boundary between **User Mode** and **Kernel Mode**?
Solution:
• If a buggy or malicious user application runs in User Mode, hardware protection prevents it from directly accessing hardware I/O ports or other processes'' RAM; only the OS Kernel runs privileged instructions in Kernel Mode.

Checkpoint
Q: How does a user program safely request the OS to read a file from disk without having direct hardware access?
A) By modifying the BIOS directly
B) Through a **System Call**
C) By disabling interrupts
D) By formatting the disk
Answer: B
Explain: System calls transition the CPU safely from User Mode into Kernel Mode so the OS can perform the privileged I/O operation.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-5-1-2', 'al-nie-2017-ict-1-5', '5.1.2 Process Management and Scheduling', 'Program vs Process, PCB, 7-state/5-state process lifecycle (New, Ready, Running, Blocked, Terminated), and scheduling algorithms.', 'Core concept
• **Program vs Process:** A *program* is passive executable code on disk; a *process* is an active instance in RAM with its own **PCB (Process Control Block)** storing PID, state, `PC`, registers, and memory bounds.
• **Process States:** `New` $\rightarrow$ `Ready` (waiting for CPU) $\leftrightarrow$ `Running` (executing on CPU) $\rightarrow$ `Terminated`; from `Running`, waiting for slow I/O moves it to `Blocked/Waiting`, returning to `Ready` once I/O completes.
• **Context Switching:** Saving the current process''s registers/PC to its PCB and loading the next process''s PCB (adds overhead).
• **CPU Scheduling Algorithms:**
  - *FCFS (First-Come, First-Served):* Simple, non-preemptive; suffers from **convoy effect**.
  - *SJF (Shortest Job First):* Minimises average waiting time; may starve long jobs.
  - *Round Robin (RR):* Preemptive with fixed **Time Quantum**; fair and responsive for interactive systems.
  - *Priority Scheduling:* High-priority processes run first (prevent starvation via *aging*).

Exam tip
Know the exact state transitions: a process **never** jumps directly from `Blocked/Waiting` to `Running` — it must return to the **`Ready`** queue first!

Common pitfalls
• Setting Round Robin time quantum too small causes excessive **context-switching overhead**; setting it too large degrades RR into FCFS.

Worked example
Problem: Three processes arrive at $t=0$: $P_1$ (burst 10 ms), $P_2$ (burst 2 ms), $P_3$ (burst 4 ms). Compare the average waiting time under FCFS vs SJF.
Solution:
• **FCFS** ($P_1 \rightarrow P_2 \rightarrow P_3$): Wait times = $0, 10, 12 \Rightarrow \text{Avg} = \frac{0+10+12}{3} = \mathbf{7.33\text{ ms}}$.
• **SJF** ($P_2 \rightarrow P_3 \rightarrow P_1$): Wait times: $P_2=0, P_3=2, P_1=6 \Rightarrow \text{Avg} = \frac{0+2+6}{3} = \mathbf{2.67\text{ ms}}$.

Checkpoint
Q: When a running process requests a file read from an SSD, which state does it transition into while waiting for the data?
A) Ready
B) Blocked / Waiting
C) New
D) Terminated
Answer: B
Explain: Because disk I/O is much slower than CPU execution, the OS moves the process to Blocked/Waiting and schedules another Ready process.

Worked example
Problem: Why does modern OS scheduling use **Multilevel Feedback Queues** or **Aging** in priority scheduling?
Solution:
• Pure priority scheduling can cause **starvation**, where low-priority processes never get CPU time if high-priority processes keep arriving.
• **Aging** gradually increases the priority of waiting processes over time so every process eventually runs.

Checkpoint
Q: Which scheduling algorithm allocates a fixed **time quantum** to each process in cyclic order?
A) FCFS
B) SJF
C) Round Robin
D) LIFO
Answer: C
Explain: Round Robin gives each Ready process a small, equal time slice (quantum) and preempts it to the back of the queue if unfinished.

Deep dive
• **Deadlock (Coffman''s 4 Necessary Conditions):**
  1. *Mutual Exclusion* (non-shareable resource), 2. *Hold and Wait*, 3. *No Preemption*, 4. *Circular Wait* ($P_1$ waits for $P_2$, $P_2$ waits for $P_1$). Breaking any one condition prevents deadlock!
• **Turnaround Time vs Waiting Time:** $\text{Turnaround Time} = \text{Completion} - \text{Arrival}$; $\text{Waiting Time} = \text{Turnaround} - \text{Burst}$.

Worked example
Problem: Process $P_1$ holds the Printer and waits for the Scanner; $P_2$ holds the Scanner and waits for the Printer. Name this condition and one way to break it.
Solution:
• **Deadlock** (all 4 Coffman conditions hold, forming a circular wait).
• **Fix:** Enforce **resource ordering** (always request Printer before Scanner) to break Circular Wait.

Checkpoint
Q: Which of the following is NOT one of the four necessary conditions for a **Deadlock** to occur?
A) Mutual exclusion
B) Circular wait
C) Infinite RAM capacity
D) Hold and wait
Answer: C
Explain: Deadlock requires Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait simultaneously.', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-5-1-3', 'al-nie-2017-ict-1-5', '5.1.3 Memory Management and Virtual Memory', 'Contiguous allocation, Paging, Segmentation, Virtual Memory (swap/page file), Page Faults, and Thrashing.', 'Core concept
• **Memory Management Goals:** Allocate RAM to processes, protect one process from overwriting another''s memory, and maximise utilisation.
• **Paging:** Splits physical RAM into fixed-size **Frames** and logical process memory into equal-size **Pages**; a **Page Table** (with MMU hardware) maps pages to frames, eliminating external fragmentation.
• **Virtual Memory:** Extends usable address space onto secondary storage (swap/page file), allowing programs larger than physical RAM to run.
• **Page Fault:** Occurs when a process accesses a page not currently in RAM; the OS pauses the process, loads the page from disk into a free frame (using replacement policies like **LRU** or **FIFO**), and resumes.
• **Thrashing:** Severe slowdown when RAM is overcommitted and the OS spends more time swapping pages to/from disk than executing instructions.

Exam tip
Always state that **Paging** eliminates *external fragmentation* (any free frame can hold any page), whereas *internal fragmentation* may still occur in the final partially filled page.

Common pitfalls
• Thinking Virtual Memory makes a PC faster than adding physical RAM: disk swapping is orders of magnitude slower than DRAM, so excessive paging (thrashing) cripples performance.

Worked example
Problem: A student opens 40 browser tabs and a video editor on a 4 GB RAM laptop, causing the SSD light to stay solid while the UI freezes. Name this phenomenon and explain why adding RAM fixes it.
Solution:
• Phenomenon: **Thrashing** (continuous page faults and disk swapping).
• Adding RAM provides enough physical frames to hold the active **working set** of pages simultaneously, eliminating frequent disk swaps.

Checkpoint
Q: In a paged memory management system, what is the hardware unit that translates logical page numbers into physical frame addresses?
A) ALU
B) MMU (Memory Management Unit)
C) BIOS
D) DMA controller
Answer: B
Explain: The MMU uses the OS-maintained page table (and TLB cache) to translate virtual addresses to physical RAM addresses.

Worked example
Problem: A 32 KB program is loaded into a system using 4 KB pages. How many pages does it occupy, and what is the internal fragmentation if the program is actually 30 KB?
Solution:
• Pages needed $= \lceil 30 / 4 \rceil = \mathbf{8\text{ pages}}$ ($32\text{ KB}$ allocated).
• Internal fragmentation in the 8th page $= 32 - 30 = \mathbf{2\text{ KB}}$.

Checkpoint
Q: What triggers a **page fault** in virtual memory?
A) A hardware failure in the CPU
B) Accessing a virtual page that is currently on disk rather than in physical RAM
C) Dividing by zero
D) Connecting a USB flash drive
Answer: B
Explain: A page fault is a normal OS trap indicating the requested page must be fetched from swap/disk into RAM.

Deep dive
• **Page Replacement Algorithms:**
  - *FIFO:* Evicts oldest loaded page (simple, can suffer Belady''s anomaly).
  - *LRU (Least Recently Used):* Evicts page unused for the longest time (exploits temporal locality; low page fault rate).
• **TLB (Translation Lookaside Buffer):** High-speed hardware cache inside the MMU storing recent virtual-page $\rightarrow$ physical-frame translations so every RAM access doesn''t require two memory lookups.

Worked example
Problem: With 3 physical frames and reference string `1, 2, 3, 4, 1, 2`, how many page faults occur under **FIFO**?
Solution:
• `1` (Fault: `[1]`), `2` (Fault: `[1,2]`), `3` (Fault: `[1,2,3]`), `4` evicts `1` (Fault: `[4,2,3]`), `1` evicts `2` (Fault: `[4,1,3]`), `2` evicts `3` (Fault: `[4,1,2]`) $\rightarrow$ **6 page faults**.

Checkpoint
Q: Which page replacement policy evicts the page that has gone the **longest time without being accessed**?
A) FIFO
B) LRU (Least Recently Used)
C) Random
D) Round Robin
Answer: B
Explain: LRU tracks recent usage and replaces the least recently referenced page, closely approximating optimal replacement.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-5-1-4', 'al-nie-2017-ict-1-5', '5.1.4 File Systems, Disk Management, and Device Drivers', 'Hierarchical directories, file allocation (contiguous, linked, indexed), FAT/NTFS/ext4, and formatting/defragmentation.', 'Core concept
• **File System:** Organises data into files and hierarchical directories (folders), storing metadata (size, timestamps, permissions, block pointers).
  - Common file systems: **FAT32** (broad compatibility, 4 GB max file size), **NTFS** (Windows — permissions, journaling, large files), **ext4** (Linux — journaling, extents).
• **File Allocation Methods:**
  - *Contiguous:* Fast sequential reads, but suffers external fragmentation when files grow/delete.
  - *Linked:* Blocks linked via pointers (no external fragmentation, slow random access).
  - *Indexed (i-node / FAT):* Index block stores pointers to all data blocks — supports fast random access.
• **Disk Maintenance:** *Formatting* writes file system structures; *Defragmentation* (for HDDs) reunites scattered file blocks (note: SSDs use **TRIM** instead of defragmentation to preserve flash lifespan).

Exam tip
Remember **FAT32''s 4 GB single-file limit** — a classic exam scenario when copying an 8 GB ISO onto a FAT32 USB drive fails!

Common pitfalls
• Running traditional HDD defragmentation on an SSD: unnecessary writes wear out NAND flash cells without improving seek time.

Worked example
Problem: A student tries to copy a 5.5 GB disk image onto a 32 GB USB flash drive that has 20 GB free space, and gets a "File is too large for destination file system" error. Explain why and how to fix it.
Solution:
• The USB drive is formatted as **FAT32**, which has a maximum single-file size limit of **4 GB**.
• Fix: Back up existing files and reformat the USB drive as **exFAT** or **NTFS**.

Checkpoint
Q: Which file allocation method uses an index block (or inode) containing pointers to all data blocks of a file, enabling fast random access?
A) Contiguous allocation
B) Indexed allocation
C) Sequential tape allocation
D) Stack allocation
Answer: B
Explain: Indexed allocation keeps all block pointers in an index structure so any block can be located directly without traversing earlier blocks.

Worked example
Problem: Why do modern file systems like NTFS and ext4 use **journaling**?
Solution:
• Journaling logs intended metadata changes before applying them; if power fails mid-write, the OS replays the journal at boot to prevent file-system corruption.

Checkpoint
Q: Which Windows file system supports file-level access permissions, encryption, journaling, and files larger than 4 GB?
A) FAT16
B) FAT32
C) NTFS
D) ISO 9660
Answer: C
Explain: NTFS (New Technology File System) provides security ACLs, journaling, compression, and huge file/volume sizes.

Deep dive
• **Absolute vs Relative File Paths:**
  - *Absolute:* Starts from root (`C:\Users\Amal\notes.pdf` or `/home/amal/notes.pdf`).
  - *Relative:* Starts from current working directory (`./images/logo.png` or `../data.csv`).
• **Access Permissions (`rwx` in Linux):** Owner, Group, Others — e.g., `chmod 755 script.sh` (`rwx` for owner, `r-x` for group & others).

Worked example
Problem: In Linux, a file has permissions `-rw-r-----`. Explain who can read, write, or execute it.
Solution:
• **Owner:** Read + Write (`rw-`).
• **Group:** Read only (`r--`).
• **Others:** No access (`---`). Nobody has Execute permission.

Checkpoint
Q: Which path format always specifies a file''s exact location starting from the root directory regardless of the current working folder?
A) Relative path
B) Absolute path
C) Linked block path
D) Shortcut alias
Answer: B
Explain: An absolute path begins at the file system root (`/` or `C:\`) and uniquely locates the file from anywhere.', 12, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-6-1-1', 'al-nie-2017-ict-1-6', '6.1.1 Data Communication Fundamentals and Transmission Media', 'Components of communication, Simplex/Half-Duplex/Full-Duplex, bandwidth, latency, and guided vs unguided media.', 'Core concept
• **5 Components:** Sender, Receiver, Message, Transmission Medium, Protocol.
• **Transmission Modes:**
  - *Simplex:* One-way only (TV broadcast, keyboard $\rightarrow$ PC).
  - *Half-Duplex:* Both ways, **one at a time** (walkie-talkie).
  - *Full-Duplex:* Both ways **simultaneously** (telephone, switched Ethernet).
• **Guided (Wired) Media:**
  - *Twisted Pair (UTP/STP — Cat5e/Cat6):* Cheap, RJ-45, ~100 m max run; twisting cancels EMI.
  - *Coaxial Cable:* Shielded copper, cable TV/broadband.
  - *Fibre Optic:* Glass/plastic core carrying light pulses (Total Internal Reflection) — **immune to EMI**, huge bandwidth, longest distance.
• **Unguided (Wireless) Media:** Radio waves (Wi-Fi, Bluetooth), Microwaves (line-of-sight, satellite), Infrared (short-range line-of-sight).

Exam tip
Remember to convert **Megabytes (MB) $\rightarrow$ Megabits (Mb)** ($\times 8$) before dividing by **Mbps** when calculating transmission time!

Common pitfalls
• Confusing *Bandwidth* (data rate capacity in bps) with *Latency* (propagation/queuing delay in ms).

Formula lab
Title: Data Transmission Time Calculator
Formula: Time = Bits / BW
Op: div
Out: Transmission Time (s)|seconds
Var: Bits|File Size (Megabits)|Mb|10|8000|10|800
Var: BW|Bandwidth (Mbps)|Mbps|1|1000|5|100

Worked example
Problem: How long does it take to transfer a **50 MB** file over a **20 Mbps** link (ignoring protocol overhead)?
Solution:
1. Convert file size to Megabits: $50\text{ MB} \times 8 = 400\text{ Mb}$.
2. $\text{Time} = \frac{400\text{ Mb}}{20\text{ Mbps}} = \mathbf{20\text{ seconds}}$.

Checkpoint
Q: Which transmission medium is completely immune to electromagnetic interference (EMI) and supports the highest bandwidth over long distances?
A) Unshielded Twisted Pair (UTP)
B) Coaxial cable
C) Fibre-optic cable
D) Infrared link
Answer: C
Explain: Fibre-optic cables transmit pulses of light rather than electrical signals, making them immune to EMI and attenuation over kilometres.

Worked example
Problem: Why does UTP Ethernet cable twist pairs of copper wires together?
Solution:
• Twisting ensures both wires in a pair experience equal external electromagnetic interference (EMI) and reduces **crosstalk** between adjacent pairs.

Checkpoint
Q: A walkie-talkie allows two people to talk, but only one person can transmit at any instant. Which transmission mode is this?
A) Simplex
B) Half-Duplex
C) Full-Duplex
D) Multiplex
Answer: B
Explain: Half-duplex supports bidirectional communication, but only in one direction at a time.

Deep dive
• **Attenuation, Noise, and Distortion:** Signals weaken over distance (**Attenuation** — mitigated by repeaters/amplifiers); **Crosstalk** is interference from adjacent wires; **SNR (Signal-to-Noise Ratio)** measures link clarity.
• **Baud Rate vs Bit Rate:** *Baud rate* = signal changes (symbols) per second; *Bit rate* = bits per second ($\text{Bit rate} = \text{Baud rate} \times \text{bits per symbol}$).

Worked example
Problem: A modulation scheme encodes **4 bits per symbol** at a symbol rate of **1,000 baud**. Calculate the data bit rate in bps.
Solution:
• $\text{Bit rate} = 1,000\text{ symbols/s} \times 4\text{ bits/symbol} = \mathbf{4,000\text{ bps (4 kbps)}}$.

Checkpoint
Q: What is the weakening of a signal''s strength as it travels along a long copper or wireless medium called?
A) Multiplexing
B) Attenuation
C) Modulation
D) Encapsulation
Answer: B
Explain: Attenuation is the gradual loss of signal energy over distance due to resistance, scattering, or absorption.', 14, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-6-1-2', 'al-nie-2017-ict-1-6', '6.1.2 Signal Modulation, Multiplexing, and Switching', 'Analog vs Digital signals, ASK/FSK/PSK, FDM/TDM, and Circuit Switching vs Packet Switching.', 'Core concept
• **Digital Modulation (Digital $\rightarrow$ Analog carrier):** ASK (amplitude), FSK (frequency), PSK (phase) — used by modems; **PCM** converts Analog $\rightarrow$ Digital (sampling, quantising, encoding).
• **Multiplexing (Sharing one link):**
  - *FDM (Frequency-Division):* Splits channel into separate frequency bands (radio, cable TV).
  - *TDM (Time-Division):* Allocates rotating time slots to each user.
• **Switching Techniques:**
  - *Circuit Switching:* Dedicated physical path reserved for entire call (PSTN voice) — constant delay, wastes idle bandwidth.
  - *Packet Switching:* Message split into packets with headers, routed independently (**store-and-forward**) — resilient, shares bandwidth efficiently (used by the **Internet**).

Exam tip
In **Packet Switching**, packets from the same message may take *different routes* and arrive out of order; TCP reassembles them using sequence numbers.

Common pitfalls
• Confusing *Modem* (Modulator-Demodulator: digital $\leftrightarrow$ analog) with *Codec* (analog $\leftrightarrow$ digital PCM).

Worked example
Problem: Why is **Packet Switching** far more resilient than **Circuit Switching** if a router or fibre link fails mid-transmission?
Solution:
• In Circuit Switching, breaking the reserved path drops the entire session.
• In Packet Switching, routers dynamically reroute subsequent packets around the failed link using alternative paths.

Checkpoint
Q: Which multiplexing technique assigns each data stream a dedicated **time slot** in a repeating frame?
A) FDM (Frequency-Division Multiplexing)
B) TDM (Time-Division Multiplexing)
C) WDM
D) Circuit switching
Answer: B
Explain: TDM interleaves multiple digital streams onto a single high-speed channel by giving each stream periodic time slots.

Worked example
Problem: Name the three stages of **Pulse Code Modulation (PCM)** used to digitise an analog voice signal.
Solution:
1. **Sampling** (measuring amplitude at regular intervals).
2. **Quantisation** (rounding each sample to discrete levels).
3. **Encoding** (converting each level into a binary code).

Checkpoint
Q: Which switching method is used by the global Internet to share links efficiently among millions of users?
A) Circuit switching
B) Packet switching
C) Manual switchboard
D) Analog FDM only
Answer: B
Explain: The Internet uses IP packet switching so link capacity is shared dynamically across bursty traffic.

Deep dive
• **WDM (Wavelength-Division Multiplexing):** Optical equivalent of FDM — transmits multiple laser colours (wavelengths) simultaneously down a single optical fibre, multiplying backbone capacity into Terabits/sec.
• **Asynchronous vs Synchronous Transmission:** *Asynchronous* sends byte-by-byte framed with Start & Stop bits (simple, low-speed serial); *Synchronous* sends continuous block frames synchronised by a shared clock (high efficiency).

Worked example
Problem: In asynchronous serial transmission with 1 start bit, 8 data bits, 1 parity bit, and 1 stop bit, what percentage of transmitted bits is actual user data (efficiency)?
Solution:
• Total bits per frame $= 1 + 8 + 1 + 1 = 11\text{ bits}$.
• Efficiency $= \frac{8}{11} \times 100\% \approx \mathbf{72.7\%}$.

Checkpoint
Q: Which multiplexing technique sends multiple different **colours (wavelengths) of laser light** simultaneously through one optical fibre?
A) TDM
B) WDM (Wavelength-Division Multiplexing)
C) Half-duplexing
D) Circuit switching
Answer: B
Explain: WDM combines distinct optical wavelengths onto a single fibre strand, dramatically increasing backbone capacity.', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-6-1-3', 'al-nie-2017-ict-1-6', '6.1.3 Network Topologies and Devices', 'Star, Bus, Ring, Mesh topologies; Hub vs Switch vs Router vs Access Point vs Gateway.', 'Core concept
• **Network Topologies:**
  - *Bus:* Single backbone cable with terminators (cheap, single point of failure, collisions).
  - *Star:* All nodes connect to central Switch (easy fault isolation, high reliability; central device is single point of failure).
  - *Ring:* Closed loop, token passing.
  - *Mesh:* Redundant point-to-point links (full mesh needs $\frac{n(n-1)}{2}$ links — high fault tolerance, expensive).
• **Network Devices (and OSI Layers):**
  - *Repeater / Hub (Layer 1):* Broadcasts bits to all ports (creates one collision domain).
  - *Switch (Layer 2):* Learns **MAC addresses** in a MAC table and forwards frames *only* to the destination port.
  - *Router (Layer 3):* Connects different networks/subnets, inspects **IP addresses**, and picks the best path using a routing table.
  - *NIC (Layer 1/2):* Provides physical interface and burned-in 48-bit MAC address.

Exam tip
Contrast **Hub vs Switch**: a Hub floods every incoming frame to *all* ports (half-duplex, collisions), whereas a Switch inspects the destination **MAC address** and sends it only to the target port (full-duplex).

Common pitfalls
• Confusing a Switch (connects devices *within* one LAN using MACs) with a Router (connects *between* different networks using IPs).

Worked example
Problem: Calculate the number of cables required to connect **6 routers** in a **full mesh** topology.
Solution:
• Links $= \frac{n(n-1)}{2} = \frac{6 \times 5}{2} = \mathbf{15\text{ cables}}$.

Checkpoint
Q: Which network device forwards frames selectively to a specific port based on a learned **MAC address table**?
A) Repeater
B) Hub
C) Switch
D) Modem
Answer: C
Explain: A Layer-2 Switch inspects each Ethernet frame''s destination MAC address and forwards it only out the port where that device resides.

Worked example
Problem: A school computer lab uses a Star topology with a 24-port Gigabit Switch. One student unplugs their PC cable. Explain the impact on the other 23 PCs.
Solution:
• **No impact** on the other 23 PCs — in a Star topology, each node has a dedicated link to the switch, so a single cable fault is isolated to that node alone.

Checkpoint
Q: Which device operates at OSI Layer 3 (Network Layer) to route packets between a school LAN and the Internet using IP addresses?
A) Hub
B) Switch
C) Router
D) Repeater
Answer: C
Explain: Routers examine destination IP addresses and consult routing tables to forward packets across distinct networks.

Deep dive
• **Collision Domain vs Broadcast Domain:**
  - *Hub:* All ports share 1 collision domain and 1 broadcast domain.
  - *Switch:* Each port is its own collision domain (zero collisions in full-duplex), but all ports on a default VLAN share 1 broadcast domain.
  - *Router:* Each router interface separates **both** collision and broadcast domains!
• **CSMA/CD vs CSMA/CA:** Wired Ethernet uses CSMA/CD (Collision Detection); Wi-Fi uses **CSMA/CA** (Collision Avoidance with RTS/CTS & ACKs) because wireless radios cannot reliably detect collisions while transmitting.

Worked example
Problem: A 24-port Switch is connected to 24 PCs, and Port 24 connects to a Router. How many collision domains and broadcast domains exist?
Solution:
• **Collision domains:** **24** (one per switch port).
• **Broadcast domains:** **1** (all switch ports belong to the same LAN broadcast domain until stopped by the router).

Checkpoint
Q: Why does Wi-Fi (IEEE 802.11) use **CSMA/CA** instead of wired Ethernet''s CSMA/CD?
A) Wi-Fi has unlimited bandwidth
B) Wireless adapters cannot listen for collisions while transmitting on the same radio channel (hidden node problem)
C) Wi-Fi uses coaxial cables
D) Routers block CSMA/CD
Answer: B
Explain: Wireless nodes experience the hidden-node problem and half-duplex radio physics, so CSMA/CA avoids collisions beforehand using timers and ACKs.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-6-1-4', 'al-nie-2017-ict-1-6', '6.1.4 OSI and TCP/IP Models', '7 layers of the OSI model, 4 layers of TCP/IP, encapsulation (Data → Segment → Packet → Frame → Bits), and key protocols.', 'Core concept
• **OSI 7 Layers (Top to Bottom — "All People Seem To Need Data Processing"):**
  7. *Application:* HTTP/HTTPS, DNS, SMTP, FTP (user services).
  6. *Presentation:* Encryption (TLS), compression, encoding (UTF-8, JPEG).
  5. *Session:* Session setup, checkpoints, teardown.
  4. *Transport:* **TCP** (reliable, ordered, connection-oriented) & **UDP** (fast, connectionless — streaming/DNS); uses **Port numbers**; PDU = *Segment*.
  3. *Network:* **IP** addressing and routing; PDU = *Packet*.
  2. *Data Link:* **MAC** addressing, framing, error detection (CRC); PDU = *Frame*.
  1. *Physical:* Electrical/optical/radio signals; PDU = *Bits*.
• **TCP/IP 4-Layer Model:** Application (OSI 5–7), Transport (OSI 4), Internet (OSI 3), Network Access/Link (OSI 1–2).

Exam tip
Memorise the PDU names by layer: Layer 4 = **Segment**, Layer 3 = **Packet**, Layer 2 = **Frame**, Layer 1 = **Bits**.

Common pitfalls
• Thinking HTTP or DNS is a Layer-4 protocol: both are **Application Layer (Layer 7)** protocols running *over* TCP (port 80/443) or UDP (port 53).

Worked example
Problem: Why does live video conferencing (Zoom/VoIP) typically use **UDP** instead of **TCP** at the Transport Layer?
Solution:
• TCP guarantees delivery via acknowledgements and retransmissions, which introduces unpredictable delays (**jitter**) if a packet is lost.
• **UDP** has low overhead and no retransmission stalls, keeping live audio/video real-time (a tiny dropped frame is preferable to freezing the call).

Checkpoint
Q: At which OSI layer does **TLS/SSL encryption** and data compression conceptually occur?
A) Physical Layer
B) Network Layer
C) Presentation Layer
D) Data Link Layer
Answer: C
Explain: The Presentation Layer (Layer 6) handles data syntax, character encoding, compression, and encryption/decryption.

Worked example
Problem: Trace the encapsulation of a web request from Application Layer down to Physical Layer.
Solution:
• HTTP Request (Data) $\rightarrow$ TCP adds Port header (**Segment**) $\rightarrow$ IP adds Src/Dst IP (**Packet**) $\rightarrow$ Ethernet adds MACs + FCS (**Frame**) $\rightarrow$ NIC transmits voltage/light (**Bits**).

Checkpoint
Q: Which Transport Layer protocol provides reliable, ordered delivery using a 3-way handshake (`SYN`, `SYN-ACK`, `ACK`)?
A) UDP
B) IP
C) TCP
D) ARP
Answer: C
Explain: Transmission Control Protocol (TCP) establishes a connection via a 3-way handshake and guarantees ordered, error-checked delivery.

Deep dive
• **Well-Known TCP/UDP Ports:** `20/21` FTP, `22` SSH, `25` SMTP, `53` DNS, `80` HTTP, `443` HTTPS.
• **ARP (Address Resolution Protocol):** Maps a known Layer-3 **IPv4 address** to its unknown Layer-2 **MAC address** on the local LAN using a broadcast request.

Worked example
Problem: PC-A (`192.168.1.5`) wants to send an IP packet to PC-B (`192.168.1.20`) on the same LAN for the first time. How does PC-A discover PC-B''s MAC address?
Solution:
• PC-A broadcasts an **ARP Request** (`"Who has 192.168.1.20? Tell 192.168.1.5"`) to `FF:FF:FF:FF:FF:FF`.
• PC-B replies with a unicast **ARP Reply** containing its MAC address, which PC-A caches in its ARP table.

Checkpoint
Q: Which well-known TCP port is used by **HTTPS** (secure web traffic)?
A) 21
B) 25
C) 80
D) 443
Answer: D
Explain: HTTP uses port 80, whereas HTTPS (HTTP over TLS) uses port 443 by default.', 14, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-6-1-5', 'al-nie-2017-ict-1-6', '6.1.5 IP Addressing, Subnetting, and DNS/DHCP', 'IPv4 classes & CIDR, private vs public IPs, subnet masks, calculating usable hosts (2^h - 2), IPv6, DHCP, and DNS.', 'Core concept
• **IPv4:** 32-bit address written as 4 decimal octets (`0–255`), e.g., `192.168.1.10/24`.
  - *Private IPv4 ranges (RFC 1918 — non-routable on public Internet, need NAT):* `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
  - *Loopback:* `127.0.0.1`.
• **Subnetting Formula:** If $h$ bits are host bits ($h = 32 - \text{prefix}$), total addresses $= 2^h$, and **usable host addresses $= 2^h - 2$** (subtracting **Network ID** and **Broadcast address**).
• **IPv6:** 128-bit address in 8 groups of 4 hex digits (solves IPv4 exhaustion).
• **DHCP:** Automatically leases IP, subnet mask, default gateway, and DNS server to clients.
• **DNS:** Translates human domain names (`www.nie.lk`) into IP addresses.

Exam tip
Always subtract **2** from $2^h$ when asked for **usable host IPs** in a subnet (all-0s host = Network address; all-1s host = Broadcast address).

Common pitfalls
• Assigning the `.0` or `.255` address of a `/24` network to a PC — those are reserved as Network ID and Broadcast!

Worked example
Problem: A company is assigned the network `192.168.10.0/26`. Find (a) the subnet mask, (b) number of host bits, (c) usable hosts, and (d) broadcast address of the first subnet.
Solution:
• `/26` means 26 network bits $\rightarrow$ `255.255.255.192`.
• Host bits $h = 32 - 26 = \mathbf{6}$.
• Usable hosts $= 2^6 - 2 = 64 - 2 = \mathbf{62}$.
• First subnet range: `192.168.10.0` (Net ID), usable `.1` to `.62`, **Broadcast = `192.168.10.63`**.

Checkpoint
Q: How many usable host IP addresses are available in a `/25` (`255.255.255.128`) IPv4 subnet?
A) 128
B) 126
C) 62
D) 254
Answer: B
Explain: Host bits $h = 32 - 25 = 7$; usable hosts $= 2^7 - 2 = 128 - 2 = 126$.

Worked example
Problem: Explain how **NAT (Network Address Translation)** allows 50 computers in a school lab with private `192.168.1.x` IPs to share a single public IPv4 address.
Solution:
• The school router replaces the private source IP (and maps a unique port) with its single public IPv4 address when packets leave for the Internet, tracking sessions in a NAT table so replies route back to the right PC.

Checkpoint
Q: Which protocol automatically assigns an IP address, subnet mask, and default gateway to a laptop when it joins a Wi-Fi network?
A) DNS
B) DHCP
C) SMTP
D) ARP
Answer: B
Explain: Dynamic Host Configuration Protocol (DHCP) dynamically leases IP configuration parameters to network clients.

Deep dive
• **Default Gateway:** The router interface IP on the local subnet where hosts send packets destined for *remote* networks (outside their own subnet mask).
• **DNS Resolution Hierarchy:** Local cache $\rightarrow$ Recursive Resolver (ISP/8.8.8.8) $\rightarrow$ Root `.` server $\rightarrow$ TLD (`.lk`) server $\rightarrow$ Authoritative server (`nie.lk`).

Worked example
Problem: A PC has IP `192.168.5.14` and Subnet Mask `255.255.255.0`. Can it communicate directly at Layer 2 with `192.168.6.14` without using the Default Gateway?
Solution:
• **No:** Network ID of `192.168.5.14/24` is `192.168.5.0`, whereas `192.168.6.14/24` is on `192.168.6.0` — a *different* network, so packets must be sent to the **Default Gateway** (router).

Checkpoint
Q: Which IPv4 address is reserved as the **loopback** address for testing a device''s own TCP/IP stack locally?
A) `192.168.1.1`
B) `127.0.0.1`
C) `255.255.255.255`
D) `10.0.0.1`
Answer: B
Explain: `127.0.0.1` (within `127.0.0.0/8`) routes traffic internally back to the host itself without touching the physical NIC.', 15, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-6-1-6', 'al-nie-2017-ict-1-6', '6.1.6 Network Security: Firewalls, Encryption, and VPNs', 'CIA triad, symmetric vs asymmetric encryption, digital signatures, HTTPS/TLS, firewalls, and WPA2/WPA3.', 'Core concept
• **CIA Triad:** *Confidentiality* (preventing unauthorised reading — encryption), *Integrity* (preventing tampering — hashing/MACs), *Availability* (preventing downtime — backups, DDoS protection).
• **Encryption:**
  - *Symmetric (AES):* Same shared key encrypts and decrypts (very fast; key distribution challenge).
  - *Asymmetric (RSA):* Public key encrypts, matching Private key decrypts; also enables **Digital Signatures** (sender signs hash with Private key $\rightarrow$ ensures integrity + non-repudiation).
• **Firewalls:** Filter incoming/outgoing traffic by IP, port, protocol, or stateful session rules.
• **VPN (Virtual Private Network):** Creates an encrypted tunnel over a public network for secure remote access.

Exam tip
Remember the exact key roles in **Asymmetric Encryption**: to send confidential data, encrypt with the **receiver''s Public key**; to create a Digital Signature, sign with the **sender''s Private key**.

Common pitfalls
• Confusing *Hashing* (one-way fixed-length digest, e.g., SHA-256 for passwords/integrity) with *Encryption* (two-way reversible with a key).

Worked example
Problem: How does **HTTPS** combine both Asymmetric and Symmetric encryption when you open an online banking website?
Solution:
1. During the **TLS handshake**, the browser verifies the bank''s SSL certificate and uses **Asymmetric encryption** (RSA/ECDHE) to safely agree on a temporary **session key**.
2. All subsequent webpage data is encrypted using fast **Symmetric encryption (AES)** with that session key.

Checkpoint
Q: Which security mechanism verifies both the **identity of the sender** and that a message was **not altered** in transit?
A) Symmetric encryption alone
B) Digital signature
C) Port forwarding
D) Plaintext hashing without a key
Answer: B
Explain: A digital signature encrypts the message hash using the sender''s private key, proving authenticity (only the sender has the private key) and integrity.

Worked example
Problem: Why should websites store user passwords as **salted SHA-256/bcrypt hashes** instead of encrypting them?
Solution:
• Hashing is **one-way**, so even if attackers steal the database (or an admin inspects it), plaintext passwords cannot be decrypted; adding a unique random **salt** per user defeats precomputed rainbow-table attacks.

Checkpoint
Q: Which component of the CIA triad is primarily violated by a **DDoS (Distributed Denial of Service)** attack?
A) Confidentiality
B) Integrity
C) Availability
D) Non-repudiation
Answer: C
Explain: DDoS floods a server with traffic so legitimate users cannot access the service, directly attacking Availability.

Deep dive
• **Stateless vs Stateful Firewall:** *Stateless* inspects individual packets independently against static IP/port rules; *Stateful* tracks active connection states (`ESTABLISHED`, `RELATED`), automatically allowing legitimate return traffic.
• **Wi-Fi Security Evolution:** WEP (broken) $\rightarrow$ WPA2-AES (strong) $\rightarrow$ **WPA3** (SAE handshake prevents offline dictionary attacks & adds forward secrecy).

Worked example
Problem: Why is **WPA2/WPA3-AES** mandatory on a school Wi-Fi instead of WEP or Open Wi-Fi?
Solution:
• Open Wi-Fi transmits frames in plaintext (anyone nearby can sniff traffic), and WEP''s short IVs can be cracked in minutes; WPA2/WPA3 encrypts wireless frames per-session using strong AES cryptography.

Checkpoint
Q: Which type of firewall tracks active TCP/UDP sessions so that return packets for an outgoing web request are automatically permitted?
A) Stateless packet filter
B) Stateful inspection firewall
C) Hub repeater
D) ARP cache
Answer: B
Explain: A stateful firewall maintains a connection state table to distinguish legitimate responses from unsolicited inbound traffic.', 13, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-7-1-1', 'al-nie-2017-ict-1-7', '7.1.1 Information Systems and SDLC Overview', 'Types of information systems (TPS, MIS, DSS, ESS, Expert Systems) and the Systems Development Life Cycle (SDLC) phases.', 'Core concept
• **Organisational Information Systems:**
  - *TPS (Transaction Processing System):* Day-to-day operational transactions (POS billing, ATM withdrawals).
  - *MIS (Management Information System):* Periodic summary/exception reports for middle managers.
  - *DSS (Decision Support System):* Interactive "what-if" modelling for semi-structured decisions.
  - *ESS (Executive Support System):* High-level dashboards/KPIs for strategic executives.
• **SDLC Phases:**
  1. Preliminary Investigation & Feasibility Study
  2. Requirements Gathering & Analysis
  3. System Design (Logical & Physical)
  4. Development / Coding & Testing
  5. Implementation / Deployment & Training
  6. Maintenance & Review

Exam tip
Link each IS type to organisational hierarchy: **TPS** $\rightarrow$ Operational staff; **MIS/DSS** $\rightarrow$ Middle management; **ESS** $\rightarrow$ Senior executives.

Common pitfalls
• Skipping the *Maintenance* phase — in reality, software maintenance accounts for the largest share of a system''s total lifecycle cost.

Worked example
Problem: A retail chain uses barcode scanners at checkout counters, weekly inventory reorder reports for branch managers, and a 5-year expansion dashboard for the CEO. Match each to TPS, MIS, or ESS.
Solution:
• Checkout barcode system: **TPS**.
• Weekly branch reorder report: **MIS**.
• CEO 5-year expansion dashboard: **ESS**.

Checkpoint
Q: Which information system helps managers evaluate semi-structured "what-if" scenarios (e.g., how a 10% fuel price rise affects delivery costs)?
A) TPS
B) DSS (Decision Support System)
C) Batch compiler
D) BIOS
Answer: B
Explain: A Decision Support System combines internal/external data with analytical models to support semi-structured decisions.

Worked example
Problem: Why is fixing a requirements error during the **Analysis** phase far cheaper than fixing it after **Deployment**?
Solution:
• An error found in Analysis only requires editing specification documents; after deployment, it requires redesigning databases, rewriting code, retesting, redeploying, and migrating live data.

Checkpoint
Q: Which SDLC phase produces the **System Requirements Specification (SRS)**?
A) Maintenance
B) Requirements Analysis
C) Coding
D) Deployment
Answer: B
Explain: The Analysis phase gathers stakeholder needs and documents functional and non-functional requirements in the SRS.

Deep dive
• **System Boundary & Environment:** Every system sits inside a boundary separating internal components from external entities; **open systems** exchange data/feedback with their environment, whereas closed systems do not.
• **Expert Systems:** Mimic human specialist reasoning using a **Knowledge Base** (facts + `IF-THEN` rules) and an **Inference Engine** (e.g., medical diagnosis, mineral exploration).

Worked example
Problem: Identify the two core software components of a medical **Expert System** and explain how they reach a diagnosis.
Solution:
1. **Knowledge Base:** Stores curated medical facts and `IF-THEN` clinical rules.
2. **Inference Engine:** Applies forward/backward chaining to patient symptoms against the Knowledge Base to infer probable conditions and explanations.

Checkpoint
Q: Which information system automates high-volume, repetitive daily operational tasks such as supermarket checkout billing and ATM cash dispensing?
A) ESS
B) TPS (Transaction Processing System)
C) Expert System
D) CASE tool
Answer: B
Explain: TPS captures and processes routine day-to-day business transactions reliably and quickly.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-7-1-2', 'al-nie-2017-ict-1-7', '7.1.2 SDLC Process Models: Waterfall, Iterative, Prototyping, and Agile', 'Comparing Waterfall, Iterative/Incremental, Prototyping, Spiral, and Agile/Scrum methodologies.', 'Core concept
• **Waterfall Model:** Linear sequential phases; works well when requirements are **fixed and well understood** (e.g., payroll/compliance), but inflexible to late changes.
• **Prototyping:** Builds a quick working mockup/UI early so users can clarify unclear requirements before full engineering.
• **Iterative / Incremental:** Delivers the system in functional increments; each cycle adds features and incorporates feedback.
• **Spiral Model:** Combines iterative development with explicit **risk analysis** in every loop (good for large, high-risk systems).
• **Agile (e.g., Scrum):** Short 1–4 week **sprints**, continuous customer collaboration, working software over heavy documentation, welcomes changing requirements.

Exam tip
When asked to recommend a model in an exam scenario:
- Fixed, clear requirements $\rightarrow$ **Waterfall**
- Unclear UI/requirements $\rightarrow$ **Prototyping**
- High risk/large budget $\rightarrow$ **Spiral**
- Rapidly changing business needs $\rightarrow$ **Agile**

Common pitfalls
• Treating *Prototyping* as a replacement for testing: a throwaway prototype often lacks security, scalability, and clean architecture.

Worked example
Problem: A startup wants to build a mobile food-delivery app whose features will evolve rapidly based on weekly user feedback. Which SDLC model is best and why?
Solution:
• **Agile (e.g., Scrum):** Short iterative sprints allow the team to release an MVP quickly, gather real user feedback, and reprioritise features every 2 weeks.

Checkpoint
Q: Which SDLC model explicitly incorporates a dedicated **Risk Analysis** quadrant in every development cycle?
A) Waterfall
B) Spiral model
C) Big Bang
D) V-Model without testing
Answer: B
Explain: Boehm''s Spiral model repeats Planning, Risk Analysis, Engineering, and Evaluation in each spiral iteration.

Worked example
Problem: State one advantage and one disadvantage of the **Waterfall model**.
Solution:
• *Advantage:* Clear milestones, predictable schedule/budget, and thorough documentation when requirements are stable.
• *Disadvantage:* No working software is seen until late in the project, making requirement changes very costly.

Checkpoint
Q: Building a quick, low-cost mockup of screens to help users clarify what they want before full coding begins is called:
A) Regression testing
B) Prototyping
C) Parallel changeover
D) Normalisation
Answer: B
Explain: Prototyping lets stakeholders interact with an early model to surface missing or misunderstood requirements early.

Deep dive
• **Agile Scrum Roles & Artifacts:**
  - *Product Owner:* Prioritises the Product Backlog (business value).
  - *Scrum Master:* Removes blockers and coaches Agile practices.
  - *Development Team:* Cross-functional engineers delivering a potentially shippable increment each **Sprint** (daily 15-min stand-up, sprint review, retrospective).
• **RAD (Rapid Application Development):** Uses reusable components, CASE tools, and time-boxed prototyping to deliver business apps very quickly.

Worked example
Problem: During a Sprint Review, a client asks to swap a planned reporting feature for a new mobile QR scanner in the upcoming Sprint. How does Agile handle this vs Waterfall?
Solution:
• **Agile:** Welcomes the change — the Product Owner reprioritises the Product Backlog for the next 2-week Sprint with minimal disruption.
• **Waterfall:** Requires formal change-request sign-off, renegotiating contracts, and revising frozen design specs at high cost.

Checkpoint
Q: In Agile Scrum, what is the primary purpose of a **Sprint Retrospective**?
A) Writing database schemas
B) Reflecting on how the team worked during the sprint and identifying process improvements for the next sprint
C) Testing production servers for DDoS
D) Signing off the final Waterfall contract
Answer: B
Explain: The Sprint Retrospective lets the team inspect its workflow, tools, and collaboration to continuously improve.', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-7-1-3', 'al-nie-2017-ict-1-7', '7.1.3 Feasibility Study and Requirements Gathering', 'TELOS feasibility (Technical, Economic, Legal, Operational, Schedule), functional vs non-functional requirements, and fact-finding.', 'Core concept
• **Feasibility Study (TELOS):**
  - *Technical:* Do we have the hardware, software, and expertise?
  - *Economic:* Cost-Benefit Analysis (NPV, ROI, Payback Period).
  - *Legal:* Does it comply with data protection, copyright, and labour laws?
  - *Operational:* Will staff actually use it and fit existing workflows?
  - *Schedule:* Can it be delivered before the business deadline?
• **Requirements:**
  - *Functional:* What the system *must do* (e.g., "Calculate student GPA", "Generate PDF invoice").
  - *Non-functional:* Quality constraints (performance "<2 s response", security, availability "99.9%", usability).
• **Fact-Finding Techniques:** Interviews (deep, time-consuming), Questionnaires (wide reach, shallow), Observation (sees real workflow, Hawthorne effect), Document Review (forms/reports).

Exam tip
Always justify **Economic Feasibility** with numbers when given costs/savings (e.g., Payback period = Initial Cost / Annual Net Benefit).

Common pitfalls
• Writing a non-functional requirement without measurable metrics (avoid "system must be fast"; write "95% of queries return within 500 ms").

Worked example
Problem: A new library system costs LKR 600,000 to build and saves LKR 250,000 per year in labour and lost-book costs. Calculate the simple Payback Period.
Solution:
• $\text{Payback Period} = \frac{600,000}{250,000} = \mathbf{2.4\text{ years}}$ (approx. 2 years 5 months).

Checkpoint
Q: "The online exam portal must support 5,000 concurrent students with page load times under 2 seconds." What type of requirement is this?
A) Functional requirement
B) Non-functional requirement (Performance)
C) Operational feasibility
D) Data dictionary entry
Answer: B
Explain: Response time and concurrency are quality/performance attributes describing *how well* the system performs, not a specific business function.

Worked example
Problem: Why might an analyst use **Observation** in addition to **Interviews** when studying a busy hospital reception desk?
Solution:
• Staff may forget routine exceptions or describe idealised procedures in interviews; direct observation reveals actual bottlenecks, workarounds, and peak-hour pressures.

Checkpoint
Q: Which TELOS dimension evaluates whether employees will accept and smoothly operate the new system in daily work?
A) Technical feasibility
B) Operational feasibility
C) Legal feasibility
D) Schedule feasibility
Answer: B
Explain: Operational feasibility assesses organisational readiness, user acceptance, and workflow fit.

Deep dive
• **Tangible vs Intangible Costs & Benefits:** *Tangible* can be measured in LKR (server hardware, licence fees, reduced overtime); *Intangible* cannot be easily quantified in money (improved brand reputation, higher employee morale, faster customer trust).
• **NPV & ROI:** Net Present Value discounts future cash flows for inflation/time value of money; $\text{ROI} = \frac{\text{Total Benefits} - \text{Total Costs}}{\text{Total Costs}} \times 100\%$.

Formula lab
Title: Simple Payback Period Calculator
Formula: Years = Cost / Savings
Op: div
Out: Payback Period|years
Var: Cost|Initial Project Cost (LKR k)|k|100|5000|50|600
Var: Savings|Annual Net Savings (LKR k)|k/yr|50|2000|25|250

Worked example
Problem: A clinic invests LKR 800,000 in an EHR system that yields LKR 320,000/year in savings and LKR 120,000/year in server/support costs. Calculate Annual Net Benefit and Payback Period.
Solution:
• Annual Net Benefit $= 320,000 - 120,000 = \mathbf{\text{LKR } 200,000/\text{yr}}$.
• Payback Period $= \frac{800,000}{200,000} = \mathbf{4.0\text{ years}}$.

Checkpoint
Q: "Higher patient satisfaction and stronger hospital reputation" resulting from a new appointment portal is classified in Economic Feasibility as:
A) Tangible cost
B) Intangible benefit
C) Sunk cost
D) Operational risk
Answer: B
Explain: Brand reputation and satisfaction are real benefits that cannot be assigned a precise monetary figure, making them intangible benefits.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-7-1-4', 'al-nie-2017-ict-1-7', '7.1.4 Structured Analysis: Data Flow Diagrams (DFDs)', 'External entities, Processes, Data Stores, Data Flows; Context Diagram (Level 0) and Level 1 DFD balancing rules.', 'Core concept
A **Data Flow Diagram (DFD)** models how data moves through a system (what it does, *not* control flow or loops):
• **4 Symbols:**
  1. *External Entity (Rectangle):* Source/sink outside system boundary (e.g., Customer, Bank).
  2. *Process (Rounded rectangle / Circle):* Transforms data (must use **Verb + Noun**, e.g., `Calculate Salary`).
  3. *Data Store (Open-ended rectangle):* Resting data (e.g., `D1 | Student_Records`).
  4. *Data Flow (Arrow):* Named data in motion.
• **DFD Levels:** *Context Diagram (Level 0)* shows the entire system as **one** single process (`0`) interacting with external entities (no data stores!). *Level 1 DFD* decomposes Process `0` into major sub-processes and shows data stores.
• **Balancing Rule:** External data flows entering/leaving Level 1 must match the Context Diagram.

Exam tip
Critical DFD syntax rules:
- Data **cannot** flow directly between two External Entities, between two Data Stores, or from an External Entity straight into a Data Store without passing through a **Process**!

Common pitfalls
• Drawing control signals or `Yes/No` decision diamonds inside a DFD — that belongs in a Flowchart, not a DFD.

Worked example
Problem: Spot the two DFD errors in: `Customer ---(Order)---> [D1 Orders]`, and `[D1 Orders] ---(Report)---> Manager`.
Solution:
• Both bypass a **Process**! An External Entity (`Customer` or `Manager`) cannot read/write directly to a Data Store (`D1 Orders`).
• Fix: Insert processes such as `1.0 Record Order` and `2.0 Generate Order Report`.

Checkpoint
Q: Which DFD diagram represents the entire information system as a **single process** interacting with external entities and shows **no data stores**?
A) Level 1 DFD
B) Level 2 DFD
C) Context Diagram (Level 0)
D) Entity-Relationship Diagram
Answer: C
Explain: A Context Diagram defines the system boundary using one central process bubble (`0`) and its external entities.

Worked example
Problem: Draw/describe the DFD elements for a simple Library Book Borrow process: Member presents Member ID + Book ISBN; system checks Member record & Book record, updates Book status, and issues Borrow Slip.
Solution:
• External Entity: `Member`.
• Process: `1.0 Issue Book`.
• Data Stores: `D1 Members`, `D2 Books`.
• Data Flows: `Member` $\xrightarrow{\text{Member ID, ISBN}}$ `1.0 Issue Book` $\xrightarrow{\text{Borrow Slip}}$ `Member`; `1.0` reads `D1 Members` and reads/updates `D2 Books`.

Checkpoint
Q: Which connection is **illegal** in a valid Data Flow Diagram?
A) External Entity $\rightarrow$ Process
B) Process $\rightarrow$ Data Store
C) External Entity $\rightarrow$ Data Store directly
D) Process $\rightarrow$ Process
Answer: C
Explain: Data stores cannot be accessed directly by external entities; every read or write must be handled by a Process.

Deep dive
• **Context Diagram vs Level 1 DFD Checklist:**
  - Every Process must have **at least 1 input flow and 1 output flow** (no "black holes" with outputs missing, and no "miracles" creating outputs from nothing!).
  - Process numbering: Level 0 has `0`; Level 1 has `1.0`, `2.0`, `3.0`; Level 2 decomposes `1.0` into `1.1`, `1.2`, `1.3`.

Worked example
Problem: Identify the logical DFD error if Process `2.0 Print Salary Slip` has an outgoing flow `Salary Slip` to `Employee`, **no incoming flows** at all, and no connection to `D1 Payroll`.
Solution:
• Process `2.0` is a **miracle process** — it produces output (`Salary Slip`) without receiving any input data! It must read employee/salary data from `D1 Payroll` (and/or receive a trigger/month input).

Checkpoint
Q: In a DFD, what is a process called that receives input data flows but produces **zero** output data flows?
A) Balanced process
B) Black hole
C) Context node
D) External sink
Answer: B
Explain: A process with inputs and no outputs is a "black hole" error — every process must transform input into at least one output.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-7-1-5', 'al-nie-2017-ict-1-7', '7.1.5 System Design, Testing, and Quality Assurance', 'UI/UX design, Unit, Integration, System, and User Acceptance Testing (UAT), plus Black-box vs White-box testing.', 'Core concept
• **Testing Levels (V-Model progression):**
  1. *Unit Testing:* Tests individual functions/modules in isolation (by developers).
  2. *Integration Testing:* Tests interfaces and data exchange between combined modules.
  3. *System Testing:* Tests the complete integrated system against SRS (functional + load/security).
  4. *User Acceptance Testing (UAT):* Real end-users verify the system meets business needs in a realistic environment before sign-off (Alpha/Beta).
• **Testing Approaches:**
  - *White-box Testing:* Inspects internal code paths, branches, and loops.
  - *Black-box Testing:* Tests inputs vs expected outputs without seeing internal code (Equivalence partitioning, Boundary Value Analysis).
  - *Regression Testing:* Re-running tests after a bug fix or update to ensure nothing else broke.

Exam tip
**Verification** ("Are we building the product *right*?" — against specs) vs **Validation** ("Are we building the *right* product?" — against user needs, e.g., UAT).

Common pitfalls
• Thinking UAT is performed by programmers: UAT must be executed by **actual users/clients**.

Worked example
Problem: An input field accepts integer ages `18` to `65` inclusive. Using **Boundary Value Analysis (BVA)**, list the key test values to check.
Solution:
• Lower boundary: `17` (invalid), `18` (valid), `19` (valid).
• Upper boundary: `64` (valid), `65` (valid), `66` (invalid).

Checkpoint
Q: Which testing level is performed by real customers or end-users to confirm the system is ready for live deployment?
A) Unit testing
B) Integration testing
C) User Acceptance Testing (UAT)
D) White-box testing
Answer: C
Explain: UAT validates that the delivered software satisfies business workflows and user expectations prior to sign-off.

Worked example
Problem: A developer fixes a bug in the fee-calculation module, and suddenly the receipt-printing module crashes. Which testing practice catches this early?
Solution:
• **Regression testing** — re-running the automated test suite across existing features whenever code is modified.

Checkpoint
Q: Testing a login screen solely by entering valid and invalid usernames/passwords without looking at the source code is an example of:
A) White-box testing
B) Black-box testing
C) Unit code coverage
D) Static code inspection
Answer: B
Explain: Black-box testing evaluates external behaviour (inputs and outputs) without inspecting internal implementation.

Deep dive
• **Alpha Testing vs Beta Testing:** *Alpha testing* happens internally at the developer''s site with simulated/staff users; *Beta testing* releases a pre-final build to real external users in their own environments to uncover real-world bugs before general release.
• **Equivalence Partitioning:** Divides inputs into valid and invalid classes so testing one representative value from each class catches bugs without redundant tests.

Worked example
Problem: A discount field accepts `0` to `50` (%). Using **Equivalence Partitioning**, define one invalid-low, one valid, and one invalid-high test case.
Solution:
• Invalid-low (`< 0`): `-5` (expect error).
• Valid (`0–50`): `25` (expect accepted).
• Invalid-high (`> 50`): `75` (expect error).

Checkpoint
Q: Releasing a near-final software version to a selected group of external real-world users to gather bug reports before public launch is called:
A) Unit testing
B) White-box testing
C) Beta testing
D) Static analysis
Answer: C
Explain: Beta testing exposes the software to real external users and diverse environments prior to full commercial release.', 13, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-7-1-6', 'al-nie-2017-ict-1-7', '7.1.6 System Implementation, Changeover, and Maintenance', 'Direct, Parallel, Pilot, and Phased changeover strategies; Corrective, Adaptive, Perfective, and Preventive maintenance.', 'Core concept
• **Changeover (Deployment) Strategies:**
  1. *Direct Cutover:* Old system stops, new system starts immediately (cheap, fast, **highest risk** if new system fails).
  2. *Parallel Running:* Both old and new systems run together for a period and outputs are compared (safest, **highest cost/double data entry** — ideal for payroll/banking).
  3. *Pilot Running:* New system deployed in one branch/department first before full rollout.
  4. *Phased Implementation:* New system rolled out module-by-module (e.g., Inventory first, then HR).
• **Maintenance Types:**
  - *Corrective:* Fixing bugs discovered after release.
  - *Adaptive:* Modifying software for new OS, hardware, or legal rules (e.g., new VAT rate).
  - *Perfective:* Adding requested enhancements or improving speed/UI.
  - *Preventive:* Refactoring code/architecture to prevent future failures.

Exam tip
Match the scenario: **Banking/Payroll** $\rightarrow$ Parallel; **Multi-branch retail chain** $\rightarrow$ Pilot; **Large ERP** $\rightarrow$ Phased; **Non-critical small app** $\rightarrow$ Direct.

Common pitfalls
• Confusing *Adaptive* (external environment/law changed) with *Perfective* (user wants a better/faster feature).

Worked example
Problem: A national bank is replacing its core cheque-clearing software. Recommend a changeover strategy and justify it.
Solution:
• **Parallel Running:** Financial clearing cannot tolerate downtime or calculation errors. Running both systems side-by-side lets staff verify identical balances before retiring the legacy system.

Checkpoint
Q: Updating an accounting system because the government changed the national VAT rate from 15% to 18% is an example of:
A) Corrective maintenance
B) Adaptive maintenance
C) Perfective maintenance
D) Preventive maintenance
Answer: B
Explain: Adaptive maintenance modifies a system to cope with changes in its external business, legal, or technical environment.

Worked example
Problem: A supermarket chain with 80 outlets tests a new POS system in just 2 branches for a month before rolling it out nationwide. Name this strategy.
Solution:
• **Pilot implementation** — limits risk to a small representative group while gathering real-world feedback.

Checkpoint
Q: Which changeover method carries the **highest risk** of total operational halt if a critical bug appears on launch day?
A) Parallel changeover
B) Direct cutover
C) Pilot changeover
D) Phased changeover
Answer: B
Explain: In Direct cutover, the legacy system is switched off immediately, leaving no fallback if the new system fails.

Deep dive
• **User Training & Documentation:** *User Manuals* (how to operate screens/reports), *Technical/Operations Manuals* (DB backups, error codes, architecture for IT support), and role-based hands-on training reduce post-launch support calls.
• **Post-Implementation Review (PIR):** Conducted 3–6 months after go-live to check whether actual costs, speed, and benefits match the original feasibility study.

Worked example
Problem: Why is **Phased Implementation** often chosen when deploying a university-wide ERP (Admissions, Exams, Finance, Library)?
Solution:
• Deploying all four modules on one day risks overwhelming IT support and staff; rolling out Admissions first, then Exams, lets the team stabilise each module and apply lessons learned to the next phase.

Checkpoint
Q: Refactoring messy database queries and upgrading libraries *before* they cause a production outage is an example of:
A) Corrective maintenance
B) Preventive maintenance
C) Adaptive maintenance
D) Direct cutover
Answer: B
Explain: Preventive maintenance proactively improves maintainability, reliability, and performance to avoid future failures.', 12, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-8-1-1', 'al-nie-2017-ict-1-8', '8.1.1 File-Based Systems vs DBMS', 'Limitations of flat-file systems, advantages of DBMS, data independence, schemas, and roles of a DBA.', 'Core concept
• **Flat-File System Problems:** Data redundancy (duplication), data inconsistency (updated in one file but not another), program-data dependence, poor concurrency, weak security.
• **DBMS (Database Management System):** Centralised software (MySQL, PostgreSQL, Oracle) managing structured data.
  - *Advantages:* Reduced redundancy, enforced **data integrity**, **data independence** (logical/physical schemas separated from apps), concurrent multi-user access (locking/ACID), backup/recovery, role-based security.
• **Database Administrator (DBA):** Designs schemas, tunes performance, manages user privileges, and schedules backups.

Exam tip
Never just say "DBMS saves storage" — emphasise how **controlling redundancy prevents update anomalies and inconsistency**.

Common pitfalls
• Thinking a DBMS has *zero* redundancy: controlled redundancy (e.g., Foreign Keys) is still needed to link tables.

Worked example
Problem: A school keeps student addresses in separate spreadsheets for the Office, Library, and Sports club. A student moves house, and only the Office spreadsheet is updated. Identify the two file-system problems shown.
Solution:
• **Data redundancy** (same address stored in 3 places) and **Data inconsistency** (Library and Sports hold outdated conflicting addresses).

Checkpoint
Q: What does **logical data independence** in a DBMS mean?
A) Data is stored without any schema
B) Application programs do not break when new columns or tables are added to the conceptual schema
C) Users must write SQL to open any file
D) Backups happen automatically every second
Answer: B
Explain: Logical data independence insulates external application views from changes in the logical table structure.

Worked example
Problem: State two key responsibilities of a **Database Administrator (DBA)** in a hospital DBMS.
Solution:
1. Enforce access control (doctors see medical notes; billing clerks see only invoices).
2. Schedule automated backups and test disaster-recovery restores.

Checkpoint
Q: Which problem occurs when the same piece of information is stored in multiple independent files and only one copy is updated?
A) Data independence
B) Data inconsistency
C) Normalisation
D) Referential integrity
Answer: B
Explain: Uncontrolled redundancy leads to conflicting values across files, known as data inconsistency.

Deep dive
• **Three-Schema Architecture (ANSI-SPARC):**
  1. *External Level (View):* Tailored user views (hides salary column from clerks).
  2. *Conceptual Level (Logical):* Complete logical schema of all tables, keys, and relationships.
  3. *Internal Level (Physical):* How data is actually stored on disk (B-tree indexes, blocks, compression).
• **Data Dictionary (Metadata):** System catalogue storing table definitions, column types, constraints, and permissions.

Worked example
Problem: Explain how **Physical Data Independence** lets a DBA add a B-tree index or move a table onto a faster NVMe drive without changing any application SQL queries.
Solution:
• The **Internal Schema** (storage layout/indexes) is decoupled from the **Conceptual Schema** (table/column names), so SQL queries written against logical tables continue working unchanged.

Checkpoint
Q: Which ANSI-SPARC schema level defines a **customised subset** of database tables/columns tailored to a specific user group (e.g., hiding staff salaries from receptionists)?
A) Internal level
B) Conceptual level
C) External (View) level
D) Physical block level
Answer: C
Explain: The External level provides tailored Views (`CREATE VIEW`) restricting what each user role can see or modify.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-8-1-2', 'al-nie-2017-ict-1-8', '8.1.2 Relational Data Model and Integrity Constraints', 'Tables (relations), tuples, attributes, Primary Key, Candidate Key, Foreign Key, Composite Key, and Integrity Constraints.', 'Core concept
• **Relational Terminology:** Relation = Table; Tuple = Row/Record; Attribute = Column/Field; Domain = Valid set of values for an attribute; Degree = # of columns; Cardinality = # of rows.
• **Keys:**
  - *Candidate Key:* Any minimal attribute (or set) that uniquely identifies every row.
  - *Primary Key (PK):* Chosen candidate key — **UNIQUE and NOT NULL**.
  - *Alternate Key:* Candidate keys not chosen as PK (e.g., `NIC` if `StudentID` is PK).
  - *Composite Key:* Primary key formed from 2+ attributes (e.g., `(StudentID, SubjectID)` in `Enrolment`).
  - *Foreign Key (FK):* Attribute in a child table referencing the PK of a parent table.
• **Integrity Constraints:**
  - *Entity Integrity:* PK cannot be `NULL`.
  - *Referential Integrity:* Every non-null FK value must match an existing PK in the referenced parent table (prevents orphan records).

Exam tip
A Foreign Key *can* contain duplicate values (1-to-Many) and may be `NULL` if participation is optional — it only has to match a valid parent PK whenever non-null!

Common pitfalls
• Deleting a parent row (e.g., `Department`) while child `Employee` rows still reference it — DBMS blocks it (`RESTRICT`) or cascades (`ON DELETE CASCADE`) to protect referential integrity.

Worked example
Problem: In `Student(StudentID, NIC, Email, Name)` and `Borrow(BorrowID, StudentID, BookID, BorrowDate)`, identify PK, Alternate Keys, and FK.
Solution:
• `Student`: **PK** = `StudentID`; **Alternate Keys** = `NIC`, `Email`.
• `Borrow`: **PK** = `BorrowID`; **FK** = `StudentID` (referencing `Student`), `BookID` (referencing `Book`).

Checkpoint
Q: Which constraint guarantees that a Foreign Key value in a child table must either be NULL or match an existing Primary Key in the parent table?
A) Entity integrity
B) Referential integrity
C) Domain constraint
D) Check constraint
Answer: B
Explain: Referential integrity prevents dangling/orphan references between related tables.

Worked example
Problem: Why is `(OrderID, ProductID)` used as a **Composite Primary Key** in an `OrderItem` table instead of `OrderID` alone?
Solution:
• One order can contain multiple different products, so `OrderID` repeats across rows in `OrderItem`; combining `(OrderID, ProductID)` uniquely identifies each line item.

Checkpoint
Q: According to the **Entity Integrity** rule in a relational database:
A) Every column must be unique
B) No attribute of a Primary Key may contain a NULL value
C) Every table must have a Foreign Key
D) Cardinality must equal Degree
Answer: B
Explain: Entity integrity ensures every row is uniquely identifiable by forbidding NULLs in Primary Key attributes.

Deep dive
• **Referential Integrity Actions on Parent `DELETE` / `UPDATE`:**
  - `RESTRICT / NO ACTION`: Blocks deleting a parent row if child rows still reference it (safest default).
  - `CASCADE`: Automatically deletes/updates matching child rows (`ON DELETE CASCADE`).
  - `SET NULL`: Keeps child rows but sets their FK to `NULL`.
• **Superkey vs Candidate Key:** Any superset of a Candidate Key is a Superkey; a **Candidate Key** is a *minimal* superkey (removing any attribute destroys uniqueness).

Worked example
Problem: In `Department(DeptID PK, DeptName)` and `Employee(EmpID PK, Name, DeptID FK)`, explain what happens if `DeptID = 5` has 12 employees and an admin runs `DELETE FROM Department WHERE DeptID = 5;` under `ON DELETE RESTRICT` vs `ON DELETE CASCADE`.
Solution:
• Under `RESTRICT`: The DBMS **rejects** the delete to prevent 12 orphan employees.
• Under `CASCADE`: The DBMS deletes Department `5` **and automatically deletes all 12 employee rows** (dangerous if unintended!).

Checkpoint
Q: Which statement accurately distinguishes a **Candidate Key** from a **Superkey**?
A) A Candidate Key allows NULLs; a Superkey does not
B) A Candidate Key is a **minimal** Superkey with no redundant attributes
C) A Superkey must always be a single column
D) Candidate Keys cannot be composite
Answer: B
Explain: Every Candidate Key is a Superkey, but a Candidate Key contains no unnecessary extra attributes.', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-8-1-3', 'al-nie-2017-ict-1-8', '8.1.3 Entity-Relationship (ER) Modelling', 'Entities, attributes (simple, composite, derived, multivalued), relationships (1:1, 1:M, M:N), and mapping ERDs to tables.', 'Core concept
• **ER Components:**
  - *Entity (Rectangle):* Real-world object/concept (`Student`, `Course`). Weak entity depends on an owner entity.
  - *Attributes (Oval):* Simple (`Age`), **Composite** (`FullName` $\rightarrow$ First, Last), **Derived** (dashed oval: `Age` computed from `DOB`), **Multivalued** (double oval: `PhoneNumbers`).
  - *Relationship (Diamond):* **1:1** (Person–Passport), **1:M** (Department–Employee), **M:N** (Student–Subject).
• **Mapping ERD to Relational Tables:**
  - *1:M:* Put the PK of the "1" side as an FK in the "Many" side.
  - *M:N:* **Always create an associative (junction) table** containing the PKs of both entities as FKs (forming a composite PK).
  - *Multivalued attribute:* Create a separate child table!

Exam tip
Never leave an **M:N relationship** unimplemented between two tables — always resolve it into **two 1:M relationships** via a junction table (e.g., `Student` 1:M `Enrolment` M:1 `Subject`).

Common pitfalls
• Storing a derived attribute like `Age` as a static column instead of `DateOfBirth` — `Age` becomes stale every year!

Worked example
Problem: A hospital has `Doctor` and `Patient`, where each doctor treats many patients and each patient may consult multiple doctors on specific dates. Map this M:N relationship into relational tables.
Solution:
• `Doctor(DoctorID PK, Name, Speciality)`
• `Patient(PatientID PK, Name, DOB)`
• `Consultation(DoctorID FK, PatientID FK, ConsultDate, Notes, PRIMARY KEY(DoctorID, PatientID, ConsultDate))`

Checkpoint
Q: How should a **Many-to-Many (M:N)** relationship between `Author` and `Book` be implemented in a relational database?
A) Add `BookID` inside `Author` as a comma-separated list
B) Create a third junction table `AuthorBook(AuthorID FK, BookID FK)`
C) Merge `Author` and `Book` into one table
D) Use a 1:1 Foreign Key
Answer: B
Explain: Relational tables require atomic values; an M:N relationship is resolved by introducing an associative/junction table referencing both parent PKs.

Worked example
Problem: Classify the following attributes of `Employee`: (a) `DOB`, (b) `YearsOfService`, (c) `Address(Street, City, PostalCode)`, (d) `Skills`.
Solution:
• (a) `DOB`: Simple stored attribute.
• (b) `YearsOfService`: **Derived** attribute (computed from HireDate).
• (c) `Address`: **Composite** attribute.
• (d) `Skills`: **Multivalued** attribute (requires a separate `EmployeeSkill` table).

Checkpoint
Q: In an ER diagram, how is a **derived attribute** (such as `TotalPrice` computed from `Qty × UnitPrice`) represented?
A) Solid rectangle
B) Dashed oval
C) Double diamond
D) Underlined oval
Answer: B
Explain: Standard Chen notation draws derived attributes using a dashed/dotted oval.

Deep dive
• **Cardinality & Participation (Optional vs Mandatory):**
  - *Mandatory (Total participation — double line / `1..*`):* Every instance must participate (e.g., every `OrderItem` must belong to an `Order`).
  - *Optional (Partial participation — single line / `0..*`):* Participation is optional (e.g., an `Employee` may manage `0` or `1` department).
• **Weak Entity:** Lacks its own full PK and depends on an **Identifying Owner Entity** (e.g., `Dependent` of an `Employee` identified by `(EmpID, DependentName)`).

Worked example
Problem: A university rule states: "Every `Module` must be taught by at least one `Lecturer`, and a `Lecturer` may teach zero or more `Modules`." State the cardinality and participation for both sides.
Solution:
• Relationship: **M:N** (if multiple lecturers can co-teach) or **1:M** (if one lecturer per module).
• `Module` participation: **Mandatory** (`1..*`). `Lecturer` participation: **Optional** (`0..*`).

Checkpoint
Q: In an ER diagram, what is an entity called that cannot be uniquely identified by its own attributes alone and depends on an owner entity?
A) Associative entity
B) Weak entity
C) Composite entity
D) Derived entity
Answer: B
Explain: A weak entity (drawn with a double rectangle) borrows the Primary Key of its owner entity to form its composite Primary Key.', 14, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-8-1-4', 'al-nie-2017-ict-1-8', '8.1.4 Database Normalisation (1NF, 2NF, 3NF)', 'Eliminating insertion, update, and deletion anomalies using 1NF (atomic), 2NF (no partial dependency), and 3NF (no transitive dependency).', 'Core concept
Normalisation organises tables to eliminate **Insertion, Update, and Deletion anomalies**:
• **1NF (First Normal Form):** Every cell holds a single **atomic** value; no repeating groups/lists; table has a Primary Key.
• **2NF (Second Normal Form):** Must be in 1NF **AND** no **partial dependency** (every non-key attribute must depend on the *entire* composite Primary Key, not just part of it). *(Any 1NF table with a single-column PK is automatically in 2NF!)*
• **3NF (Third Normal Form):** Must be in 2NF **AND** no **transitive dependency** (no non-key attribute may depend on another non-key attribute: $PK \rightarrow A \rightarrow B$).

Exam tip
Check 2NF vs 3NF cleanly:
- **Partial dependency** (violates 2NF): part of composite PK determines a non-key column.
- **Transitive dependency** (violates 3NF): a non-key column determines another non-key column!

Common pitfalls
• Trying to check 2NF when the PK is a single column — partial dependency is impossible with a 1-column PK; jump straight to checking 3NF!

Worked example
Problem: Normalise `OrderLine(OrderID, ProductID, OrderDate, ProductName, Qty)` (PK = `(OrderID, ProductID)`) up to 3NF.
Solution:
• Already 1NF (atomic values).
• **2NF violation:** `OrderDate` depends only on `OrderID`, and `ProductName` depends only on `ProductID` (partial dependencies!).
• Split into:
  - `Orders(OrderID PK, OrderDate)`
  - `Product(ProductID PK, ProductName)`
  - `OrderLine(OrderID FK, ProductID FK, Qty, PRIMARY KEY(OrderID, ProductID))`
• No transitive dependencies remain $\rightarrow$ **3NF**.

Checkpoint
Q: A table `Student(StudentID PK, Name, HostelID, HostelPhone)` is in 2NF, but `HostelPhone` depends on `HostelID` rather than directly on `StudentID`. Which normal form does this violate?
A) 1NF
B) 2NF
C) 3NF (Transitive dependency)
D) None
Answer: C
Explain: `StudentID -> HostelID -> HostelPhone` is a transitive dependency between non-key attributes, violating 3NF.

Worked example
Problem: Explain an **Update Anomaly** using the unnormalised `Student(StudentID, Name, HostelID, HostelPhone)` table.
Solution:
• If 200 students live in Hostel `H1` and the hostel phone number changes, all 200 rows must be updated; missing even one row leaves inconsistent phone numbers. Splitting `Hostel(HostelID PK, HostelPhone)` stores it once.

Checkpoint
Q: Which normal form strictly prohibits repeating groups or comma-separated multiple values inside a single table cell?
A) 1NF
B) 2NF
C) 3NF
D) BCNF only
Answer: A
Explain: First Normal Form (1NF) requires every attribute domain to contain only atomic (indivisible) values.

Deep dive
• **Why Normalise? (3 Anomalies):**
  - *Insertion anomaly:* Cannot insert a new Course until at least one Student enrols in it.
  - *Deletion anomaly:* Deleting the last Student in a Course accidentally erases the Course''s title and credits!
  - *Update anomaly:* Changing a Course''s credits requires editing dozens of rows.
• **Denormalisation (Trade-off):** Occasionally, reporting systems intentionally store a pre-computed join/summary to speed up heavy `SELECT` queries at the cost of extra update logic.

Worked example
Problem: Normalise `CourseReg(RegID PK, StudentID, StudentName, CourseCode, CourseTitle)` to 3NF.
Solution:
• Single PK `RegID` $\rightarrow$ already 2NF.
• Transitive dependencies: `RegID -> StudentID -> StudentName` and `RegID -> CourseCode -> CourseTitle`.
• 3NF tables:
  - `Student(StudentID PK, StudentName)`
  - `Course(CourseCode PK, CourseTitle)`
  - `CourseReg(RegID PK, StudentID FK, CourseCode FK)`

Checkpoint
Q: Deleting the only student enrolled in `CS305` from an unnormalised `StudentCourse` table accidentally deletes the `CourseTitle` and `Credits` of `CS305` too. Which anomaly is this?
A) Insertion anomaly
B) Update anomaly
C) Deletion anomaly
D) Referential cascade
Answer: C
Explain: A deletion anomaly occurs when removing one entity unintentionally destroys unrelated facts about another entity.', 15, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-8-1-5', 'al-nie-2017-ict-1-8', '8.1.5 SQL: Data Definition and Manipulation (DDL & DML)', 'CREATE TABLE with PK/FK/CHECK constraints, ALTER, DROP, INSERT, UPDATE, DELETE, and SELECT with WHERE, ORDER BY, GROUP BY, JOIN.', 'Core concept
• **DDL (Data Definition Language):** Defines structure — `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`.
  - Constraints: `PRIMARY KEY`, `FOREIGN KEY ... REFERENCES`, `NOT NULL`, `UNIQUE`, `CHECK`.
• **DML (Data Manipulation Language):** Manages data — `INSERT INTO`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`, and `SELECT`.
• **SELECT Query Clauses (Execution Order vs Written Order):**
  `SELECT cols, AGG(col) FROM t1 JOIN t2 ON ... WHERE row_filter GROUP BY grp HAVING grp_filter ORDER BY col DESC;`
• **Aggregates:** `COUNT(*)`, `SUM()`, `AVG()`, `MIN()`, `MAX()`.

Exam tip
Always distinguish **`WHERE`** (filters *individual rows* before grouping) from **`HAVING`** (filters *groups* after `GROUP BY`!). Also never forget `WHERE` in `UPDATE` or `DELETE`!

Common pitfalls
• Writing `WHERE AVG(marks) > 75` — aggregate functions cannot appear in `WHERE`; they must go in **`HAVING`**.

Worked example
Problem: Write SQL to create `Student(Sid, Name, DeptID)` with `Sid` as PK and `DeptID` referencing `Department(DeptID)`, then list each `DeptID` having more than 10 students.
Solution:
```sql
CREATE TABLE Student (
  Sid VARCHAR(10) PRIMARY KEY,
  Name VARCHAR(60) NOT NULL,
  DeptID INT,
  FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
);

SELECT DeptID, COUNT(*) AS Total
FROM Student
GROUP BY DeptID
HAVING COUNT(*) > 10;
```

Checkpoint
Q: Which SQL clause is used to filter **grouped results** created by `GROUP BY` (for example, departments with average salary > 80,000)?
A) `WHERE`
B) `HAVING`
C) `ORDER BY`
D) `DISTINCT`
Answer: B
Explain: `WHERE` filters rows prior to grouping, whereas `HAVING` filters groups based on aggregate conditions.

Worked example
Problem: Write an `INNER JOIN` query to display `Student.Name` and `Department.DeptName` for students scoring `>= 75` in `Marks`.
Solution:
```sql
SELECT s.Name, d.DeptName
FROM Student s
INNER JOIN Department d ON s.DeptID = d.DeptID
WHERE s.Marks >= 75
ORDER BY s.Name ASC;
```

Checkpoint
Q: What happens if you execute `DELETE FROM Employee;` without a `WHERE` clause?
A) Only the first row is deleted
B) Syntax error occurs
C) Every row in the `Employee` table is deleted (while the table structure remains)
D) The table itself is dropped from the schema
Answer: C
Explain: Without `WHERE`, `DELETE` removes all rows from the table; `DROP TABLE` is what removes the table structure.

Deep dive
• **JOIN Types:** *INNER JOIN* (only matching rows in both tables), *LEFT JOIN* (all rows from left table + matches or `NULL` from right — great for finding e.g. students with *zero* borrowings!), *RIGHT JOIN*.
• **Pattern Matching & Ranges:** `LIKE ''A%''` (starts with A), `LIKE ''_a%''` (2nd letter a), `BETWEEN 50 AND 100` (inclusive), `IN (''Colombo'', ''Kandy'')`, `IS NULL` (never `= NULL`!).

Worked example
Problem: Write an SQL query to find all `Student.Name` who have **never** borrowed any book from `Borrow(BorrowID, StudentID)`.
Solution:
```sql
SELECT s.Name
FROM Student s
LEFT JOIN Borrow b ON s.StudentID = b.StudentID
WHERE b.BorrowID IS NULL;
```

Checkpoint
Q: Which SQL condition correctly checks whether a student''s `Phone` column has no value stored?
A) `WHERE Phone = NULL`
B) `WHERE Phone IS NULL`
C) `WHERE Phone == ''''`
D) `WHERE Phone LIKE NULL`
Answer: B
Explain: In SQL three-valued logic, `= NULL` always evaluates to Unknown; you must use `IS NULL` or `IS NOT NULL`.', 15, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-8-1-6', 'al-nie-2017-ict-1-8', '8.1.6 Transactions, Concurrency, and Database Security', 'ACID properties (Atomicity, Consistency, Isolation, Durability), locking, backups, and SQL injection prevention.', 'Core concept
• **Transaction:** A logical unit of work (e.g., transferring LKR 10,000 from Account A to Account B) that must succeed completely (`COMMIT`) or fail completely (`ROLLBACK`).
• **ACID Properties:**
  - *Atomicity:* All-or-nothing execution.
  - *Consistency:* Moves DB from one valid state (constraints satisfied) to another.
  - *Isolation:* Concurrent transactions do not interfere (preventing dirty reads/lost updates via locking).
  - *Durability:* Committed changes survive power loss via write-ahead logs.
• **SQL Injection:** Attackers inject malicious SQL via unsanitised input (e.g., `'' OR ''1''=''1`). Defended using **Prepared Statements / Parameterised Queries**.

Exam tip
When explaining **Atomicity** in banking, always use the A $\rightarrow$ B transfer example: if debiting A succeeds and power fails before crediting B, Atomicity rolls back the debit.

Common pitfalls
• Relying on client-side JavaScript validation to stop SQL Injection: attackers bypass the browser using `curl`/scripts, so **server-side parameterised queries** are mandatory.

Worked example
Problem: Show why concatenating user input directly into SQL (`"SELECT * FROM Users WHERE user=''" + u + "''"`) is vulnerable, and how parameterised queries fix it.
Solution:
• If `u = "admin'' --"`, the query comments out the password check and logs in without a password (**SQL Injection**).
• A **parameterised query** (`WHERE user = ?`) treats the input strictly as a literal data value, never as executable SQL syntax.

Checkpoint
Q: Which ACID property ensures that once a bank transfer is committed, the updated balances are permanently preserved even if the server crashes 1 second later?
A) Atomicity
B) Isolation
C) Durability
D) Normalisation
Answer: C
Explain: Durability guarantees committed transactions persist across power failures and crashes through transaction logs.

Worked example
Problem: Two clerks simultaneously read `Seat 12A = Available` and both try to book it. Which ACID property prevents double-booking?
Solution:
• **Isolation:** Concurrency control (row-level locks) serialises the updates so the first transaction claims `12A` and the second sees it as booked.

Checkpoint
Q: What is the most effective defence against **SQL Injection** attacks in a web application?
A) Hiding the SQL table names in HTML comments
B) Using parameterised queries (prepared statements)
C) Switching from HTTPS to HTTP
D) Disabling Primary Keys
Answer: B
Explain: Prepared statements separate SQL code structure from user-supplied data parameters so injected quotes/keywords cannot alter query logic.

Deep dive
• **Privileges & DCL (`GRANT` / `REVOKE`):** Follows the **Principle of Least Privilege** — give each user/app account only the exact table permissions (`SELECT`, `INSERT`) it needs.
• **Backup Types:** *Full Backup* (entire DB), *Incremental Backup* (only changes since last backup — fast backup, slower restore), *Differential Backup* (changes since last Full backup).

Worked example
Problem: Grant user `clerk_user` read and insert access on `Invoice` without letting them `DELETE` records. Write the SQL DCL statement.
Solution:
```sql
GRANT SELECT, INSERT ON Invoice TO clerk_user;
```

Checkpoint
Q: Which SQL DCL command removes previously assigned `DELETE` permission from a database user?
A) `DROP`
B) `ROLLBACK`
C) `REVOKE DELETE ON TableName FROM user;`
D) `TRUNCATE`
Answer: C
Explain: `GRANT` assigns privileges and `REVOKE` withdraws them under Data Control Language (DCL).', 12, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-1', 'al-nie-2017-ict-1-9', '9.1.1 Problem Solving, Algorithms, Flowcharts, and Pseudocode', 'Algorithm properties, Sequence/Selection/Iteration control structures, Flowcharts, Pseudocode, and Trace Tables.', 'Core concept
• **Algorithm:** A finite, unambiguous, step-by-step procedure to solve a problem.
• **Three Control Structures (Böhm–Jacopini):**
  1. *Sequence:* Steps execute one after another.
  2. *Selection (Branching):* `IF ... THEN ... ELSE`, `CASE/SWITCH`.
  3. *Iteration (Looping):* `FOR` (count-controlled), `WHILE` (pre-test condition), `REPEAT ... UNTIL` (post-test — executes at least once).
• **Representations:** *Flowcharts* (Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision, Arrow = Flow) and *Pseudocode*.
• **Dry Run / Trace Table:** Stepping through an algorithm row-by-row tracking variable values to verify logic and spot off-by-one bugs.

Exam tip
Always clearly distinguish **Pre-test (`WHILE`)** (may execute **0 times** if condition is initially false) from **Post-test (`REPEAT..UNTIL` / `do..while`)** (always executes **at least once**).

Common pitfalls
• Forgetting to label `Yes/True` and `No/False` branches leaving a decision diamond in a flowchart.

Worked example
Problem: Write pseudocode using a `WHILE` loop to sum integers entered by a user until `-1` is entered (sentinel value), then output the sum.
Solution:
```text
total <- 0
INPUT num
WHILE num <> -1 DO
    total <- total + num
    INPUT num
ENDWHILE
OUTPUT total
```

Checkpoint
Q: Which flowchart symbol is used exclusively to represent a conditional decision (`IF` or loop test)?
A) Rectangle
B) Parallelogram
C) Diamond
D) Oval
Answer: C
Explain: A diamond represents a Boolean condition with two outgoing branches (True/Yes and False/No).

Worked example
Problem: Trace `s = 0; for i in range(1, 5): s = s + i * 2`. What is printed for `s`?
Solution:
• `i=1`: `s = 0 + 2 = 2`
• `i=2`: `s = 2 + 4 = 6`
• `i=3`: `s = 6 + 6 = 12`
• `i=4`: `s = 12 + 8 = 20` (`range(1,5)` stops before 5) $\rightarrow$ Output: **`20`**.

Checkpoint
Q: Which loop structure guarantees that its loop body will execute **at least once**, even if the condition is initially false?
A) `FOR` loop
B) `WHILE` loop
C) `REPEAT ... UNTIL` (post-test loop)
D) Nested `IF`
Answer: C
Explain: A post-test loop evaluates its terminating condition *after* running the body, so the first iteration always executes.

Deep dive
• **Structured Programming Best Practices:** Meaningful identifiers, clear indentation, avoiding `GOTO` spaghetti code, and modular decomposition.
• **Error Types in Programs:**
  - *Syntax Error:* Violates language grammar (caught before running — missing `:` or bracket).
  - *Runtime Error:* Crashes during execution (`ZeroDivisionError`, `IndexError`, `FileNotFoundError`).
  - *Logic Error:* Program runs without crashing, but produces the **wrong answer** (caught via Trace Tables / testing!).

Worked example
Problem: A student writes `avg = a + b / 2` instead of `(a + b) / 2`. Classify this error and explain why the Python interpreter does not flag it.
Solution:
• **Logic Error:** `a + b / 2` is syntactically valid Python, so it runs without any Syntax or Runtime error, yet computes $a + \frac{b}{2}$ instead of the average.

Checkpoint
Q: Which type of programming error allows the program to run to completion without crashing, yet produces an incorrect output?
A) Syntax error
B) Logic error
C) Runtime exception
D) Linker error
Answer: B
Explain: Logic errors stem from flawed algorithm formulas or conditions and must be caught using trace tables and test cases.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-2', 'al-nie-2017-ict-1-9', '9.1.2 Programming Paradigms and Python Basics', 'Imperative, OOP, and Declarative paradigms; Python variables, dynamic typing, operators (/, //, %, **), and I/O.', 'Core concept
• **Programming Paradigms:** *Imperative/Procedural* (step-by-step state changes: C, Pascal, Python), *Object-Oriented (OOP)* (classes, objects, encapsulation, inheritance, polymorphism), *Declarative/Functional/Logic* (SQL, Prolog).
• **Python Fundamentals:**
  - *Data Types:* `int`, `float`, `str`, `bool` (`True`/`False`).
  - *Arithmetic Operators:* `/` (true float division: `7 / 2 == 3.5`), `//` (floor integer division: `7 // 2 == 3`), `%` (modulo remainder: `7 % 2 == 1`), `**` (exponent: `2 ** 3 == 8`).
  - *Input/Type Casting:* `input()` **always returns a `str`**! Convert with `int(input())` or `float(input())`.

Exam tip
Watch out for Python division in Paper I MCQs: `10 / 2` evaluates to **`5.0` (`float`)**, whereas `10 // 2` evaluates to **`5` (`int`)**!

Common pitfalls
• Writing `x = input(); print(x + 5)` — raises `TypeError` because `x` is a string (`str`), not `int`.

Worked example
Problem: Predict the output of:
`a = 17; b = 5; print(a // b, a % b, a / b)`
Solution:
• `17 // 5` = `3` (integer quotient)
• `17 % 5` = `2` (remainder)
• `17 / 5` = `3.4` (float)
• Output: **`3 2 3.4`**.

Checkpoint
Q: What is the data type and value of `result` after executing `result = 15 / 3` in Python 3?
A) `5` (`int`)
B) `5.0` (`float`)
C) `"5"` (`str`)
D) `0` (`int`)
Answer: B
Explain: In Python 3, the `/` operator always returns a floating-point number (`5.0`), even when dividing evenly.

Worked example
Problem: Evaluate `2 + 3 * 4 ** 2 // 5` following Python operator precedence (`**` > `* / // %` > `+ -`).
Solution:
1. `4 ** 2` = `16`
2. `3 * 16` = `48`
3. `48 // 5` = `9`
4. `2 + 9` = **`11`**.

Checkpoint
Q: Which Python expression checks whether an integer `n` is an **even** number?
A) `n / 2 == 0`
B) `n % 2 == 0`
C) `n // 2 == 0`
D) `n ** 2 == 0`
Answer: B
Explain: The modulo operator `%` gives the remainder after division by 2; even numbers have remainder `0`.

Deep dive
• **String Operations & Formatting:** Strings are **immutable** in Python (`s[0] = ''X''` fails). Useful methods: `.strip()`, `.split()`, `.lower()`, `.upper()`, `.replace()`, and f-strings (`f"Total: {x:.2f}"`).
• **Type Conversion Pitfalls:** `int("3.5")` raises `ValueError` — convert `int(float("3.5"))` if needed. `bool(0)` and `bool("")` are `False`; all non-zero numbers and non-empty strings are `True`.

Worked example
Problem: Predict the output of:
`s = "  Sri Lanka  "; parts = s.strip().upper().split(); print(parts[1])`
Solution:
• `.strip()` $\rightarrow$ `"Sri Lanka"` $\rightarrow$ `.upper()` $\rightarrow$ `"SRI LANKA"` $\rightarrow$ `.split()` $\rightarrow$ `[''SRI'', ''LANKA'']`.
• `parts[1]` $\rightarrow$ **`LANKA`**.

Checkpoint
Q: What is the result of `bool("")` and `bool("False")` in Python respectively?
A) `False` and `False`
B) `False` and `True`
C) `True` and `False`
D) `True` and `True`
Answer: B
Explain: An empty string `""` is falsy (`False`), whereas any non-empty string — even `"False"` — is truthy (`True`).', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-3', 'al-nie-2017-ict-1-9', '9.1.3 Control Flow in Python: Selection and Iteration', 'if/elif/else, logical operators (and, or, not), for loops with range(), while loops, break, and continue.', 'Core concept
• **Selection:** `if cond1: ... elif cond2: ... else: ...` (strict **indentation** defines blocks).
• **Boolean Operators:** `and`, `or`, `not` (precedence: `not` > `and` > `or`).
• **Iteration:**
  - `for i in range(start, stop, step):` iterates up to `stop - 1`.
  - `while condition:` repeats while `True`.
  - `break` exits the enclosing loop immediately; `continue` skips the rest of the current iteration and jumps to the next check.

Exam tip
In `range(10, 0, -2)`, the sequence is `10, 8, 6, 4, 2` (stops *before* `0`!).

Common pitfalls
• Using `=` (assignment) instead of `==` (equality comparison) in an `if` condition.
• Creating an infinite `while` loop by forgetting to update the loop counter inside the body.

Worked example
Problem: Write the exact output of:
```python
for i in range(1, 7):
    if i == 3:
        continue
    if i == 5:
        break
    print(i, end=" ")
```
Solution:
• `i=1`: prints `1`
• `i=2`: prints `2`
• `i=3`: `continue` skips `print`
• `i=4`: prints `4`
• `i=5`: `break` exits loop
• Output: **`1 2 4`**.

Checkpoint
Q: What numbers are generated by `list(range(2, 10, 3))` in Python?
A) `[2, 5, 8]`
B) `[2, 5, 8, 11]`
C) `[2, 3, 10]`
D) `[3, 6, 9]`
Answer: A
Explain: Starting at `2` with step `+3`: `2, 5, 8`; the next value `11` is $\ge 10$ so it stops.

Worked example
Problem: Write a Python `if-elif-else` snippet that assigns grade `''A''` ($\ge 75$), `''B''` ($\ge 65$), `''C''` ($\ge 55$), `''S''` ($\ge 35$), else `''W''`.
Solution:
```python
if mark >= 75: grade = ''A''
elif mark >= 65: grade = ''B''
elif mark >= 55: grade = ''C''
elif mark >= 35: grade = ''S''
else: grade = ''W''
```

Checkpoint
Q: What does the `continue` statement do inside a `for` or `while` loop?
A) Terminates the entire program
B) Exits the loop completely
C) Skips remaining statements in the current iteration and proceeds to the next iteration
D) Restarts the loop from the initial value
Answer: C
Explain: `continue` aborts only the current pass of the loop and jumps back to the loop header.

Deep dive
• **Short-Circuit Evaluation:** In `A and B`, if `A` is `False`, Python skips evaluating `B`; in `A or B`, if `A` is `True`, Python skips `B` (useful for `if len(arr) > 0 and arr[0] == 5:`!).
• **Nested Loops:** An outer loop running $m$ times with an inner loop running $n$ times executes the inner body $m \times n$ times (e.g., printing multiplication tables or 2D patterns).

Worked example
Problem: Trace the output of this nested loop:
```python
for i in range(1, 4):
    for j in range(i):
        print("*", end="")
    print()
```
Solution:
• `i=1`: prints `*`
• `i=2`: prints `**`
• `i=3`: prints `***`
(A right-angled triangle of 3 rows).

Checkpoint
Q: How many times does `"Hi"` get printed by:
```python
for i in range(3):
    for j in range(4):
        print("Hi")
```
A) 7
B) 12
C) 3
D) 4
Answer: B
Explain: The outer loop runs 3 times and for each pass the inner loop runs 4 times: $3 \times 4 = 12$.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-4', 'al-nie-2017-ict-1-9', '9.1.4 Functions, Parameters, Scope, and Recursion', 'Modular programming with def, positional/default parameters, return vs print, local vs global scope, and recursion.', 'Core concept
• **Modular Programming:** Breaking complex problems into reusable **functions** (`def name(params): ... return value`).
• **Parameters vs Arguments:** Parameters are variable names in `def`; arguments are values passed during the call.
• **`return` vs `print`:** `print()` only displays text on screen and returns `None`; `return` hands a value back to the caller for further computation.
• **Variable Scope:** *Local variables* exist only inside their function; *Global variables* exist at module level (use `global` keyword only when necessary).
• **Recursion:** A function calling itself with a **base case** (to stop) and a **recursive step** (moving toward the base case), e.g., factorial $n! = n \times (n-1)!$.

Exam tip
If a Python function reaches its end without hitting a `return` statement, it implicitly returns **`None`**!

Common pitfalls
• Writing a recursive function without a reachable base case, causing `RecursionError: maximum recursion depth exceeded`.

Worked example
Problem: Trace `fact(4)` where:
```python
def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)
```
Solution:
• `fact(4)` = `4 * fact(3)` = `4 * 3 * fact(2)` = `4 * 3 * 2 * fact(1)` = `4 * 3 * 2 * 1` = **`24`**.

Checkpoint
Q: What is printed by the following Python code?
```python
def add(a, b=5):
    return a + b
print(add(3))
```
A) `3`
B) `8`
C) `TypeError`
D) `None`
Answer: B
Explain: `b` has a default parameter value of `5`, so `add(3)` computes `3 + 5 = 8`.

Worked example
Problem: Explain why `x` remains `10` outside `test()` in:
```python
x = 10
def test():
    x = 20
test()
print(x)
```
Solution:
• Inside `test()`, `x = 20` creates a new **local variable** `x` that shadows the global `x` without modifying it; outside `test()`, global `x` is still **`10`**.

Checkpoint
Q: What is the mandatory condition every recursive function must include to prevent infinite recursion?
A) A `global` variable
B) A `while True` loop
C) At least one **base case** that returns without recursing
D) A `try-except` block
Answer: C
Explain: A base case terminates the chain of recursive calls once the problem reaches its simplest subproblem.

Deep dive
• **Pure Functions vs Side Effects:** A function that computes and `return`s a result from its parameters without mutating global state is easier to test and reuse.
• **`*args` and Keyword Arguments:** Python lets callers pass arguments by name (`calc(rate=0.1, price=500)`), improving readability and avoiding positional mistakes.

Worked example
Problem: Write a Python function `is_prime(n)` that returns `True` if integer `n > 1` is prime, else `False`.
Solution:
```python
def is_prime(n):
    if n <= 1:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True
```

Checkpoint
Q: What value does a Python function return if it executes without encountering a `return` statement?
A) `0`
B) `False`
C) `None`
D) `""`
Answer: C
Explain: Any Python function that finishes without `return <expr>` implicitly returns `None`.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-5', 'al-nie-2017-ict-1-9', '9.1.5 Data Structures: Lists, Tuples, Sets, and Dictionaries', 'Indexing, slicing, list mutability & methods, immutable tuples, unique sets, key-value dictionaries, and 2D lists.', 'Core concept
• **List (`[10, 20, 30]`):** Ordered, **mutable**, allows duplicates. Supports negative indexing (`L[-1]` = last item), slicing (`L[1:3]`), `.append()`, `.insert()`, `.pop()`, `len()`.
• **Tuple (`(10, 20)`):** Ordered, **immutable** (cannot change elements after creation — faster & hashable).
• **Set (`{1, 2, 3}`):** Unordered, **unique elements only** (no duplicates); fast membership testing and set operations (`|`, `&`, `-`).
• **Dictionary (`{"id": 101, "name": "Nimal"}`):** Key-value pairs; keys must be unique & immutable; $O(1)$ average lookup by key.
• **2D Lists (Matrices):** Nested lists `grid[row][col]` with total elements $= \text{Rows} \times \text{Cols}$.

Exam tip
Python slicing `s[start:end]` includes `start` and **excludes `end`**! Also `a = b` on a list copies the *reference* (alias), whereas `a = b.copy()` creates a shallow copy.

Common pitfalls
• Modifying a `tuple` with `t[0] = 5` raises `TypeError` because tuples are immutable.

Formula lab
Title: 2D Array / Matrix Element Count
Formula: Elements = Rows × Cols
Op: mul
Out: Total Elements|cells
Var: Rows|Number of Rows|-|1|100|1|5
Var: Cols|Number of Columns|-|1|100|1|4

Worked example
Problem: Given `nums = [4, 7, 2, 9, 5]`, evaluate `nums[1:4]` and `nums[-2]`.
Solution:
• `nums[1:4]` takes indices `1, 2, 3` $\rightarrow$ **`[7, 2, 9]`**.
• `nums[-2]` is second from the end $\rightarrow$ **`9`**.

Checkpoint
Q: Which Python collection automatically removes duplicate values and is unordered?
A) `list`
B) `tuple`
C) `set`
D) `str`
Answer: C
Explain: A `set` stores only distinct elements; converting `set([1, 2, 2, 3])` yields `{1, 2, 3}`.

Worked example
Problem: Given `marks = {"Ali": 82, "Mala": 91}`, write Python to update `"Ali"` to `88` and safely retrieve `"Kasun"` with default `0`.
Solution:
• `marks["Ali"] = 88`
• `marks.get("Kasun", 0)` returns `0` without raising `KeyError`.

Checkpoint
Q: What happens when you execute `t = (1, 2, 3); t[1] = 9` in Python?
A) `t` becomes `(1, 9, 3)`
B) A `TypeError` is raised because tuples are immutable
C) `t` becomes `[1, 9, 3]`
D) `9` is appended to the end
Answer: B
Explain: Tuples do not support item assignment after creation.

Deep dive
• **Stack vs Queue (Abstract Data Types):**
  - *Stack (LIFO — Last-In, First-Out):* `push` (`list.append()`), `pop` (`list.pop()`). Used for function call stacks, Undo/Redo, and bracket matching.
  - *Queue (FIFO — First-In, First-Out):* `enqueue`, `dequeue` (`collections.deque.popleft()`). Used for printer queues and BFS.
• **List Comprehensions:** Compact Python syntax `[x * x for x in range(5)]` $\rightarrow$ `[0, 1, 4, 9, 16]`.

Worked example
Problem: Trace a Stack after operations: `push(10)`, `push(20)`, `pop()`, `push(30)`, `pop()`. What remains on the stack?
Solution:
• `push(10)` $\rightarrow$ `[10]`
• `push(20)` $\rightarrow$ `[10, 20]`
• `pop()` removes `20` $\rightarrow$ `[10]`
• `push(30)` $\rightarrow$ `[10, 30]`
• `pop()` removes `30` $\rightarrow$ **`[10]`**.

Checkpoint
Q: Which data structure follows **LIFO (Last-In, First-Out)** order, such as managing function calls and Undo history?
A) Queue
B) Stack
C) Set
D) Hash table
Answer: B
Explain: In a Stack, the most recently pushed item is always the first item popped.', 14, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-6', 'al-nie-2017-ict-1-9', '9.1.6 Searching and Sorting Algorithms', 'Linear Search vs Binary Search (preconditions and complexity) and Bubble Sort / Insertion Sort step-by-step tracing.', 'Core concept
• **Searching Algorithms:**
  - *Linear Search:* Checks elements sequentially from index `0`. Works on **unsorted** or sorted lists; worst-case $n$ comparisons ($O(n)$).
  - *Binary Search:* Repeatedly checks the **middle** element and halves the search space. Requires the list to be **sorted**! Worst-case $\approx \log_2 n$ comparisons ($O(\log n)$).
• **Sorting Algorithms:**
  - *Bubble Sort:* Repeatedly compares adjacent pairs and swaps if out of order; largest unsorted element "bubbles" to the end each pass. Simple, $O(n^2)$.
  - *Insertion Sort:* Builds sorted prefix one element at a time by shifting larger elements right. Fast on nearly-sorted data, $O(n^2)$.

Exam tip
Never apply **Binary Search** to an unsorted list — always check/state the prerequisite: **the list must be sorted first**!

Common pitfalls
• Miscounting passes in Bubble Sort: for $n$ elements, at most $n - 1$ passes are needed (and an early-exit `swapped = False` flag stops if already sorted).

Worked example
Problem: Perform **Pass 1** of Bubble Sort (ascending) on `[5, 1, 4, 2]`. Show every comparison/swap.
Solution:
• Compare `(5, 1)` $\rightarrow$ swap $\rightarrow$ `[1, 5, 4, 2]`
• Compare `(5, 4)` $\rightarrow$ swap $\rightarrow$ `[1, 4, 5, 2]`
• Compare `(5, 2)` $\rightarrow$ swap $\rightarrow$ `[1, 4, 2, 5]` (5 is now in its final position).

Checkpoint
Q: What is the **maximum** number of comparisons needed by **Binary Search** to search a sorted list of **1,024** items?
A) 1,024
B) 512
C) ~10–11 ($\log_2 1024 = 10$)
D) 100
Answer: C
Explain: Binary Search halves the search interval at each comparison; since $2^{10} = 1024$, at most ~10–11 comparisons are required.

Worked example
Problem: Trace Binary Search for target `23` in `[4, 9, 15, 23, 31, 42, 56]`.
Solution:
1. `low=0, high=6` $\rightarrow$ `mid=3` (`arr[3] == 23`) $\rightarrow$ **Found at index 3 in 1 comparison!**

Checkpoint
Q: Which searching algorithm works correctly even when the input array is completely **unsorted**?
A) Binary Search
B) Linear Search
C) Both work on unsorted arrays
D) Neither works
Answer: B
Explain: Linear Search inspects every element one by one regardless of order, whereas Binary Search relies on sorted ordering to discard half the array.

Deep dive
• **Algorithm Efficiency (Big-O intuition):**
  - *Linear Search:* $O(n)$ — doubling list size doubles worst-case time.
  - *Binary Search:* $O(\log n)$ — doubling a 1-million-item list adds just **1** extra comparison!
  - *Bubble / Insertion Sort:* $O(n^2)$ — doubling list size quadruples worst-case operations (whereas Merge/Quick Sort / Python''s `sorted()` Timsort run in $O(n \log n)$).

Worked example
Problem: Perform **Insertion Sort** on `[8, 3, 5, 2]` and show the array state after inserting each element.
Solution:
• Start `[8 | 3, 5, 2]`
• Insert `3`: `[3, 8 | 5, 2]`
• Insert `5`: `[3, 5, 8 | 2]`
• Insert `2`: **`[2, 3, 5, 8]`**.

Checkpoint
Q: If an array of size $n = 1,000$ takes $10^6$ steps under an $O(n^2)$ sorting algorithm, roughly how many steps are needed if $n$ doubles to $2,000$?
A) $2 \times 10^6$
B) $4 \times 10^6$
C) $1.1 \times 10^6$
D) $10^9$
Answer: B
Explain: For $O(n^2)$, doubling $n$ multiplies operations by $2^2 = 4$.', 14, 6, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-7', 'al-nie-2017-ict-1-9', '9.1.7 File Handling and Exception Handling in Python', 'Reading/writing text and CSV files with open() modes (r, w, a) and with-context manager; try/except/finally.', 'Core concept
• **File Handling:** Persists data on secondary storage after the program exits.
  - `open(filename, mode)`: `''r''` (read, error if missing), `''w''` (write, creates or **overwrites** existing file), `''a''` (append to end).
  - *Context manager:* `with open("data.txt", "r") as f:` automatically closes the file even if errors occur.
  - *Methods:* `f.read()`, `f.readline()`, `f.readlines()`, `f.write(text)`.
• **Exception Handling:** Prevents abrupt crashes on runtime errors (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`):
  `try: ... except ValueError: ... finally: ...`

Exam tip
Always warn about `''w''` mode: opening an existing file in `''w''` mode **immediately erases its previous contents**; use `''a''` to keep existing lines.

Common pitfalls
• Forgetting `f.close()` when not using `with open(...)` — buffered writes may never be flushed to disk!

Worked example
Problem: Write Python code using `with` to read `marks.txt` (one integer per line) and print their total, safely handling non-numeric lines.
Solution:
```python
total = 0
with open("marks.txt", "r") as f:
    for line in f:
        try:
            total += int(line.strip())
        except ValueError:
            pass
print(total)
```

Checkpoint
Q: Which file opening mode in Python creates a new file if it does not exist, or **erases existing contents** if it already exists?
A) `''r''`
B) `''w''`
C) `''a''`
D) `''x''`
Answer: B
Explain: Write mode (`''w''`) truncates existing files to zero length before writing; `''a''` appends without erasing.

Worked example
Problem: Why is `with open("log.txt", "a") as f:` preferred over `f = open("log.txt", "a")`?
Solution:
• The `with` statement guarantees `f.close()` is automatically called when the block exits, even if an exception is raised inside the block.

Checkpoint
Q: Which Python block always executes whether an exception occurred in `try` or not (often used to release resources)?
A) `except`
B) `else`
C) `finally`
D) `raise`
Answer: C
Explain: The `finally` block runs unconditionally after `try` and any matching `except` block.

Deep dive
• **CSV File Processing:** Python''s built-in `csv` module (`csv.reader`, `csv.DictReader`) handles commas inside quoted fields cleanly, unlike naive `line.split(",")`.
• **Catching Specific Exceptions:** Always catch specific exceptions (`except FileNotFoundError:`) rather than bare `except:` so unexpected bugs aren''t silently hidden.

Worked example
Problem: Write a Python snippet using `csv.DictReader` to print names of students in `students.csv` (`name,marks`) who scored `>= 75`.
Solution:
```python
import csv
with open("students.csv", "r", newline="") as f:
    for row in csv.DictReader(f):
        if int(row["marks"]) >= 75:
            print(row["name"])
```

Checkpoint
Q: Which exception is raised in Python when trying to open a non-existent file using `open("missing.txt", "r")`?
A) `ValueError`
B) `TypeError`
C) `FileNotFoundError`
D) `ZeroDivisionError`
Answer: C
Explain: Opening a missing path in `''r''` read mode raises `FileNotFoundError`.', 12, 7, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-9-1-8', 'al-nie-2017-ict-1-9', '9.1.8 Object-Oriented Programming (OOP) Concepts', 'Classes, Objects, Encapsulation, Inheritance, and Polymorphism with Python class examples.', 'Core concept
**OOP** models software around **objects** combining data (attributes) and behaviour (methods):
• **Class vs Object:** A *Class* is a blueprint (`class Student:`); an *Object* is a specific instance (`s1 = Student("Amal", 85)`).
• **Constructor (`__init__`):** Initialises object attributes when instantiated; `self` refers to the current instance.
• **4 Pillars of OOP:**
  1. *Encapsulation:* Bundling data + methods together and hiding internal state (`__balance` private attribute accessed via getters/setters).
  2. *Abstraction:* Exposing essential features while hiding complex internal implementation.
  3. *Inheritance:* A child/subclass (`class ScholarshipStudent(Student):`) inherits attributes/methods from a parent/superclass, enabling code reuse.
  4. *Polymorphism:* Different classes responding to the same method name in their own way (method overriding, e.g., `area()` on `Circle` vs `Rectangle`).

Exam tip
When writing Python classes, **every instance method** must take `self` as its first parameter!

Common pitfalls
• Confusing *Inheritance* ("is-a" relationship: `Dog` is an `Animal`) with *Composition* ("has-a" relationship: `Car` has an `Engine`).

Worked example
Problem: Define a Python `Rectangle` class with `width`, `height`, and an `area()` method, then compute the area of a `5 × 3` rectangle.
Solution:
```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height
    def area(self):
        return self.width * self.height

r = Rectangle(5, 3)
print(r.area())  # 15
```

Checkpoint
Q: Which OOP principle allows a `Dog` subclass and a `Cat` subclass to both implement a `speak()` method differently?
A) Encapsulation
B) Polymorphism
C) Normalisation
D) Compilation
Answer: B
Explain: Polymorphism ("many forms") lets different subclasses override a shared method interface with class-specific behaviour.

Worked example
Problem: Why is `self.__balance` marked private in a `BankAccount` class instead of allowing direct `acc.balance = -5000`?
Solution:
• **Encapsulation** protects data integrity: direct writes are blocked, forcing callers to use `withdraw(amount)` which validates `amount <= balance`.

Checkpoint
Q: In Python OOP, what is the special method `__init__` called, and when does it run?
A) Destructor; runs when the program exits
B) Constructor; runs automatically whenever a new object is instantiated from a class
C) Static helper; runs only when imported
D) Operator overload for addition
Answer: B
Explain: `__init__` initialises a newly created object''s attributes right after instantiation.

Deep dive
• **`super().__init__(...)`:** Inside a subclass constructor, `super()` calls the parent class constructor so inherited attributes are properly initialised without duplicating code.
• **Class Attributes vs Instance Attributes:** Class attributes are shared across all instances (`school_name = "Royal"`), whereas `self.name` belongs uniquely to each object.

Worked example
Problem: Extend `Person(name)` with a `Student(Person)` subclass adding `grade` using `super()`.
Solution:
```python
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, grade):
        super().__init__(name)
        self.grade = grade
```

Checkpoint
Q: Which OOP mechanism allows a subclass `SavingsAccount` to reuse `deposit()` and `balance` defined in its parent class `BankAccount`?
A) Polymorphism
B) Inheritance
C) Recursion
D) Abstraction only
Answer: B
Explain: Inheritance lets a child class derive attributes and methods from a parent class, promoting code reuse.', 13, 8, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-10-1-1', 'al-nie-2017-ict-1-10', '10.1.1 Web Architecture: HTTP, URLs, and Client-Server Model', 'WWW vs Internet, HTTP/HTTPS request-response, GET vs POST, status codes, URL anatomy, and static vs dynamic websites.', 'Core concept
• **Internet vs WWW:** The *Internet* is the global hardware network of interconnected networks; the *World Wide Web (WWW)* is a service running on the Internet using **HTTP/HTTPS** and hypertext documents.
• **URL Anatomy:** `https://www.nie.lk:443/syllabus/ict.pdf?lang=en#unit1` (Protocol + Domain/Host + Port + Path + Query string + Fragment).
• **HTTP Methods:**
  - *GET:* Requests data; parameters appear in the URL query string (bookmarkable, **never** send passwords via GET).
  - *POST:* Sends data inside the HTTP request body (used for logins, forms, file uploads).
• **HTTP Status Codes:** `200 OK`, `301/302 Redirect`, `403 Forbidden`, `404 Not Found`, `500 Internal Server Error`.
• **Static vs Dynamic Web:** Static serves fixed HTML files; Dynamic generates tailored HTML/JSON on the server (PHP/Node/Python + DB).

Exam tip
Always justify using **POST** (over **HTTPS**) for login forms: `GET` exposes passwords in browser history, server logs, and URL bars!

Common pitfalls
• Thinking HTTP is the same as the Internet: email (SMTP), SSH, and FTP also use the Internet without HTTP.

Worked example
Problem: A student visits `https://results.doenets.lk/exam` and sees `404 Not Found`, then clicks another link and gets `500 Internal Server Error`. Distinguish the two errors.
Solution:
• `404` (4xx Client Error): The server is reachable, but the requested URL path does not exist on the server.
• `500` (5xx Server Error): The request was valid, but an unhandled crash/bug occurred inside the server''s backend code.

Checkpoint
Q: Which HTTP method should be used when submitting a user''s password and credit card details in a web form?
A) `GET` over HTTP
B) `POST` over HTTPS
C) `HEAD`
D) `DELETE`
Answer: B
Explain: `POST` places form data in the request body rather than the URL, and HTTPS (TLS) encrypts the entire request in transit.

Worked example
Problem: Identify the Protocol, Hostname, Path, and Query Parameter in `https://api.example.lk/v1/papers?year=2025`.
Solution:
• Protocol: `https` | Hostname: `api.example.lk` | Path: `/v1/papers` | Query: `year=2025`.

Checkpoint
Q: Which HTTP status code indicates that a request succeeded and the requested resource was returned?
A) `200`
B) `301`
C) `404`
D) `503`
Answer: A
Explain: `200 OK` is the standard HTTP success status code.

Deep dive
• **DNS & Caching + CDNs:** Browsers, OSs, and ISPs cache DNS lookups (controlled by **TTL**) to speed up page loads; **CDNs (Content Delivery Networks)** like Cloudflare cache static assets at edge servers close to Sri Lankan users.
• **REST APIs & JSON:** Modern web apps exchange lightweight **JSON** (`{"id": 1, "name": "ICT"}`) over HTTP `GET/POST/PUT/DELETE` instead of reloading full HTML pages.

Worked example
Problem: How does a **CDN (Content Delivery Network)** make an educational app load faster for students in Jaffna and Galle?
Solution:
• Instead of every student fetching large PDFs/images from a single distant origin server in Europe/US, the CDN caches copies at nearby edge POPs (e.g., Colombo/Chennai), drastically lowering latency and origin server load.

Checkpoint
Q: Which lightweight text format (`{"subject": "ICT", "units": 13}`) is most commonly used by modern web APIs to exchange structured data?
A) BMP
B) JSON (JavaScript Object Notation)
C) WAV
D) EXE
Answer: B
Explain: JSON is human-readable, compact, and natively parsed by JavaScript, Python, and mobile apps.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-10-1-2', 'al-nie-2017-ict-1-10', '10.1.2 HTML5 Structure, Lists, Tables, Links, and Forms', 'Semantic HTML5 elements, headings, ordered/unordered lists, tables (rowspan/colspan), hyperlinks, media, and forms.', 'Core concept
**HTML (HyperText Markup Language)** defines the **structure and content** of a web page:
• **Document Skeleton:** `<!DOCTYPE html>`, `<html>`, `<head>` (`<title>`, `<meta charset="UTF-8">`), `<body>`.
• **Semantic Tags:** `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` (improve accessibility and SEO).
• **Lists & Tables:** `<ol>` (ordered), `<ul>` (unordered), `<li>`; `<table>`, `<tr>`, `<th>`, `<td>` with `colspan` and `rowspan`.
• **Links & Media:** `<a href="..." target="_blank">`, `<img src="..." alt="description">`.
• **Forms:** `<form action="/submit" method="POST">` containing `<input type="text|password|email|radio|checkbox|submit">`, `<select>`, `<textarea>`, `<label>`.

Exam tip
Remember: **`colspan="2"`** merges 2 cells *horizontally* across columns; **`rowspan="2"`** merges 2 cells *vertically* across rows! Also give radio buttons the **same `name`** attribute so only one can be selected.

Common pitfalls
• Writing `<img src="pic.jpg">` without `alt="..."` — fails accessibility for screen readers and exam marking schemes!

Worked example
Problem: Write an HTML table snippet with a header row `"Subject | Marks"` where `"Total"` spans 2 columns in the footer row.
Solution:
```html
<table border="1">
  <tr><th>Subject</th><th>Marks</th></tr>
  <tr><td>ICT</td><td>88</td></tr>
  <tr><td colspan="2">Total: 88</td></tr>
</table>
```

Checkpoint
Q: In an HTML form, how do you ensure that a user can select **only one** option among three radio buttons (Male / Female / Other)?
A) Give each radio button a different `id` only
B) Give all three `<input type="radio">` tags the **same `name`** attribute
C) Wrap them inside `<select>`
D) Use `type="checkbox"` instead
Answer: B
Explain: Radio buttons sharing the same `name` form a mutually exclusive group.

Worked example
Problem: Write an HTML hyperlink that opens `https://nie.lk` in a new browser tab.
Solution:
```html
<a href="https://nie.lk" target="_blank">Visit NIE</a>
```

Checkpoint
Q: Which HTML attribute on `<img>` provides fallback text if the image fails to load and is read aloud by screen readers?
A) `title`
B) `alt`
C) `src`
D) `href`
Answer: B
Explain: The `alt` (alternative text) attribute describes the image for accessibility and broken-image fallback.

Deep dive
• **HTML5 Input Types & Built-in Attributes:** `required`, `min="0"`, `max="100"`, `pattern="[0-9]{10}"`, `placeholder="..."`, `type="date"`, `type="email"` give zero-JS baseline validation.
• **Ordered vs Unordered vs Definition Lists:** `<ol>` (numbered steps), `<ul>` (bulleted items), `<dl>/<dt>/<dd>` (glossary terms & definitions).

Worked example
Problem: Write an HTML `<form>` input for a mandatory 10-digit Sri Lankan phone number using HTML5 validation attributes.
Solution:
```html
<label for="tel">Phone:</label>
<input id="tel" name="phone" type="tel" pattern="[0-9]{10}" placeholder="0771234567" required>
```

Checkpoint
Q: Which HTML table attributes merge cells **horizontally across columns** and **vertically down rows** respectively?
A) `rowspan` and `colspan`
B) `colspan` and `rowspan`
C) `merge` and `split`
D) `width` and `height`
Answer: B
Explain: `colspan` spans multiple columns horizontally; `rowspan` spans multiple rows vertically.', 14, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-10-1-3', 'al-nie-2017-ict-1-10', '10.1.3 CSS3 Styling and Responsive Layout', 'Inline/Internal/External CSS, selectors (element, .class, #id), specificity, Box Model, Flexbox/Grid, and media queries.', 'Core concept
**CSS (Cascading Style Sheets)** controls **visual presentation and layout**:
• **3 Ways to Apply CSS:**
  1. *External stylesheet (`<link rel="stylesheet" href="style.css">`):* Best practice — separates content from style and caches across pages.
  2. *Internal (`<style>` in `<head>`)*
  3. *Inline (`style="color:red;"`)* — highest specificity, hardest to maintain.
• **Selectors & Specificity:** `#id` (highest) > `.class` > `element` (`p`, `h1`).
• **CSS Box Model (inside $\rightarrow$ outside):** `Content` $\rightarrow$ `Padding` $\rightarrow$ `Border` $\rightarrow$ `Margin`.
• **Responsive Design:** Flexible units (`%`, `rem`, `vw`), **Flexbox** (`display: flex`), **CSS Grid**, and `@media (max-width: 600px) { ... }` queries for mobile screens.

Exam tip
Memorise the **CSS Box Model** order from inside out: **Content $\rightarrow$ Padding $\rightarrow$ Border $\rightarrow$ Margin**!

Common pitfalls
• Confusing `padding` (space *inside* the border, inherits background) with `margin` (transparent space *outside* the border separating neighbouring elements).

Worked example
Problem: An element has `p { color: blue; }`, `.note { color: green; }`, and `#hero { color: red; }`. What colour will `<p id="hero" class="note">` render?
Solution:
• **`red`**: `#id` selector has higher CSS specificity than `.class` and `element` selectors.

Checkpoint
Q: In the CSS Box Model, which property creates transparent space **outside** an element''s border to push neighbouring elements away?
A) `padding`
B) `margin`
C) `border-width`
D) `line-height`
Answer: B
Explain: `margin` is the outermost layer outside the border; `padding` is inside the border around the content.

Worked example
Problem: Why is an **External CSS** file strongly preferred over **Inline CSS** for a 20-page school website?
Solution:
• Changing the font or theme colour in one `style.css` file updates all 20 pages instantly, keeps HTML clean, and allows browsers to cache the stylesheet.

Checkpoint
Q: Which CSS feature applies different layout rules depending on the user''s screen width (e.g., mobile vs desktop)?
A) Box shadow
B) `@media` queries
C) `z-index`
D) `font-weight`
Answer: B
Explain: CSS media queries (`@media (max-width: 768px)`) enable responsive designs tailored to different viewport sizes.

Deep dive
• **Flexbox Quick Reference:** Setting `display: flex;` on a container aligns child items cleanly via `justify-content` (main axis: `center`, `space-between`) and `align-items` (cross axis: `center`).
• **CSS Cascade & Inheritance:** Text properties (`font-family`, `color`) inherit down to children; box properties (`border`, `margin`, `padding`) do not inherit.

Worked example
Problem: A `div` has `width: 200px; padding: 15px; border: 5px solid black; margin: 10px;` under default `box-sizing: content-box`. Calculate its total rendered width (border-to-border) and total space including margins.
Solution:
• Border-to-border width $= 200 + 2(15) + 2(5) = \mathbf{240\text{ px}}$.
• Including margins $= 240 + 2(10) = \mathbf{260\text{ px}}$.

Checkpoint
Q: Which CSS property makes a parent container lay out its direct children in a flexible horizontal row or vertical column?
A) `display: block;`
B) `display: flex;`
C) `position: fixed;`
D) `overflow: hidden;`
Answer: B
Explain: `display: flex;` activates Flexbox layout on the container, enabling responsive alignment and spacing.', 13, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-10-1-4', 'al-nie-2017-ict-1-10', '10.1.4 Client-Side Scripting with JavaScript', 'Variables (let/const), DOM manipulation (getElementById, querySelector), event listeners, and client-side form validation.', 'Core concept
**JavaScript (JS)** runs in the user''s browser to make web pages interactive without reloading:
• **Syntax Basics:** `let` (mutable block-scoped), `const` (constant reference), functions, arrays, objects.
• **DOM (Document Object Model):** Tree representation of HTML elements.
  - Select elements: `document.getElementById("msg")`, `document.querySelector(".btn")`.
  - Modify content/style: `el.textContent = "Saved!"`, `el.style.color = "green"`.
• **Events:** `onclick`, `onsubmit`, `onchange`, or `el.addEventListener("click", handler)`.
• **Client-Side Validation:** Gives instant UX feedback (e.g., empty field check) before submitting, reducing unnecessary server round-trips.

Exam tip
Always note that **client-side JS validation improves UX, NOT security** — the server must still re-validate all inputs because users can disable JS or send forged HTTP requests.

Common pitfalls
• Using `innerHTML` with untrusted user input creates **Cross-Site Scripting (XSS)** vulnerabilities; use `textContent` for plain text!

Worked example
Problem: Write a JavaScript snippet that reads `<input id="age">` when a button is clicked and displays `"Eligible"` if age $\ge 18$, else `"Too young"`, inside `<p id="out">`.
Solution:
```javascript
function checkAge() {
  const age = Number(document.getElementById("age").value);
  const out = document.getElementById("out");
  out.textContent = age >= 18 ? "Eligible" : "Too young";
}
```

Checkpoint
Q: What does **DOM** stand for in web development?
A) Data Object Memory
B) Document Object Model
C) Dynamic Output Module
D) Digital Order Management
Answer: B
Explain: The Document Object Model (DOM) represents the parsed HTML document as a tree of objects that JavaScript can read and modify dynamically.

Worked example
Problem: Why must a web application still validate form inputs on the server even after validating them in JavaScript?
Solution:
• JavaScript runs on the client machine, where an attacker can bypass or disable it; server-side validation is the only trusted security boundary.

Checkpoint
Q: Which JavaScript property safely inserts plain text into a DOM element without parsing HTML tags (preventing XSS)?
A) `innerHTML`
B) `textContent`
C) `document.write`
D) `eval`
Answer: B
Explain: `textContent` treats the string strictly as literal text, whereas `innerHTML` parses and executes embedded HTML/scripts.

Deep dive
• **`===` vs `==` in JavaScript:** `==` performs type coercion (`"5" == 5` is `true`!), whereas **`===` (strict equality)** checks both value *and* type (`"5" === 5` is `false`). Always prefer `===`!
• **Async Fetch API:** `fetch("/api/v1/subjects")` loads JSON data asynchronously in the background without refreshing the page (AJAX).

Worked example
Problem: Predict the result of `console.log(5 + "5", 5 === "5")` in JavaScript.
Solution:
• `5 + "5"` concatenates to **`"55"`** (string); `5 === "5"` evaluates to **`false`** (number vs string).

Checkpoint
Q: Which JavaScript operator checks **strict equality** (both value and data type must match)?
A) `=`
B) `==`
C) `===`
D) `!=`
Answer: C
Explain: `===` avoids unexpected automatic type coercion bugs by comparing both value and type.', 13, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-10-1-5', 'al-nie-2017-ict-1-10', '10.1.5 Server-Side Scripting (PHP) and Database Connectivity', 'Client-side vs Server-side execution, PHP basics ($_POST, $_GET, sessions), and connecting PHP to MySQL/MariaDB.', 'Core concept
• **Server-Side Scripting (PHP, Node.js, Python):** Code executes on the **web server** before HTML/JSON is sent to the browser — the user never sees server source code.
• **PHP Basics:**
  - Delimited by `<?php ... ?>`; variables start with `$` (`$name = "Sita";`).
  - Superglobals: `$_GET[''id'']`, `$_POST[''user'']`, `$_SESSION[''role'']`.
  - **Sessions:** Store logged-in user state securely on the server (identified by a session cookie ID).
• **Database Integration (PDO / MySQLi):**
  1. Connect to DB (`new PDO(...)`).
  2. Prepare parameterised SQL (`$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?")`).
  3. Execute & fetch rows to render dynamic HTML.

Exam tip
Contrast **Cookies** (stored in the user''s *browser*, small, user-visible) with **Sessions** (data stored on the *server*, only a random Session ID cookie is sent to the browser).

Common pitfalls
• Writing `echo $_POST[''name''];` directly without `htmlspecialchars(...)` exposes the site to **Reflected XSS**.

Worked example
Problem: Explain the step-by-step flow when a user submits a PHP login form connected to MySQL.
Solution:
1. Browser sends `POST /login.php` with `email` and `password` over HTTPS.
2. `login.php` prepares a parameterised `SELECT password_hash FROM users WHERE email = ?` query.
3. `password_verify($input_pw, $hash)` checks the hash.
4. If valid, `session_start(); $_SESSION[''uid''] = $id;` logs the user in and redirects to the dashboard.

Checkpoint
Q: Where is **PHP** source code executed in a dynamic web application?
A) Inside the user''s web browser
B) On the web server before the response is sent to the client
C) Inside the network router
D) In CSS stylesheets
Answer: B
Explain: PHP is a server-side language; the server executes the script, queries databases if needed, and sends the resulting HTML/JSON to the browser.

Worked example
Problem: Why does `$_POST` work better than `$_GET` for a student registration form with 15 fields?
Solution:
• `$_GET` appends all 15 fields to the URL (hitting URL length limits and exposing personal data in browser history), whereas `$_POST` sends arbitrarily large payloads cleanly in the HTTP request body.

Checkpoint
Q: In PHP, which superglobal array holds form values submitted with `method="POST"`?
A) `$_GET`
B) `$_POST`
C) `$_COOKIE`
D) `$_SERVER`
Answer: B
Explain: `$_POST` is an associative array containing key-value pairs sent in an HTTP POST request body.

Deep dive
• **Password Hashing in PHP:** Never use plain MD5/SHA-1 for passwords. Use `password_hash($pw, PASSWORD_DEFAULT)` (bcrypt/Argon2 with automatic random salt) and `password_verify($pw, $hash)`.
• **Output Escaping:** Always wrap database/user strings with `htmlspecialchars($str, ENT_QUOTES, ''UTF-8'')` before echoing into HTML to block XSS attacks.

Worked example
Problem: Why does `password_hash("secret123", PASSWORD_DEFAULT)` produce a **different** hash string each time it is called?
Solution:
• Because `password_hash()` automatically generates a fresh random cryptographic **salt** for every call and embeds it in the output string, defeating rainbow-table attacks.

Checkpoint
Q: Which PHP function neutralises special HTML characters like `<` and `>` before outputting user-supplied text to a browser (preventing XSS)?
A) `mysqli_connect()`
B) `htmlspecialchars()`
C) `session_destroy()`
D) `var_dump()`
Answer: B
Explain: `htmlspecialchars()` converts `<`, `>`, `&`, `"` into safe HTML entities so browsers display them as text rather than executing `<script>` tags.', 13, 5, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-11-1-1', 'al-nie-2017-ict-1-11', '11.1.1 IoT Architecture and Core Components', 'Sensors, Actuators, Microcontrollers (Arduino/ESP32) vs SBCs (Raspberry Pi), Connectivity, Cloud/Edge, and Applications.', 'Core concept
The **Internet of Things (IoT)** connects physical objects embedded with sensors, electronics, software, and network connectivity so they can sense, exchange data, and act autonomously.
• **4-Layer IoT Architecture:**
  1. *Perception / Sensing Layer:* Sensors (temperature DHT11, ultrasonic HC-SR04, PIR motion, LDR) & Actuators (relay, servo motor, buzzer).
  2. *Network / Connectivity Layer:* Wi-Fi, Bluetooth/BLE, Zigbee, LoRaWAN, 4G/5G, MQTT/HTTP.
  3. *Processing / Edge & Cloud Layer:* Data filtering, analytics, storage, rules engine.
  4. *Application Layer:* Smart home, precision agriculture, smart healthcare, industrial IoT (IIoT).
• **Arduino vs Raspberry Pi:** *Arduino/ESP32* are **Microcontrollers** (no full OS, single loop, real-time GPIO, ultra-low power); *Raspberry Pi* is a **Single-Board Computer (SBC)** running Linux (multitasking, camera/AI, higher power).

Exam tip
Compare **Sensor** (physical quantity $\rightarrow$ electrical/digital signal = *Input*) vs **Actuator** (electrical signal $\rightarrow$ physical movement/action = *Output*).

Common pitfalls
• Calling an Arduino Uno a "microprocessor computer like Raspberry Pi": Arduino Uno uses an 8-bit **microcontroller** (ATmega328P) without an OS.

Worked example
Problem: Design a smart poultry-coop ventilation system by identifying the Sensor, Controller, Actuator, and Cloud alert.
Solution:
• **Sensor:** DHT22 (temperature & humidity) + MQ-135 (ammonia gas).
• **Controller:** ESP32 microcontroller (Wi-Fi built-in).
• **Actuator:** Relay switching exhaust fans ON when temp > 32 °C.
• **Cloud/App:** Sends MQTT alert to farmer''s mobile app if fan fails.

Checkpoint
Q: Which device converts an electrical control signal from a microcontroller into physical action (such as opening a water valve)?
A) Sensor
B) Actuator
C) ADC
D) Router
Answer: B
Explain: Actuators (motors, solenoids, relays) perform physical actions in response to electrical signals, whereas sensors measure physical conditions.

Worked example
Problem: Why would you choose **ESP32** over **Raspberry Pi 4** for a battery-powered soil sensor node in a remote paddy field?
Solution:
• ESP32 supports deep-sleep modes consuming microamps/milliamps (lasting months on battery/solar) and has built-in Wi-Fi/BLE at a fraction of the cost, whereas a Raspberry Pi runs full Linux and drains batteries quickly.

Checkpoint
Q: Which category best describes a **Raspberry Pi** compared to an Arduino Uno?
A) Analog-only sensor
B) Single-Board Computer (SBC) capable of running a full Linux OS
C) Passive RFID tag
D) Network switch
Answer: B
Explain: Raspberry Pi has a microprocessor, RAM, GPU, and OS storage, making it a complete Single-Board Computer.

Deep dive
• **Analog vs Digital Sensors:** *Digital sensors* (PIR motion, DHT22, ultrasonic HC-SR04) output discrete pulses or serial digital data; *Analog sensors* (LDR voltage divider, LM35, soil moisture probe) output continuous voltages requiring an **ADC (Analog-to-Digital Converter)**.
• **Power & Relays:** Microcontrollers output tiny currents (~20–40 mA at 3.3–5 V); switching high-voltage AC appliances (pumps/fans) requires an opto-isolated **Relay module** or MOSFET driver.

Worked example
Problem: Why can''t an Arduino Uno pin (`5 V, 40 mA max`) directly power a `230 V AC` greenhouse water pump?
Solution:
• Connecting `230 V AC` directly would instantly destroy the microcontroller and risk electrocution; a low-voltage **Relay module** (or contactor) isolates the 5 V logic circuit while switching the 230 V AC load safely.

Checkpoint
Q: What electronic component allows a 5 V microcontroller pin to safely switch a high-power 230 V AC fan or pump ON and OFF?
A) LDR
B) Relay module
C) Potentiometer
D) Ultrasonic sensor
Answer: B
Explain: A relay uses a low-voltage control signal (electromagnet or solid-state optocoupler) to isolate and switch a high-voltage circuit.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-11-1-2', 'al-nie-2017-ict-1-11', '11.1.2 Arduino Programming, Digital/Analog I/O, and PWM', 'setup() and loop(), pinMode, digitalRead/Write, analogRead (10-bit ADC 0–1023), and PWM analogWrite (0–255).', 'Core concept
• **Arduino Sketch Structure:**
  - `void setup()`: Runs **once** at power-on/reset (configures `pinMode(pin, INPUT/OUTPUT)`, `Serial.begin(9600)`).
  - `void loop()`: Repeats continuously forever.
• **Digital I/O:** `HIGH` (`1`, 5 V / 3.3 V) or `LOW` (`0`, 0 V) via `digitalRead(pin)` and `digitalWrite(pin, val)`.
• **Analog Input (`analogRead`):** Built-in **10-bit ADC** maps `0–5 V` into integer values **`0–1023`** ($2^{10} = 1024$ levels).
• **PWM (`analogWrite`):** Simulates analog output (e.g., LED dimming, motor speed) on `~` pins using **Pulse Width Modulation** with 8-bit duty cycle **`0–255`**.

Exam tip
Memorise the two Arduino ranges: **`analogRead` = `0–1023` (10-bit)**; **`analogWrite` (PWM) = `0–255` (8-bit)**!

Common pitfalls
• Forgetting `pinMode(ledPin, OUTPUT);` inside `setup()`, leaving the pin in high-impedance `INPUT` mode so the LED barely glows.

Worked example
Problem: On a 5 V Arduino Uno, a temperature sensor outputs $2.5\text{ V}$. What integer value does `analogRead(A0)` return?
Solution:
• $\text{ADC value} = \frac{2.5\text{ V}}{5.0\text{ V}} \times 1023 \approx \mathbf{512}$.

Checkpoint
Q: In an Arduino sketch, which function executes **only once** when the board powers up or resets?
A) `loop()`
B) `setup()`
C) `main()`
D) `analogWrite()`
Answer: B
Explain: `setup()` runs once for initialisation (`pinMode`, `Serial.begin`), and `loop()` repeats indefinitely thereafter.

Worked example
Problem: Write an Arduino snippet that turns ON an LED on pin `13` when an LDR on `A0` reads `< 300` (dark), else turns it OFF.
Solution:
```cpp
void setup() { pinMode(13, OUTPUT); }
void loop() {
  int light = analogRead(A0);
  digitalWrite(13, light < 300 ? HIGH : LOW);
}
```

Checkpoint
Q: What is the valid range of duty-cycle values passed to `analogWrite(pin, value)` for PWM on an Arduino Uno?
A) `0` to `1`
B) `0` to `255`
C) `0` to `1023`
D) `-128` to `+127`
Answer: B
Explain: Arduino''s `analogWrite` uses an 8-bit PWM timer accepting `0` (0% duty cycle) through `255` (100% duty cycle).

Deep dive
• **Debouncing Pushbuttons:** Mechanical switches bounce electrically for ~5–20 ms when pressed, causing multiple false triggers; adding a short `delay(50)` or timestamp check debounces the input.
• **`delay()` vs `millis()`:** `delay(1000)` freezes the entire CPU for 1 second (missing button presses/sensors); non-blocking timing with `millis()` lets multiple tasks run smoothly.

Worked example
Problem: An Arduino reads `analogRead(A1)` as `204` on a 5 V reference. Calculate the approximate input voltage.
Solution:
• $V_{\text{in}} = \frac{204}{1023} \times 5.0\text{ V} \approx \mathbf{1.0\text{ V}}$.

Checkpoint
Q: Why is non-blocking timing with `millis()` preferred over `delay(5000)` in multi-sensor IoT sketches?
A) `delay()` resets all variables to zero
B) `delay()` pauses the entire microcontroller so it cannot read other sensors or respond to buttons during that interval
C) `millis()` increases ADC resolution to 16 bits
D) `delay()` disables `setup()`
Answer: B
Explain: `delay()` blocks execution completely, whereas comparing `millis()` timestamps lets other sensor checks run continuously.', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-11-1-3', 'al-nie-2017-ict-1-11', '11.1.3 IoT Communication Protocols: MQTT, HTTP, BLE, and LoRa', 'Comparing MQTT (publish-subscribe) vs HTTP, and short/long-range wireless options (Wi-Fi, BLE, Zigbee, LoRaWAN).', 'Core concept
• **MQTT (Message Queuing Telemetry Transport):** Lightweight **Publish–Subscribe** protocol over TCP/IP designed for constrained IoT devices.
  - Sensors *publish* to a topic (e.g., `farm/soil1/moisture`); dashboards/actuators *subscribe* to that topic via a central **MQTT Broker**. Very low header overhead (2 bytes) compared to HTTP.
• **Wireless Technologies:**
  - *Wi-Fi:* High bandwidth, medium range (~50 m), high power draw.
  - *BLE (Bluetooth Low Energy):* Short range (~10–30 m), ultra-low power (wearables).
  - *Zigbee:* Low power, mesh networking (smart home bulbs).
  - *LoRaWAN:* Long range (5–15 km), very low data rate, ultra-low power (rural agriculture/wildlife tracking).

Exam tip
Always highlight **MQTT''s Publish–Subscribe** model with a **Broker**, which decouples sensors from consumers and saves battery/bandwidth compared to polling HTTP servers.

Common pitfalls
• Choosing Wi-Fi for a 10 km remote forest sensor: Wi-Fi has too short a range and drains batteries quickly — **LoRaWAN** or cellular NB-IoT fits instead.

Worked example
Problem: A smart-city project deploys 500 air-quality sensors running on small batteries across 8 km. Recommend both the **wireless link** and **application protocol**, justifying each.
Solution:
• **Wireless:** **LoRaWAN** — covers kilometres with minimal battery power for small periodic sensor packets.
• **Protocol:** **MQTT** — lightweight publish-subscribe messaging minimises airtime and power per transmission.

Checkpoint
Q: In an **MQTT** IoT architecture, what component receives published messages from sensors and routes them to subscribed clients?
A) DNS Server
B) MQTT Broker
C) DHCP Relay
D) Web Browser
Answer: B
Explain: The MQTT Broker decouples publishers and subscribers by filtering incoming topic messages and forwarding them to active subscribers.

Worked example
Problem: Contrast **HTTP polling** vs **MQTT** for instant door-alarm notifications.
Solution:
• With HTTP polling, the phone must repeatedly ask the server "is the door open?" every second (wasting bandwidth/battery).
• With MQTT, the sensor publishes `home/door = OPEN` once, and the broker pushes it immediately to the subscribed phone.

Checkpoint
Q: Which wireless technology is specifically designed for **long-range (kilometres), low-data-rate, battery-powered** IoT sensors?
A) Infrared
B) LoRaWAN
C) NFC
D) USB 3.0
Answer: B
Explain: LoRaWAN (Long Range Wide Area Network) trades high throughput for multi-kilometre range and multi-year battery life.

Deep dive
• **MQTT Quality of Service (QoS):**
  - *QoS 0:* At most once ("fire and forget" — fastest, no ACK).
  - *QoS 1:* At least once (guaranteed delivery via PUBACK, possible duplicate).
  - *QoS 2:* Exactly once (4-step handshake — slowest, critical billing/alarms).
• **Topic Wildcards:** `+` matches a single topic level (`farm/+/temp`); `#` matches multi-level subtopics (`farm/#`).

Worked example
Problem: A dashboard subscribes to `school/lab1/#`. Which of these published topics will it receive: (a) `school/lab1/temp`, (b) `school/lab1/ac/power`, (c) `school/lab2/temp`?
Solution:
• Receives **(a)** and **(b)** (`#` matches zero or more sub-levels under `lab1`); does **not** receive (c) (`lab2`).

Checkpoint
Q: Which MQTT Quality of Service level guarantees a message is delivered **at least once** using acknowledgement packets?
A) QoS 0
B) QoS 1
C) QoS -1
D) HTTP GET
Answer: B
Explain: QoS 1 retries transmission until the receiver acknowledges (`PUBACK`), ensuring at-least-once delivery.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-11-1-4', 'al-nie-2017-ict-1-11', '11.1.4 IoT Security, Privacy, and Edge Computing', 'IoT attack vectors (default passwords, botnets like Mirai), encryption/firmware updates, and Edge vs Cloud processing.', 'Core concept
• **IoT Security Risks:** Many IoT devices ship with hardcoded/default passwords, unencrypted HTTP/MQTT traffic, and no automatic firmware updates — attackers hijack them into **Botnets** (e.g., Mirai) for massive DDoS attacks.
• **Mitigations:** Change default credentials, isolate IoT devices on a separate **VLAN**, enforce **TLS** (HTTPS / MQTTS), sign **OTA (Over-The-Air)** firmware updates, and disable unused ports.
• **Edge vs Cloud Computing:** *Edge computing* processes sensor data locally (on a gateway/Raspberry Pi) before sending summaries to the Cloud — reducing **latency**, **bandwidth cost**, and preserving privacy.

Exam tip
When asked why **Edge Computing** helps autonomous vehicles or factory robots, cite **ultra-low latency** (cannot wait for a cloud round-trip!) and **offline resilience**.

Common pitfalls
• Assuming a smart camera inside a home LAN is safe without updates: UPnP/cloud tunnels or compromised Wi-Fi still expose unpatched devices.

Worked example
Problem: A factory installs 50 high-speed cameras checking bottle caps on a conveyor belt moving at 20 bottles/sec. Why should defect detection run on an **Edge AI** box instead of a remote Cloud server?
Solution:
• Uploading 50 HD video streams continuously to the cloud would saturate factory Internet bandwidth, and network latency (~100 ms) would be too slow to trigger the ejector arm before the defective bottle passes. Edge processing reacts in milliseconds locally.

Checkpoint
Q: What is the primary risk when thousands of smart home cameras are deployed with unchanged factory-default admin passwords?
A) Faster battery charging
B) Attackers can compromise them into a **botnet** to launch DDoS attacks and spy on users
C) Higher Wi-Fi frequency
D) Automatic TLS encryption
Answer: B
Explain: Automated scanners hijack IoT devices with default credentials, enrolling them into DDoS botnets (such as Mirai).

Worked example
Problem: State two security best practices when deploying IoT devices in a school or office network.
Solution:
1. Place all IoT devices on a segmented **IoT VLAN** separated from staff/finance servers.
2. Enforce unique strong passwords, encrypted protocols (MQTTS/HTTPS), and timely firmware updates.

Checkpoint
Q: Processing sensor data locally on a nearby gateway before sending only alerts or summaries to remote servers is called:
A) Batch printing
B) Edge computing
C) Circuit switching
D) Defragmentation
Answer: B
Explain: Edge computing performs computation close to the data source to lower latency, bandwidth consumption, and cloud dependency.

Deep dive
• **Device Identity & OTA Security:** Cryptographically signed **OTA (Over-The-Air)** updates verify firmware authenticity before flashing, preventing attackers from uploading malicious firmware to remote sensors.
• **Data Minimisation & Privacy:** Edge filtering strips raw video/audio locally and transmits only anonymised counts or alerts (e.g., `"People count: 14"` instead of raw CCTV video).

Worked example
Problem: A smart classroom uses a camera to count student attendance. How can **Edge Processing** protect student privacy?
Solution:
• An Edge AI processor counts faces locally inside the classroom camera/gateway and immediately discards video frames, sending only `{room: "12A", count: 38}` to the cloud server.

Checkpoint
Q: Why must **OTA firmware updates** for IoT devices be cryptographically signed?
A) To double Wi-Fi speed
B) To ensure devices only install authentic firmware from the trusted manufacturer and reject tampered code
C) To convert analog signals to digital
D) To bypass TLS encryption
Answer: B
Explain: Digital signatures on firmware images verify integrity and authenticity before the bootloader flashes them.', 11, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-12-1-1', 'al-nie-2017-ict-1-12', '12.1.1 e-Commerce Models and Digital Marketplaces', 'B2C, B2B, C2C, C2B, B2G models, pure-play vs click-and-mortar, and benefits/challenges of e-Commerce.', 'Core concept
• **e-Commerce Models:**
  - *B2C (Business-to-Consumer):* Online retail stores selling directly to individuals (Daraz, Amazon).
  - *B2B (Business-to-Business):* Wholesalers/manufacturers trading bulk supplies via EDI/portals (Alibaba).
  - *C2C (Consumer-to-Consumer):* Individuals buying/selling via platforms (ikman.lk, eBay).
  - *C2B (Consumer-to-Business):* Freelancers/influencers offering services or content to companies (Fiverr, Upwork).
• **Business Presence:** *Brick-and-mortar* (physical only), *Pure-play* (online only), *Click-and-mortar* (both physical stores and online store).
• **Benefits:** 24/7 global reach, lower showroom overhead, personalised recommendations; **Challenges:** delivery logistics, trust/fraud, digital divide, return handling.

Exam tip
Distinguish **e-Commerce** (buying/selling goods and services online) from **e-Business** (broader use of ICT across *all* business processes: CRM, SCM, HR, ERP, plus e-Commerce).

Common pitfalls
• Labelling a freelance designer selling logos to a corporation on Fiverr as B2C — that is **C2B** (Consumer-to-Business)!

Worked example
Problem: Classify: (a) A Sri Lankan tea exporter selling 500 kg containers to a UK supermarket chain via an online trade portal; (b) A student selling a used laptop to another individual on ikman.lk.
Solution:
• (a) **B2B** (Business-to-Business).
• (b) **C2C** (Consumer-to-Consumer).

Checkpoint
Q: A Sri Lankan software freelancer builds a website for a foreign company through Upwork. Which e-Commerce model does this represent?
A) B2C
B) B2B
C) C2B (Consumer-to-Business)
D) G2C
Answer: C
Explain: An individual consumer/freelancer provides value/services directly to a business organisation in C2B.

Worked example
Problem: Why do many Sri Lankan supermarket chains adopt a **Click-and-Mortar** strategy instead of pure-play online only?
Solution:
• Physical outlets serve as trusted pickup/return hubs and local micro-warehouses for fast cold-chain delivery, while the online app captures convenience shoppers.

Checkpoint
Q: Which term encompasses all digitally enabled internal and external business operations (including ERP, SCM, CRM, and online sales)?
A) Pure-play retail
B) e-Business
C) Telecommuting
D) Phishing
Answer: B
Explain: e-Business is the umbrella term covering internal/external ICT-driven business processes, of which e-Commerce is the commercial transaction subset.

Deep dive
• **Dropshipping & Marketplace Models:** In *Dropshipping*, the online storefront takes orders and forwards them to a third-party supplier who ships directly to the customer (zero warehouse stock, lower margin, less shipping control).
• **Omnichannel Commerce:** Seamlessly unifies web, mobile app, social commerce, and physical stores (e.g., "buy online, pick up in-store").

Worked example
Problem: Contrast a **Marketplace platform** (like Daraz or eBay) with an **independent single-brand online store**.
Solution:
• A **Marketplace** brings instant traffic, payment infrastructure, and buyer trust, but charges commissions and exposes you next to competitors; an **independent store** builds direct brand loyalty and customer data ownership without per-sale platform fees.

Checkpoint
Q: Which business model allows an online seller to list products without holding physical inventory, forwarding orders directly to a wholesaler for shipping?
A) Brick-and-mortar retail
B) Dropshipping
C) ERP integration
D) Parallel changeover
Answer: B
Explain: Dropshipping outsources warehousing and fulfilment directly to suppliers/manufacturers.', 12, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-12-1-2', 'al-nie-2017-ict-1-12', '12.1.2 Electronic Payment Systems and Security', 'Credit/debit cards, Payment Gateways, Digital Wallets (eZ Cash, LankaQR), Cryptocurrency basics, and 3-D Secure/OTP.', 'Core concept
• **Electronic Payment Methods:**
  - *Credit/Debit Cards:* Processed via a **Payment Gateway** (encrypts card data and communicates with acquiring/issuing banks).
  - *Mobile Wallets & QR:* LankaQR, FriMi, eZ Cash — fast scan-to-pay via smartphone.
  - *Electronic Funds Transfer (EFT / CEFTS / JustPay):* Direct bank-to-bank instant settlement.
  - *Cryptocurrency:* Decentralised digital currency using **Blockchain** ledger (high volatility, irreversible transactions).
• **Payment Security:** **HTTPS/TLS** encryption, **PCI-DSS** compliance, **Tokenisation** (replacing real card numbers with one-time tokens), and **Two-Factor Authentication (3-D Secure OTP / Biometrics)**.

Exam tip
Know the role of a **Payment Gateway**: it acts as the secure encrypted bridge between the merchant''s website and the banking card network so the merchant never needs to store raw card CVVs.

Common pitfalls
• Confusing *Debit Card* (deducts directly from your existing bank balance) with *Credit Card* (borrows from a bank credit line billed monthly).

Worked example
Problem: When paying online with a Visa card, you receive a 6-digit SMS OTP from your bank (3-D Secure). Which security vulnerability does this prevent?
Solution:
• Even if a thief steals or photographs your card number, expiry date, and CVV, they cannot complete the online transaction without physical access to your mobile phone for the **One-Time Password (2FA)**.

Checkpoint
Q: Which component securely encrypts a customer''s card details on an e-Commerce checkout page and routes authorisation to the acquiring bank?
A) DNS resolver
B) Payment Gateway
C) Web crawler
D) Static HTML file
Answer: B
Explain: A Payment Gateway authorises and encrypts card/wallet payments between the merchant storefront and the banking network.

Worked example
Problem: Give one advantage and one risk of accepting **Cryptocurrency** for an online store.
Solution:
• *Advantage:* Borderless low-fee transfers without intermediary banks or chargebacks.
• *Risk:* Extreme price volatility and irreversible loss if private keys are stolen.

Checkpoint
Q: What security practice replaces a customer''s actual 16-digit card number with a meaningless surrogate value for recurring billing?
A) Plaintext caching
B) Tokenisation
C) Defragmentation
D) Phishing
Answer: B
Explain: Tokenisation ensures that even if a merchant''s database is breached, attackers only find useless tokens rather than real card PANs.

Deep dive
• **Chargebacks & Escrow:** *Escrow* holds buyer funds safely until delivery is confirmed (reducing C2C fraud); *Chargebacks* protect cardholders against unauthorised or undelivered purchases.
• **QR Interoperability (LankaQR):** A unified national QR standard allowing customers using *any* participating Sri Lankan bank app or wallet to scan one merchant QR code.

Worked example
Problem: How does **Escrow** protect both buyer and seller on a C2C marketplace?
Solution:
• The buyer pays the platform''s escrow account (not the seller directly). The seller ships knowing funds are secured; the platform releases money to the seller only after the buyer confirms receipt or tracking confirms delivery.

Checkpoint
Q: Why was a unified standard like **LankaQR** introduced for mobile payments?
A) So merchants need only one QR code that works across any participating bank or mobile wallet app
B) To replace HTTPS encryption
C) To eliminate bank accounts
D) To slow down settlement
Answer: A
Explain: Interoperable QR standards let customers pay seamlessly from any supported banking/wallet app using a single merchant QR.', 12, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-12-1-3', 'al-nie-2017-ict-1-12', '12.1.3 Enterprise Systems: ERP, CRM, and SCM', 'How ERP integrates Finance/HR/Inventory, how CRM manages customer lifecycle, and how SCM optimises supply chains.', 'Core concept
• **ERP (Enterprise Resource Planning):** A single integrated software suite sharing **one central database** across Finance, HR, Manufacturing, Inventory, and Sales (e.g., SAP, Odoo) — eliminates departmental data silos.
• **CRM (Customer Relationship Management):** Tracks customer interactions, sales leads, support tickets, and purchase history to improve retention and targeted marketing.
• **SCM (Supply Chain Management):** Coordinates material, information, and financial flows from raw-material suppliers $\rightarrow$ manufacturers $\rightarrow$ distributors $\rightarrow$ customers (Just-In-Time inventory, demand forecasting).

Exam tip
Contrast **ERP vs CRM vs SCM**:
- **ERP** = *Internal* cross-department integration (HR, Finance, Stock).
- **CRM** = *Customer-facing* sales, marketing, and support.
- **SCM** = *Supplier-to-customer* logistics and procurement.

Common pitfalls
• Thinking small companies can adopt a massive ERP overnight without **Business Process Re-engineering (BPR)** — ERP projects fail when staff resist changing legacy workflows.

Worked example
Problem: A garment factory faces delays because its Purchasing department doesn''t know when Warehouse fabric stock drops, and Accounting manually re-types paper invoices. How does an **ERP** solve this?
Solution:
• ERP uses a unified database: when Warehouse logs fabric usage, Purchasing automatically sees low-stock reorder alerts and Accounting receives matched digital purchase orders without duplicate data entry.

Checkpoint
Q: Which enterprise system focuses on managing sales pipelines, customer support history, and personalised loyalty campaigns?
A) SCM
B) CRM (Customer Relationship Management)
C) BIOS
D) CAD
Answer: B
Explain: CRM centralises all customer touchpoints to boost customer satisfaction, retention, and sales conversion.

Worked example
Problem: How does **RFID / Barcode tracking** improve a company''s **Supply Chain Management (SCM)**?
Solution:
• Real-time scanning at warehouses and trucks gives instant visibility into stock levels and shipment locations, preventing stockouts and overstocking.

Checkpoint
Q: Why does implementing an **ERP** system eliminate data duplication across HR, Finance, and Inventory?
A) It deletes old customer records daily
B) All modules read and write to a single shared central database
C) It converts all data into PDFs
D) It disables user logins
Answer: B
Explain: An ERP replaces separate departmental databases with one unified schema so updates in one department are immediately visible across the organisation.

Deep dive
• **Bullwhip Effect in SCM:** Small retail demand fluctuations amplify into huge inventory swings upstream when suppliers lack shared real-time visibility; **SCM** + EDI/POS sharing dampens this effect.
• **Cloud ERP vs On-Premise ERP:** Cloud SaaS ERP (Odoo Online, NetSuite) lowers upfront server cost and speeds deployment, while On-Premise offers maximum customisation and local data control.

Worked example
Problem: Explain how **Just-In-Time (JIT)** inventory inside an SCM system reduces warehouse costs, and name one risk of JIT.
Solution:
• *Benefit:* Raw materials arrive right as needed for production, slashing storage rent, spoilage, and tied-up capital.
• *Risk:* A single port strike or supplier delay can halt the entire factory line since buffer stock is minimal.

Checkpoint
Q: In Supply Chain Management, what is the **Bullwhip Effect**?
A) Increasing server clock speeds
B) Small retail demand changes causing progressively larger order fluctuations upstream across wholesalers and manufacturers
C) Encrypting invoices with AES
D) Deleting inactive CRM leads
Answer: B
Explain: Without shared real-time POS/inventory data, each supply-chain tier overreacts to demand shifts, magnifying stock swings upstream.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-12-1-4', 'al-nie-2017-ict-1-12', '12.1.4 Digital Marketing, Analytics, and Business Intelligence', 'SEO, SEM/PPC, social media marketing, conversion tracking, and Business Intelligence (BI) dashboards.', 'Core concept
• **Digital Marketing Channels:**
  - *SEO (Search Engine Optimisation):* Improving organic (unpaid) search ranking via quality content, fast loading, mobile friendliness, and semantic HTML.
  - *SEM / PPC (Pay-Per-Click):* Paid search ads where advertisers pay only when a user clicks.
  - *Social Media & Email Marketing:* Targeted audience engagement and retention.
• **Web Analytics:** Measuring traffic, Bounce Rate, Click-Through Rate (CTR), and Conversion Rate to optimise ROI.
• **Business Intelligence (BI):** Turning historical operational data (Data Warehouse + OLAP) into interactive visual dashboards, trend forecasts, and KPIs for management.

Exam tip
Always distinguish **SEO** (free/organic ranking improvements) from **SEM/PPC** (paid ad placement in search results).

Common pitfalls
• Measuring marketing success solely by "likes" or page views instead of **Conversion Rate** (percentage of visitors who actually purchase or sign up).

Worked example
Problem: An online bookstore spends LKR 20,000 on a PPC ad campaign that gets 1,000 clicks and 50 book purchases. Calculate the Cost Per Click (CPC) and Conversion Rate.
Solution:
• $\text{CPC} = \frac{20,000}{1,000} = \mathbf{\text{LKR } 20\text{ per click}}$.
• $\text{Conversion Rate} = \frac{50}{1,000} \times 100\% = \mathbf{5\%}$.

Checkpoint
Q: Which digital marketing practice focuses on optimising page titles, load speed, and content quality to rank higher in **unpaid** Google search results?
A) PPC advertising
B) SEO (Search Engine Optimisation)
C) Spamming
D) Phishing
Answer: B
Explain: SEO improves organic visibility in search engines without paying per click.

Worked example
Problem: How does a **Data Warehouse** differ from an operational **OLTP database** in Business Intelligence?
Solution:
• An OLTP database handles fast daily reads/writes (current orders); a **Data Warehouse** aggregates historical data from multiple sources over years, optimised for read-heavy analytical queries and BI dashboards.

Checkpoint
Q: In web analytics, what does **Conversion Rate** measure?
A) Speed of converting PNG images to JPEG
B) Percentage of website visitors who complete a desired goal (e.g., purchase or registration)
C) Number of server crashes per hour
D) Bandwidth in Mbps
Answer: B
Explain: Conversion rate evaluates how effectively site traffic turns into measurable business outcomes.

Deep dive
• **A/B Testing:** Showing Version A (blue button) to 50% of visitors and Version B (green button) to 50% to statistically measure which yields a higher Conversion Rate.
• **KPIs (Key Performance Indicators):** Quantifiable metrics aligned with goals — e.g., Customer Acquisition Cost (CAC), Customer Lifetime Value (CLV), Churn Rate, and Cart Abandonment Rate.

Formula lab
Title: Cost Per Click (CPC) Calculator
Formula: CPC = Spend / Clicks
Op: div
Out: Cost Per Click (CPC)|LKR
Var: Spend|Ad Campaign Spend (LKR)|LKR|1000|100000|1000|20000
Var: Clicks|Total Ad Clicks|-|50|5000|50|1000

Worked example
Problem: An e-Commerce store runs an A/B test on its checkout page: Design A gets 32 orders from 1,000 visitors; Design B gets 48 orders from 1,000 visitors. Which design wins and by how many percentage points?
Solution:
• Design A Conversion = $3.2\%$; Design B Conversion = $4.8\%$.
• **Design B wins** by **$1.6$ percentage points** (a 50% relative lift in conversions).

Checkpoint
Q: Showing two variations of a landing page simultaneously to random halves of website visitors to see which generates more sign-ups is called:
A) Regression testing
B) A/B testing
C) Normalisation
D) Unit testing
Answer: B
Explain: A/B testing uses controlled split traffic and conversion metrics to make data-driven UI/marketing decisions.', 11, 4, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-13-1-1', 'al-nie-2017-ict-1-13', '13.1.1 Cloud Computing and Virtualisation', 'IaaS, PaaS, SaaS service models; Public, Private, Hybrid clouds; Virtual Machines vs Containers; scalability and pay-as-you-go.', 'Core concept
**Cloud Computing** delivers on-demand computing resources (servers, storage, databases, software) over the Internet with **elastic scalability** and **pay-as-you-go** pricing.
• **Service Models (Shared Responsibility):**
  - *IaaS (Infrastructure as a Service):* Rent virtual servers, storage, networks; user manages OS & apps (AWS EC2, Google Compute Engine).
  - *PaaS (Platform as a Service):* Rent runtime/deployment platform; user only writes code & data (Cloudflare Workers, Heroku, Firebase).
  - *SaaS (Software as a Service):* Ready-to-use software via browser (Google Workspace, Microsoft 365, Zoom).
• **Deployment Models:** *Public Cloud* (shared multi-tenant), *Private Cloud* (dedicated to one organisation), *Hybrid Cloud* (combines sensitive on-prem/private with elastic public cloud).
• **Virtualisation:** Hypervisor runs multiple isolated **Virtual Machines (VMs)** on one physical server, maximising hardware utilisation.

Exam tip
Use the "Pizza analogy" to keep **IaaS / PaaS / SaaS** straight: IaaS = renting the kitchen; PaaS = ordering pizza dough/delivery; SaaS = dining out at the restaurant!

Common pitfalls
• Thinking cloud data has "no physical location": cloud data lives in physical **data centres** subject to local jurisdiction/data protection laws.

Worked example
Problem: Classify: (a) A school using Google Docs for teachers, (b) A startup deploying its Python API onto Heroku without managing Linux patches, (c) A bank renting raw cloud VMs to install its own custom OS.
Solution:
• (a) **SaaS** | (b) **PaaS** | (c) **IaaS**.

Checkpoint
Q: Which cloud service model lets developers deploy application code without managing the underlying operating system, servers, or runtime patches?
A) IaaS
B) PaaS (Platform as a Service)
C) SaaS
D) On-premise bare metal
Answer: B
Explain: PaaS abstracts away OS and server administration so developers focus strictly on application code and data.

Worked example
Problem: Why does an e-Commerce site hosting a Black Friday flash sale prefer **Cloud auto-scaling** over buying 10 extra physical servers?
Solution:
• Physical servers sit idle 95% of the year (**over-provisioning waste**). Cloud auto-scaling adds capacity for the 2-day traffic spike and scales back down afterwards, paying only for actual usage.

Checkpoint
Q: Which cloud deployment model keeps sensitive core banking records on an internal private infrastructure while bursting public web traffic to AWS/GCP?
A) Pure Public Cloud
B) Hybrid Cloud
C) Community Cloud only
D) Personal LAN
Answer: B
Explain: A Hybrid Cloud integrates private and public cloud environments so workloads can run where security or elasticity fits best.

Deep dive
• **Virtual Machines (VMs) vs Containers (Docker):**
  - *VM:* Virtualises full hardware including a separate Guest OS per VM (heavy, GBs, strong isolation).
  - *Container:* Shares the host OS kernel while isolating processes/libraries (lightweight, MBs, starts in milliseconds).
• **Serverless / Edge Computing (FaaS):** Developers upload individual functions (e.g., Cloudflare Workers, AWS Lambda) that scale to zero when idle and run automatically on HTTP requests.

Worked example
Problem: Why can a single physical server run **50 Docker containers** easily where it might struggle to run **15 full Virtual Machines**?
Solution:
• Each VM boots its own full Guest OS consuming GBs of RAM/disk, whereas containers share one host OS kernel and package only the app and its dependencies.

Checkpoint
Q: Which virtualisation technology packages an application and its dependencies while **sharing the host OS kernel**, making it much lighter than a full VM?
A) Type-1 Hypervisor
B) Containerisation (e.g., Docker)
C) Dual-boot BIOS
D) RAID 0
Answer: B
Explain: Containers isolate user-space processes over a shared host kernel, starting in milliseconds with minimal RAM overhead.', 13, 1, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-13-1-2', 'al-nie-2017-ict-1-13', '13.1.2 Artificial Intelligence, Machine Learning, and Big Data', 'AI vs Machine Learning (Supervised, Unsupervised, Reinforcement), Neural Networks, NLP, and Big Data 5Vs.', 'Core concept
• **AI vs Machine Learning (ML):** *AI* is the broad field of creating machines capable of intelligent tasks; *ML* is a subset where systems **learn patterns from data** rather than being explicitly rule-coded.
  - *Supervised Learning:* Learns from **labelled** data (Classification: spam vs ham; Regression: house price prediction).
  - *Unsupervised Learning:* Finds hidden groupings in **unlabelled** data (Clustering customer segments).
  - *Reinforcement Learning:* Agent learns via trial-and-error rewards/penalties (game AI, robotics).
• **Deep Learning & NLP:** Multi-layer Artificial Neural Networks (ANNs) excel at vision and **Natural Language Processing (LLMs)**, translation, and speech recognition.
• **Big Data (5 Vs):** *Volume* (massive scale), *Velocity* (high speed/streaming), *Variety* (text, video, logs), *Veracity* (trustworthiness/noise), *Value* (actionable insight).

Exam tip
Distinguish **Supervised** vs **Unsupervised** cleanly by checking whether the training dataset has **labelled target answers**!

Common pitfalls
• Believing AI is 100% objective: **biased or unrepresentative training data** produces biased AI predictions (*"Garbage in, garbage out"*).

Worked example
Problem: Classify into Supervised, Unsupervised, or Reinforcement Learning: (a) Grouping 10,000 shoppers by purchasing habits with no prior labels; (b) Predicting dengue outbreaks from labelled historical weather/case records.
Solution:
• (a) **Unsupervised Learning** (Clustering).
• (b) **Supervised Learning** (labelled historical outcomes).

Checkpoint
Q: Which Big Data "V" refers to the **speed** at which new data is generated and must be processed in real time (e.g., stock ticks or IoT streams)?
A) Volume
B) Variety
C) Velocity
D) Veracity
Answer: C
Explain: Velocity measures the rate of data arrival and real-time processing demand.

Worked example
Problem: State two ethical concerns raised by deploying automated AI facial recognition in public spaces.
Solution:
1. **Privacy & surveillance:** Mass tracking without individual consent.
2. **Algorithmic bias:** Higher error rates on underrepresented demographic groups if training datasets are imbalanced.

Checkpoint
Q: Training an email filter using 50,000 emails already tagged as `"Spam"` or `"Not Spam"` is an example of:
A) Unsupervised learning
B) Supervised learning
C) Reinforcement learning
D) Hardcoded rule-based IF statements
Answer: B
Explain: Supervised learning uses labelled input-output pairs to learn a predictive mapping.

Deep dive
• **Overfitting vs Underfitting in ML:** *Overfitting* happens when a model memorises training noise (100% training accuracy, poor test accuracy); *Underfitting* happens when the model is too simple to capture the real pattern. Split data into **Training / Validation / Test** sets!
• **Generative AI & LLMs:** Predict tokens/pixels conditioned on context (`Transformer` architecture); capable of drafting code and summaries, but can **hallucinate** plausible-sounding falsehoods — always verify outputs!

Worked example
Problem: A student trains a decision tree on past A/L marks and gets **99% accuracy on the training set** but only **52% accuracy on unseen test students**. Diagnose this issue and suggest a fix.
Solution:
• Diagnosis: **Overfitting** (the tree memorised noise/outliers in the training data).
• Fix: Limit tree depth (pruning/regularisation), collect more diverse training data, and evaluate with cross-validation.

Checkpoint
Q: What is **overfitting** in Machine Learning?
A) The model runs too slowly on a GPU
B) The model memorises training data noise so well that it performs poorly on unseen test data
C) The training dataset has too many labels
D) Using unsupervised clustering instead of regression
Answer: B
Explain: Overfitting sacrifices generalisation on new data in exchange for fitting quirks of the training sample.', 13, 2, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES ('al-nie-2017-ict-en-13-1-3', 'al-nie-2017-ict-1-13', '13.1.3 Blockchain, Green Computing, and Future Technologies', 'Distributed ledger & immutability, Smart Contracts, Green Computing (e-waste, PUE), Quantum Computing, and AR/VR.', 'Core concept
• **Blockchain:** A decentralised, append-only **distributed ledger** where transactions are grouped into blocks linked by cryptographic hashes (`SHA-256`) — altering any past block breaks all subsequent hashes (**immutability**). Supports **Smart Contracts** (self-executing code on chain) and supply-chain provenance.
• **Green Computing:** Designing, using, and disposing of ICT sustainably — low-power CPUs, server virtualisation, smart cooling (low PUE), and responsible **e-waste recycling** (preventing lead/mercury/cadmium leaching).
• **Emerging Horizons:**
  - *AR / VR (Augmented / Virtual Reality):* Virtual surgical training, immersive education, interactive maintenance overlays.
  - *Quantum Computing:* Uses **qubits** (superposition & entanglement) to solve specific problems (cryptanalysis, molecular simulation) exponentially faster than classical bits.

Exam tip
Always emphasise that **Blockchain** is useful far beyond cryptocurrency — e.g., tamper-proof land registries, academic certificates, and food supply-chain tracking.

Common pitfalls
• Throwing old CRT monitors, batteries, and circuit boards into municipal landfills — heavy metals (lead, mercury, cadmium) contaminate groundwater; use certified **e-waste recyclers**.

Worked example
Problem: Why is it practically impossible for a single malicious node to secretly alter a transaction recorded 100 blocks ago on a public Blockchain?
Solution:
• Each block stores the **cryptographic hash** of the previous block. Changing an old transaction changes its block''s hash, invalidating all 100 subsequent blocks across thousands of distributed nodes simultaneously.

Checkpoint
Q: Which practice belongs to **Green Computing**?
A) Leaving lab PCs running overnight at full brightness
B) Consolidating 10 under-utilised physical servers onto 2 virtualised servers and recycling e-waste responsibly
C) Printing every email as a hard copy
D) Using unshielded CRT monitors
Answer: B
Explain: Server virtualisation drastically reduces electricity and cooling consumption, and certified e-waste recycling prevents toxic heavy-metal pollution.

Worked example
Problem: Give one practical educational use of **Augmented Reality (AR)** vs **Virtual Reality (VR)** in Sri Lankan A/L classrooms.
Solution:
• **AR:** Pointing a tablet at a textbook diagram of the human heart to overlay an interactive 3D beating model on the desk.
• **VR:** Wearing a headset to walk inside a virtual chemistry lab and safely perform dangerous reactions.

Checkpoint
Q: What makes a **qubit** in a quantum computer fundamentally different from a classical binary bit?
A) A qubit can only store `0`
B) A qubit can exist in a **superposition** of `0` and `1` simultaneously until measured
C) A qubit uses vacuum tubes
D) A qubit requires no cooling
Answer: B
Explain: Quantum superposition (along with entanglement) allows quantum algorithms to evaluate many states concurrently.

Deep dive
• **Data Centre PUE (Power Usage Effectiveness):** $\text{PUE} = \frac{\text{Total Facility Power}}{\text{IT Equipment Power}}$ (ideal approaches `1.0`; efficient hyperscale centres achieve `~1.1–1.2` via liquid cooling and renewable energy).
• **Digital Twins:** Live virtual replicas of physical assets (wind turbines, smart grids, factories) updated continuously with IoT sensor streams to simulate failures before they happen.

Worked example
Problem: A data centre uses $1,200\text{ kW}$ total power, of which $1,000\text{ kW}$ powers servers/networking and $200\text{ kW}$ powers cooling/lighting. Calculate its **PUE**.
Solution:
• $\text{PUE} = \frac{1,200}{1,000} = \mathbf{1.20}$ (very efficient).

Checkpoint
Q: In Green Computing, what does a data centre **PUE (Power Usage Effectiveness)** closer to **`1.0`** indicate?
A) Almost all electricity is wasted on cooling
B) Very high energy efficiency, with minimal overhead power spent on cooling and lighting relative to IT compute
C) The data centre uses CRT monitors
D) Servers are turned off 90% of the time
Answer: B
Explain: $\text{PUE} = \text{Total Power} / \text{IT Power}$; a value near `1.0` means nearly all energy powers actual computing rather than cooling/losses.', 12, 3, 'published', 2, 'https://nie.lk/pdffiles/tg/eALSyl%20ICT.pdf');
