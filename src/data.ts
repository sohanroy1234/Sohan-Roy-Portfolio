export const profile = {
  name: 'Sohan Roy',
  location: 'Bengaluru, India',
  email: 'sohanroy9898@gmail.com',
  github: 'https://github.com/sohanroy1234',
  linkedin: 'https://www.linkedin.com/in/sohan-roy-7578372a1/',
  resume: `${import.meta.env.BASE_URL}Sohan_Roy_Resume.pdf`,
  headline: 'Computer Science Engineering student building practical software systems.',
  roles: ['AI-powered applications', 'network traffic analysis tools', 'CI/CD and cloud workflows'],
  summary: 'I am a Computer Science and Engineering student at Dayananda Sagar College of Engineering, graduating in 2027. I enjoy building practical software and understanding how systems work end to end. My project work spans local AI-powered information retrieval, offline deep packet inspection, and CI/CD deployment workflows. I am strengthening my foundations in data structures and algorithms, object-oriented programming, databases, operating systems and computer networks.',
}

export const stats = [
  { value: 7.09, decimals: 2, suffix: '', label: 'CGPA, B.E. CSE' },
  { value: 3, decimals: 0, suffix: '', label: 'Featured projects' },
  { value: 250, decimals: 0, suffix: '+', label: 'Coding questions solved' },
  { value: 2027, decimals: 0, suffix: '', label: 'Graduating' },
]

export const focus = [
  { title: 'AI and information retrieval', text: 'Local LLM integration, embeddings, document question answering and vector search using multiple indexing approaches.' },
  { title: 'Computer networks and systems', text: 'Offline PCAP analysis, packet parsing, connection tracking, traffic classification and multithreaded processing.' },
  { title: 'Cloud and DevOps', text: 'Containerized applications, Jenkins CI/CD workflows, Docker, infrastructure automation and deployment concepts.' },
]

export const skillGroups: { name: string; items: string[] }[] = [
  { name: 'Programming', items: ['C', 'C++', 'Python', 'SQL'] },
  { name: 'CS fundamentals', items: ['Artificial Intelligence and Machine Learning', 'Data Structures and Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design Basics'] },
  { name: 'AI and information retrieval', items: ['Ollama', 'LLM Integration', 'RAG', 'Embeddings', 'Vector Search', 'HNSW', 'KD-Tree', 'Similarity Metrics', 'PCA'] },
  { name: 'Networking', items: ['Deep Packet Inspection', 'PCAP Analysis', 'TCP/IP', 'Packet Parsing', 'TLS/SNI Inspection', 'Connection Tracking', 'Multithreading'] },
  { name: 'Cloud and DevOps', items: ['AWS fundamentals', 'Docker', 'Jenkins', 'Terraform', 'CI/CD', 'ECR', 'ECS Fargate', 'ALB', 'IAM', 'VPC'] },
  { name: 'Tools and databases', items: ['Git', 'GitHub', 'CMake', 'MinGW', 'Vector Databases', 'Apache Kafka'] },
]

