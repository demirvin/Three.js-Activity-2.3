
# Three.js Haunted House Activity

This project creates a spooky haunted house scene using Three.js primitives, textures, lighting, fog, and shadows.

## Features Implemented

### ✅ Scene Setup
- **Realistic Scale**: 1 Three.js unit = 1 meter for proper proportions
- **Foggy Atmosphere**: Dark fog (#262837) with depth from 1-15 units
- **Dark Background**: Matching fog color for seamless atmosphere

### ✅ House Construction
- **Walls**: Textured brick walls (4x2.5x4 meters) with realistic materials
- **Roof**: Pyramid-shaped roof using ConeGeometry with red-brown color
- **Door**: Detailed wooden door with multiple texture maps (color, alpha, AO, height, normal, metalness, roughness)
- **Container Group**: All house elements grouped for easy manipulation

### ✅ Environment Details
- **Bushes**: 4 different sized green bushes around the house entrance
- **Graves**: 50 procedurally placed graves in circular pattern around the house
- **Grass Floor**: Large textured grass plane (20x20 meters) with repeated textures

### ✅ Advanced Textures
- **Door Textures**: Complete PBR material with displacement mapping
- **Brick Textures**: Ambient occlusion, normal, and roughness maps
- **Grass Textures**: Repeated textures for large ground coverage
- **UV2 Attributes**: Properly set for ambient occlusion mapping

### ✅ Atmospheric Lighting
- **Ambient Light**: Soft blue moonlight (#b9d5ff) at 0.12 intensity
- **Moonlight**: Directional light simulating moonlight
- **Door Light**: Warm orange glow (#ff7d46) illuminating the entrance
- **Ghost Lights**: Three animated colored lights (magenta, cyan, yellow)

### ✅ Animated Ghosts
- **Ghost 1**: Magenta light moving in circular pattern with vertical oscillation
- **Ghost 2**: Cyan light with complex figure-8 motion
- **Ghost 3**: Yellow light with expanding/contracting circular motion
- **Smooth Animation**: Different speeds and patterns for each ghost

### ✅ Shadow System
- **Soft Shadows**: PCFSoftShadowMap for realistic shadow edges
- **Optimized Performance**: 256x256 shadow maps for good quality/performance balance
- **Complete Coverage**: All objects cast shadows, floor receives shadows
- **Light Shadows**: Moonlight, door light, and all ghost lights cast shadows

### ⚡ Dynamic Lightning System
- **Random Lightning Strikes**: Intermittent flashes every 2-8 seconds
- **Dramatic Lighting**: Bright white directional light during strikes
- **Atmospheric Effects**: Fog brightens and changes color during lightning
- **Ghost Light Flickering**: Ghost lights flicker randomly during strikes
- **Realistic Timing**: Build-up, peak intensity, and fade-out phases
- **GUI Controls**: Adjustable strike interval, intensity, and duration

## Setup
Download [Node.js](https://nodejs.org/en/download/).
Run this followed commands:

``` bash
# Install dependencies (only the first time)
npm install

# Run the local server at localhost:8080
npm run dev

# Build for production in the dist/ directory
npm run build
```

## Scene Details

### 🏠 House Structure
- **Dimensions**: 4m wide × 2.5m tall × 4m deep
- **Materials**: Realistic brick textures with PBR materials
- **Roof**: Pyramid shape with red-brown color
- **Door**: Detailed wooden door with transparency and displacement

### 👻 Ghost Animation Patterns
- **Ghost 1**: Simple circular motion with vertical bobbing
- **Ghost 2**: Counter-clockwise figure-8 pattern
- **Ghost 3**: Complex expanding circle with multiple oscillations

### 🌫️ Atmospheric Effects
- **Fog**: Creates depth and mystery
- **Lighting**: Blue moonlight with warm door light contrast
- **Shadows**: Soft, realistic shadows throughout the scene
- **Lightning**: Dynamic lightning strikes with dramatic lighting changes

## Performance Optimizations

- **Shadow Maps**: Optimized 256x256 resolution for smooth performance
- **Texture Repeating**: Efficient grass texture repetition
- **Grouped Objects**: House elements grouped for efficient rendering
- **Shared Materials**: Reused materials for bushes and graves
