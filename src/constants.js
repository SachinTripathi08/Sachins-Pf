// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import figmaLogo from './assets/tech_logo/figma.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's
import BluestockFintech from './assets/company_logo/BluestockFintech.png';

// Education Section Logo's
import BBDNIIT from './assets/education_logo/BBDNIIT.png';
import SchoolLogo1 from './assets/education_logo/SchoolLogo1.png';
import SchoolLogo2 from './assets/education_logo/SchoolLogo2.png';

// Project Section Logo's
import Pixify from './assets/work_logo/Pixify.png';
import AwsLogo1 from './assets/work_logo/AwsLogo1.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: BluestockFintech,
      role: "Software Developer",
      company: "Bluestock Fintech",
      date: "April 2024 - Present",
      desc: "Developed and optimized software applications while assisting in backend and frontend development. Worked on debugging, testing, and implementing new features. Gained hands-on experience in fintech software development and collaborative problem-solving.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        " Next Js",
      ],
    },
  ]
  
  export const education = [
    {
      id: 0,
      img: BBDNIIT,
      school: "BBDNIIT, LUCKNOW (UP)",
      date: "Nov 2022 - July 2026",
      grade: "76.07 %",
      desc: "I am a B.Tech student in Computer Science, currently in my 4th year, passionate about technology and coding. I enjoy learning new skills and applying them to real-world projects.",
      degree: "Bachelor of Technology",
    },
    {
      id: 1,
      img: SchoolLogo1,
      school: "SH RAM PIYARE CH I C N D, Basti, UP",
      date: "Sept 2019 - Apr 2021",
      grade: "78.80%",
      desc: "I have completed my 12th standard with a focus on Science, building a strong foundation for my higher studies in technology and related fields.",
      degree: "Intermediate (XII) - Mathematics",
    },
    {
      id: 2,
      img:SchoolLogo2,
      school: "P PARMESHWAR MISHRA U UMV, BAsti , UP",
      date: "Apr 2017 - March 2019",
      grade: "78.18%",
      desc: "I have completed my 10th standard with a solid academic foundation, which prepared me for my higher studies and future career goals.",
      degree: "High School(X) - PCM",
    },
    
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Pixify",
      description:
        "Entertainment Website (Team Project) Contributed to the front-end development of a modern entertainment platform featuring movies, series, and podcasts.",
      image: Pixify,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "SQL"],
      github: "https://github.com/SachinTripathi08/pixify-project",
     
    },
    {
      id: 1,
      title: "AwsLogo1",
      description:
        "Deployed and managed a secure, scalable cloud application on AWS, leveraging EC2 for virtual servers, AMI for reusable machine images, and EBS for storage and backups. Ensured high availability using Auto Scaling and Load Balancers, managed object storage with S3, controlled access through IAM, configured private networking with VPC, and handled domain routing via Route 53.",
      image:AwsLogo1,
      tags: ["EC2", "AMI", "EBS", "Snapshots", "Auto Scaling", "Load Balancer", "S3", "IAM", "VPC", "Route 53"],
      github: "https://github.com/SachinTripathi08/AWS-Internship",
    }
  ];  