import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()

// Door textures
const doorColor = textureLoader.load('/textures/door/color.jpg')
const doorAlpha = textureLoader.load('/textures/door/alpha.jpg')
const doorAO = textureLoader.load('/textures/door/ambientOcclusion.jpg')
const doorHeight = textureLoader.load('/textures/door/height.jpg')
const doorNormal = textureLoader.load('/textures/door/normal.jpg')
const doorMetalness = textureLoader.load('/textures/door/metalness.jpg')
const doorRoughness = textureLoader.load('/textures/door/roughness.jpg')

// Bricks textures
const bricksColor = textureLoader.load('/textures/bricks/color.jpg')
const bricksAO = textureLoader.load('/textures/bricks/ambientOcclusion.jpg')
const bricksNormal = textureLoader.load('/textures/bricks/normal.jpg')
const bricksRoughness = textureLoader.load('/textures/bricks/roughness.jpg')

// Grass textures
const grassColor = textureLoader.load('/textures/grass/color.jpg')
const grassAO = textureLoader.load('/textures/grass/ambientOcclusion.jpg')
const grassNormal = textureLoader.load('/textures/grass/normal.jpg')
const grassRoughness = textureLoader.load('/textures/grass/roughness.jpg')

/**
 * House Construction
 */
const house = new THREE.Group()
scene.add(house)

// Walls
const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.5, 4),
    new THREE.MeshStandardMaterial({
        map: bricksColor,
        aoMap: bricksAO,
        normalMap: bricksNormal,
        roughnessMap: bricksRoughness
    })
)
walls.position.y = 1.25
walls.castShadow = true
walls.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(walls.geometry.attributes.uv.array, 2))
house.add(walls)

// Roof
const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 1, 4),
    new THREE.MeshStandardMaterial({ color: '#b35f45' })
)
roof.rotation.y = Math.PI * 0.25
roof.position.y = 3
roof.castShadow = true
house.add(roof)

// Door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
    new THREE.MeshStandardMaterial({
        map: doorColor,
        transparent: true,
        alphaMap: doorAlpha,
        aoMap: doorAO,
        displacementMap: doorHeight,
        displacementScale: 0.1,
        normalMap: doorNormal,
        metalnessMap: doorMetalness,
        roughnessMap: doorRoughness
    })
)
door.position.y = 1
door.position.z = 2.01
door.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(door.geometry.attributes.uv.array, 2))
house.add(door)

/**
 * Bushes
 */
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({ color: '#89c854' })

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(0.8, 0.2, 2.2)
bush1.castShadow = true

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.4, 0.1, 2.1)
bush2.castShadow = true

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(-0.8, 0.1, 2.2)
bush3.castShadow = true

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(-1, 0.05, 2.6)
bush4.castShadow = true

house.add(bush1, bush2, bush3, bush4)

/**
 * Graves
 */
const graves = new THREE.Group()
scene.add(graves)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({ color: '#b2b6b1' })

for (let i = 0; i < 50; i++) {
    const angle = Math.random() * Math.PI * 2
    const radius = 3 + Math.random() * 6
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius

    const grave = new THREE.Mesh(graveGeometry, graveMaterial)
    grave.position.set(x, 0.3, z)
    grave.rotation.z = (Math.random() - 0.5) * 0.4
    grave.rotation.y = (Math.random() - 0.5) * 0.4
    grave.castShadow = true
    graves.add(grave)
}

/**
 * Floor
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({
        map: grassColor,
        aoMap: grassAO,
        normalMap: grassNormal,
        roughnessMap: grassRoughness
    })
)
floor.rotation.x = - Math.PI * 0.5
floor.position.y = 0
floor.receiveShadow = true
floor.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(floor.geometry.attributes.uv.array, 2))

// Repeat textures for larger ground
grassColor.repeat.set(8, 8)
grassAO.repeat.set(8, 8)
grassNormal.repeat.set(8, 8)
grassRoughness.repeat.set(8, 8)

grassColor.wrapS = grassColor.wrapT = THREE.RepeatWrapping
grassAO.wrapS = grassAO.wrapT = THREE.RepeatWrapping
grassNormal.wrapS = grassNormal.wrapT = THREE.RepeatWrapping
grassRoughness.wrapS = grassRoughness.wrapT = THREE.RepeatWrapping

scene.add(floor)

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('#b9d5ff', 0.12)
scene.add(ambientLight)

// Moonlight
const moonLight = new THREE.DirectionalLight('#b9d5ff', 0.12)
moonLight.position.set(4, 5, - 2)
moonLight.castShadow = true
moonLight.shadow.mapSize.set(256, 256)
moonLight.shadow.camera.far = 15
scene.add(moonLight)

// Door light
const doorLight = new THREE.PointLight('#ff7d46', 1, 7)
doorLight.position.set(0, 2.2, 2.7)
doorLight.castShadow = true
doorLight.shadow.mapSize.set(256, 256)
doorLight.shadow.camera.far = 7
house.add(doorLight)

// Ghost lights
const ghost1 = new THREE.PointLight('#ff00ff', 2, 3)
const ghost2 = new THREE.PointLight('#00ffff', 2, 3)
const ghost3 = new THREE.PointLight('#ffff00', 2, 3)

ghost1.castShadow = true
ghost1.shadow.mapSize.set(256, 256)
ghost1.shadow.camera.far = 7

ghost2.castShadow = true
ghost2.shadow.mapSize.set(256, 256)
ghost2.shadow.camera.far = 7

ghost3.castShadow = true
ghost3.shadow.mapSize.set(256, 256)
ghost3.shadow.camera.far = 7

scene.add(ghost1, ghost2, ghost3)

/**
 * Fog
 */
