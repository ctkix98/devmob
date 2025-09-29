import Circle from './Circle.js'

export default class CircleInFlatTorus extends Circle {
  constructor({ position, radius, color, velocity, width, height }) {
    super({ position, radius, color, velocity })
    this.width = width
    this.height = height

    this.initialPosition = { x: position.x, y: position.y }
  }

  update(dt) {
    super.update(dt)
    if (this.position.x + this.radius < 0) {
      this.position.x = this.width
    } else if (this.position.x - this.radius > this.width) {
      const radiusNeg = -this.radius
      this.position.x = radiusNeg
    }
  }
}
