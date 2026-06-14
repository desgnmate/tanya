import os
import shutil
import json

BASE_PATH = "/Volumes/External/Desgnmate/Tanya/Tanya website/Tanya's"
PUBLIC_PROJECTS = os.path.join(BASE_PATH, "public/projects")
DATA_FILE = os.path.join(BASE_PATH, "src/data/projects.ts")

# Source folders
SOURCES = {
    "Personal Branding/ Headshots": os.path.join(BASE_PATH, "Personal Branding-Headshots"),
    "Lifestyle": os.path.join(BASE_PATH, "Lifestyle")
}

# Slugify function
def slugify(text):
    return text.lower().replace(" ", "-").replace("/", "-").replace("--", "-").replace("'", "").strip("-")

def sync_projects():
    new_projects = []
    
    # Pre-populate with existing projects we want to keep
    existing_keepers = [
        {
            "id": "fur-project-1",
            "title": "Textural Elegance",
            "category": "Fur project",
            "thumbnail": "/projects/fur-project/main.png",
            "images": [{ "url": "/projects/fur-project/main.png", "alt": "Textural Elegance" }],
            "description": "An editorial exploration of texture and high fashion through luxury fur.",
            "year": "2024",
            "featured": True
        },
        {
            "id": "food-1",
            "title": "Culinary Art",
            "category": "Food",
            "thumbnail": "/projects/food/main.png",
            "images": [{ "url": "/projects/food/main.png", "alt": "Culinary Art" }],
            "description": "Minimalist food photography highlighting the artistry of high-end culinary plating.",
            "year": "2024",
            "featured": True
        }
    ]
    
    for category, source_path in SOURCES.items():
        if not os.path.exists(source_path):
            print(f"Source path {source_path} does not exist. Skipping.")
            continue
            
        category_slug = slugify(category.split("/")[0].strip())
        target_category_dir = os.path.join(PUBLIC_PROJECTS, category_slug)
        os.makedirs(target_category_dir, exist_ok=True)
        
        # List subdirectories (each is a project)
        folders = sorted(os.listdir(source_path))
        for subfolder in folders:
            subfolder_path = os.path.join(source_path, subfolder)
            if not os.path.isdir(subfolder_path) or subfolder.startswith('.'):
                continue
                
            project_slug = slugify(subfolder)
            project_id = f"{category_slug}-{project_slug}"
            target_project_dir = os.path.join(target_category_dir, project_slug)
            os.makedirs(target_project_dir, exist_ok=True)
            
            # List images in subfolder
            images = []
            valid_extensions = ('.jpg', '.jpeg', '.png', '.webp', '.avif')
            
            project_images = sorted([f for f in os.listdir(subfolder_path) if f.lower().endswith(valid_extensions) and not f.startswith('.')])
            
            if not project_images:
                continue
                
            for img_name in project_images:
                src_img_path = os.path.join(subfolder_path, img_name)
                # Clean up filename for URL and filesystem
                safe_img_name = img_name.replace(" ", "_").replace("(", "").replace(")", "").replace("'", "")
                dest_img_path = os.path.join(target_project_dir, safe_img_name)
                
                # Copy file
                try:
                    shutil.copy2(src_img_path, dest_img_path)
                except Exception as e:
                    print(f"Error copying {src_img_path}: {e}")
                    continue
                
                # Add to images array
                url = f"/projects/{category_slug}/{project_slug}/{safe_img_name}"
                images.append({"url": url, "alt": f"{subfolder} - {img_name}"})
                
            # Create project object
            new_projects.append({
                "id": project_id,
                "title": subfolder.replace("_", " ").title(),
                "category": category,
                "year": "2024",
                "description": f"Professional photography session for {subfolder.replace('_', ' ')}.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # Combine and return
    return new_projects + existing_keepers

if __name__ == "__main__":
    projects = sync_projects()
    
    # Generate TypeScript code
    ts_header = """export type Category = 'Personal Branding/ Headshots' | 'Lifestyle' | 'Content Creating' | 'Real Estate' | 'Food' | 'Fur project';

export interface ProjectImage {
  url: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: Category;
  year: string;
  description: string;
  thumbnail: string;
  images: ProjectImage[];
  featured: boolean;
  gridSpan?: 'large' | 'medium' | 'small';
}

export const categories: Category[] = [
  'Personal Branding/ Headshots',
  'Lifestyle',
  'Content Creating',
  'Real Estate',
  'Food'
];
"""
    
    projects_json = json.dumps(projects, indent=2)
    
    ts_footer = """
export const stylistPortrait = '/profile/tanya.jpg';

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getProjectsByCategory(category: Category): Project[] {
  return projects.filter(p => p.category === category);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured);
}

export function getAdjacentProjects(id: string): { prev: Project | null; next: Project | null } {
  const index = projects.findIndex(p => p.id === id);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
"""
    
    with open(DATA_FILE, "w") as f:
        f.write(ts_header)
        f.write(f"\nexport const projects: Project[] = {projects_json};\n")
        f.write(ts_footer)
    
    print(f"Successfully synced {len(projects)} projects.")
