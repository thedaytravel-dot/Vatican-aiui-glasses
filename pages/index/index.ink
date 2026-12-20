<script def>
{
  "navigationBarTitleText": "바티칸 가이드"
}
</script>

<script setup>
import { AudioPlayer } from 'audio';
import STOPS from '../../data/stops.js';

const LEVELS = ['easy', 'normal', 'expert'];
const LEVEL_NAMES = ['쉬움', '일반', '익스퍼트'];
const WINDOW = 5;

export default {
  data: {
    mode: 'list',
    sel: 0,
    total: STOPS.length,
    visible: [],
    stop: null,
    level: 1,
    levelName: '일반',
    keyword: '',
    lines: [],
    hasAudio: false,
    playing: false,
    status: '',
  },

  player: null,
  pollTimer: null,
  userPaused: false,

  onLoad() {
    this.refreshList();
  },

  onHide() {
    this.stopAudio();
  },

  onUnload() {
    this.stopAudio();
  },

  // ---------- 목록 ----------
  refreshList() {
    const sel = this.data.sel;
    let start = Math.max(0, sel - Math.floor(WINDOW / 2));
    start = Math.min(start, Math.max(0, STOPS.length - WINDOW));
    const visible = STOPS.slice(start, start + WINDOW).map((s, i) => ({
      idx: start + i,
      no: String(start + i + 1).padStart(2, '0'),
      name: s.name,
      cls: start + i === sel ? 'item item-on' : 'item',
    }));
    this.setData({ visible });
  },

  moveSel(delta) {
    const sel = Math.min(STOPS.length - 1, Math.max(0, this.data.sel + delta));
    this.setData({ sel }, () => this.refreshList());
  },

  tapItem(event) {
    const idx = Number((event.currentTarget || event.target).dataset.idx);
    if (Number.isNaN(idx)) return;
    this.setData({ sel: idx }, () => this.openStop());
  },

  // ---------- 상세 ----------
  openStop() {
    const s = STOPS[this.data.sel];
    this.setData({ mode: 'stop', stop: { no: this.data.sel + 1, name: s.name, place: s.place } });
    this.applyLevel(this.data.level);
  },

  applyLevel(level) {
    this.stopAudio();
    const s = STOPS[this.data.sel];
    const key = LEVELS[level];
    const src = s.audio && s.audio[key];
    this.setData({
      level,
      levelName: LEVEL_NAMES[level],
      keyword: s.keywords[key] || '',
      lines: s.captions.map((text) => ({ text, cls: 'line' })),
      hasAudio: !!src,
      playing: false,
      status: src ? '확인: 가이드 음성 재생' : '가이드 녹음 없음 · 자막만',
    });
  },

  setActiveLine(active) {
    const lines = this.data.lines.map((l, i) => ({
      text: l.text,
      cls: active < 0 ? 'line' : (i === active ? 'line line-on' : 'line line-off'),
    }));
    this.setData({ lines });
  },

  toggleAudio() {
    if (!this.data.hasAudio) return;
    if (!this.player) {
      this.startAudio();
      return;
    }
    if (this.data.playing) {
      this.userPaused = true;
      this.player.pause();
      this.setData({ playing: false, status: '일시정지 · 확인: 다시 재생' });
    } else {
      this.userPaused = false;
      this.player.play();
      this.setData({ playing: true, status: '재생 중 · 확인: 일시정지' });
    }
  },

  startAudio() {
    const s = STOPS[this.data.sel];
    const key = LEVELS[this.data.level];
    try {
      const player = new AudioPlayer();
      player.src = s.audio[key];
      const cues = s.cues && s.cues[key];
      if (Array.isArray(cues) && cues.length) {
        const track = player.addTextTrack('subtitles', '요약자막', 'ko-KR');
        track.mode = 'hidden';
        cues.forEach(([start, end, line]) => {
          const cue = new VTTCue(start, end, String(line));
          track.addCue(cue);
        });
        track.addEventListener('cuechange', () => {
          const cue = track.activeCues.item(0);
          this.setActiveLine(cue ? Number(cue.text) : -1);
        });
      }
      this.player = player;
      this.userPaused = false;
      player.play();
      this.setData({ playing: true, status: '재생 중 · 확인: 일시정지' });
      // 재생 종료 감지: 문서에 ended 이벤트가 없어서 상태를 주기적으로 확인
      this.pollTimer = setInterval(() => {
        if (this.player && this.player.paused && !this.userPaused) {
          this.stopAudio();
          this.setData({ status: '재생 끝 · 확인: 처음부터' });
        }
      }, 500);
    } catch (err) {
      console.error('audio failed', err);
      this.stopAudio();
      this.setData({ status: '음성 재생 실패 · 자막만' });
    }
  },

  stopAudio() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (this.player) {
      try { this.player.stop(); this.player.destroy(); } catch (e) { /* 이미 해제됨 */ }
      this.player = null;
    }
    if (this.data.playing) this.setData({ playing: false });
    if (this.data.lines.length) this.setActiveLine(-1);
  },

  backToList() {
    this.stopAudio();
    this.setData({ mode: 'list' }, () => this.refreshList());
  },

  // ---------- 키 입력 (Rokid Glasses) ----------
  onKeyUp(event) {
    const code = event.code;
    if (this.data.mode === 'list') {
      if (code === 'ArrowUp') { event.preventDefault(); this.moveSel(-1); }
      else if (code === 'ArrowDown') { event.preventDefault(); this.moveSel(1); }
      else if (code === 'Enter') { event.preventDefault(); this.openStop(); }
      return;
    }
    if (code === 'Backspace') { event.preventDefault(); this.backToList(); }
    else if (code === 'Enter' || code === 'GlobalHook') { event.preventDefault(); this.toggleAudio(); }
    else if (code === 'ArrowUp') { event.preventDefault(); this.applyLevel((this.data.level + 2) % 3); }
    else if (code === 'ArrowDown') { event.preventDefault(); this.applyLevel((this.data.level + 1) % 3); }
  },
};
</script>

