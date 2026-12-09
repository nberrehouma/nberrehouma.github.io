const LESSONS_DATA = [
  {
    id: "mern-fullstack",
    category: "Web & Cloud",
    title: "Full-Stack Web Development (MERN)",
    level: "Licence 3 ISIL / RTW",
    description: "End-to-end architecture with MongoDB, Express.js, React, and Node.js, REST APIs, and container deployment.",
    tags: ["React", "Node.js", "MongoDB", "Docker"],
    repoUrl: "https://github.com/YOUR_USERNAME/mern-university-course",
    resources: [
      { label: "Lecture 1–4: Full-Stack Architecture (PDF)", url: "assets/slides/mern_course.pdf" },
      { label: "TP Lab: REST API & JWT Auth", url: "https://github.com/YOUR_USERNAME/mern-university-course/tree/main/labs" }
    ],
    // Live embedded StackBlitz playground
    playgroundTitle: "Interactive Node.js / Express Sandbox",
    playgroundUrl: "https://stackblitz.com/edit/node-starter?embed=1&file=index.js&theme=dark"
  },
  {
    id: "arch-nasm",
    category: "Systems & Low-Level",
    title: "Computer Architecture & x86 Assembly (NASM)",
    level: "Licence 2 Informatique",
    description: "CPU registers, memory addressing, stack frames, system calls, and low-level debugging with GDB.",
    tags: ["x86-64", "NASM", "GDB", "Linux"],
    repoUrl: "https://github.com/YOUR_USERNAME/x86-nasm-labs",
    resources: [
      { label: "Slides: Registers, Stack & Calling Conventions (PDF)", url: "assets/slides/nasm_arch.pdf" },
      { label: "GDB Debugging Cheat Sheet", url: "https://github.com/YOUR_USERNAME/x86-nasm-labs#gdb-guide" }
    ],
    // Interactive Compiler Explorer (Godbolt) embed
    playgroundTitle: "Live x86-64 Assembly & Disassembly Playground",
    playgroundUrl: "https://godbolt.org/e?readOnly=false#g:!((g:!((g:!((h:codeEditor,i:(filename:'example.c',fontScale:14,fontUsePx:'0',j:1,lang:c%2B%2B,selection:(endColumn:1,endLineNumber:1,positionColumn:1,positionLineNumber:1,selectionStartColumn:1,selectionStartLineNumber:1),source:'int+max_array(int*+arr,+int+n)+%7B%0A++++int+m+%3D+arr%5B0%5D%3B%0A++++for(int+i%3D1%3B+i%3Cn%3B+i%2B%2B)%0A++++++++if(arr%5Bi%5D+%3E+m)+m+%3D+arr%5Bi%5D%3B%0A++++return+m%3B%0A%7D'),l:'5',n:'0',o:'C%2B%2B+source+%231',t:'0')),k:50,l:'4',n:'0',o:'',s:0,t:'0'),(g:!((h:compiler,i:(compiler:gsnapshot,filters:(b:'0',binary:'1',binaryObject:'1',commentOnly:'0',debugCalls:'1',demangle:'0',directives:'0',execute:'1',intel:'1',libraryCode:'0',trim:'1',verboseDemangling:'0'),flagsViewOpen:'1',fontScale:14,fontUsePx:'0',j:1,lang:c%2B%2B,libs:!(),options:'-O1+-masm%3Dintel',overrides:!(),selection:(endColumn:1,endLineNumber:1,positionColumn:1,positionLineNumber:1,selectionStartColumn:1,selectionStartLineNumber:1),source:1),l:'5',n:'0',o:'+x86-64+gcc+(trunk)+(Editor+%231)',t:'0')),k:50,l:'4',n:'0',o:'',s:0,t:'0')),l:'2',n:'0',o:'',t:'0')),version:4"
  },
  {
    id: "sys-net-admin",
    category: "Networks & Virtualization",
    title: "Systems & Network Administration",
    level: "Master 1 (UFC & Univ. Guelma)",
    description: "Linux server administration, Cisco routing/switching, Proxmox VE virtualization, LXC containers, and Scapy packet crafting.",
    tags: ["Linux", "Cisco", "Proxmox", "Scapy"],
    repoUrl: "https://github.com/YOUR_USERNAME/linux-cisco-labs",
    resources: [
      { label: "Lab Manual: VLANs, OSPF & Linux Firewalls (PDF)", url: "assets/slides/net_admin.pdf" },
      { label: "Docker & Proxmox Lab Topologies", url: "https://github.com/YOUR_USERNAME/linux-cisco-labs" }
    ],
    playgroundTitle: "Interactive Python / Scapy Network Playground",
    playgroundUrl: "https://trinket.io/embed/python3/a5bd54189b"
  },
  {
    id: "ai-rag-robotics",
    category: "AI & Embodied Robotics",
    title: "Local RAG Pipelines & ROS 2 Navigation",
    level: "Research & Master PFE Supervision",
    description: "Retrieval-Augmented Generation with Ollama & ChromaDB, plus autonomous TurtleBot 4 navigation in ROS 2 & Gazebo.",
    tags: ["Ollama", "ChromaDB", "ROS 2", "CUDA"],
    repoUrl: "https://github.com/YOUR_USERNAME/rag-and-ros2-experiments",
    resources: [
      { label: "Architecture Notes: Local RAG with Node.js & ChromaDB", url: "https://github.com/YOUR_USERNAME/rag-and-ros2-experiments" },
      { label: "ROS 2 Nav2 & BehaviorTree.CPP Simulation Guide", url: "https://github.com/YOUR_USERNAME/rag-and-ros2-experiments" }
    ],
    playgroundTitle: "Interactive Python / AI Notebook Sandbox",
    playgroundUrl: "https://jupyterlite.github.io/demo/repl/index.html?kernel=python&toolbar=1"
  }
];
