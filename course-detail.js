(function () {
  "use strict";

  const courses = {
    "2d-animation": {
      title: "2D Animation Course", name: "2D Animation", heading: "BRING YOUR CHARACTERS TO LIFE",
      intro: "Discover the art of 2D animation and learn how to transform static drawings into expressive, moving characters. This course introduces the creative and technical foundations of animation, helping students understand movement, timing, expressions and visual storytelling.",
      about: "2D animation is the process of creating movement through a sequence of drawings or digitally animated images. It is widely used in animated films, advertisements, explainer videos, cartoons, educational content and digital storytelling. Students explore how characters are designed, how movement is planned and how individual animation frames work together to create natural motion.",
      learn: ["Fundamentals of 2D Animation", "Character Design and Development", "Shapes, Proportions and Expressions", "Principles of Animation", "Walk Cycles and Running Cycles", "Body Mechanics and Character Movement", "Facial Expressions and Lip Sync", "Timing, Spacing and Keyframes", "Scene Composition and Storytelling", "Animation Rendering and Exporting"],
      projects: ["Create a simple animated character.", "Animate a walk cycle.", "Create facial expressions.", "Animate a short character action.", "Produce a short 2D animation sequence."],
      careers: ["2D Animator", "Character Animator", "Animation Artist", "Explainer Video Artist", "Motion Design Assistant"],
      image: "image_web/2d%20Anime%20cousre.png", alt: "2D character illustration and animation artwork", gallery: ["video_design/2d%20art.png", "design/2d%20animation.png"], plan: "2d-animation"
    },
    "3d-animation": {
      title: "3D Animation Course", name: "3D Animation", heading: "CREATE MOVEMENT IN A THREE-DIMENSIONAL WORLD",
      intro: "Explore the world of 3D animation and learn how digital characters, objects and environments are brought to life. Understand the creative process, from 3D modeling and materials to lighting, rendering and animation.",
      about: "3D animation combines modeling, rigging, movement, lighting and rendering to create realistic or stylized animated scenes. Students learn how 3D objects are created, how characters are prepared for animation and how movement is developed using keyframes and animation principles.",
      learn: ["Introduction to 3D Software and Workspace", "3D Modeling Fundamentals", "Character and Object Modeling", "Topology and Mesh Structure", "UV Mapping and Texturing", "Materials and Shading", "Lighting and Camera Setup", "Character Rigging Fundamentals", "Keyframe Animation", "Character Movement and Body Mechanics", "Scene Setup and Rendering"],
      projects: ["Create a basic 3D object.", "Model a simple character.", "Apply materials and textures.", "Set up lighting and cameras.", "Animate a basic 3D character.", "Render a final 3D scene."],
      careers: ["3D Animator", "3D Modeler", "Character Artist", "Rendering Artist", "3D Visual Artist"],
      image: "image_web/3d%20course%202.png", alt: "3D character standing before a crescent moon", gallery: ["video_design/maya%203d.png", "design/3d%20animation.png"], plan: "3d-animation"
    },
    "visual-effects": {
      title: "Visual Effects Course", name: "Visual Effects (VFX)", heading: "CREATE VISUALS BEYOND REALITY",
      intro: "Learn how visual effects transform ordinary footage into extraordinary cinematic experiences. Explore compositing, green-screen techniques, tracking, particles and digital effects used in films, advertisements and creative videos.",
      about: "Visual Effects combine live-action footage with computer-generated elements to create visuals that are difficult or impossible to capture directly with a camera. Students learn the fundamentals of combining footage, removing backgrounds, tracking movement and creating believable visual compositions.",
      learn: ["Introduction to Visual Effects", "Compositing Fundamentals", "Green Screen and Chroma Key", "Rotoscoping and Masking", "Motion Tracking", "Camera Tracking Basics", "Particle Effects", "Background Replacement", "Color Matching and Integration", "Visual Effects Compositing", "Final Export and Presentation"],
      projects: ["Create a green-screen composition.", "Remove and replace a background.", "Track an object in video footage.", "Combine multiple visual elements.", "Create a short VFX sequence."],
      careers: ["VFX Artist", "Compositor", "Rotoscopy Artist", "Motion Tracking Artist", "Video Effects Artist"],
      image: "video_design/vfx.png", alt: "Green-screen footage and its completed visual effects composite", gallery: ["video_design/vfx.png", "our_programs_img/eye%20head%20light.jpeg"], plan: null
    },
    "game-art-design": {
      title: "Game Art Design Course", name: "Game Art Design", heading: "DESIGN WORLDS THAT PLAYERS REMEMBER",
      intro: "Explore the artistic side of game creation. Learn how characters, environments, props, textures and visual elements are designed to build engaging and visually consistent game worlds.",
      about: "Game Art Design focuses on creating the visual assets used in video games. It combines creativity, design principles and 2D or 3D production techniques to develop characters, environments and interactive visual assets. Students understand how individual assets contribute to a game's visual identity.",
      learn: ["Introduction to Game Art", "Visual Development and References", "Concept Art Fundamentals", "Character Design", "Environment Design", "Prop and Asset Design", "Color and Composition", "3D Asset Creation Basics", "Texturing and Materials", "Game Art Presentation", "Asset Optimization Fundamentals"],
      projects: ["Design a game character concept.", "Create a game environment concept.", "Design props and objects.", "Create a small collection of game assets.", "Prepare a visual game-art presentation."],
      careers: ["Game Artist", "Environment Artist", "Prop Artist", "Concept Artist", "3D Game Asset Artist"],
      image: "classes_image/forest%20man.png", alt: "Fantasy character artwork for a game world", gallery: ["classes_image/naruto.jpgaaaaa.jpg", "classes_image/a.png"], plan: null
    },
    "graphic-design": {
      title: "Graphic Design Course", name: "Graphic Design", heading: "TURN CREATIVE IDEAS INTO VISUAL COMMUNICATION",
      intro: "Develop your creative thinking and learn how to communicate ideas through powerful visual designs. Explore typography, colors, layouts, branding and professional graphic design techniques.",
      about: "Graphic design combines text, images, colors and visual elements to communicate a message clearly and creatively. From social media graphics to posters, advertisements and brand identities, graphic design plays an important role in modern communication.",
      learn: ["Fundamentals of Graphic Design", "Design Principles and Composition", "Typography and Font Selection", "Color Theory", "Layout and Visual Hierarchy", "Adobe Photoshop Fundamentals", "Adobe Illustrator Fundamentals", "Logo and Brand Identity Design", "Poster and Banner Design", "Social Media Creative Design", "Exporting and Preparing Design Files"],
      projects: ["Design a promotional poster.", "Create social media graphics.", "Design a logo concept.", "Create a brand identity layout.", "Prepare a professional design portfolio."],
      careers: ["Graphic Designer", "Brand Identity Designer", "Social Media Designer", "Poster Designer", "Visual Communication Artist"],
      image: "image_web/graphic%20design%20cousre.png", alt: "Graphic design artwork and digital creative tools", gallery: ["classes_image/graphic%20design.png", "classes_image/Car%20Poster%20Design%20Red.jpg"], plan: "graphic-designing"
    },
    "ui-ux-design": {
      title: "UI and UX Design Course", name: "UI & UX Design", heading: "DESIGN DIGITAL EXPERIENCES PEOPLE LOVE",
      intro: "Learn how to design attractive, accessible and user-friendly digital experiences. Understand the relationship between visual interface design and the experience people have while using websites and applications.",
      about: "UI means User Interface, while UX means User Experience. UI focuses on the visual appearance and interactive elements of a product. UX focuses on usability, user needs, navigation and the overall experience. Students learn to understand users, organize information and develop clear interface designs.",
      learn: ["Introduction to UI and UX", "User Research Fundamentals", "User Personas", "User Journey Mapping", "Information Architecture", "Wireframing", "Interface Layout and Design", "Typography and Color Systems", "Responsive Interface Design", "Prototyping and Interaction", "Usability Testing", "Design Handoff Fundamentals"],
      projects: ["Design a mobile app interface.", "Create a website wireframe.", "Develop a user journey.", "Build an interactive prototype.", "Prepare a UI/UX case study."],
      careers: ["UI Designer", "UX Designer", "Product Designer", "Digital Interface Designer"],
      image: "classes_image/airpod%202.jpg", alt: "Digital product interface and product design visual", gallery: ["video_design/arts.jpg", "our_programs_img/computer.png"], plan: null
    },
    "web-design": {
      title: "Web Design Course", name: "Web Design", heading: "BUILD BEAUTIFUL DIGITAL EXPERIENCES",
      intro: "Learn how modern websites are planned, designed and developed. Explore visual layouts, responsive design, typography, colors and the fundamentals of HTML, CSS and JavaScript.",
      about: "Web design combines visual creativity with technical knowledge to create websites that are attractive, responsive and easy to use. Students understand website structure, page layouts, design consistency and the basic technologies used to build interactive web experiences.",
      learn: ["Website Structure and Planning", "HTML Fundamentals", "CSS Fundamentals", "JavaScript Basics", "Responsive Web Design", "Navigation and Page Layouts", "Typography and Color Systems", "Images and Media Integration", "Interactive Website Elements", "Website Testing and Optimization", "Basic Deployment Concepts"],
      projects: ["Create a personal portfolio website.", "Design a landing page.", "Build a responsive multi-page website.", "Create an interactive navigation menu.", "Publish a website project."],
      careers: ["Web Designer", "Frontend Developer", "Website Creator", "UI Implementation Assistant"],
      image: "video_design/arts.jpg", alt: "Website and interface design displayed on creative workstations", gallery: ["our_programs_img/computer.png", "classes_image/graphic%20design.png"], plan: null
    },
    "motion-graphics": {
      title: "Motion Graphics Course", name: "Motion Graphics", heading: "MAKE DESIGN MOVE WITH PURPOSE",
      intro: "Combine graphic design, animation and storytelling to create engaging motion visuals. Learn how text, shapes, illustrations and visual elements can be animated to communicate ideas with impact.",
      about: "Motion graphics bring static graphic elements to life through movement. They are used in advertisements, title sequences, brand videos, social media content, explainer videos and digital presentations. Students explore animation timing, visual hierarchy, transitions and the creative process behind motion design.",
      learn: ["Introduction to Motion Graphics", "Motion Design Principles", "Keyframes and Animation", "Typography Animation", "Shape and Icon Animation", "Logo Animation", "Graph Editor and Easing", "Transitions and Visual Effects", "2D Motion Design", "Compositing Fundamentals", "Rendering and Exporting"],
      projects: ["Create an animated logo.", "Design a typography animation.", "Animate shapes and icons.", "Create a promotional motion graphic.", "Produce a short motion design video."],
      careers: ["Motion Graphics Designer", "Motion Designer", "2D Animator", "Logo Animator", "Video Content Designer"],
      image: "image_web/motion%20graphic%20course.png", alt: "Motion graphics artwork and animated design tools", gallery: ["design/motion%20graphic.png", "video_design/arts.jpg"], plan: "motion-graphics"
    },
    "interior-design": {
      title: "Interior Design Course", name: "Interior Design", heading: "TRANSFORM SPACES INTO EXPERIENCES",
      intro: "Explore the creative process of designing functional and visually appealing interior spaces. Learn how colors, materials, lighting, furniture and spatial planning work together to shape an environment.",
      about: "Interior design focuses on planning and improving indoor spaces according to their purpose, appearance and usability. Students explore design concepts, room layouts, color combinations, materials and presentation techniques.",
      learn: ["Introduction to Interior Design", "Design Principles", "Space Planning", "Room Layouts", "Color Theory", "Materials and Finishes", "Furniture Selection and Placement", "Lighting Concepts", "Interior Design Styles", "3D Visualization Basics", "Design Presentation"],
      projects: ["Create a room layout.", "Design a living room concept.", "Develop a bedroom design.", "Prepare a color and material board.", "Present an interior design concept."],
      careers: ["Interior Design Assistant", "Space Planning Assistant", "Interior Visualizer", "Design Presentation Artist"],
      image: "our_programs_img/home%20dream.jpeg", alt: "Interior room concept and spatial design", gallery: ["our_programs_img/home.png", "our_programs_img/inter.jpeg"], plan: null
    },
    "fashion-design": {
      title: "Fashion Design Course", name: "Fashion Design", heading: "TURN YOUR STYLE INTO DESIGN",
      intro: "Discover the creative process behind fashion design. Learn how ideas develop into garments through research, sketching, fabric selection, color combinations and design presentation.",
      about: "Fashion design combines creativity, visual research and garment planning to develop clothing and fashion concepts. Students explore fashion illustration, silhouettes, textiles, patterns and the basic process of developing a fashion collection.",
      learn: ["Introduction to Fashion Design", "Fashion Trends and Research", "Fashion Illustration", "Garment Sketching", "Silhouettes and Proportions", "Fabric and Textile Basics", "Color Combinations", "Pattern Concepts", "Clothing Design Development", "Fashion Collection Presentation"],
      projects: ["Create fashion sketches.", "Develop a clothing concept.", "Prepare a mood board.", "Explore fabric and color combinations.", "Present a small fashion collection."],
      careers: ["Fashion Design Assistant", "Fashion Illustrator", "Fashion Stylist Assistant", "Fashion Visual Designer"],
      image: "our_programs_img/design.jpeg", alt: "Fashion concept and visual design board", gallery: ["our_programs_img/branding.png", "our_programs_img/portfolio.png"], plan: null
    },
    "digital-marketing": {
      title: "Digital Marketing Course", name: "Digital Marketing", heading: "CONNECT BRANDS WITH THE DIGITAL WORLD",
      intro: "Understand how brands communicate with audiences through digital platforms. Learn the fundamentals of content strategy, social media, search engine optimization, advertising and performance analysis.",
      about: "Digital marketing uses online channels to promote products, services and brands. It involves understanding audiences, creating relevant content and evaluating campaign performance. Students explore major digital marketing channels and learn how to plan and analyze digital campaigns.",
      learn: ["Digital Marketing Fundamentals", "Audience Research", "Brand Positioning", "Content Marketing", "Social Media Marketing", "Search Engine Optimization", "Search Engine Marketing Basics", "Paid Advertising Fundamentals", "Email Marketing Basics", "Marketing Analytics", "Campaign Planning"],
      projects: ["Create a social media content plan.", "Develop a basic SEO strategy.", "Prepare a digital campaign concept.", "Analyze sample campaign performance.", "Build a brand promotion plan."],
      careers: ["Digital Marketing Assistant", "Social Media Executive", "SEO Assistant", "Content Marketing Assistant", "Campaign Coordinator"],
      image: "our_programs_img/instagram.jpeg", alt: "Social media campaign creative and digital promotion", gallery: ["our_programs_img/brand.png", "our_programs_img/bad%20ads.png"], plan: null
    },
    "digital-photography": {
      title: "Digital Photography Course", name: "Digital Photography", heading: "CAPTURE MOMENTS. CREATE STORIES.",
      intro: "Learn the fundamentals of digital photography and develop the ability to create meaningful visual stories. Understand camera settings, lighting, composition, exposure and image editing.",
      about: "Digital photography combines technical camera knowledge with creative visual decisions. Students explore how light, perspective, framing and composition influence the final photograph, along with basic post-processing techniques.",
      learn: ["Introduction to Digital Photography", "Camera Types and Settings", "Exposure Triangle", "Aperture, Shutter Speed and ISO", "Focus and Depth of Field", "Composition Techniques", "Natural and Artificial Lighting", "Portrait Photography", "Product Photography", "Photo Editing Fundamentals", "Image Export and Presentation"],
      projects: ["Capture portrait photographs.", "Create product photographs.", "Practice natural-light photography.", "Develop a photo composition series.", "Edit and present a photography collection."],
      careers: ["Photography Assistant", "Product Photographer", "Portrait Photographer", "Photo Editing Artist"],
      image: "our_programs_img/capture.jpeg", alt: "Photography and image capture project", gallery: ["our_programs_img/airpod%202.jpg", "our_programs_img/eye.jpeg"], plan: null
    },
    "maya": {
      title: "Autodesk Maya Course", name: "Maya", heading: "BUILD. ANIMATE. CREATE IN 3D.",
      intro: "Explore professional 3D production using Autodesk Maya. Learn how to model objects and characters, prepare assets, understand rigging and create animation for digital scenes.",
      about: "Autodesk Maya is a professional 3D software application used in modeling, animation, rigging, visual effects and digital production. Students explore the Maya interface and understand the workflow used to create and animate 3D assets.",
      learn: ["Maya Interface and Navigation", "Polygon Modeling", "Object and Character Modeling", "Mesh Editing and Topology", "UV Mapping", "Materials and Texturing", "Lighting and Cameras", "Rigging Fundamentals", "Joints and Skinning", "Keyframe Animation", "Graph Editor", "Rendering and Scene Preparation"],
      projects: ["Model a 3D object.", "Create a simple character model.", "Apply materials and textures.", "Build a basic character rig.", "Animate a simple movement.", "Render a finished 3D scene."],
      careers: ["Maya Modeler", "3D Animator", "Character Artist", "Rigging Assistant", "3D Production Artist"],
      image: "video_design/maya%203d.png", alt: "3D artist modeling a character at a workstation", gallery: ["image_web/3d%20course%202.png", "design/3d%20animation.png"], plan: "3d-animation"
    },
    "unreal-engine": {
      title: "Unreal Engine Course", name: "Unreal Engine", heading: "CREATE IMMERSIVE DIGITAL WORLDS",
      intro: "Discover real-time 3D creation using Unreal Engine. Learn how to build environments, work with materials and lighting, organize scenes and develop interactive real-time experiences.",
      about: "Unreal Engine is a real-time 3D creation platform used for interactive experiences, visualization, virtual production and game development. This course focuses on understanding the engine's interface and its core real-time 3D production workflow.",
      learn: ["Unreal Engine Interface", "Project and Level Setup", "Viewport Navigation", "Importing 3D Assets", "Materials and Textures", "Lighting and Environment Setup", "Landscape and Environment Basics", "Cameras and Cinematics", "Sequencer Fundamentals", "Blueprint Fundamentals", "Real-Time Rendering", "Project Packaging Basics"],
      projects: ["Build a small 3D environment.", "Import and arrange 3D assets.", "Create materials and lighting.", "Develop a cinematic camera sequence.", "Create a simple Blueprint interaction."],
      careers: ["Unreal Engine Artist", "Environment Artist", "Real-Time Visualization Artist", "Virtual Production Assistant", "Technical Artist Assistant"],
      image: "classes_image/forest%20man.png", alt: "Immersive fantasy environment and real-time 3D scene", gallery: ["classes_image/naruto.jpgaaaaa.jpg", "video_design/maya%203d.png"], plan: null
    },
    "digital-audio-video-editing": {
      title: "Digital Audio and Video Editing Course", name: "Digital Audio Video Editing", heading: "CREATE. EDIT. TELL BETTER STORIES.",
      intro: "Learn how audio and video come together to create engaging digital content. Explore editing workflows, timeline organization, sound editing, transitions, color correction and final video production.",
      about: "Digital audio and video editing involves organizing, editing and refining recorded media into a complete visual and audio experience. Students learn how footage is selected, audio is synchronized and editing decisions improve the final presentation.",
      learn: ["Digital Video Editing Fundamentals", "Editing Timeline and Workflow", "Video Cutting and Trimming", "Sequence Organization", "Transitions and Effects", "Audio Editing Fundamentals", "Voice and Music Synchronization", "Sound Effects and Mixing Basics", "Color Correction", "Export Settings and Formats", "Final Video Presentation"],
      projects: ["Edit a short promotional video.", "Create a social media reel.", "Synchronize audio and video.", "Create a short storytelling edit.", "Export a finished video project."],
      careers: ["Video Editor", "Audio-Video Editor", "Content Editor", "Social Media Video Editor", "Post-Production Assistant"],
      image: "image_web/video%20editing%20course.png", alt: "Video editor working at a multi-screen editing workstation", gallery: ["design/video%20editing.png", "video_design/AM_Motion_Lab_Promo.mp4"], plan: "video-editing"
    },
    "industry-ready": {
      title: "Industry Ready Course", name: "Industry Ready", heading: "TURN CREATIVE PRACTICE INTO PROFESSIONAL WORK",
      intro: "Build practical habits for presenting creative work with clarity. Learn how to organize projects, respond to feedback, prepare a portfolio and communicate your process.",
      about: "Industry readiness brings together professional creative workflows: understanding a brief, planning tasks, keeping files organized, refining work through feedback and presenting finished projects. This course supports students as they prepare and explain work from their chosen creative area.",
      learn: ["Understanding Creative Briefs", "Planning and Managing Tasks", "File Organization and Versioning", "Working with Feedback", "Quality Checks and Delivery", "Portfolio Selection", "Presenting Creative Decisions", "Professional Communication", "Teamwork and Collaboration", "Freelance Workflow Basics"],
      projects: ["Turn a brief into a project plan.", "Organize and package a finished project.", "Revise a project using feedback.", "Select work for a portfolio.", "Present a project and explain its decisions."],
      careers: ["Creative Assistant", "Junior Designer", "Production Assistant", "Freelance Creative", "Content Production Assistant"],
      image: "our_programs_img/portfolio.png", alt: "Creative portfolio presentation", gallery: ["our_programs_img/brand.png", "our_programs_img/instagram.jpeg"], plan: null
    },
    "autocad": {
      title: "AutoCAD Course", name: "AutoCAD", heading: "TURN TECHNICAL IDEAS INTO PRECISE DESIGNS",
      intro: "Learn professional computer-aided design techniques and transform ideas into accurate technical drawings. Explore drafting, dimensioning, layouts and 2D drawing workflows used in architecture, engineering and design.",
      about: "AutoCAD is a computer-aided design application used to create precise technical drawings and design documentation. This course introduces essential drawing, editing and organization workflows for clear 2D designs.",
      learn: ["Introduction to AutoCAD Interface", "Drawing Tools and Commands", "Basic Geometric Shapes", "Editing and Modification Tools", "Layers and Object Properties", "Dimensions and Annotations", "Text and Hatching", "Blocks and Reusable Elements", "2D Technical Drafting", "Floor Plans and Layouts", "Plotting and Drawing Export"],
      projects: ["Create a technical 2D drawing.", "Design a basic floor plan.", "Prepare a dimensioned drawing.", "Organize a drawing using layers.", "Create a professional drawing sheet."],
      careers: ["CAD Drafting Assistant", "Junior CAD Designer", "Architectural Drafting Assistant", "Technical Drawing Assistant"],
      image: "our_programs_img/home.png", alt: "Architectural home concept for technical drawing practice", gallery: ["our_programs_img/home%20dream.jpeg"], plan: null
    },
    "desktop-publishing": {
      title: "Desktop Publishing Course", name: "DTP — Desktop Publishing", heading: "DESIGN. ORGANIZE. PUBLISH.",
      intro: "Develop professional page-layout and publishing skills. Combine text, images, typography and graphics to create polished print-ready and digital publications.",
      about: "Desktop Publishing (DTP) is the process of designing and preparing documents for print and digital distribution. It is used for brochures, magazines, books, flyers, newspapers, invitations and promotional materials.",
      learn: ["Introduction to Desktop Publishing", "Page Layout and Composition", "Typography and Font Management", "Color Modes and Color Selection", "Image Placement and Editing", "Document Formatting", "Brochure and Flyer Design", "Magazine and Newspaper Layouts", "Multi-page Document Design", "Print-ready File Preparation", "PDF Export and Publishing"],
      projects: ["Design a professional brochure.", "Create a promotional flyer.", "Prepare a magazine page.", "Design a business document.", "Create a multi-page publication."],
      careers: ["DTP Operator", "Layout Designer", "Print Production Assistant", "Publication Designer", "Graphic Design Assistant"],
      image: "classes_image/graphic%20design.png", alt: "Graphic design poster artwork", gallery: ["our_programs_img/graphic%20design.png"], plan: null
    },
    "tally-prime": {
      title: "Tally Prime Course", name: "Tally Prime", heading: "UNDERSTAND ACCOUNTS. MANAGE BUSINESS.",
      intro: "Learn computerized accounting and business management fundamentals using Tally Prime. Practice recording financial transactions, inventory entries and GST-related transactions, then review business reports.",
      about: "Tally Prime is business management and accounting software used to maintain accounting records, inventory, taxation-related transactions and financial reports. This course introduces practical accounting workflows and core software features.",
      learn: ["Introduction to Tally Prime", "Company Creation and Configuration", "Accounting Fundamentals", "Groups and Ledgers", "Voucher Entry", "Sales and Purchase Entries", "Payment and Receipt Entries", "Journal and Contra Vouchers", "Inventory Management", "GST Fundamentals and Entries", "Banking Transactions", "Financial Statements and Reports"],
      projects: ["Create a sample company.", "Set up accounting ledgers.", "Record sales and purchase transactions.", "Practice payment and receipt entries.", "Generate basic financial reports."],
      careers: ["Accounts Assistant", "Billing Executive", "Junior Accountant", "Inventory Assistant", "Accounting Operator"],
      image: "our_programs_img/computer.png", alt: "Computer workstation used for digital office learning", gallery: [], plan: null
    },
    "ccc": {
      title: "CCC Computer Course", name: "CCC — Course on Computer Concepts", heading: "BUILD YOUR DIGITAL CONFIDENCE",
      intro: "Develop essential computer knowledge and digital skills for everyday professional and personal use. Learn computer operations, office applications and safe access to online services.",
      about: "CCC (Course on Computer Concepts) introduces learners to fundamental computer operations, digital communication, office productivity and internet use. It focuses on practical computer knowledge for modern digital environments.",
      learn: ["Introduction to Computers", "Computer Hardware and Software", "Operating System Fundamentals", "File and Folder Management", "Word Processing", "Spreadsheet Fundamentals", "Presentation Software", "Internet and Web Browsing", "Email and Digital Communication", "Online Services and Digital Payments", "Cybersecurity and Safe Internet Practices"],
      projects: ["Create and format a document.", "Prepare a basic spreadsheet.", "Design a presentation.", "Send and organize emails.", "Practice safe internet browsing."],
      careers: ["Computer Operator", "Office Assistant", "Data Entry Assistant", "Administrative Support Assistant"],
      image: "our_programs_img/computer.png", alt: "Computer workstation for digital skills practice", gallery: [], plan: null
    },
    "adca": {
      title: "ADCA Course", name: "ADCA — Advanced Diploma in Computer Applications", heading: "ADVANCE YOUR COMPUTER SKILLS",
      intro: "Build a broad foundation in computer applications and office technology. Explore productivity tools, digital documentation, databases, accounting applications and practical computer operations.",
      about: "ADCA (Advanced Diploma in Computer Applications) is a broad computer applications program designed to develop practical digital and office-related skills. Its topics can include computer fundamentals, office productivity, accounting software, internet applications and related technologies based on the institute’s curriculum.",
      learn: ["Computer Fundamentals", "Operating Systems", "Word Processing", "Spreadsheet Applications", "Presentation Software", "Internet and Email", "Database Fundamentals", "Computerized Accounting Basics", "Tally Prime Fundamentals", "Digital Documentation", "Data Management", "Practical Computer Applications"],
      projects: ["Prepare professional documents.", "Create spreadsheets and reports.", "Design presentations.", "Practice basic accounting entries.", "Organize and manage digital information."],
      careers: ["Computer Operator", "Office Assistant", "Data Entry Executive", "Accounts Assistant", "Administrative Support Assistant"],
      image: "our_programs_img/2026.jpeg", alt: "Digital learning and computer application projects", gallery: ["our_programs_img/computer.png"], plan: null
    },
    "dca": {
      title: "DCA Course", name: "DCA — Diploma in Computer Applications", heading: "START YOUR JOURNEY INTO COMPUTING",
      intro: "Start with computer fundamentals and develop useful digital skills for everyday work. Learn computer operations, office applications, internet use and basic data management.",
      about: "DCA (Diploma in Computer Applications) introduces students to computer systems and commonly used software applications. It is designed for learners who want practical computer knowledge and confidence using digital tools.",
      learn: ["Introduction to Computers", "Hardware and Software Basics", "Operating System Fundamentals", "File and Folder Management", "Word Processing", "Spreadsheet Basics", "Presentation Fundamentals", "Internet and Email", "Basic Database Concepts", "Digital Documentation", "Practical Computer Operations"],
      projects: ["Create formatted documents.", "Prepare basic spreadsheets.", "Create simple presentations.", "Organize computer files.", "Practice internet and email usage."],
      careers: ["Computer Operator", "Data Entry Assistant", "Office Assistant", "Junior Computer Applications Assistant"],
      image: "our_programs_img/computer.png", alt: "Computer workstation for office application practice", gallery: [], plan: null
    },
    "computer-fundamentals": {
      title: "Computer Fundamentals Course", name: "Computer Fundamentals", heading: "UNDERSTAND COMPUTERS FROM THE GROUND UP",
      intro: "Build computer knowledge from the beginning. Learn what computers are, how their components work and how software, operating systems and digital information fit together.",
      about: "Computer Fundamentals introduces beginners to essential computing concepts, including hardware, software, operating systems, storage, input and output devices and everyday digital operations.",
      learn: ["Introduction to Computers", "History and Generations of Computers", "Types of Computers", "Computer Hardware Components", "Input and Output Devices", "CPU and Memory", "Storage Devices", "Software and Applications", "Operating System Basics", "File and Folder Management", "Internet Fundamentals", "Basic Computer Troubleshooting"],
      projects: ["Identify computer components.", "Understand input and output devices.", "Create and organize folders.", "Install and use basic applications.", "Practice everyday computer operations."],
      careers: ["Computer Support Trainee", "Computer Operator", "Office Assistant", "Entry-level IT Support Assistant"],
      image: "our_programs_img/computer.png", alt: "Desktop computer and workstation for learning computer basics", gallery: [], plan: null
    }
  };

  const learnLinks = [
    ["3D Animation", "3d-animation"], ["2D Animation", "2d-animation"], ["Visual Effects (VFX)", "visual-effects"],
    ["Game Art Design", "game-art-design"], ["Graphic Design", "graphic-design"], ["UI & UX", "ui-ux-design"],
    ["Web Design", "web-design"], ["Motion Graphics", "motion-graphics"], ["Interior Design", "interior-design"],
    ["Fashion Design", "fashion-design"], ["Digital Marketing", "digital-marketing"], ["Digital Photography", "digital-photography"],
    ["Maya", "maya"], ["Unreal Engine", "unreal-engine"], ["Digital Audio Video Editing", "digital-audio-video-editing"], ["Industry Ready", "industry-ready"],
    ["AutoCAD", "autocad"], ["DTP", "desktop-publishing"], ["Tally Prime", "tally-prime"], ["CCC", "ccc"],
    ["ADCA", "adca"], ["DCA", "dca"], ["Computer Fundamentals", "computer-fundamentals"]
  ];
  const detailUrl = (slug) => "course-" + slug + ".html";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const linkItems = learnLinks.map(([label, slug]) => `<a href="${detailUrl(slug)}">${label}</a>`).join("");

  const header = document.getElementById("courseSiteHeader");
  if (header) header.innerHTML = `
    <header class="nav" id="nav"><div class="nav__inner">
      <a href="index.html" class="nav__logo" aria-label="AM Motion Lab home"><img src="image_web/full-logo.png" alt="AM Motion Lab" class="nav__logo-full"><img src="image_web/icon_logo.png" alt="AM Motion Lab" class="nav__logo-icon"></a>
      <nav class="nav__links" aria-label="Primary"><a href="index.html">Home</a><div class="learn-nav" id="learnNav"><button class="learn-nav__trigger" type="button" aria-expanded="false" aria-controls="learnMenu">Learn <span aria-hidden="true">⌄</span></button><div class="learn-menu" id="learnMenu" aria-label="Learn courses"><a href="learn.html">My Learning</a>${linkItems}</div></div><a href="student/certificate-center.html">Certificates</a><a href="projects.html">Projects</a><a href="about.html">About</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></nav>
      <a href="contact.html" class="btn btn--primary nav__cta">Start Learning</a><button class="nav__burger" id="navBurger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
    </div><div class="mobile-menu" id="mobileMenu"><a href="index.html">Home</a><details class="mobile-learn"><summary>Learn</summary><a href="learn.html">My Learning</a>${linkItems}</details><a href="student/certificate-center.html">Certificates</a><a href="projects.html">Projects</a><a href="about.html">About</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="contact.html" class="btn btn--primary">Start Learning</a></div></header>`;

  const footer = document.getElementById("courseSiteFooter");
  if (footer) footer.innerHTML = `
    <footer class="footer"><div class="footer__inner">
      <div class="footer__brand"><img src="image_web/full-logo.png" alt="AM Motion Lab" class="footer__logo"><p class="footer__tagline">Learn &bull; Create &bull; Earn</p><p class="footer__desc">An online creative learning platform teaching video editing, motion graphics, animation and graphic design through practical, project-based training.</p></div>
      <div class="footer__col"><h4>Navigate</h4><a href="index.html">Home</a><a href="learn.html">Learn</a><a href="courses.html">Courses</a><a href="projects.html">Projects</a><a href="about.html">About</a><a href="faq.html">FAQ</a></div>
      <div class="footer__col"><h4>Learning Areas</h4><a href="course-digital-audio-video-editing.html">Video Editing</a><a href="course-motion-graphics.html">Motion Graphics</a><a href="course-2d-animation.html">2D &amp; 3D Animation</a><a href="course-graphic-design.html">Graphic Design</a></div>
      <div class="footer__col"><h4>Contact</h4><a href="mailto:funflip8434ankit@gmail.com">funflip8434ankit@gmail.com</a><a href="tel:+918434959801">8434959801</a><a href="tel:+918873181698">8873181698</a><a href="https://instagram.com/am_motion_77" target="_blank" rel="noopener">Instagram &mdash; am_motion_77</a><a href="https://youtube.com/@ammotion18" target="_blank" rel="noopener">YouTube &mdash; @ammotion18</a></div>
    </div><div class="footer__bottom"><p>&copy; <span id="year"></span> AM Motion Lab. All rights reserved.</p></div></footer>`;

  const main = document.getElementById("courseDetailRoot");
  const course = main && courses[main.dataset.courseDetail];
  if (!course) return;
  document.title = course.title + " — AM Motion Lab";
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = course.intro;

  const buyLink = course.plan
    ? `<a class="btn btn--primary" href="courses.html?plan=${encodeURIComponent(course.plan)}#plans">View Course Plans</a>`
    : `<a class="btn btn--primary" href="contact.html?interest=${encodeURIComponent(course.name)}">Enquire About This Course</a>`;
  const list = (items, className) => items.map((item) => `<li class="${className || ""}">${escapeHtml(item)}</li>`).join("");
  const gallery = course.gallery.map((src, index) => {
    const ext = src.toLowerCase().endsWith(".mp4");
    const media = ext ? `<video src="${src}" controls preload="metadata" aria-label="${escapeHtml(course.name)} project video"></video>` : `<img src="${src}" alt="${escapeHtml(course.name)} project example ${index + 1}" loading="lazy">`;
    return `<figure class="course-detail__gallery-item">${media}<figcaption>${index === 0 ? "Course artwork" : "Project reference"}</figcaption></figure>`;
  }).join("");

  main.innerHTML = `
    <section class="course-detail-hero page-first"><div class="course-detail__hero-inner">
      <div class="course-detail__hero-copy"><p class="eyebrow">AM Motion Lab &nbsp; / &nbsp; ${escapeHtml(course.name)}</p><h1>${escapeHtml(course.heading)}</h1><p class="course-detail__intro">${escapeHtml(course.intro)}</p><div class="course-detail__actions">${buyLink}<a class="btn btn--ghost" href="courses.html">Explore Courses</a></div></div>
      <figure class="course-detail__hero-image"><img src="${course.image}" alt="${escapeHtml(course.alt)}"><figcaption>${escapeHtml(course.name)}</figcaption></figure>
    </div></section>
    <section class="course-detail__about"><div class="course-detail__section-inner course-detail__about-grid${course.gallery.length ? "" : " course-detail__about-grid--solo"}"><div><p class="eyebrow">Course overview</p><h2>About ${escapeHtml(course.name)}</h2><p>${escapeHtml(course.about)}</p></div>${course.gallery.length ? `<div class="course-detail__gallery${course.gallery.length === 1 ? " course-detail__gallery--single" : ""}">${gallery}</div>` : ""}</div></section>
    <section class="course-detail__curriculum"><div class="course-detail__section-inner"><p class="eyebrow">Build practical skills</p><h2>What You’ll Learn</h2><ul class="course-detail__learn-list">${list(course.learn, "")}</ul></div></section>
    <section class="course-detail__projects"><div class="course-detail__section-inner"><p class="eyebrow">Learn by doing</p><h2>Practical Projects</h2><div class="course-detail__project-grid">${course.projects.map((project, index) => `<article class="course-detail__project"><span>0${index + 1}</span><p>${escapeHtml(project)}</p></article>`).join("")}</div></div></section>
    <section class="course-detail__careers"><div class="course-detail__section-inner"><p class="eyebrow">Possible career applications</p><h2>Where These Skills Can Be Used</h2><ul class="course-detail__career-list">${list(course.careers, "")}</ul><p class="course-detail__career-note">Career paths depend on your interests, practice and portfolio. This course does not guarantee employment or placement.</p></div></section>
    <section class="course-detail__cta"><div class="course-detail__section-inner"><p class="eyebrow">Your next step</p><h2>Ready to start creating?</h2><p>Explore the learning path for ${escapeHtml(course.name)} and choose how you would like to get started.</p><div class="course-detail__actions">${buyLink}<a class="btn btn--ghost" href="contact.html">Talk to Us</a></div></div></section>`;
})();
