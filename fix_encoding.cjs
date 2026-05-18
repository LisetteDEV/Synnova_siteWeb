const fs = require('fs');
const path = require('path');

const replacements = {
  'Ã©': 'é',
  'Ã¨': 'è',
  'Ãª': 'ê',
  'Ã ': 'à',
  'Â·': '·',
  'â€¢': '•',
  'â€œ': '“',
  'â€': '”',
  'Ã‰': 'É',
  'Ã§': 'ç',
  'Ã®': 'î',
  'Ã´': 'ô',
  'Ã¢': 'â',
  'Ã»': 'û',
  'Ã¯': 'ï'
};

function walkDir(dir) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        if (fs.statSync(dirPath).isDirectory()) {
            walkDir(dirPath);
        } else if (dirPath.match(/\.(jsx|tsx|js|css|html)$/)) {
            let content = fs.readFileSync(dirPath, 'utf8');
            let modified = false;
            for (const [bad, good] of Object.entries(replacements)) {
                if (content.includes(bad)) {
                    content = content.split(bad).join(good);
                    modified = true;
                }
            }
            if (modified) {
                fs.writeFileSync(dirPath, content, 'utf8');
                console.log('Fixed:', dirPath);
            }
        }
    });
}
walkDir('src');
