/* =====================================================================
   SITE CONFIG — the ONLY file you edit for a new institute.
   Everything on the page is rendered from this object by app.js.
   Apex Academy is a FICTIONAL institute used as sample data.
   ===================================================================== */
window.SITE = {
  name: "Apex Academy (Sample)",
  tagline: "Focused JEE & NEET coaching that builds strong fundamentals and confident students.",
  area: "Tambaram, Chennai",
  seo: {
    description: "Apex Academy (sample) — JEE, NEET and Foundation coaching in Tambaram, Chennai. Book a free demo class."
  },

  // Short facts shown in the strip under the hero. icon: any name from the ICONS list in app.js.
  highlights: [
    { icon: "users", text: "Small batches of 25 students" },
    { icon: "edit", text: "Weekly tests with analysis" },
    { icon: "chat", text: "Monthly parent meetings" },
    { icon: "clock", text: "Doubt-clearing every day" }
  ],

  courses: [
    {
      name: "JEE 2-year programme",
      tag: "Most popular",
      description: "Complete Physics, Chemistry and Maths for JEE Main & Advanced alongside the board syllabus.",
      forWhom: "Class 11 students (continues through Class 12)",
      duration: "2 years",
      mode: "Classroom, with recorded backup classes"
    },
    {
      name: "NEET 2-year programme",
      description: "Physics, Chemistry and Biology with NCERT-first teaching and regular full-length mock tests.",
      forWhom: "Class 11 students (continues through Class 12)",
      duration: "2 years",
      mode: "Classroom"
    },
    {
      name: "Foundation (Class 8–10)",
      description: "Strong Maths and Science basics, olympiad practice and early exposure to competitive-exam thinking.",
      forWhom: "Class 8, 9 and 10 students",
      duration: "1 year (renewable)",
      mode: "Classroom, evenings & weekends"
    },
    {
      name: "JEE / NEET Crash course",
      description: "Rapid revision, previous-year papers and exam strategy in the final weeks before the exam.",
      forWhom: "Class 12 students and repeaters",
      duration: "10 weeks (Feb – Apr)",
      mode: "Classroom + online test series"
    }
  ],

  // Add a "note" to any row to show an extra Notes column.
  batches: [
    { name: "JEE 2-year — Morning", days: "Mon – Sat", time: "6:30 AM – 8:30 AM" },
    { name: "JEE 2-year — Evening", days: "Mon – Fri", time: "5:00 PM – 8:00 PM" },
    { name: "NEET 2-year — Evening", days: "Mon – Fri", time: "5:00 PM – 8:00 PM" },
    { name: "NEET 2-year — Weekend", days: "Sat – Sun", time: "9:00 AM – 1:00 PM" },
    { name: "Foundation (Class 8–10)", days: "Tue, Thu, Sat", time: "4:30 PM – 6:30 PM" },
    { name: "Crash course", days: "Mon – Sat", time: "9:00 AM – 1:00 PM", note: "Feb – Apr only" }
  ],

  // Toppers. Use { placeholder: true, title, text } to show an "add yours" card instead.
  results: [
    { name: "Aarav Raman", exam: "JEE Advanced", year: "2025", rank: "AIR 1,284" },
    { name: "Divya Krishnan", exam: "NEET", year: "2025", rank: "668 / 720" },
    { name: "Karthik Sundar", exam: "JEE Main", year: "2025", rank: "99.62 percentile" },
    { name: "Meera Iyer", exam: "NEET", year: "2024", rank: "AIR 3,410" }
  ],
  resultsNote: "Sample data: all student names and ranks on this page are fictional.",

  faculty: [
    { name: "Dr. R. Venkatesh", subject: "Physics (sample)", qualification: "Ph.D. Physics", experience: "15 years teaching" },
    { name: "S. Lakshmi", subject: "Chemistry (sample)", qualification: "M.Sc., B.Ed.", experience: "12 years teaching" },
    { name: "A. Prakash", subject: "Mathematics (sample)", qualification: "M.Tech", experience: "10 years teaching" },
    { name: "Dr. N. Fathima", subject: "Biology (sample)", qualification: "MBBS", experience: "8 years teaching" }
  ],

  whyUs: [
    { icon: "users", title: "Small batches", text: "Every teacher knows every student by name, and no question goes unanswered." },
    { icon: "edit", title: "Test, analyse, improve", text: "Weekly chapter tests and monthly mocks with a clear report of strengths and gaps." },
    { icon: "chat", title: "Parents kept informed", text: "Attendance and test scores shared on WhatsApp, plus monthly parent–teacher meetings." },
    { icon: "clock", title: "Daily doubt sessions", text: "Dedicated doubt-clearing hour after every evening batch." },
    { icon: "book", title: "Printed study material", text: "Chapter-wise notes and practice sheets aligned to NCERT and exam patterns." },
    { icon: "shield", title: "Safe, nearby campus", text: "A short walk from Tambaram station, with CCTV and a supervised study hall." }
  ],

  // Leave as [] to hide the testimonials section entirely.
  testimonials: [
    { quote: "The weekly tests and the detailed feedback helped my son understand exactly where he was losing marks.", name: "Kavitha S.", role: "Parent, JEE 2025 batch (sample)" },
    { quote: "Teachers stay back to clear doubts. I never felt hesitant to ask a question here.", name: "Harini M.", role: "NEET student (sample)" },
    { quote: "Small batches and regular parent meetings — we always knew how our daughter was doing.", name: "Ramesh P.", role: "Parent, Foundation batch (sample)" }
  ],

  // Optional: options for the "Class" dropdown in the enquiry form (a default list is used if omitted).
  classOptions: ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "Class 12 passed / repeater"],

  contact: {
    phone: "919328417001",          // country code + number, digits only
    whatsapp: "919328417001",       // enquiry form messages go to this number
    email: "",                      // leave "" to hide email
    address: "No. 12, Sample Street, Tambaram West, Chennai 600045 (fictional address)",
    hours: [
      { days: "Monday – Saturday", time: "6:00 AM – 9:00 PM" },
      { days: "Sunday", time: "9:00 AM – 1:00 PM" }
    ],
    mapQuery: "Tambaram, Chennai"   // what Google Maps searches for in the embedded map
  },

  // primary: needs at least 4.5:1 contrast with white text. accent: buttons/highlights (text colour is picked automatically).
  colors: { primary: "#1e3a8a", accent: "#f59e0b" },

  // Preview mode: shows a fixed banner and adds <meta name="robots" content="noindex,nofollow">.
  preview: {
    enabled: true,
    text: "Sample website by Nikhil Sharma — fictional institute for demonstration"
  }
};
