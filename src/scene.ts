import * as T from 'three'

export function mountScene(host: HTMLElement, fullView: () => boolean) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const context = canvas.getContext('webgl2', { antialias: false, alpha: false })
  if (!context) return () => {}
  const renderer = new T.WebGLRenderer({ canvas, context })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(32, 1, .05, 20)
  const openingStart = host.getAnimations()[0]?.startTime
  const openingTime = typeof openingStart === "number" ? openingStart : performance.now()
  const aspect = 1280 / 853
  let ready = false, disposed = false
  const photo = new T.TextureLoader().load('/media/lineup.webp', () => {
    if (!disposed) { ready = true; schedule() }
  })
  photo.colorSpace = T.SRGBColorSpace
  const plane = new T.Mesh(new T.PlaneGeometry(aspect, 1), new T.MeshBasicMaterial({map:photo}))
  scene.add(plane)
  const annotation = host.querySelector<HTMLElement>('.marker')
  const anchor = new T.Vector3((.79 - .5) * aspect, .5 - .45, 0)
  const projected = new T.Vector3()
  const hero = host.closest('section')!
  let x=0,y=0,dx=0,dy=0,zoom=0,visible=true,frame=0,last=0
  function move(e:PointerEvent) {
    const rect=hero.getBoundingClientRect()
    dx=T.MathUtils.clamp((e.clientX-rect.left)/rect.width*2-1,-1,1)
    schedule()
    dy=T.MathUtils.clamp(1-(e.clientY-rect.top)/rect.height*2,-1,1)
  }
  function reset(){dx=dy=0; schedule()}
  function schedule(){if(!frame && visible && ready && !disposed && !document.hidden) frame=requestAnimationFrame(draw)}
  function draw(now:number){
    frame=0
    const dt=Math.min((now-last)/1000,.05)
    last=now

    const damp=(a:number,b:number)=>T.MathUtils.damp(a,b,6,dt)
    x=damp(x,dx); y=damp(y,dy); zoom=damp(zoom,Number(fullView()))
    const scroll=T.MathUtils.clamp(-hero.getBoundingClientRect().top/hero.offsetHeight,0,1)
    const distance=1/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)))
    // One photographic plane. Start low on the ball, then settle at the lineup.
    // Use the CSS reveal clock so late WebGL initialization joins the opening in progress.
    const entrance = (1 - T.MathUtils.clamp((now-openingTime)/900,0,1)) ** 3
    const detail = 1 - zoom
    const magnification = 1.008 + detail*(.067 + entrance*.085 + scroll*.08)
    const aimX = detail*(x*.022 + scroll*.034)
    const aimY = detail*(y*.009 - entrance*.032)
    camera.position.set(aimX + detail*(x*.095 - entrance*.06), aimY + detail*y*.045, distance/magnification)
    camera.lookAt(aimX,aimY,0)
    renderer.render(scene,camera)
    if(!canvas.isConnected) host.append(canvas)
    if(annotation){
      projected.copy(anchor).project(camera)
      annotation.style.left=((projected.x+1)*50)+'%'
      annotation.style.top=((1-projected.y)*50)+'%'
    }
    if(entrance>0 || Math.abs(x-dx)+Math.abs(y-dy)+Math.abs(zoom-Number(fullView()))>.00015) schedule()
  }
  function resize(){
    camera.aspect=host.clientWidth/Math.max(1,host.clientHeight)
    camera.updateProjectionMatrix()
    renderer.setSize(host.clientWidth,host.clientHeight,false)
    schedule()
  }
  const changes=new MutationObserver(schedule)
  changes.observe(host,{attributes:true,attributeFilter:['class']})
  window.addEventListener('scroll',schedule,{passive:true})
  const size=new ResizeObserver(resize)
  size.observe(host)
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; if(visible)schedule(); else {cancelAnimationFrame(frame);frame=0}})
  visibility.observe(host)
  hero.addEventListener('pointermove',move)
  hero.addEventListener('pointerleave',reset)
  document.addEventListener('visibilitychange',schedule)
  function dispose(){
    if(disposed)return
    disposed=true
    cancelAnimationFrame(frame)
    size.disconnect();visibility.disconnect();changes.disconnect()
    window.removeEventListener('scroll',schedule)
    hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',reset)
    document.removeEventListener('visibilitychange',schedule)
    canvas.removeEventListener('webglcontextlost',dispose)
    plane.geometry.dispose();plane.material.dispose()
    photo.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove();annotation?.removeAttribute('style')
  }
  canvas.addEventListener('webglcontextlost',dispose)
  resize()
  return dispose
}



