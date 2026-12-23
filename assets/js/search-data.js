// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "A selection of my research and industry projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "My Github profile and highlighted repositories from my projects",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-resume",
          title: "resume",
          description: "Three roles I hold at the same time. Click one to see what I do there.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/resume/";
          },
        },{id: "projects-cardiobench",
          title: 'CardioBench',
          description: "Do echocardiography foundation models generalize beyond the lab? (IJCAI-ECAI 2026)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cardiobench/";
            },},{id: "projects-echoalign",
          title: 'EchoAlign',
          description: "Echocardiography foundation model with multilevel report alignment",
          section: "Projects",handler: () => {
              window.location.href = "/projects/echoalign/";
            },},{id: "projects-koralyze-ai",
          title: 'Koralyze AI',
          description: "Co-founded sports analytics startup turning broadcast footage into player tracking and event data",
          section: "Projects",handler: () => {
              window.location.href = "/projects/koralyze/";
            },},{id: "projects-labib-ai",
          title: 'Labib AI',
          description: "Machine learning engineering at a UAE-based AI company, from internship to part-time role",
          section: "Projects",handler: () => {
              window.location.href = "/projects/labib-ai/";
            },},{id: "projects-weight-space-programming",
          title: 'Weight Space Programming',
          description: "Can frontier LLMs read, repair, and write the weights of echocardiography foundation models?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/weight-space-programming/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%68%6D%65%64.%61%6C%79@%6D%62%7A%75%61%69.%61%63.%61%65", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/AhmedAtefAhmedAly", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ahmedatefahmedaly", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0000-1133-2463", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=r3SGloUAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
