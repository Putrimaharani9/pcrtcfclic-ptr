/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: false // Set to false to use static SVG
};

const greeting = {
  username: "",
  title: "Hallo, aku Putri Maharani",
  subTitle: emoji(
    "Full Stack Developer yang berpengalaman dalam membangun aplikasi web dan mobile menggunakan JavaScript, React.js, Node.js, React Native, serta berbagai framework modern. Terbiasa mengembangkan solusi yang scalable, aman, dan mudah digunakan."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button
  profileImage: require("./assets/images/putri.jpg"),
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Putrimaharani9",
  linkedin: "https://www.linkedin.com/in/putrimhrrr/ ",
  gmail: "putrimhrrr9@gmail.com",

  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Pengalaman Saya",
  subTitle:
    "Saya adalah Full Stack Software Developer dengan pengalaman mengembangkan aplikasi web secara menyeluruh (end-to-end).Saya mengerjakan proses mulai dari:",
  skills: [
    emoji("🧠 Analisis kebutuhan sistem"),
    emoji("🧠 Desain UI/UX"),
    emoji("🧠 Pengemmbangan Front-end"),
    emoji("🧠 Integrasi Api & Pengelolaan Database")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Universitas Negeri Padang",
      logo: require("./assets/images/unp.png"),
      subHeader: "S1 Teknik Informatika",
      duration: "Agustus 2021 - Agustus 2025",
      desc: "Menempuh pendidikan di bidang Teknik Informatika dengan fokus pada pengembangan perangkat lunak, sistem informasi, dan keamanan data. Selama masa kuliah, terlibat dalam berbagai proyek pengembangan web dan aplikasi, serta menerapkan praktik coding yang baik, manajemen basis data, dan algoritma kriptografi. Pendidikan ini membekali kemampuan teknis dan pemecahan masalah yang kuat untuk karier di bidang teknologi informasi.",
      descBullets: [
        "Profesional a software Engineering, Database , Design , and Language programming with Java, Python, Javascript, PHP, and C++    "
      ]
    },
    {
      schoolName: "RevoU Academy",
      logo: require("./assets/images/revoU.png"),
      subHeader: "BOOTCAMP Software Engineering & Data analytics",
      duration: "juli 2023 - Desember 2023",
      desc: "Juara 3 bootcamp dan berhasil dalam mata kuliah Software Engineering, Web Security, Operating Systems, ...",
      descBullets: [
        "Menyelesaikan bootcamp intensif dengan prestasi Juara 3 dan pencapaian terbaik di Software Engineering(express.js, data analytics, dan database), mengasah kemampuan pengembangan aplikasi, analisis data, dan kerja tim."
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "80%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "95%"
    },
    {
      Stack: "Programming",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Web Developer",
      company: "Freelance",
      companylogo: require("./assets/images/freelance.png"),
      date: "mei 2023 – Present",
      desc: "Membuat dan mengembangkan website serta aplikasi web menggunakan HTML, CSS, JavaScript, React, Vue.js, PHP (Laravel), Node.js, Python (Django/Flask), dengan integrasi basis data MySQL, PostgreSQL, MongoDB dan deployment ke server atau cloud. Berpengalaman menangani proyek dari konsep hingga implementasi dengan fokus pada performa, keamanan, dan pengalaman pengguna."
    },
    {
      role: "Analisis Sistem Informasi",
      company: "KemenSETNEG - intern",
      companylogo: require("./assets/images/ISCIP.png"),
      date: "Juli 2024 – Des 2024",
      desc: " Berkontribusi dalam pengembangan aplikasi web menggunakan Laravel, PHP, dan MySQL di lingkungan Visual Studio Code (VS Code). Berhasil mengimplementasikan fitur-fitur penting seperti autentikasi pengguna yang aman dan manajemen data terenkripsi, meningkatkan keandalan sistem dan pengalaman pengguna. Bekerja dalam workflow Agile/Scrum, ikut serta dalam perencanaan sprint, daily stand-up, dan review kode. Menyelesaikan lebih dari 99+ tugas pengembangan dengan menggunakan Jira dan Trello, menjaga tingkat penyelesaian tepat waktu 100%. Menerapkan praktik version control menggunakan Git & GitHub, serta ikut dalam proses deployment ke lingkungan produksi. Membantu debugging dan optimasi performa aplikasi dengan memperbaiki query database dan meningkatkan respons API pada sistem berbasis Laravel.."
    },
    {
      role: "Mobile Apps Developer",
      company: "Bank Mandiri Internship",
      companylogo: require("./assets/images/mandiri.png"),
      date: "Des 2023 – Jan 2024",
      desc: "Mobile Application Developer (Android & iOS)",
      desc: "Mengembangkan aplikasi mobile menggunakan Java dan Kotlin yang kompatibel dengan SDK dan OS terbaru, serta memastikan aplikasi berjalan stabil dan optimal. Berpengalaman dalam analisis akar masalah (root cause analysis) dan menyelesaikan 10+ tindakan korektif untuk bug dan keluhan pengguna. Merancang dan membangun aplikasi mobile tingkat lanjut untuk platform Android dan iOS, dengan keberhasilan menyelesaikan 5+ studi kasus. Terbiasa bekerja menggunakan Android Studio, integrasi SQL, API, dan kolaborasi tim dalam proses pengembangan aplikasi."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  projects: [
    {
      image: require("./assets/images/joblist.png"),
      projectName: "Jobsite",
      projectDesc:
        "Mengembangkan aplikasi Jobsite berbasis Java yang mencakup fitur manajemen lowongan kerja, registrasi & autentikasi pengguna, pencarian dan filter pekerjaan, serta sistem lamaran kerja. Aplikasi dibangun dengan konsep Object-Oriented Programming (OOP) dan terintegrasi dengan database untuk pengelolaan data lowongan dan pelamar. Proyek ini menekankan stabilitas sistem, efisiensi proses, dan kemudahan penggunaan.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://github.com/Putrimaharani9"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/7chicstyle.png"),
      projectName: "Seven Chic Style",
      projectDesc:
        "Mengembangkan website e-commerce sepatu Adidas bersama tim Seven Chic Style, dengan fitur katalog produk, detail produk, keranjang belanja, dan proses pemesanan. Berkolaborasi dalam pembagian tugas tim mulai dari perancangan sistem, pengembangan front-end dan back-end, hingga pengelolaan database. Proyek ini menekankan desain responsif, pengalaman pengguna, dan alur transaksi yang efisien.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://kampus-merdeka-software-engineering.github.io/FE-Balikpapan-7/Product.html#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Cumlaude Graduate",
      subtitle:
        "Meraih predikat Cumlaude dengan kinerja akademik unggul dan konsisten selama masa studi.",
      image: require("./assets/images/cumlaude.png"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "CASE JAVA",
      subtitle:
        "Sertifikasi pengembangan aplikasi Java dengan kemampuan membangun aplikasi kompatibel SDK terbaru, melakukan analisis dan perbaikan bug, serta integrasi database dan API sesuai standar industri.",
      image: require("./assets/images/java.png"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PT Sinergi Transmormasi Digital",
      subtitle: "success dalam mengikuti program website team project",
      image: require("./assets/images/msib.png"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "Reference code untuk belajar web development dan programming lainnya",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://www.w3schools.com/",
      title: "W3Schools (Reference Website for Learning Web Development)",
      description:
        "W3Schools merupakan website referensi pembelajaran pemrograman dan pengembangan web yang menyediakan dokumentasi, tutorial, serta contoh kode untuk berbagai teknologi seperti HTML, CSS, JavaScript, SQL, PHP, Java, Python, dan framework web lainnya. Digunakan sebagai sumber rujukan dalam memahami konsep dasar hingga implementasi praktis pengembangan website dan aplikasi."
    },
    {
      url: "https://spring.io/guides",
      title: "Spring.io Guides (Referensi Java Spring Framework",
      description:
        "Spring Framework yang menyediakan panduan praktis, dokumentasi, dan contoh implementasi untuk pengembangan aplikasi berbasis Java. Website ini digunakan sebagai rujukan dalam memahami konsep Spring Boot, REST API, dependency injection, keamanan aplikasi, serta arsitektur aplikasi enterprise, sehingga membantu pengembang membangun aplikasi Java yang terstruktur, scalable, dan sesuai standar industri."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  //title: emoji("Podcast 🎙️"),
  //subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY", //

  // Please Provide with Your Podcast embeded Link
  podcast: [
    // "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: true // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  resumeLink: "/public/cv-fullstack-putri.pdf.pdf",
  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+62 812-1*45-2*86",
  email_address: "putrimhrrr9@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
