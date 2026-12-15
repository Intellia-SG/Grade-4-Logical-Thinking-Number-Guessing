import { WONDER_QUESTIONS } from '../data/storyData.js';

/**
 * Complete Sound Design Inventory for the Grade 4 Wonder Phase ("The Mystery of the Hidden Code").
 * - 31 Sound Effects & Ambient loops (ElevenLabs Sound Generation API)
 * - 21 Character Dialogue clips for Maya & Byte (ElevenLabs TTS API, sourced directly from storyData.js)
 */

function sfxItem(id, folder, fileName, prompt, durationSeconds, purpose, promptInfluence = 0.45) {
  return {
    id,
    kind: 'sfx',
    folder,
    fileName,
    filePath: `/assets/audio/wonder/${folder}/${fileName}`,
    prompt,
    durationSeconds,
    promptInfluence,
    purpose,
  };
}

function dialogueItem(id, character, fileName, text, purpose) {
  const clean = String(text).trim();
  const ttsText = clean.replace(/\+2/g, 'plus 2');
  return {
    id,
    kind: 'dialogue',
    character, // 'maya' | 'byte'
    folder: 'dialogue',
    fileName,
    filePath: `/assets/audio/wonder/dialogue/${fileName}`,
    text: clean,
    ttsText,
    purpose,
  };
}

export const WONDER_SFX_INVENTORY = [
  // Ambient Loops
  sfxItem(
    'mysterious_ambient_loop',
    'ambient',
    'mysterious_ambient_loop.mp3',
    'Soft cosmic purple fantasy mystery ambience pad, gentle shimmering synth hum, calm wonder for kids, seamless atmospheric background',
    6.0,
    'Wonder opening & chapter background mystery ambience loop'
  ),
  sfxItem(
    'magical_box_ambience',
    'ambient',
    'magical_box_ambience.mp3',
    'Gentle mysterious crystalline hum and soft cosmic shimmer for a glowing locked puzzle box, calm and intriguing',
    5.0,
    'Chapter 4 Mystery Box background ambience loop'
  ),

  // Chapter 1: The Unknown Message
  sfxItem(
    'computer_startup',
    'chapter-1',
    'computer_startup.mp3',
    'Soft futuristic computer screen powering on with a warm magical chime',
    1.5,
    'Chapter 1 terminal activation'
  ),
  sfxItem(
    'digital_glitch',
    'chapter-1',
    'digital_glitch.mp3',
    'Subtle playful digital shimmer blip and soft electronic flicker, non-scary',
    0.8,
    'Chapter 1 flickering/vanishing numbers & crystal miss'
  ),
  sfxItem(
    'mysterious_signal',
    'chapter-1',
    'mysterious_signal.mp3',
    'Mysterious sci-fi cosmic signal pulse transmission, gentle harmonic tone',
    1.8,
    'Chapter 1 orb inspection pulse'
  ),
  sfxItem(
    'message_notification',
    'chapter-1',
    'message_notification.mp3',
    'Gentle sparkling cosmic message arrival notification chime',
    1.0,
    'Chapter 1 unknown typewriter message alert'
  ),
  sfxItem(
    'suspense_reveal',
    'chapter-1',
    'suspense_reveal.mp3',
    'Exciting warm magical discovery swell with shimmering bells',
    2.0,
    'Chapter 1 +2 pattern decoded reveal'
  ),

  // Chapter 2: The Door That Knows Everything
  sfxItem(
    'ancient_door_rumble',
    'chapter-2',
    'ancient_door_rumble.mp3',
    'Low gentle ancient stone mechanism rumble, subtle and mystical, not scary',
    1.8,
    'Chapter 2 ancient door mist reaction'
  ),
  sfxItem(
    'magical_symbol_activation',
    'chapter-2',
    'magical_symbol_activation.mp3',
    'Warm glowing magical rune stone chime activation',
    1.0,
    'Chapter 2 touching a glowing symbol'
  ),
  sfxItem(
    'crystal_resonance',
    'chapter-2',
    'crystal_resonance.mp3',
    'Pure singing crystal bell resonance shimmer when a seal locks in',
    1.4,
    'Chapter 2 seal socket illuminated'
  ),
  sfxItem(
    'ancient_door_opening',
    'chapter-2',
    'ancient_door_opening.mp3',
    'Ancient stone door sliding open smoothly with warm golden chime',
    2.4,
    'Chapter 2 all 3 seals lit and door opening'
  ),
  sfxItem(
    'secret_chamber_reveal',
    'chapter-2',
    'secret_chamber_reveal.mp3',
    'Bright mystical golden portal chord reveal',
    2.0,
    'Chapter 2 portal chamber reveal'
  ),

  // Chapter 3: The Disappearing Footprints
  sfxItem(
    'mysterious_footsteps',
    'chapter-3',
    'mysterious_footsteps.mp3',
    'Soft light magical footsteps tapping on cosmic stone tile',
    0.8,
    'Chapter 3 Byte stepping onto maze tiles'
  ),
  sfxItem(
    'fading_footsteps',
    'chapter-3',
    'fading_footsteps.mp3',
    'Gentle echoing footsteps fading softly into airy mist',
    1.5,
    'Chapter 3 footprints dissolving behind Byte'
  ),
  sfxItem(
    'robot_movement',
    'chapter-3',
    'robot_movement.mp3',
    'Cute friendly small robot soft servo step sound',
    0.7,
    'Chapter 3 reordering Byte command stones'
  ),
  sfxItem(
    'wrong_direction',
    'chapter-3',
    'wrong_direction.mp3',
    'Soft misty whoosh bump when hitting a fog wall, gentle and encouraging',
    1.0,
    'Chapter 3 hitting mist wall or swirling fog'
  ),
  sfxItem(
    'correct_path_discovery',
    'chapter-3',
    'correct_path_discovery.mp3',
    'Sparkling ascending magical discovery chime reaching a portal',
    1.8,
    'Chapter 3 Byte reaching the Golden Portal'
  ),

  // Chapter 4: The Box That Reads Your Mind
  sfxItem(
    'clue_reveal',
    'chapter-4',
    'clue_reveal.mp3',
    'Whispered magical chime with airy crystalline sparkle',
    1.2,
    'Chapter 4 whispering clue 1, 2, or 3'
  ),
  sfxItem(
    'suspense_ticking',
    'chapter-4',
    'suspense_ticking.mp3',
    'Soft gentle clockwork mystery pulse tick',
    1.2,
    'Chapter 4 numbers dissolving down to one crystal'
  ),
  sfxItem(
    'lock_unlocking',
    'chapter-4',
    'lock_unlocking.mp3',
    'Crisp magical golden puzzle lock click unlocking',
    1.2,
    'Chapter 4 unlocking the Mystery Box'
  ),
  sfxItem(
    'treasure_reveal',
    'chapter-4',
    'treasure_reveal.mp3',
    'Warm joyful golden treasure discovery chord',
    2.0,
    'Chapter 4 revealing secret number 7 inside box'
  ),

  // Chapter 5: The Secret Behind the World
  sfxItem(
    'magical_energy_rising',
    'chapter-5',
    'magical_energy_rising.mp3',
    'Uplifting cosmic energy swell rising smoothly with wonder',
    2.2,
    'Chapter 5 entering the Convergence Chamber'
  ),
  sfxItem(
    'floating_numbers',
    'chapter-5',
    'floating_numbers.mp3',
    'Soft shimmering airy bell notes floating in space',
    1.2,
    'Chapter 5 linking a relic orb to the core'
  ),
  sfxItem(
    'digital_pattern_activation',
    'chapter-5',
    'digital_pattern_activation.mp3',
    'Clean harmonic tech-magic chord lock activation',
    1.4,
    'Chapter 5 activating hidden rule connection'
  ),
  sfxItem(
    'final_discovery',
    'chapter-5',
    'final_discovery.mp3',
    'Grand inspiring fantasy mystery solved fanfare chime, warm and uplifting',
    2.4,
    'Chapter 5 all 4 relics connected'
  ),
  sfxItem(
    'story_transition',
    'chapter-5',
    'story_transition.mp3',
    'Warm magical portal whoosh transitioning into an adventure story',
    1.6,
    'Wonder to Story phase transition'
  ),

  // Subtle UI Sounds
  sfxItem(
    'button_hover',
    'ui',
    'button_hover.mp3',
    'Ultra-soft delicate crystalline UI hover tick',
    0.5,
    'Subtle Wonder interactive card/button hover'
  ),
  sfxItem(
    'button_click',
    'ui',
    'button_click.mp3',
    'Clean soft magical UI button click tap',
    0.5,
    'Wonder button click'
  ),
  sfxItem(
    'page_transition',
    'ui',
    'page_transition.mp3',
    'Gentle airy cosmic page turn shimmer',
    0.9,
    'Switching between Wonder chapters'
  ),
  sfxItem(
    'interaction_success',
    'ui',
    'interaction_success.mp3',
    'Bright positive gentle sparkle chime for solving a mystery',
    1.2,
    'General Wonder discovery success'
  ),
  sfxItem(
    'interaction_error',
    'ui',
    'interaction_error.mp3',
    'Soft gentle low wooden chime nudge, encouraging and calm',
    0.8,
    'Gentle try-again nudge'
  ),
];

