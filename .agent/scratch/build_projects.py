import os
import json

PUBLIC_PROJECTS = "public/projects"
DATA_FILE = "src/data/projects.ts"

valid_extensions = ('.jpg', '.jpeg', '.png', '.webp', '.avif')

def get_images_recursive(folder_path, relative_url_prefix):
    if not os.path.exists(folder_path):
        return []
    images = []
    for root, dirs, files in os.walk(folder_path):
        rel_path = os.path.relpath(root, folder_path)
        if rel_path == '.':
            rel_prefix = relative_url_prefix
        else:
            rel_prefix = f"{relative_url_prefix}/{rel_path}"
        
        img_files = sorted([f for f in files if f.lower().endswith(valid_extensions) and not f.startswith('.')])
        for f in img_files:
            url = f"{rel_prefix}/{f}".replace("//", "/")
            alt = f.split('.')[0].replace('-', ' ').replace('_', ' ').title()
            images.append({"url": url, "alt": alt})
            
    images.sort(key=lambda x: x['url'])
    return images

def build_projects():
    projects = []
    
    # 1. Personal Branding
    pb_dir = os.path.join(PUBLIC_PROJECTS, "personal-branding")
    if os.path.exists(pb_dir):
        folders = sorted([d for d in os.listdir(pb_dir) if os.path.isdir(os.path.join(pb_dir, d)) and not d.startswith('.')])
        for folder in folders:
            folder_path = os.path.join(pb_dir, folder)
            images = get_images_recursive(folder_path, f"/projects/personal-branding/{folder}")
            if images:
                title = folder.replace("_", " ").replace("-", " ").title()
                projects.append({
                    "id": f"personal-branding-{folder}",
                    "title": title,
                    "category": "Personal Branding/ Headshots",
                    "year": "2024",
                    "description": f"A professional personal branding and headshot session: {title}.",
                    "thumbnail": images[0]["url"],
                    "images": images,
                    "featured": True
                })
                
    # 2. Lifestyle
    ls_dir = os.path.join(PUBLIC_PROJECTS, "lifestyle")
    if os.path.exists(ls_dir):
        folders = sorted([d for d in os.listdir(ls_dir) if os.path.isdir(os.path.join(ls_dir, d)) and not d.startswith('.')])
        for folder in folders:
            folder_path = os.path.join(ls_dir, folder)
            images = get_images_recursive(folder_path, f"/projects/lifestyle/{folder}")
            if images:
                title = folder.replace("_", " ").replace("-", " ").title()
                # Clean up "1950_S" to "1950s"
                if "1950_S" in title or "1950 S" in title:
                    title = "1950s Shoot"
                projects.append({
                    "id": f"lifestyle-{folder}",
                    "title": title,
                    "category": "Lifestyle",
                    "year": "2024",
                    "description": f"Lifestyle photography collection: {title}.",
                    "thumbnail": images[0]["url"],
                    "images": images,
                    "featured": True
                })
                
    # Portraits & Womanhood (Custom project under Lifestyle)
    pw_dir = os.path.join(PUBLIC_PROJECTS, "portraits-womanhood")
    if os.path.exists(pw_dir):
        images = get_images_recursive(pw_dir, "/projects/portraits-womanhood")
        if images:
            projects.append({
                "id": "portraits-womanhood",
                "title": "Portraits & Womanhood",
                "category": "Lifestyle",
                "year": "2024",
                "description": "Artistic studies of womanhood and family bonds.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # 3. Real Estate
    re_dir = os.path.join(PUBLIC_PROJECTS, "lifestyle-realestate")
    if os.path.exists(re_dir):
        images = get_images_recursive(re_dir, "/projects/lifestyle-realestate")
        if images:
            projects.append({
                "id": "lifestyle-realestate",
                "title": "Lifestyle & Real Estate",
                "category": "Real Estate",
                "year": "2024",
                "description": "Capturing the narrative of modern spaces and luxury living.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # 4. Food
    food_dir = os.path.join(PUBLIC_PROJECTS, "food")
    if os.path.exists(food_dir):
        images = get_images_recursive(food_dir, "/projects/food")
        if images:
            projects.append({
                "id": "food-project",
                "title": "Culinary Art",
                "category": "Food",
                "year": "2024",
                "description": "Minimalist food photography highlighting the artistry of culinary plating.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # 5. Fur project (Cat, Dog, Horse, Textural Elegance)
    # Cat
    cat_dir = os.path.join(PUBLIC_PROJECTS, "fur-project/cat")
    if os.path.exists(cat_dir):
        images = get_images_recursive(cat_dir, "/projects/fur-project/cat")
        if images:
            projects.append({
                "id": "fur-project-cat",
                "title": "Cat",
                "category": "Fur project",
                "year": "2024",
                "description": "A beautiful collection of cat portraits capturing their unique personality.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # Dog
    dog_dir = os.path.join(PUBLIC_PROJECTS, "fur-project/dog")
    if os.path.exists(dog_dir):
        images = get_images_recursive(dog_dir, "/projects/fur-project/dog")
        if images:
            projects.append({
                "id": "fur-project-dog",
                "title": "Dog",
                "category": "Fur project",
                "year": "2024",
                "description": "A beautiful collection of dog portraits capturing their unique personality.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # Horse
    horse_dir = os.path.join(PUBLIC_PROJECTS, "fur-project/horse")
    if os.path.exists(horse_dir):
        images = get_images_recursive(horse_dir, "/projects/fur-project/horse")
        if images:
            projects.append({
                "id": "fur-project-horse",
                "title": "Horse",
                "category": "Fur project",
                "year": "2024",
                "description": "A beautiful collection of horse portraits capturing their unique personality.",
                "thumbnail": images[0]["url"],
                "images": images,
                "featured": True
            })
            
    # Textural Elegance (fur-project-1)
    # We use public/projects/fur-project/main.png as the single image/thumbnail
    main_fur_path = "public/projects/fur-project/main.png"
    if os.path.exists(main_fur_path):
        projects.append({
            "id": "fur-project-1",
            "title": "Textural Elegance",
            "category": "Fur project",
            "thumbnail": "/projects/fur-project/main.png",
            "images": [{ "url": "/projects/fur-project/main.png", "alt": "Textural Elegance" }],
            "description": "An editorial exploration of texture and high fashion through luxury fur.",
            "year": "2024",
            "featured": True
        })
        
    return projects

if __name__ == "__main__":
    proj_list = build_projects()
    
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
  'Food',
  'Fur project'
];
"""
    
    projects_json = json.dumps(proj_list, indent=2)
    
    ts_footer = """
export const tanyaPortrait = '/profile/tanya.jpg';
export const stylistPortrait = tanyaPortrait;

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
        
    print(f"Successfully generated {len(proj_list)} projects in {DATA_FILE}.")
