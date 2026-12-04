const SYLLABUS_DATA = {
  python: {
    title: "Python Programming",
    icon: "🐍",
    weights: { gate: 0.1, itOfficer: 0.15, ugcNet: 0.15, university: 0.2 },
    topics: [
      {
        id: "py-basics",
        name: "Variables & Data Types",
        eli5: "Variables ko kitchen ke dabbon ki tarah samjho! Ek dabbe par 'age' likha hai jismein number (21) rakha hai, aur doosre par 'name' jismein text ('Sonu') hai. Python khud samajh jata hai ki dabbe mein kya rakha hai.",
        examTip: "GATE & University: Tuple aur String immutable hote hain (change nahi ho sakte), jabki List mutable hoti hai.",
        quiz: [
          { q: "Python mein kaunsa data type immutable (change nahi ho sakta) hai?", options: ["List", "Dictionary", "Tuple", "Set"], ans: 2 },
          { q: "type(10 / 2) ka output Python 3 mein kya hoga?", options: ["int", "float", "str", "bool"], ans: 1 }
        ]
      },
      {
        id: "py-loops",
        name: "Loops & Functions",
        eli5: "Loop ek robot ko instruction dene jaisa hai: 'Jab tak balti khali na ho, paudhon ko paani dete raho.' Function ek coffee machine ke button jaisa hai—ek baar dabao aur poori recipe apne aap chal jati hai.",
        examTip: "UGC NET & IT Officer: 'yield' keyword generator function banata hai jo memory bachata hai.",
        quiz: [
          { q: "Generator function banane ke liye kaunsa keyword use hota hai?", options: ["return", "yield", "lambda", "def"], ans: 1 },
          { q: "Loop ko beech mein hi rokne ke liye kya use karte hain?", options: ["stop", "exit", "break", "continue"], ans: 2 }
        ]
      }
    ]
  },
  dbms: {
    title: "Database Management System",
    icon: "🗄️",
    weights: { gate: 0.25, itOfficer: 0.3, ugcNet: 0.25, university: 0.2 },
    topics: [
      {
        id: "db-norm",
        name: "Normalization (1NF, 2NF, 3NF, BCNF)",
        eli5: "Socho agar aap apna ghar ka address notebook ke har page par likho—ghar badalne par 100 page mitane padenge! Normalization address ko sirf EK jagah rakhta hai aur baaki pages se link kar deta hai.",
        examTip: "GATE & IBPS IT Officer: 3NF transitive dependency hatata hai, aur BCNF mein har determinant superkey hota hai.",
        quiz: [
          { q: "Transitive dependency kaunse Normal Form mein hatayi jati hai?", options: ["1NF", "2NF", "3NF", "4NF"], ans: 2 },
          { q: "Har BCNF table hamesha kis normal form mein hoti hai?", options: ["3NF", "4NF", "5NF", "None"], ans: 0 }
        ]
      },
      {
        id: "db-acid",
        name: "Transactions & ACID Properties",
        eli5: "Jab aap UPI se ₹500 bhejte ho, toh ya toh aapke account se kat kar dost ko milenge, ya bilkul kuch nahi hoga. ACID ensure karta hai ki beech mein internet band hone par paisa hawa mein gayab na ho!",
        examTip: "IT Officer & NET: Atomicity (All or Nothing), Consistency, Isolation, Durability.",
        quiz: [
          { q: "Kaunsi ACID property ensure karti hai ki transaction ya toh poora hoga ya bilkul nahi?", options: ["Atomicity", "Isolation", "Durability", "Consistency"], ans: 0 },
          { q: "Power cut ke baad bhi committed data safe rehna kya kehlata hai?", options: ["Isolation", "Durability", "Atomicity", "Consistency"], ans: 1 }
        ]
      }
    ]
  },
  cn: {
    title: "Computer Networks",
    icon: "🌐",
    weights: { gate: 0.25, itOfficer: 0.25, ugcNet: 0.2, university: 0.2 },
    topics: [
      {
        id: "cn-osi",
        name: "OSI & TCP/IP Layers",
        eli5: "Internet par message bhejna chithi bhejne jaisa hai: aap chithi likhte ho (Application), lifafe mein daalte ho (Presentation), shehar ka pata likhte ho (Network/IP), aur truck sadak par le jata hai (Physical).",
        examTip: "GATE & IT Officer: Router Layer 3 (Network) par aur Switch Layer 2 (Data Link) par kaam karta hai.",
        quiz: [
          { q: "Router OSI model ki kis layer par kaam karta hai?", options: ["Physical", "Data Link", "Network", "Transport"], ans: 2 },
          { q: "Reliable aur connection-oriented protocol kaunsa hai?", options: ["UDP", "IP", "TCP", "ICMP"], ans: 2 }
        ]
      },
      {
        id: "cn-ip",
        name: "IP Addressing & Subnetting",
        eli5: "IP address aapke ghar ke pate jaisa hai: pehla hissa aapke shehar/pincode (Network ID) ko batata hai, aur aakhiri hissa aapke ghar ka number (Host ID) taaki postman sahi darwaze par pahunche.",
        examTip: "GATE Formula: Usable hosts in a subnet = 2^(host bits) - 2.",
        quiz: [
          { q: "IPv4 address kitne bits ka hota hai?", options: ["16 bits", "32 bits", "64 bits", "128 bits"], ans: 1 },
          { q: "Class C IPv4 ka default subnet mask kya hota hai?", options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"], ans: 2 }
        ]
      }
    ]
  },
  os: {
    title: "Operating System",
    icon: "💻",
    weights: { gate: 0.2, itOfficer: 0.15, ugcNet: 0.2, university: 0.2 },
    topics: [
      {
        id: "os-deadlock",
        name: "Deadlock & Banker's Algorithm",
        eli5: "Deadlock ek patli gali mein aamne-saamne phansi do gaadiyon jaisa hai—na pehli peeche hategi, na doosri, aur dono wahin ruki rahengi!",
        examTip: "GATE Favorite: Deadlock ki 4 conditions — Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.",
        quiz: [
          { q: "Deadlock hone ke liye kitni necessary conditions hoti hain?", options: ["2", "3", "4", "5"], ans: 2 },
          { q: "Deadlock avoidance ke liye kaunsa algorithm use hota hai?", options: ["Round Robin", "Banker's Algorithm", "FIFO", "LRU"], ans: 1 }
        ]
      }
    ]
  },
  dsa: {
    title: "Data Structures & Algorithms",
    icon: "🌳",
    weights: { gate: 0.2, itOfficer: 0.15, ugcNet: 0.2, university: 0.2 },
    topics: [
      {
        id: "dsa-stack-queue",
        name: "Stack & Queue",
        eli5: "Stack shaadi mein rakhi plates ke dher jaisa hai—jo plate sabse upar (last) rakhi gayi, wahi sabse pehle uthayi jayegi (LIFO). Queue ticket line jaisi hai—jo pehle aaya, wahi pehle jayega (FIFO).",
        examTip: "Recursion aur Function Calls ke liye system Stack use karta hai.",
        quiz: [
          { q: "Stack kis principle par kaam karta hai?", options: ["FIFO", "LIFO", "LILO", "Random"], ans: 1 },
          { q: "BFS (Breadth First Search) mein kaunsa data structure use hota hai?", options: ["Stack", "Queue", "Tree", "Graph"], ans: 1 }
        ]
      }
    ]
  }
};

function getStudyProgress() {
  return JSON.parse(localStorage.getItem("smartprep_study_progress") || "{}");
}

function saveTopicScore(subjectKey, topicId, scorePercent) {
  const progress = getStudyProgress();
  if (!progress[subjectKey]) progress[subjectKey] = {};
  progress[subjectKey][topicId] = {
    score: scorePercent,
    completed: scorePercent >= 50,
    date: new Date().toLocaleDateString()
  };
  localStorage.setItem("smartprep_study_progress", JSON.stringify(progress));
}

function renderDashboardStudySection() {
  const subjectGrid = document.getElementById("subject-study-grid");
  const readinessGrid = document.getElementById("exam-readiness-grid");
  if (!subjectGrid || !readinessGrid) return;

  const progress = getStudyProgress();
  const subjectMastery = {};

  subjectGrid.innerHTML = "";
  Object.entries(SYLLABUS_DATA).forEach(([key, subj]) => {
    const totalTopics = subj.topics.length;
    const subjProg = progress[key] || {};
    let totalScore = 0;
    let completedCount = 0;

    subj.topics.forEach(t => {
      if (subjProg[t.id]) {
        totalScore += subjProg[t.id].score;
        if (subjProg[t.id].completed) completedCount++;
      }
    });

    const masteryPercent = Math.round(totalScore / totalTopics);
    subjectMastery[key] = masteryPercent;

    subjectGrid.innerHTML += `
      <div onclick="window.location.href='study.html?subject=${key}'" 
           style="background: #1a2d36; border: 1px solid #2e4856; border-radius: 12px; padding: 18px; cursor: pointer;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <span style="font-size: 26px;">${subj.icon}</span>
          <span style="background: #10b98122; color: #10b981; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600;">
            ${completedCount}/${totalTopics} Topics Done
          </span>
        </div>
        <h3 style="margin: 0 0 10px 0; color: #fff; font-size: 16px;">${subj.title}</h3>
        <div style="background: #0f191e; height: 8px; border-radius: 4px; overflow: hidden; margin-bottom: 8px;">
          <div style="background: #10b981; width: ${masteryPercent}%; height: 100%;"></div>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 13px; color: #94a3b8;">
          <span>Progress: <strong style="color:#fff;">${masteryPercent}%</strong></span>
          <span style="color: #10b981; font-weight: 600;">Open Topics →</span>
        </div>
      </div>
    `;
  });

  // GATE, IT Officer, UGC NET, University Exam Readiness
  const exams = [
    { id: "gate", name: "GATE CS / IT", target: "75%+", color: "#10b981" },
    { id: "itOfficer", name: "IBPS SO IT Officer", target: "70%+", color: "#3b82f6" },
    { id: "ugcNet", name: "UGC NET Computer Sci", target: "70%+", color: "#a855f7" },
    { id: "university", name: "College / University Exam", target: "80%+", color: "#f59e0b" }
  ];

  readinessGrid.innerHTML = "";
  exams.forEach(exam => {
    let weightedSum = 0;
    Object.entries(SYLLABUS_DATA).forEach(([key, subj]) => {
      weightedSum += (subjectMastery[key] || 0) * subj.weights[exam.id];
    });
    const readiness = Math.round(weightedSum);

    readinessGrid.innerHTML += `
      <div style="background: #1a2d36; border: 1px solid #2e4856; border-radius: 12px; padding: 16px;">
        <div style="font-size: 13px; color: #94a3b8;">${exam.name}</div>
        <div style="font-size: 28px; font-weight: bold; color: ${exam.color}; margin: 6px 0;">${readiness}%</div>
        <div style="font-size: 12px; color: #cbd5e1;">Qualifying Benchmark: ${exam.target}</div>
      </div>
    `;
  });
}

document.addEventListener("DOMContentLoaded", renderDashboardStudySection);
