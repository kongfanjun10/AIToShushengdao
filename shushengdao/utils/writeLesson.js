const tts = require("./tts");

const preparing = new Map();

function key(text, options) {
  return JSON.stringify([text, options.voice, options.rate]);
}

function prepare(char, user) {
  if (!char || !char.lesson) return;
  const text = char.c + "，" + char.lesson;
  const options = { rate: user.speechRate, voice: user.ttsVoice };
  const id = key(text, options);
  if (preparing.has(id)) return;
  // 只合成并填充 TTS 缓存，播放仍由当前页面决定。
  const request = tts.speak(text, { ...options, shouldPlay: () => false })
    .catch(() => {})
    .then(() => preparing.delete(id));
  preparing.set(id, request);
}

function play(text, options) {
  const start = () => options.shouldPlay() && tts.speak(text, options);
  const request = preparing.get(key(text, options));
  return request ? request.then(start) : start();
}

module.exports = { prepare, play };
