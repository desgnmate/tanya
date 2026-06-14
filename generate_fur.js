import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function generate(categoryName, folderName, idPrefix, title) {
    const dir = path.join(__dirname, 'public/projects/fur-project', folderName);
    const files = fs.readdirSync(dir).filter(f => !f.startsWith('.'));
    
    return {
        id: idPrefix,
        title: title,
        category: 'Fur project',
        year: '2024',
        description: `A beautiful collection of ${title.toLowerCase()} portraits capturing their unique personality.`,
        thumbnail: `/projects/fur-project/${folderName}/${files[0]}`,
        images: files.map(f => ({
            url: `/projects/fur-project/${folderName}/${f}`,
            alt: `${title} - ${f}`
        })),
        featured: true
    };
}

const cat = generate('Fur project', 'cat', 'fur-project-cat', 'Cat');
const dog = generate('Fur project', 'dog', 'fur-project-dog', 'Dog');
const horse = generate('Fur project', 'horse', 'fur-project-horse', 'Horse');
const dogs = generate('Fur project', 'dogs', 'fur-project-dogs', 'Dogs');

console.log(JSON.stringify([cat, dog, horse, dogs], null, 2));
