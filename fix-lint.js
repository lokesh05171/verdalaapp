import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            results.push(file);
        }
    });
    return results;
}

const files = walk('./src').filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/import React(?:, \{[^}]+\})? from 'react';\r?\n?/g, (match) => {
        if (match.includes('{')) {
            return match.replace(/React, /, '');
        }
        return '';
    });
    
    // Specifically fix Home.jsx unused imports
    if (file.endsWith('Home.jsx')) {
        content = content.replace(/import \{ Link \} from 'react-router-dom';\r?\n?/, '');
        content = content.replace(/Bot,\s*/, '');
        content = content.replace(/BarChart,\s*/, '');
        content = content.replace(/Hexagon,\s*/, '');
        content = content.replace(/Users,\s*/, '');
        content = content.replace(/Globe\s*/, '');
        content = content.replace(/,\s*\} from 'lucide-react'/, " } from 'lucide-react'");
    }
    
    fs.writeFileSync(file, content, 'utf8');
});

console.log('Fixed lint errors');
