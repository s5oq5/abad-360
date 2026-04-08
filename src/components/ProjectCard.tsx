import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, BedDouble } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link to={`/project/${project.id}`} className="group block">
        <div className="card-hover-zoom rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg overflow-hidden">
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            {/* Type badge top-right */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm shadow-sm">
              <BedDouble className="h-3 w-3 text-accent" />
              {project.type}
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-2.5">
            <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors line-clamp-2">
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3 shrink-0" />
              <span>{project.location}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
              {project.description}
            </p>
            <div className="flex items-center justify-between border-t border-border pt-2.5">
              <span className="text-sm font-bold text-accent">{project.price}</span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <BedDouble className="h-3.5 w-3.5" />
                <span>{project.rooms}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
