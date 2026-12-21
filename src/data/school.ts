export type NewsPost = {
  slug: string; title: string; category: string; date: string; image: string; excerpt: string; body: string[];
};

export const newsPosts: NewsPost[] = [
  { slug:"2026-admissions-information", title:"Admissions Information for the 2026/2027 Session", category:"Admissions", date:"12 January 2026", image:"/images/school-life/greenoak-classroom-learning.jpg", excerpt:"A guide for parents interested in learning about our admission process and available entry levels.", body:["Zikorra Academy welcomes enquiries from families seeking a thoughtful, well-rounded education.","Our admissions team is available to discuss age requirements, programme placement and the next steps in the process.","This demonstration notice does not represent a confirmed enrolment schedule and should be replaced with verified school dates before publication."] },
  { slug:"learning-beyond-the-classroom", title:"Learning Beyond the Classroom", category:"School Life", date:"28 December 2025", image:"/images/school-life/catering-skills.jpg", excerpt:"Practical projects help pupils connect classroom knowledge with real-world skills.", body:["Our approach combines academic inquiry with practical learning experiences across science, technology and the creative arts.","Activities are designed to encourage collaboration, curiosity and confident communication.","Specific programmes shown on this demonstration website are illustrative and should be confirmed by the institution."] },
  { slug:"creative-arts-and-culture", title:"Celebrating Creativity and Cultural Expression", category:"Activities", date:"15 December 2025", image:"/images/school-life/bloombreed-cultural-day.jpg", excerpt:"A preview of how cultural expression can enrich the wider school experience.", body:["Cultural learning gives pupils the opportunity to explore identity, history and artistic expression.","Music, drama and visual arts can all support confidence and creative problem-solving.","This item is sample editorial content for demonstration purposes."] },
];

export const galleryItems = [
  { category:"Classrooms", title:"Public-school classroom", image:"/images/school-extras/classroom.jpg" },
  { category:"Academics", title:"Science classroom", image:"/images/school-extras/students.jpg" },
  { category:"Activities", title:"Remote learning", image:"/images/school-extras/learning.jpg" },
  { category:"Facilities", title:"Primary classroom", image:"/images/school-extras/campus.jpg" },
  { category:"Classrooms", title:"Collaborative learning", image:"/images/school-life/greenoak-classroom-learning.jpg" },
  { category:"Facilities", title:"Digital learning space", image:"/images/school-life/bloombreed-ict-classroom.jpg" },
  { category:"Facilities", title:"School library", image:"/images/school-life/bloombreed-library-reading.jpg" },
  { category:"Academics", title:"Science discovery", image:"/images/school-life/science-discovery.jpg" },
  { category:"Academics", title:"Practical science", image:"/images/school-life/bloombreed-science-lab.jpg" },
  { category:"Activities", title:"Robotics workshop", image:"/images/school-life/robotics-learning.jpg" },
  { category:"Activities", title:"Music and expression", image:"/images/school-life/music-choir.jpg" },
  { category:"Culture", title:"Cultural celebration", image:"/images/school-life/bloombreed-cultural-day.jpg" },
  { category:"Facilities", title:"Creative studio", image:"/images/school-life/bloombreed-music-studio.jpg" },
];
