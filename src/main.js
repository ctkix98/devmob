import Circle from './class/Circle'
import CircleInFlatTorus from './class/CircleInFlatTorus'

//const circle = new Circle({
//position: { x: 0, y: 0 },
//radius: 300,
//color: 'tomato',
//velocity: { x: 0.1, y: 1 }
//})

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
ctx.canvas.width = ctx.canvas.clientWidth
ctx.canvas.height = ctx.canvas.clientHeight
//console.log(ctx)
const tabCircles = genereCircle()

let lastTime = 0

function tick(time) {
  const dt = time - lastTime
  lastTime = time
  //console.log(dt)
  requestAnimationFrame(tick)
  ctx.canvas.width = ctx.canvas.clientWidth
  ctx.canvas.height = ctx.canvas.clientHeight
  tabCircles.sort(compareNumber)
  tabCircles.forEach((circle) => {
    circle.draw(ctx)
    circle.update(dt)
    console.log(circle.position)
  })
}

function compareNumber(a, b) {
  return a.radius - b.radius
}
function genereCircle() {
  const minPosX = 0
  const maxPosX = ctx.canvas.width
  const minPosY = 0
  const maxPosY = ctx.canvas.height
  const minRadius = 5
  const maxRadius = 50
  const speedFactor = 0.002
  const tableauCircle = []

  console.log(ctx.canvas.width)
  for (let i = 0; i < 301; i++) {
    const r = randomRadius(minRadius, maxRadius)
    const circle = new CircleInFlatTorus({
      position: {
        x: randomNumber(minPosX, maxPosX),
        y: randomNumber(minPosY, maxPosY)
      },
      radius: r,
      velocity: {
        x: randomVelocity(r, speedFactor),
        y: randomVelocity(r, speedFactor)
      },
      color: randomColor(),

      width: ctx.canvas.width,
      height: ctx.canvas.height
    })
    tableauCircle.push(circle)
  }
  return tableauCircle
}
function randomColor() {
  const hue = Math.floor(Math.random() * 360) // 0 à 360
  return `hsl(${hue}, 100%, 50%)`
}

function randomNumber(min, max) {
  return Math.random() * (max - min) + min
}

function randomRadius(min, max) {
  const r = Math.random()
  const biased = r * r // courbe qui donne plus de valeurs proches de 0
  return min + biased * (max - min)
}

function randomVelocity(radius, speed) {
  const velocity = radius * speed
  return velocity
}

requestAnimationFrame(tick)
