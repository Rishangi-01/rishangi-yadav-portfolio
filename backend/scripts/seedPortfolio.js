/*
 * Copies the portfolio's static (fallback) projects into MongoDB, images included,
 * so they can be managed from the admin panel.
 *
 * - Safe to run again: a project whose title already exists is skipped.
 * - Images are read from rishangi-portfolio/public, resized/compressed (if `sharp`
 *   is available) and stored in the Image collection, served by /api/uploads/:id.
 *
 * Usage (from backend/):
 *   node scripts/seedPortfolio.js            -> dry run, shows what would be added
 *   node scripts/seedPortfolio.js --write    -> actually writes to the database
 *
 * PUBLIC_API_URL decides the image URL saved in the database
 * (default: https://rishi-lyart.vercel.app).
 */
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Project = require('../models/Project');
const Image = require('../models/Image');

const WRITE = process.argv.includes('--write');
const PUBLIC_API_URL = (process.env.PUBLIC_API_URL || 'https://rishi-lyart.vercel.app').replace(/\/+$/, '');
const PUBLIC_DIR = path.resolve(__dirname, '../../rishangi-portfolio/public');

let sharp = null;
try {
  sharp = require('sharp');
} catch {
  console.log('sharp not found: images are stored as-is (no compression).');
}

// Same content as fallbackProjects in rishangi-portfolio/components/ExperienceProjects.js
const projects = [
  {
    title: 'Lane24 Storefront',
    description: 'Modern e-commerce experience with product discovery and UX-focused ordering flow.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: '/images/projects/lane24.png',
    liveUrl: 'https://github.com/Rishangi-01/',
    githubUrl: 'https://github.com/Rishangi-01/',
  },
  {
    title: 'QCI Portal',
    description: 'Responsive admin dashboard created for operational workflow visibility and management.',
    technologies: ['React', 'Node.js', 'MySQL'],
    image: '/images/projects/qci-portal.png',
    liveUrl: 'https://github.com/Rishangi-01/',
    githubUrl: 'https://github.com/Rishangi-01/',
  },
  {
    title: 'Sports Gaming Platform',
    description: 'Interactive game portal with community-first UI patterns and streamlined browsing experience.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: '/images/projects/sports-gaming-platform.png',
    liveUrl: 'https://github.com/Rishangi-01/',
    githubUrl: 'https://github.com/Rishangi-01/',
  },
  {
    title: 'BloodKart',
    description: 'Service-driven platform designed to simplify donor and campaign discovery in a clean layout.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: '/images/projects/bloodkart.png',
    liveUrl: 'https://github.com/Rishangi-01/',
    githubUrl: 'https://github.com/Rishangi-01/',
  },
  {
    title: 'ThixIndia Business App',
    description: 'Scalable commercial interface built to support business operations and product engagement.',
    technologies: ['React', 'Socket.io', 'MongoDB'],
    image: '/images/projects/thixindia.png',
    liveUrl: 'https://github.com/Rishangi-01/',
    githubUrl: 'https://github.com/Rishangi-01/',
  },
  {
    title: 'Portfolio & Creative Work',
    description: 'Personal brand website featuring motion-rich sections and modern developer storytelling.',
    technologies: ['Next.js', 'Tailwind CSS'],
    image: '/images/projects/auth-system.jpg',
    liveUrl: '',
    githubUrl: 'https://github.com/Rishangi-01/',
  },
];

async function storeImage(publicPath) {
  const filePath = path.join(PUBLIC_DIR, publicPath);
  const original = fs.readFileSync(filePath);
  let data = original;
  let contentType = publicPath.endsWith('.png') ? 'image/png' : 'image/jpeg';
  let filename = path.basename(publicPath);

  if (sharp) {
    // Project cards are ~400px wide; 1400px keeps it sharp on retina screens.
    data = await sharp(original)
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    contentType = 'image/webp';
    filename = filename.replace(/\.\w+$/, '.webp');
  }

  const image = await Image.create({ filename, contentType, size: data.length, data });
  console.log(`   image ${publicPath}: ${(original.length / 1024).toFixed(0)} KB -> ${(data.length / 1024).toFixed(0)} KB`);
  return `${PUBLIC_API_URL}/api/uploads/${image._id}`;
}

async function run() {
  await connectDB();
  console.log(`Database: ${mongoose.connection.host}/${mongoose.connection.name}`);
  console.log(WRITE ? 'Mode: WRITE' : 'Mode: dry run (add --write to save)');

  // The API lists newest first, so insert in reverse to keep this order on the site.
  for (const project of [...projects].reverse()) {
    const exists = await Project.findOne({ title: project.title });
    if (exists) {
      console.log(`skip   ${project.title} (already in database)`);
      continue;
    }

    console.log(`add    ${project.title}`);
    if (!WRITE) continue;

    const image = await storeImage(project.image);
    await Project.create({ ...project, image, featured: true });
  }

  const total = await Project.countDocuments();
  console.log(`Projects in database: ${total}`);
}

run()
  .catch((error) => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
