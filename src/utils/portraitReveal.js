import * as THREE from 'three'

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

// Composite the alternate cut-out over the original portrait. The cursor
// controls only the reveal mask; it never changes the base photo's exposure.
const fragmentShader = `
  #include <colorspace_pars_fragment>

  uniform sampler2D uPhoto;
  uniform sampler2D uAlt;
  uniform vec2 uPointer;
  uniform float uAspect;
  uniform float uActive;
  varying vec2 vUv;

  void main() {
    vec4 photo = texture2D(uPhoto, vUv);
    vec4 alternate = texture2D(uAlt, vUv);

    // Correct for the portrait's aspect ratio so the reveal remains circular.
    vec2 cursorDelta = (vUv - uPointer) * vec2(uAspect, 1.0);
    float cursorDistance = length(cursorDelta);

    // Soft-edged circular reveal, centered exactly under the mouse pointer.
    float revealMask = 1.0 - smoothstep(0.105, 0.145, cursorDistance);
    float alternateAlpha = alternate.a * revealMask * uActive;

    // Proper straight-alpha compositing: transparent parts of the alternate
    // image leave the original portrait visible underneath.
    float outputAlpha = alternateAlpha + photo.a * (1.0 - alternateAlpha);
    vec3 outputPremultiplied =
      alternate.rgb * alternateAlpha +
      photo.rgb * photo.a * (1.0 - alternateAlpha);

    vec3 outputRgb = outputAlpha > 0.00001
      ? outputPremultiplied / outputAlpha
      : vec3(0.0);

    gl_FragColor = vec4(outputRgb, outputAlpha);

    // ShaderMaterial needs an explicit output colour-space conversion.
    // Without this, the portrait can look noticeably darker than the HTML image.
    #include <colorspace_fragment>
  }
`

function makeTexture(image) {
  const texture = new THREE.Texture(image)
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.colorSpace = THREE.SRGBColorSpace
  texture.generateMipmaps = false
  texture.needsUpdate = true
  return texture
}

export function mountPortraitReveal(canvas, photoImg, altImg) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
    premultipliedAlpha: false,
  })

  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)

  const photoTexture = makeTexture(photoImg)
  const altTexture = makeTexture(altImg)

  const uniforms = {
    uPhoto: { value: photoTexture },
    uAlt: { value: altTexture },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uAspect: { value: 2 / 3 },
    uActive: { value: 0 },
  }

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    premultipliedAlpha: false,
    toneMapped: false,
    depthTest: false,
    depthWrite: false,
    uniforms,
  })

  const geometry = new THREE.PlaneGeometry(2, 2)
  const scene = new THREE.Scene()
  scene.add(new THREE.Mesh(geometry, material))
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

  let rect = canvas.getBoundingClientRect()
  let targetActive = 0
  let active = 0
  let rafId = 0
  let running = false
  let inView = true
  let lastTime = performance.now()

  const draw = () => renderer.render(scene, camera)

  const resize = () => {
    rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    renderer.setSize(rect.width, rect.height, false)
    uniforms.uAspect.value = rect.width / rect.height
    draw()
  }

  const onPointerMove = (event) => {
    rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const x = (event.clientX - rect.left) / rect.width
    const y = 1 - (event.clientY - rect.top) / rect.height

    if (x < 0 || x > 1 || y < 0 || y > 1) return

    uniforms.uPointer.value.set(x, y)
    targetActive = 1
    start()
  }

  const onPointerLeave = () => {
    targetActive = 0
    start()
  }

  const tick = (now) => {
    const delta = Math.min((now - lastTime) / 1000, 0.05)
    lastTime = now

    // Smoothly fade the alternate portrait in and out without changing
    // the brightness or opacity of the original image.
    const easing = Math.min(1, delta * 12)
    active += (targetActive - active) * easing
    if (Math.abs(targetActive - active) < 0.002) active = targetActive

    uniforms.uActive.value = active
    draw()

    if (Math.abs(targetActive - active) > 0.002) {
      rafId = requestAnimationFrame(tick)
    } else {
      running = false
    }
  }

  function start() {
    if (running || !inView || document.hidden) return
    running = true
    lastTime = performance.now()
    rafId = requestAnimationFrame(tick)
  }

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    if (inView) {
      draw()
      if (Math.abs(targetActive - active) > 0.002) start()
    } else {
      cancelAnimationFrame(rafId)
      running = false
    }
  })
  intersectionObserver.observe(canvas)

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)

  const onVisibilityChange = () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId)
      running = false
    } else {
      draw()
      if (Math.abs(targetActive - active) > 0.002) start()
    }
  }

  canvas.addEventListener('pointermove', onPointerMove, { passive: true })
  canvas.addEventListener('pointerleave', onPointerLeave)
  document.addEventListener('visibilitychange', onVisibilityChange)

  resize()
  draw()

  return {
    destroy() {
      cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      geometry.dispose()
      material.dispose()
      photoTexture.dispose()
      altTexture.dispose()
      renderer.dispose()
    },
  }
}
