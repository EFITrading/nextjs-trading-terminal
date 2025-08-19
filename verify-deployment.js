#!/usr/bin/env node

console.log('🔧 Render Deployment Verification Script');
console.log('========================================');

// Check if we're in the right directory
const fs = require('fs');
const path = require('path');

console.log('\n📁 Current working directory:', process.cwd());

// Check for backend files
const backendPath = path.join(process.cwd(), 'backend');
const backendExists = fs.existsSync(backendPath);
console.log('📂 Backend directory exists:', backendExists);

if (backendExists) {
  const serverJsPath = path.join(backendPath, 'server.js');
  const packageJsonPath = path.join(backendPath, 'package.json');
  
  console.log('📄 server.js exists:', fs.existsSync(serverJsPath));
  console.log('📄 package.json exists:', fs.existsSync(packageJsonPath));
  
  if (fs.existsSync(packageJsonPath)) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      console.log('📦 Backend package name:', packageJson.name);
      console.log('🚀 Start command:', packageJson.scripts?.start);
    } catch (error) {
      console.log('❌ Error reading backend package.json:', error.message);
    }
  }
}

// Check environment variables
console.log('\n🔑 Environment Variables:');
console.log('NODE_ENV:', process.env.NODE_ENV || 'not set');
console.log('PORT:', process.env.PORT || 'not set');
console.log('POLYGON_API_KEY:', process.env.POLYGON_API_KEY ? 'set' : 'not set');

// Check for render.yaml
const renderYamlPath = path.join(process.cwd(), 'render.yaml');
console.log('\n⚙️ render.yaml exists:', fs.existsSync(renderYamlPath));

// Directory structure
console.log('\n📋 Project structure:');
try {
  const items = fs.readdirSync(process.cwd());
  items.forEach(item => {
    const itemPath = path.join(process.cwd(), item);
    const isDir = fs.statSync(itemPath).isDirectory();
    console.log(`${isDir ? '📁' : '📄'} ${item}`);
  });
} catch (error) {
  console.log('❌ Error reading directory:', error.message);
}

console.log('\n✅ Verification complete!');
console.log('\n🔧 Render Deployment Instructions:');
console.log('1. For BACKEND service:');
console.log('   - Root Directory: backend');
console.log('   - Build Command: npm install');
console.log('   - Start Command: npm start');
console.log('   - Environment: Node');
console.log('');
console.log('2. For FRONTEND service:');
console.log('   - Root Directory: (leave empty)');
console.log('   - Build Command: npm install && npm run build');
console.log('   - Start Command: npm start');
console.log('   - Environment: Node');
