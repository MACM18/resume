"use client";

import { useState } from "react";
import Image from "next/image";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProjectsForCurrentUser,
  deleteProject,
  updateProject,
} from "@/lib/projects";
// import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash, Loader2 } from "@/components/admin/AdminIcons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { Project } from "@/types/portfolio";
import { toast } from "@/components/ui/sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { AdminEmptyState, AdminSectionHeader } from "@/components/admin/AdminUI";
import { projectImageUrl } from "@/lib/project-images";

export function ProjectManagement() {
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { data: projects, isLoading } = useQuery({
    queryKey: ["user-projects"],
    queryFn: getProjectsForCurrentUser,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      toast.success("Project deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["user-projects"] });
    },
    onError: () => {
      toast.error("Failed to delete project.");
    },
  });

  const toggleVisibilityMutation = useMutation({
    mutationFn: ({ id, published }: { id: string; published: boolean }) =>
      updateProject(id, { published }),
    onSuccess: () => {
      toast.success("Project visibility updated!");
      queryClient.invalidateQueries({ queryKey: ["user-projects"] });
    },
    onError: () => {
      toast.error("Failed to update visibility.");
    },
  });

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setSelectedProject(null);
    setIsFormOpen(true);
  };

  return (
    <div className='space-y-6'>
      <AdminSectionHeader eyebrow='Professional / Portfolio' title='Projects' description='Manage the work that appears in your public portfolio.' action={<Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddNew} size='lg'>
              <Plus className='mr-2' size={20} /> Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className='max-w-3xl max-h-[90vh] overflow-y-auto bg-background border-foreground/10'>
            <DialogHeader>
              <DialogTitle className='text-2xl font-bold'>
                {selectedProject ? "Edit Project" : "Add New Project"}
              </DialogTitle>
            </DialogHeader>
            <ProjectForm
              project={selectedProject}
              onSuccess={() => setIsFormOpen(false)}
            />
          </DialogContent>
        </Dialog>} />

      {isLoading ? (
        <div className='flex justify-center items-center h-64'>
          <Loader2 className='h-8 w-8 animate-spin text-primary' />
        </div>
      ) : projects && projects.length > 0 ? (
        <div className='admin-project-grid grid gap-4 xl:grid-cols-2'>
          {projects?.map((project) => (
            <div
              key={project.id}
              className='admin-project-card group rounded-xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40 hover:bg-muted/20'
            >
              <div className='admin-project-card-layout'>
                <div className='admin-project-preview'>
                  {projectImageUrl(project.image) ? <Image src={projectImageUrl(project.image)!} alt="" width={720} height={405} sizes="(max-width: 767px) 92vw, (max-width: 1279px) 42vw, 28vw" /> : <span>No image</span>}
                </div>
                <div className='admin-project-details'>
                  <div className='admin-project-heading'>
                    <div><p className='admin-project-kicker'>{project.featured ? "Featured project" : "Project"}</p><h3>{project.title}</h3></div>
                    <div className='flex items-center gap-2 ml-4'>
                      <Switch
                        id={`published-${project.id}`}
                        checked={project.published}
                        onCheckedChange={(checked) => {
                          toggleVisibilityMutation.mutate({
                            id: project.id,
                            published: checked,
                          });
                        }}
                      />
                      <Label htmlFor={`published-${project.id}`} className='admin-project-publish-label'>{project.published ? "Live" : "Draft"}</Label>
                    </div>
                  </div>
                  <p className='admin-project-description line-clamp-2'>
                    {project.description}
                  </p>
                  <div className='admin-project-tech flex flex-wrap gap-2'>
                    {project.tech.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className='px-2 py-1 text-xs rounded-md bg-primary/10 text-primary border border-primary/20'
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className='px-2 py-1 text-xs text-foreground/60'>
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>
                  <div className='admin-project-card-actions flex gap-2'>
                    <Button
                      size='sm'
                      variant='outline'
                      onClick={() => handleEdit(project)}
                      className='flex-1 md:flex-none'
                    >
                      <Edit className='mr-2' size={16} /> Edit
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size='sm' variant='destructive' className='flex-1 md:flex-none'>
                          <Trash className='mr-2' size={16} /> Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className='bg-background border-foreground/10'>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Project?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete <strong>{project.title}</strong>.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => deleteMutation.mutate(project.id)} className='bg-destructive text-destructive-foreground'>
                            Delete Project
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <AdminEmptyState title='No projects yet' description='Add your first project to start building the public portfolio.' action={<Button onClick={handleAddNew}><Plus className='mr-2' size={20} /> Add your first project</Button>} />
      )}
    </div>
  );
}