const fog = new THREE.Fog('#262837', 1, 15)
scene.fog = fog

/**
 * Lightning System
 */
const lightning = {
    isActive: false,
    intensity: 0,
    duration: 0,
    maxDuration: 0.1,
    cooldown: 0,
    maxCooldown: 3 + Math.random() * 4, // 3-7 seconds between strikes
    strikePosition: new THREE.Vector3(),
    flashColor: '#ffffff'
}

// Create lightning flash light
const lightningFlash = new THREE.DirectionalLight('#ffffff', 0)
lightningFlash.position.set(0, 10, 0)
lightningFlash.target.position.set(0, 0, 0)
scene.add(lightningFlash)
scene.add(lightningFlash.target)

// Store original fog settings
const originalFogColor = '#262837'
const originalFogNear = 1
const originalFogFar = 15

// Lightning GUI Controls
const lightningFolder = gui.addFolder('Lightning Effects')
lightningFolder.add(lightning, 'maxCooldown', 1, 10).name('Strike Interval (sec)')
lightningFolder.add(lightningFlash, 'intensity', 0, 5).name('Lightning Intensity')
lightningFolder.add(lightning, 'maxDuration', 0.05, 0.3).name('Flash Duration')
lightningFolder.add(lightningFlash, 'visible').name('Show Lightning Light')
lightningFolder.open()

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 5
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor('#262837')

// Enable shadows
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Ghost 1
    ghost1.position.x = Math.cos(elapsedTime * 0.5) * 4
    ghost1.position.z = Math.sin(elapsedTime * 0.5) * 4
    ghost1.position.y = Math.sin(elapsedTime * 3)

    // Ghost 2
    ghost2.position.x = Math.cos(-elapsedTime * 0.32) * 5
    ghost2.position.z = Math.sin(-elapsedTime * 0.32) * 5
    ghost2.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime * 2.5)

    // Ghost 3
    ghost3.position.x = Math.cos(-elapsedTime * 0.18) * (7 + Math.sin(elapsedTime * 0.32))
    ghost3.position.z = Math.sin(-elapsedTime * 0.18) * (7 + Math.sin(elapsedTime * 0.5))
    ghost3.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime * 2.5)

    // Lightning System
    lightning.cooldown += 0.016 // Assuming ~60fps

    if (!lightning.isActive && lightning.cooldown >= lightning.maxCooldown) {
        // Trigger lightning strike
        lightning.isActive = true
        lightning.duration = 0
        lightning.intensity = 0
        
        // Randomize next cooldown
        lightning.maxCooldown = 2 + Math.random() * 6 // 2-8 seconds
        
        // Randomize lightning position
        lightning.strikePosition.set(
            (Math.random() - 0.5) * 20,
            10,
            (Math.random() - 0.5) * 20
        )
        
        lightningFlash.position.copy(lightning.strikePosition)
        lightningFlash.target.position.set(0, 0, 0)
        
        // Reset cooldown
        lightning.cooldown = 0
    }

    if (lightning.isActive) {
        lightning.duration += 0.016
        
        if (lightning.duration < lightning.maxDuration * 0.3) {
            // Lightning building up
            lightning.intensity = (lightning.duration / (lightning.maxDuration * 0.3)) * 3
        } else if (lightning.duration < lightning.maxDuration * 0.7) {
            // Peak lightning intensity
            lightning.intensity = 3 + Math.random() * 2
        } else {
            // Lightning fading out
            lightning.intensity = 3 * (1 - (lightning.duration - lightning.maxDuration * 0.7) / (lightning.maxDuration * 0.3))
        }
        
        // Apply lightning effects
        lightningFlash.intensity = lightning.intensity
        
        // Brighten fog during lightning
        const fogIntensity = 1 + lightning.intensity * 0.3
        scene.fog.color.setHex(0xffffff)
        scene.fog.near = originalFogNear * fogIntensity
        scene.fog.far = originalFogFar * fogIntensity
        
        // Brighten ambient light slightly
        ambientLight.intensity = 0.12 + lightning.intensity * 0.05
        
        // Make ghost lights flicker during lightning
        const flickerIntensity = 0.5 + Math.random() * 0.5
        ghost1.intensity = 2 * flickerIntensity
        ghost2.intensity = 2 * flickerIntensity
        ghost3.intensity = 2 * flickerIntensity
        
        if (lightning.duration >= lightning.maxDuration) {
            // End lightning strike
            lightning.isActive = false
            lightning.intensity = 0
            lightningFlash.intensity = 0
            
            // Restore original fog
            scene.fog.color.setHex(originalFogColor)
            scene.fog.near = originalFogNear
            scene.fog.far = originalFogFar
            
            // Restore ambient light
            ambientLight.intensity = 0.12
            
            // Restore ghost light intensities
            ghost1.intensity = 2
            ghost2.intensity = 2
            ghost3.intensity = 2
        }
    }

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()