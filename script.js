const mario = document.querySelector('.mario')
const pipe = document.querySelector('.pipe')

const start = document.querySelector('.start')
const gameOver = document.querySelector('.game-over')

 const audioStart = new Audio('.soung/MARIO_soung_audio_theme.mp3')
 const audiogameOver = new Audio('./soung/MARIO_soung_audio_gameover.mp3')

const startGamer = () => {

    pipe.classList.add('pipe-animation')
    start.style.display = 'none'

    audioStart.play()
}

const restartGamer = () => {

    gameOver.style.display = 'none'

    pipe.style.left = ''
    pipe.style.right = '0'

    mario.src = './img/mario.gif'
    mario.style.width = '150px'
    mario.style.bottom = '0'

    start.style.display = 'flex'

    audiogameOver.pause()
    audiogameOver.currentTime = 0

    audioStart.currentTime = 0
    audioStart.play()
}

const jump = () => {

    mario.classList.add('jump')

    setTimeout(() => {
        mario.classList.remove('jump')
    }, 800)
}

const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft

    const marioPosition = +window.getComputedStyle(mario)
        .bottom.replace('px', '')

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {

        pipe.classList.remove('pipe-animation')
        pipe.style.left = `${pipePosition}px`

        mario.classList.remove('jump')
        mario.style.bottom = `${marioPosition}px`

        mario.src = './img/game-over.png'
        mario.style.width = '80px'
        mario.style.marginLeft = '50px'

        audioStart.pause()
        audiogameOver.play()

        gameOver.style.display = 'flex'

        clearInterval(loop)
    }

}, 10)

document.addEventListener('keypress', e => {

    const tecla = e.key

    if (tecla === ' ') {
        jump()
    }

})

document.addEventListener('touchstart', () => {
    jump()
})

document.addEventListener('keypress', e => {

    const tecla = e.key

    if (tecla === 'Enter') {
        startGamer()
    }

    document.addEventListener('keypress', e => {

    const tecla = e.key 

    if (tecla === 'Enter') {
        location.reload()
    }

})
        
})