<page>
  <view class="screen">
    <view ink:if="{{mode === 'list'}}" class="list">
      <text class="label">바티칸 핵심 {{total}}곳</text>
      <view ink:for="{{visible}}" class="{{item.cls}}" data-idx="{{item.idx}}" bindtap="tapItem">
        <text class="no">{{item.no}}</text>
        <text class="name">{{item.name}}</text>
      </view>
      <text class="hint">위·아래 이동 · 확인 선택</text>
    </view>

    <view ink:else class="stop">
      <view class="head">
        <text class="label">{{stop.no}}/{{total}} · {{stop.place}}</text>
        <text class="title">{{stop.name}}</text>
      </view>
      <view class="captions">
        <text ink:for="{{lines}}" class="{{item.cls}}">{{item.text}}</text>
      </view>
      <view class="foot">
        <text class="keyword">[{{levelName}}] {{keyword}}</text>
        <text class="hint">{{status}} · 위·아래 단계 · 뒤로 목록</text>
      </view>
    </view>
  </view>
</page>

<style>
.screen {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  padding: 12px 16px;
  box-sizing: border-box;
  background-color: #000000;
}
.list, .stop {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 6px;
}
.label {
  color: rgba(64,255,94,0.48);
  font-size: 12px;
  line-height: 16px;
}
.item {
  display: flex;
  flex-direction: row;
  gap: 8px;
  padding: 6px 8px;
  border: 1px solid rgba(64,255,94,0.24);
  border-radius: 6px;
}
.item-on {
  border: 2px solid #40ff5e;
  background-color: rgba(64,255,94,0.12);
}
.no {
  color: rgba(64,255,94,0.48);
  font-size: 14px;
  line-height: 22px;
}
.name {
  color: rgba(64,255,94,0.72);
  font-size: 18px;
  line-height: 22px;
}
.item-on .name {
  color: #40ff5e;
}
.head {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.title {
  color: #40ff5e;
  font-size: 22px;
  line-height: 26px;
}
.captions {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;
  gap: 8px;
}
.line {
  color: rgba(64,255,94,0.72);
  font-size: 22px;
  line-height: 30px;
}
.line-on {
  color: #40ff5e;
}
.line-off {
  color: rgba(64,255,94,0.48);
}
.foot {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.keyword {
  color: rgba(64,255,94,0.72);
  font-size: 14px;
  line-height: 18px;
}
.hint {
  color: rgba(64,255,94,0.48);
  font-size: 11px;
  line-height: 14px;
}
</style>