export type Category = 'AI and ML' | 'Networking' | 'DevOps'
export type DiagramKind = 'rag' | 'pipeline' | 'chain' | 'orderflow' | 'agent'
export interface Project {
  id: string; title: string; tagline: string; summary: string; categories: Category[]; accent: string;
  kind: DiagramKind; highlights: string[]; stack: string[]; github?: string; demo?: string
}
export const categories: ('All' | Category)[] = ['All', 'AI and ML', 'Networking', 'DevOps']
export const projects: Project[] = [
  {
    id: 'nexora', title: 'NexoraAI', tagline: 'A local AI-powered information retrieval application with vector search and document question answering.',
    summary: 'A C++ application with a browser-based interface that ingests documents, creates embeddings locally through Ollama and retrieves relevant content to answer questions. It supports multiple vector-search approaches and similarity metrics.',
    categories: ['AI and ML'], accent: '#5b52ff', kind: 'rag',
    highlights: [
      'Implemented HNSW, KD-Tree and brute-force vector search approaches.',
      'Integrated nomic-embed-text for embeddings and Llama 3.2 for locally generated responses through Ollama.',
      'Built document ingestion, overlapping text chunking, embedding generation and similarity-based retrieval.',
      'Exposed REST API endpoints for vector search, benchmarking, document management and question answering.'
    ],
    stack: ['C++17', 'Ollama', 'nomic-embed-text', 'Llama 3.2', 'HNSW', 'KD-Tree', 'REST API', 'cpp-httplib'],
    github: 'https://github.com/sohanroy1234/NexoraAI', demo: 'https://drive.google.com/file/d/1dY-UaXsK1JDvkD5lkgAunn2vQRk7YMnV/view?usp=sharing'
  },
  {
    id: 'netscope', title: 'NetScope-DPI', tagline: 'An offline deep packet inspection engine for analysing and filtering captured network traffic.',
    summary: 'A C++ PCAP processing tool that parses network packets, tracks connections, extracts visible host information and classifies application traffic. It can apply rules to selected traffic while processing a capture file offline.',
    categories: ['Networking'], accent: '#0fa88c', kind: 'chain',
    highlights: [
      'Implemented Ethernet, IP and TCP parsing with five-tuple connection tracking.',
      'Extracted TLS Server Name Indication (SNI) and HTTP Host information where available in captured packets.',
      'Added application-level traffic classification and rule-based filtering for offline PCAP processing.',
      'Built a multithreaded processing design with reader and processor threads, consistent hashing, load balancing and thread-safe queues.',
      'Tested PCAP processing and application filtering using sample captures and output statistics.'
    ],
    stack: ['C++', 'CMake', 'PCAP', 'TCP/IP', 'Packet Parsing', 'TLS/SNI', 'Multithreading'],
    github: 'https://github.com/sohanroy1234/NetScope-DPI', demo: 'https://drive.google.com/file/d/1zN9_EXAE9dSnkP5FK57FzESz5dSgTl_n/view?usp=sharing'
  },
  {
    id: 'clouddeploy', title: 'CloudDeploy', tagline: 'AWS-based CI/CD deployment project using Jenkins, Docker and Terraform.',
    summary: 'A Jenkins-based CI/CD workflow for building and deploying a containerized application to AWS. The infrastructure uses EC2, ECR, ECS Fargate and an Application Load Balancer, with Terraform defining cloud resources and networking.',
    categories: ['DevOps'], accent: '#f0802d', kind: 'pipeline',
    highlights: [
      'Configured a Jenkins CI/CD workflow for building and deploying a containerized application.',
      'Integrated Docker with AWS services including EC2, ECR, ECS Fargate and Application Load Balancer.',
      'Used Terraform to define networking and deployment infrastructure as code.',
      'Configured IAM roles and permissions, health-check smoke tests and deployment rollback-related workflow steps.',
      'Structured pipeline stages for image build, ECR publishing, ECS deployment, health checks and rollback handling.'
    ],
    stack: ['Jenkins', 'Docker', 'AWS EC2', 'ECR', 'ECS Fargate', 'ALB', 'Terraform', 'IAM', 'VPC', 'CI/CD'],
    github: 'https://github.com/sohanroy1234/CloudDeploy', demo: 'https://drive.google.com/file/d/1iB_HuCyY6Q7nT4k4iYvwSt36J0vM18mH/view?usp=sharing'
  }]

export const experience: { role: string; org: string; place: string; period: string; points: string[] }[] = []
export const education = [
  { school: 'Dayananda Sagar College of Engineering', detail: 'B.E. in Computer Science and Engineering', period: '2023–2027', score: 'CGPA 7.09', place: 'Bengaluru, India' },
  { school: 'NPS International School', detail: 'Class XII (CBSE)', period: '2023', score: '65%', place: 'Guwahati, Assam' },
  { school: 'South Point School', detail: 'Class X (CBSE)', period: '2021', score: '84.33%', place: 'Guwahati, Assam' },
]
export const certifications = [
  { title: 'Computer Networks and Internet Protocol', issuer: 'NPTEL', note: 'Silver Medal', color: '#ffc83d' },
  { title: 'Networking Basics', issuer: 'Cisco Networking Academy', note: 'Certificate', color: '#0fa88c' },
  { title: 'Cloud Computing Foundations', issuer: 'Google Cloud', note: 'Certificate', color: '#2b9cf0' },
  { title: 'Introduction to Generative AI', issuer: 'Google Cloud Skills', note: 'Learning badge', color: '#4285f4' },
]
export const hackathons = ['atomQUEST 2026 — Team AquaOracle', 'Tata Elxsi TELIPORT Season 4 — Team Nexora']
export const ringWords = ['C++', 'Ollama', 'Vector Search', 'PCAP', 'TCP/IP', 'Docker', 'Jenkins', 'Kubernetes']
