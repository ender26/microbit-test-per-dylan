enum RadioMessage {
    message1 = 49434,
    message2 = 1435
}
input.onButtonPressed(Button.A, function () {
    radio.sendMessage(RadioMessage.message1)
})
input.onButtonPressed(Button.B, function () {
    radio.sendMessage(RadioMessage.message2)
})
radio.onReceivedMessage(RadioMessage.message2, function () {
    record.playAudio(record.BlockingState.Blocking)
})
radio.onReceivedMessage(RadioMessage.message1, function () {
    record.startRecording(record.BlockingState.Blocking)
})
radio.setGroup(1)
music.setBuiltInSpeakerEnabled(true)
record.setMicGain(record.AudioLevels.High)
basic.forever(function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . # . .
        . . # . .
        `)
    basic.showLeds(`
        . . . . .
        . # # # .
        . # # # .
        . # # # .
        . . # . .
        `)
    basic.showLeds(`
        # # # # #
        # . . . #
        # . # . #
        # . # . #
        . . # . .
        `)
})
