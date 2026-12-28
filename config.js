// =====================================================
//  물수제비 설정값 모음
//  숫자만 바꾸고 저장하면 됩니다. (쉼표, 따옴표는 그대로 두세요)
// =====================================================
window.CONFIG = {

  // ----- 폰 휘두르기 감지 -----
  SNAP_THRESHOLD: 11,   // 이 가속도(m/s²)를 넘으면 "던졌다"로 판단. 잘 안 잡히면 낮추고, 너무 자주 잡히면 높이기
  GRIP_GRACE_MS: 400,   // 돌에서 손가락을 뗀 뒤에도 이 시간 동안은 던지기로 인정 (던지면서 손을 놓는 사람을 위해)
  SNAP_WINDOW_MS: 150,  // 던진 뒤 이 시간(밀리초, 1000 = 1초) 동안의 최대값으로 힘·회전을 잰다
  COOLDOWN_MS: 1500,    // 한 번 던진 뒤 이 시간 동안은 다음 던지기를 무시 (연속 인식 방지)
  MAX_DIRECTION: 45,    // 좌우 방향 최대 각도(도). 이보다 크게 휘둘러도 이 값으로 자름
  LIVE_SEND_MS: 70,     // 폰이 "지금 손 위치·기울기"를 맥북에 보내는 간격 (맥북의 손이 따라 움직임)

  // ----- 폰과 맥북 연결 -----
  ROOM_PREFIX: 'mulsujebi-',   // 방 이름 앞에 붙는 글자 (다른 사람의 방과 겹치지 않게)
  CONNECT_TIMEOUT_MS: 12000,   // 이 시간 안에 연결이 안 되면 실패로 보고 이유를 보여줌
  PEER_SERVER: null,           // null = PeerJS 무료 공용 서버 사용. 직접 만든 서버가 있을 때만 바꿈

  // ----- 돌이 튀는 규칙 (보통 2~4번, 잘 던지면 6~10번, 최고 12번 정도) -----
  BEST_ANGLE: 20,       // 가장 잘 튀는 입수 각도(도)
  SINK_ANGLE: 45,       // 이 각도 이상으로 물에 닿으면 바로 가라앉음
  POWER_TO_SPEED: 0.55, // 힘 1당 돌 속도. 키우면 더 멀리 날아감
  MAX_SPEED: 16,        // 돌 최고 속도
  SPEED_LOSS: 0.72,     // 튈 때마다 남는 속도 비율의 기본값 (0.72 = 72%만 남음). 키우면 더 많이 튐
  ANGLE_BONUS: 0.09,    // 각도가 좋을수록 덜 느려지는 정도
  SPIN_BONUS: 0.00005,  // 회전 1°/s당 덜 느려지는 정도
  KEEP_MAX: 0.88,       // 아무리 잘 던져도 튈 때 이 비율 이상은 속도가 남지 않음
  MIN_SKIP_SPEED: 3.5,  // 속도가 이보다 느리면 가라앉음
  FAIL_CHANCE: 0.55,    // 각도가 나쁠 때 중간에 가라앉을 확률 (0~1)
  BASE_FAIL: 0.05,      // 각도가 좋아도 가끔 가라앉을 확률

  // ----- 고를 수 있는 돌 (speed: 속도 배율, keep: 튈 때 남는 속도 보너스) -----
  STONES: [
    { id: 'flat',  name: '납작돌',   desc: '잘 튀어요',      color: '#9aa0ad', light: '#c9ced8', shape: 0.42, speed: 0.95, keep:  0.03 },
    { id: 'round', name: '둥근돌',   desc: '멀리 날아가요',  color: '#a08f7c', light: '#cdbca6', shape: 0.70, speed: 1.10, keep: -0.04 },
    { id: 'white', name: '차돌',     desc: '균형 잡힌 돌',   color: '#d7d3c8', light: '#f4f1ea', shape: 0.55, speed: 1.00, keep:  0.00 },
    { id: 'black', name: '현무암',   desc: '묵직해요',       color: '#4f4b55', light: '#7a7582', shape: 0.50, speed: 0.90, keep:  0.01 },
  ],

  // ----- 소리 (sounds.mp3 안의 위치: [시작 초, 길이 초]) -----
  SOUND_FILE: 'sounds.mp3',
  SOUND_TOK:  [[0.0, 0.28], [0.43, 0.28], [0.86, 0.28], [1.29, 0.28], [1.72, 0.28]],  // 튈 때 (돌아가며 재생)
  SOUND_PLOP: [[2.15, 0.9], [3.2, 0.9]],                                               // 가라앉을 때
  SOUND_VOLUME: 0.8,    // 맥북 소리 크기 (0 = 무음, 1 = 최대)

  // ----- 진동 (안드로이드만 지원) -----
  VIBRATE_BOUNCE_MS: 30,
  VIBRATE_SINK_MS: 250,
  MAC_WAIT_MAX_MS: 20000, // 폰이 "돌이 멈췄다"는 신호를 이 시간까지 못 받으면 그냥 다시 던질 수 있게 함

  // ----- 서버 최고 기록 (명예의 전당) -----
  // Firebase Realtime Database 주소를 넣으면 모든 사람의 기록이 모입니다. 예: 'https://mulsujebi-xxxx-default-rtdb.firebaseio.com'
  // 비워두면('') 이 맥북에서 던진 기록만 보여요.
  LEADERBOARD_URL: 'https://mulsujebi-233cc-default-rtdb.asia-southeast1.firebasedatabase.app',
  LEADERBOARD_SIZE: 10,         // 몇 등까지 보여줄지
  LEADERBOARD_REFRESH_MS: 15000 // 몇 밀리초마다 새로 불러올지
};
