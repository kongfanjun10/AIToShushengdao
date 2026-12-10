/**
 * 儿歌数据：拼音页「全部」放《拼音歌》，音标页「全部」放《ABC 字母歌》
 *
 * 真人录音版：歌词按录音的真实内容逐句拆行，每行带录音里的起止时间（秒）——
 * 高亮、点播、朗读全部按时间轴驱动，一行唱完立刻切下一行。
 *
 * 每行字段：
 *   text  —— 屏幕上显示的歌词（与录音内容一致，一句一行）
 *   t0/t1 —— 该行在音频里的起止秒数
 *   say   —— 没有录音时 TTS 兜底朗读的内容（= text）
 *   start —— 该行在整首歌里的起始序号（decorate 自动算）
 *
 * 拼音歌：真人童声拼音口诀（2 分 12 秒）。
 *   每行按《拼音歌-确认稿.lrc》起唱时间切分，末行持续到录音结束。
 * 英文歌：真人童声 ABC 字母歌（老版本结尾 "X Y Z now you see, I can say my A B C"）。
 *   跟唱包含四遍，逐行起点对应《ABC歌.lrc》。
 */

const PINYIN_SONG = {
  id: "pinyin",
  emoji: "🎵",
  title: "拼音歌",
  sub: "真人童声口诀：声母、韵母、整体认读全都有",
  audio: { src: "/pkgLearn/sounds/songs/pinyin_song.mp3" },
  tip: "点「跟唱」听整首；点「朗读」一句一句慢慢听；点一句歌词，或把歌词拖到中间，就从那句接着往下播。",
  lines: [
    { kind: "lead", text: "拼音家族全到齐", t0: 1.74, t1: 5.06 },
    { kind: "lead", text: "声母韵母别着急", t0: 5.06, t1: 8.98 },
    { kind: "lead", text: "整体认读排整齐", t0: 8.98, t1: 12.02 },
    { kind: "lead", text: "跟着节奏慢慢理", t0: 12.02, t1: 15.02 },
    { kind: "read", text: "声母二十三 开头记心间", t0: 15.02, t1: 19.28 },
    { kind: "read", text: "b p m f  d t n l", t0: 19.28, t1: 22.10 },
    { kind: "read", text: "g k h  j q x", t0: 22.10, t1: 23.88 },
    { kind: "read", text: "zh ch sh r  z c s", t0: 23.88, t1: 25.34 },
    { kind: "read", text: "y和w 要分清", t0: 25.34, t1: 28.82 },
    { kind: "read", text: "韵母二十四 紧跟在后头", t0: 28.82, t1: 31.94 },
    { kind: "read", text: "a o e  i u ü", t0: 31.94, t1: 35.08 },
    { kind: "read", text: "ai ei ui  ao ou iu", t0: 35.08, t1: 36.98 },
    { kind: "read", text: "ie üe er 要记住", t0: 36.98, t1: 38.84 },
    { kind: "read", text: "an en in un ün", t0: 38.84, t1: 40.38 },
    { kind: "read", text: "ang eng ing ong", t0: 40.38, t1: 41.72 },
    { kind: "read", text: "前后鼻音要分清", t0: 41.72, t1: 46.42 },
    { kind: "read", text: "整体认读一十六", t0: 46.42, t1: 49.88 },
    { kind: "read", text: "不用拼读直接说", t0: 49.88, t1: 53.76 },
    { kind: "read", text: "zhi chi shi ri  zi ci si", t0: 53.76, t1: 56.06 },
    { kind: "read", text: "yi wu yu  ye yue yuan", t0: 56.06, t1: 58.38 },
    { kind: "read", text: "yin yun ying", t0: 58.38, t1: 60.90 },
    { kind: "sing", text: "整体认读别拆开", t0: 60.90, t1: 63.46 },
    { kind: "sing", text: "一个不能漏 全都念出来", t0: 63.46, t1: 67.18 },
    { kind: "sing", text: "小ü见了j q x", t0: 67.18, t1: 69.98 },
    { kind: "sing", text: "擦掉眼泪笑嘻嘻", t0: 69.98, t1: 73.80 },
    { kind: "sing", text: "y 和 ü 来相拼", t0: 73.80, t1: 76.60 },
    { kind: "sing", text: "去掉两点还念yu", t0: 76.60, t1: 80.18 },
    { kind: "sing", text: "一声平 二声扬 三声拐弯 四声降", t0: 80.18, t1: 83.38 },
    { kind: "sing", text: "标调规则别乱套", t0: 83.38, t1: 84.62 },
    { kind: "sing", text: "听我给你唱一唱", t0: 84.62, t1: 86.58 },
    { kind: "sing", text: "有a在给a戴 a不在o e戴", t0: 86.58, t1: 89.80 },
    { kind: "sing", text: "i u一起来 谁在后面给谁戴", t0: 89.80, t1: 93.00 },
    { kind: "sing", text: "拼音 拼音 全部都要看清", t0: 93.00, t1: 96.54 },
    { kind: "sing", text: "声母韵母整体认读 一个不能少", t0: 96.54, t1: 99.80 },
    { kind: "sing", text: "拼音 拼音 全部都要搞定", t0: 99.80, t1: 102.90 },
    { kind: "sing", text: "张嘴读 动笔写", t0: 102.90, t1: 104.64 },
    { kind: "sing", text: "我是拼音小标兵", t0: 104.64, t1: 106.00 },
    { kind: "read", text: "b p d q", t0: 106.00, t1: 109.06 },
    { kind: "read", text: "z zh 平 翘", t0: 109.06, t1: 112.26 },
    { kind: "read", text: "an ang 前 后", t0: 112.26, t1: 115.06 },
    { kind: "read", text: "ui iu ei ie", t0: 115.06, t1: 132.05 },
  ],
};