// Character voices sourced directly from WONDER_QUESTIONS in src/data/storyData.js
export const WONDER_DIALOGUE_INVENTORY = [
  ...WONDER_QUESTIONS.map((ch, idx) =>
    dialogueItem(
      `maya_ch${idx + 1}_intro`,
      'maya',
      `maya_ch${idx + 1}_intro.mp3`,
      ch.mayaLine,
      `Maya intro line for Chapter ${idx + 1}: ${ch.title}`
    )
  ),
  ...WONDER_QUESTIONS.map((ch, idx) =>
    dialogueItem(
      `maya_ch${idx + 1}_tip`,
      'maya',
      `maya_ch${idx + 1}_tip.mp3`,
      ch.hint,
      `Maya detective tip for Chapter ${idx + 1}: ${ch.title}`
    )
  ),
  ...WONDER_QUESTIONS.map((ch, idx) =>
    dialogueItem(
      `byte_ch${idx + 1}_intro`,
      'byte',
      `byte_ch${idx + 1}_intro.mp3`,
      ch.byteIntro,
      `Byte intro line for Chapter ${idx + 1}: ${ch.title}`
    )
  ),
  ...WONDER_QUESTIONS.map((ch, idx) =>
    dialogueItem(
      `byte_ch${idx + 1}_reveal`,
      'byte',
      `byte_ch${idx + 1}_reveal.mp3`,
      ch.reflectionNote,
      `Byte reveal line for Chapter ${idx + 1}: ${ch.title}`
    )
  ),
  dialogueItem(
    'byte_story_teaser',
    'byte',
    'byte_story_teaser.mp3',
    'All 5 secrets uncovered! Ready to see how Maya and Byte build the real Python game in the Story?',
    'Final Wonder transition teaser into Story phase'
  ),
];

export const WONDER_FULL_INVENTORY = [
  ...WONDER_SFX_INVENTORY,
  ...WONDER_DIALOGUE_INVENTORY,
];
