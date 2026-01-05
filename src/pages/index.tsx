import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Code,
  Database,
  Globe,
  Zap,
  BookOpen,
  Lightbulb,
  Rocket,
  Github,
  Mail,
  Terminal,
  Layers,
  Smartphone
} from "lucide-react";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section - Split Layout */}
      <section
        id="hero"
        className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950"
      >
        {/* Geometric Background Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block">
                <Badge variant="secondary" className="text-sm px-4 py-1.5 mb-4">
                  <GraduationCap className="h-3.5 w-3.5 mr-2" />
                  4th Year BSIT Student
                </Badge>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
                <span className="block text-slate-900 dark:text-slate-100">Hi, I'm</span>
                <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mt-2">
                  Ian John L. Dal
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
                Standing at the intersection of finishing my degree and starting my professional career. 
                A student developer with relentless curiosity and the grit to learn.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  onClick={() => {
                    const element = document.getElementById('projects');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  <Github className="h-5 w-5" />
                  View Projects
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="gap-2 border-2"
                  onClick={() => {
                    const element = document.getElementById('about');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  <Mail className="h-5 w-5" />
                  Let's Connect
                </Button>
              </div>
            </div>

            {/* Right Side - Avatar with Decorative Elements */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative">
                {/* Animated Rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-80 border-4 border-blue-200 dark:border-blue-800 rounded-full animate-spin-slow"></div>
                  <div className="absolute w-72 h-72 border-4 border-indigo-200 dark:border-indigo-800 rounded-full animate-spin-slow-reverse"></div>
                </div>
                
                <Avatar className="w-64 h-64 border-8 border-white dark:border-slate-800 shadow-2xl relative z-10">
                  <AvatarImage src="profile.jpg" />
                  <AvatarFallback className="text-5xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                    IJD
                  </AvatarFallback>
                </Avatar>

                {/* Floating Icons */}
                <div className="absolute -top-8 -left-8 bg-white dark:bg-slate-800 p-4 rounded-full shadow-lg animate-float">
                  <Code className="h-6 w-6 text-blue-600" />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-white dark:bg-slate-800 p-4 rounded-full shadow-lg animate-float-delayed">
                  <Rocket className="h-6 w-6 text-indigo-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-400 dark:border-slate-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-slate-400 dark:bg-slate-600 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* About Me Section - Timeline Style */}
      <section id="about" className="py-24 px-6 lg:px-12 bg-white dark:bg-slate-900 relative">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-slate-100">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-6 max-w-2xl mx-auto">
              The Journey of a Student Developer
            </p>
          </div>

          <div className="space-y-12">
            {/* Main Story */}
            <div className="relative pl-8 border-l-4 border-blue-500 dark:border-blue-400">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 dark:bg-blue-400 rounded-full border-4 border-white dark:border-slate-900"></div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  The Journey Begins
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  I am currently a 4th-year BSIT student, standing at the intersection of finishing my degree and starting my professional career. 
                  Like many students in the world of Information Technology, my journey has been a whirlwind of late-night coding sessions, 
                  troubleshooting logic errors, and the constant excitement of seeing a project finally "click."
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  I don't claim to know everything in the tech world moves too fast for that. But what I do bring to the table is a solid foundation, 
                  a relentless curiosity, and the grit of a student who has learned how to learn.
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="relative pl-8 border-l-4 border-indigo-500 dark:border-indigo-400">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-500 dark:bg-indigo-400 rounded-full border-4 border-white dark:border-slate-900"></div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Lightbulb className="h-6 w-6 text-indigo-600" />
                  The "4th Year" Perspective
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  Being in my final year of IT has taught me that coding isn't just about syntax; it's about problem-solving. 
                  Whether I'm figuring out why an array isn't mapping correctly or how to better structure a database, I enjoy the puzzle.
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  I am currently looking for opportunities where I can apply what I've learned in the classroom to real-world projects. 
                  I am a fast learner, a collaborative teammate, and I am ready to turn my "basic" knowledge into professional expertise.
                </p>
              </div>
            </div>

            {/* Why Work With Me */}
            <div className="relative pl-8 border-l-4 border-purple-500 dark:border-purple-400">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-purple-500 dark:bg-purple-400 rounded-full border-4 border-white dark:border-slate-900"></div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Rocket className="h-6 w-6 text-purple-600" />
                  Why Work With Me?
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  I am at that stage where I am extremely moldable. I haven't been stuck in "old ways" of doing things. 
                  I am fresh, updated on modern trends like Tailwind and Node.js, and I have the energy of someone who is genuinely 
                  excited to build their first major mark on the web.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Grid with Icons */}
      <section id="skills" className="py-24 px-6 lg:px-12 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-slate-100">
              My Academic & Technical Path
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-6">
              During my four years in the BSIT program, I've been exposed to a wide variety of technologies
            </p>
          </div>

          {/* Main Stack */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-slate-100 flex items-center gap-3">
              <Zap className="h-7 w-7 text-yellow-500" />
              My "Main" Stack
            </h3>
            <p className="text-slate-700 dark:text-slate-300 mb-8 text-lg max-w-3xl">
              While I have dipped my toes in many waters, I have spent the most time focusing on the JavaScript ecosystem. 
              I find the flow of building a full-stack application using a single language incredibly rewarding.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-blue-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Database className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">The Backend</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  I primarily focus on Node.js and Express.js. I enjoy the logic of handling routes and making sure the "brain" of the application works correctly.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">Express.js</Badge>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-indigo-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                    <Globe className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">The Frontend</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  I work with HTML and CSS to build the structure of my ideas, often using Tailwind CSS to make things look modern and responsive without the headache of standard CSS bloat.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">HTML</Badge>
                  <Badge variant="secondary">CSS</Badge>
                  <Badge variant="secondary">Tailwind CSS</Badge>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-purple-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <Terminal className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">The Workflow</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  I've moved toward using Vite for my development because it's fast and fits the way I like to build.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Vite</Badge>
                  <Badge variant="secondary">JavaScript</Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Toolkit */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-slate-900 dark:text-slate-100 flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-green-500" />
              The "Learning" Toolkit
            </h3>
            <p className="text-slate-700 dark:text-slate-300 mb-8 text-lg max-w-3xl">
              As a student, my curriculum has introduced me to many different technologies. While I wouldn't call myself an expert in these yet, 
              I have a working knowledge of them. Some of these tools were introduced to me in a classroom setting for only a month or two. 
              I believe in being transparent: I am still deepening my knowledge in these areas.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Smartphone className="h-5 w-5 text-blue-600" />
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">Mobile & Frameworks</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">React</Badge>
                  <Badge variant="outline">React Native</Badge>
                  <Badge variant="outline">Angular.js</Badge>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Code className="h-5 w-5 text-indigo-600" />
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">Legacy & Scripting</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Java</Badge>
                  <Badge variant="outline">Python</Badge>
                  <Badge variant="outline">PHP</Badge>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="h-5 w-5 text-green-600" />
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">Fundamentals</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Database</Badge>
                  <Badge variant="outline">API Integration</Badge>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <Layers className="h-5 w-5 text-purple-600" />
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">Tools</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Git</Badge>
                  <Badge variant="outline">GitHub</Badge>
                  <Badge variant="outline">VS Code</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 lg:px-12 bg-white dark:bg-slate-900">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-slate-100">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-6">
              Some of my recent work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              title="SugbuDeals Mobile"
              description="With my team i contributed in this project mostly in frontend development but also some of the backend. This is a React Native mobile application for discovering and sharing the best deals in Cebu (Sugbu). Find discounts, promotions, and special offers from local businesses near you. Capstone project featuring location-based deal discovery and real-time notifications."
              technologies={["React Native", "TypeScript", "Expo", "Mobile Development"]}
              videoUrl="/sugbudeals.mp4"
              image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80"
              githubUrl="https://github.com/SugbuDeals/mobile"
            />
            <ProjectCard
              title="AGABAY Pocket Classroom"
              description="This project was purposely made for the convention in our school to showcase it to our guest judges but also for my fellow schoolmates too that came from different departments. I was the one in charge of the software development aswell as the hardware integration. We were only consisting of 3 people in the team, my other members contributed in financial assistance and hardware assistance. An innovative educational platform with IoT integration for smart classroom management. Features real-time monitoring, automated attendance tracking, and interactive learning tools. Designed to enhance the educational experience through technology."
              technologies={["IoT", "Python", "HTML", "CSS", "JavaScript", "Hardware Integration"]}
              videoUrl="/agbay.mp4"
              image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&q=80"
              githubUrl="https://github.com/ianjohndal5/Poject-AGABAY-Pocket-Classroom"
            />
            <ProjectCard
              title="LendSpace"
              description="This project introduced me to the .NET framework and it was my first time using it. I contributed in this project mostly in designing and the finishing touches of the backend. A comprehensive facility lending platform that allows users to book, manage, and track facility rentals. Features include availability calendars, booking management, and facility categorization. Perfect for managing shared spaces and resources."
              technologies={["Web Development", "JavaScript", "HTML", "CSS", "Database"]}
              videoUrl="/lendspace.mp4"
              image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&q=80"
              githubUrl="https://github.com/ianjohndal5/LendSpace"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

