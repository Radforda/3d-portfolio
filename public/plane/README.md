# Plane Model Files

Place your plane model files in this directory:

## Required Files:
- `scene.gltf` - Main GLTF model file
- `scene.bin` - Binary data file (if referenced by GLTF)

## Textures:
Place all texture files in the `textures/` subfolder:
- `textures/` - All texture image files (.png, .jpg, etc.)

## Notes:
- Ensure texture paths in your GLTF file use forward slashes: `textures/texture_name.png`
- Binary file references should match the actual filename
- The model will be loaded at: `./plane/scene.gltf`