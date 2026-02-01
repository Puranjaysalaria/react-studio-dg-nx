import { Howl } from 'howler'

class SoundManager {
  constructor() {
    this.sounds = {}
    this.initialized = false
    this.enabled = false
  }

  init() {
    if (this.initialized) return
    
    // Note: Add your own sound files to the public folder
    // This is a placeholder structure
    this.sounds = {
      ambient: null,
      hover: null,
      click: null,
      transition: null
    }
    
    this.initialized = true
  }

  enable() {
    this.enabled = true
    this.init()
  }

  disable() {
    this.enabled = false
    this.stopAll()
  }

  play(soundName, options = {}) {
    if (!this.enabled || !this.sounds[soundName]) return
    
    try {
      this.sounds[soundName].play()
    } catch (error) {
      console.warn(`Could not play sound: ${soundName}`)
    }
  }

  stop(soundName) {
    if (!this.sounds[soundName]) return
    this.sounds[soundName].stop()
  }

  stopAll() {
    Object.values(this.sounds).forEach(sound => {
      if (sound) sound.stop()
    })
  }

  setVolume(soundName, volume) {
    if (!this.sounds[soundName]) return
    this.sounds[soundName].volume(volume)
  }

  // Placeholder methods for when you add actual sound files
  playAmbient() {
    this.play('ambient', { loop: true, volume: 0.3 })
  }

  playHover() {
    this.play('hover', { volume: 0.2 })
  }

  playClick() {
    this.play('click', { volume: 0.3 })
  }

  playTransition() {
    this.play('transition', { volume: 0.4 })
  }
}

export const soundManager = new SoundManager()

// Auto-enable on first user interaction
if (typeof window !== 'undefined') {
  const enableAudio = () => {
    soundManager.enable()
    document.removeEventListener('click', enableAudio)
    document.removeEventListener('touchstart', enableAudio)
  }
  
  document.addEventListener('click', enableAudio, { once: true })
  document.addEventListener('touchstart', enableAudio, { once: true })
}

export default soundManager
