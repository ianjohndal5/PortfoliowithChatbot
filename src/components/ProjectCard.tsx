import React from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  videoUrl?: string;
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
}

function ProjectCard({ title, description, videoUrl, technologies, image, githubUrl, demoUrl }: ProjectCardProps): React.JSX.Element {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
      {/* Decorative gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-indigo-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:via-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-300 pointer-events-none"></div>
      
      {/* Project Video */}
      {videoUrl && (
        <div className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20">
          <video 
            src={videoUrl} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            controls
            loop
            muted
            autoPlay
            playsInline
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
      {/* Project Image */}
      {image && (
        <div className="relative w-full h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      
      <CardHeader className="relative z-10">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <CardTitle className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center gap-2">
              {title}
              <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="relative z-10 space-y-4">
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <Badge 
              key={index}
              variant="secondary"
              className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
            >
              {tech}
            </Badge>
          ))}
        </div>
        
        <div className="flex gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
          {githubUrl && (
            <Button 
              size="sm" 
              variant="outline" 
              className="gap-2 flex-1 group/btn hover:bg-blue-50 dark:hover:bg-blue-950 hover:border-blue-500 dark:hover:border-blue-400"
              asChild
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                Code
              </a>
            </Button>
          )}
          {demoUrl && (
            <Button 
              size="sm" 
              className="gap-2 flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 group/btn"
              asChild
            >
              <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                <span>Demo</span>
                <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default ProjectCard;

