let Color: neopixel.Strip = null
basic.showIcon(IconNames.Happy)
basic.pause(2000)
basic.clearScreen()
basic.forever(function () {
    Color = neopixel.create(DigitalPin.P15, 4, NeoPixelMode.RGB)
    if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
        Color.showColor(neopixel.colors(NeoPixelColors.White))
        maqueen.motorStop(maqueen.Motors.All)
    }
    if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 1) {
        Color.showColor(neopixel.colors(NeoPixelColors.Green))
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 40)
    }
    if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 1) {
        Color.showColor(neopixel.colors(NeoPixelColors.Red))
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, 15)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 40)
    }
    if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
        Color.showColor(neopixel.colors(NeoPixelColors.Red))
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 40)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, 15)
    }
})
