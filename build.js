import nunjucks from 'nunjucks';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const env = nunjucks.configure(path.join(__dirname, 'src'), { autoescape: true });


const pages = ['index.njk', 'about.njk', 'contact.njk'];


pages.forEach(page => {
  const html = env.render(`pages/${page}`);
  const outputPath = path.resolve(__dirname, 'dist', page.replace('.njk', '.html'));
  fs.outputFileSync(outputPath, html);
  console.log(`✅ Rendered ${page} → ${outputPath}`);
});