const ENGLISH_SONG = {
  id: "abc",
  emoji: "🎶",
  title: "英文歌 · ABC 字母歌",
  sub: "真人童声跟唱，26 个字母一遍过",
  audio: { src: "/pkgLearn/sounds/songs/abc_song.mp3" },
  tip: "点「跟唱」听整首；点「朗读」一句一句慢慢听；点一句歌词，或把歌词拖到中间，就从那句接着往下播。",
  lines: [
    { text: "A B C D E F G", t0: 7.52, t1: 11.40 },
    { text: "H I J K L M N", t0: 11.40, t1: 15.62 },
    { text: "O P Q R S T", t0: 15.62, t1: 19.48 },
    { text: "U V W X Y Z", t0: 19.48, t1: 23.22 },
    { text: "X Y Z, now you see", t0: 23.22, t1: 26.90 },
    { text: "I can say my A B C", t0: 26.90, t1: 30.28 },
    { text: "A B C D E F G", t0: 30.28, t1: 34.52 },
    { text: "H I J K L M N", t0: 34.52, t1: 38.36 },
    { text: "O P Q R S T", t0: 38.36, t1: 42.14 },
    { text: "U V W X Y Z", t0: 42.14, t1: 45.68 },
    { text: "X Y Z, now you see", t0: 45.68, t1: 50.12 },
    { text: "I can say my A B C", t0: 50.12, t1: 53.34 },
    { text: "X Y Z, now you see", t0: 53.34, t1: 57.80 },
    { text: "I can say my A B C", t0: 57.80, t1: 69.18 },
    { text: "A B C D E F G", t0: 69.18, t1: 73.80 },
    { text: "H I J K L M N", t0: 73.80, t1: 77.48 },
    { text: "O P Q R S T", t0: 77.48, t1: 81.34 },
    { text: "U V W X Y Z", t0: 81.34, t1: 85.10 },
    { text: "X Y Z, now you see", t0: 85.10, t1: 88.80 },
    { text: "I can say my A B C", t0: 88.80, t1: 92.54 },
    { text: "A B C D E F G", t0: 92.54, t1: 96.20 },
    { text: "H I J K L M N", t0: 96.20, t1: 100.54 },
    { text: "O P Q R S T", t0: 100.54, t1: 104.46 },
    { text: "U V W X Y Z", t0: 104.46, t1: 107.98 },
    { text: "X Y Z, now you see", t0: 107.98, t1: 112.18 },
    { text: "I can say my A B C", t0: 112.18, t1: 115.40 },
    { text: "X Y Z, now you see", t0: 115.40, t1: 120.06 },
    { text: "I can say my A B C", t0: 120.06, t1: 128.30 },
  ],
};

/* 组装 say / start，页面直接可用 */
function fmt(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
}

function decorate(song) {
  let start = 0;
  song.lines.forEach((line) => {
    line.say = line.say || line.text;
    line.start = start;
    start += 1;
  });
  song.lineCount = start;
  song.startAt = song.lines.length ? song.lines[0].t0 : 0;
  song.endAt = song.lines.length ? song.lines[song.lines.length - 1].t1 : 0;
  song.totalText = fmt(song.endAt - song.startAt); // 播放器一打开就显示总时长
  return song;
}

decorate(PINYIN_SONG);
decorate(ENGLISH_SONG);

function lineSay(line) {
  const l = line || {};
  return l.say || l.text || "";
}

/** 按播放时间找当前行；返回行号，找不到返回 -1 */
function lineAt(song, t) {
  const lines = (song && song.lines) || [];
  let cur = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].t0 <= t) cur = i;
    else break;
  }
  return cur;
}

module.exports = { pinyin: PINYIN_SONG, english: ENGLISH_SONG, lineSay, lineAt };
