/*
 * Rewrites image URLs that were saved with a local host
 * (e.g. http://localhost:5001/api/uploads/<id>) to PUBLIC_API_URL,
 * for projects, experience logos and certificates.
 *
 * Usage (from backend/):
 *   node scripts/fixImageUrls.js           -> dry run
 *   node scripts/fixImageUrls.js --write   -> save changes
 */
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Certification = require('../models/Certification');

const WRITE = process.argv.includes('--write');
const PUBLIC_API_URL = (process.env.PUBLIC_API_URL || 'https://rishi-lyart.vercel.app').replace(/\/+$/, '');
const LOCAL_UPLOAD = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/api\/uploads\/[a-f0-9]{24})$/i;

const targets = [
  { model: Project, field: 'image', label: (doc) => doc.title },
  { model: Experience, field: 'logo', label: (doc) => doc.company },
  { model: Certification, field: 'image', label: (doc) => doc.title },
];

async function run() {
  await connectDB();
  console.log(WRITE ? 'Mode: WRITE' : 'Mode: dry run (add --write to save)');
  let changed = 0;

  for (const { model, field, label } of targets) {
    const docs = await model.find({ [field]: { $regex: '^https?://(localhost|127\\.0\\.0\\.1)' } });

    for (const doc of docs) {
      const match = LOCAL_UPLOAD.exec(doc[field]);
      if (!match) {
        console.log(`??   ${model.modelName} "${label(doc)}": ${doc[field]} (not an /api/uploads URL, left as is)`);
        continue;
      }

      const next = `${PUBLIC_API_URL}${match[3]}`;
      console.log(`fix  ${model.modelName} "${label(doc)}": ${doc[field]} -> ${next}`);
      changed += 1;

      if (WRITE) {
        await model.updateOne({ _id: doc._id }, { $set: { [field]: next } });
      }
    }
  }

  console.log(`${changed} URL(s) ${WRITE ? 'updated' : 'would be updated'}.`);
}

run()
  .catch((error) => {
    console.error('Fix failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
