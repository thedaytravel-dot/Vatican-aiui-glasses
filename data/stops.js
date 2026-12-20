// 바티칸 핵심 20곳 데이터 (v0.1)
// 원안: 코빈치 초안(2026-12-20). 사실 오류로 보이는 곳은 셜록콘즈가 고치고 review에 근거를 남김.
// v0.2 준비: 표시 순서·구간은 아래 ROUTE(코라이데이 검수 2026-12-20 반영). 작품 ID는 그대로 유지.
// audio: 가이드 실제 녹음 파일 경로(없으면 null). cues: 녹음에 맞춘 자막 타이밍 [시작초, 끝초, 줄번호].
export const STOPS = [
  {
    id: 's01', name: '피에타', place: '성 베드로 대성당',
    captions: ['대성당 오른쪽 첫 경당', '미켈란젤로 20대 초반 작품', '아들을 안은 성모의 슬픔'],
    keywords: { easy: '미켈란젤로', normal: '삼각형 구도', expert: '유일한 서명 작품' },
    // 시험용: 가이드 녹음 대신 3초씩 3음 신호음. 실제 녹음이 오면 파일과 cues 시간만 바꾸면 됨.
    audio: { easy: null, normal: '/assets/audio/TEST_s01_normal.ogg', expert: null },
    cues: { normal: [[0, 3, 0], [3, 6, 1], [6, 9, 2]] },
    review: ['위치: 입구가 아니라 입구 오른쪽 첫 경당', '익스퍼트 키워드: 다비드상 비교 → 서명 일화로 교체(원안 유지 가능)']
  },
  {
    id: 's02', name: '성 베드로 광장', place: '성 베드로 광장',
    captions: ['베르니니가 설계한 광장', '두 팔로 안아주는 듯한 주랑', '이집트에서 온 오벨리스크'],
    keywords: { easy: '오벨리스크', normal: '베르니니 주랑', expert: '초점 원판 착시' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['오타: 베느니 → 베르니니']
  },
  {
    id: 's03', name: '대성당 제대와 돔', place: '성 베드로 대성당',
    captions: ['베드로 성인 무덤 위 제대', '미켈란젤로가 설계한 돔', '베르니니의 청동 발다키노'],
    keywords: { easy: '거대한 돔', normal: '발다키노', expert: '브라만테 최초 설계' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: []
  },
  {
    id: 's04', name: '피냐 정원', place: '솔방울 정원',
    captions: ['거대한 청동 솔방울', '고대 로마 분수 장식', '바티칸 박물관 안뜰'],
    keywords: { easy: '솔방울', normal: '로마 분수', expert: '옛 대성당 안뜰' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['이름: 피네카 광장 → 피냐 정원(Cortile della Pigna)', '목욕탕 유물 → 고대 로마 분수 장식으로 수정, 출처 확인 필요', '익스퍼트 로마 수도교 → 근거 약해 교체']
  },
  {
    id: 's05', name: '피오 클레멘티노 미술관', place: '박물관 초입',
    captions: ['바티칸 대표 조각 미술관', '고대 그리스·로마 조각', '18세기 두 교황이 세운 곳'],
    keywords: { easy: '그리스 조각', normal: '클레멘스 14세', expert: '벨베데레 안뜰' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['황제의 궁전을 옮겨놓은 공간 → 근거 없음, 설립 교황(클레멘스 14세·비오 6세)으로 교체']
  },
  {
    id: 's06', name: '라오콘 군상', place: '피오 클레멘티노 미술관',
    captions: ['뱀과 싸우는 트로이 사제', '고통을 새긴 헬레니즘 조각', '1506년 로마에서 발굴'],
    keywords: { easy: '뱀에 감긴 사람', normal: '헬레니즘 미술', expert: '팔 복원 논쟁' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: []
  },
  {
    id: 's07', name: '벨베데레의 토르소', place: '피오 클레멘티노 미술관',
    captions: ['머리·팔다리 없는 몸통 조각', '미켈란젤로가 아낀 조각', '살아 있는 듯한 근육 표현'],
    keywords: { easy: '몸통 조각', normal: '근육의 미', expert: '아폴로니오스 서명' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['오타: 아폴로니아토스 → 아폴로니오스']
  },
  {
    id: 's08', name: '동물의 방', place: '피오 클레멘티노 미술관',
    captions: ['고대 동물 조각 전시실', '살아 있는 듯한 대리석 동물', '18세기 복원·창작이 섞임'],
    keywords: { easy: '동물 조각', normal: '모자이크 바닥', expert: '프란초니 복원' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['피메티 → 프란초니(Francesco Antonio Franzoni)로 수정, 확인 필요']
  },
  {
    id: 's09', name: '원형의 방', place: '피오 클레멘티노 미술관',
    captions: ['판테온을 본뜬 둥근 돔', '거대한 반암 수반', '바닥의 고대 모자이크'],
    keywords: { easy: '거대한 수반', normal: '원형 돔 구조', expert: '금박 청동 헤라클레스' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['네로 황제의 욕조 → 네로의 황금궁전 유래로 전해지는 반암 수반, 단정 표현 피함', '익스퍼트 플라비우스 유물 → 근거 약해 교체']
  },
  {
    id: 's10', name: '그리스 십자의 방', place: '피오 클레멘티노 미술관',
    captions: ['그리스 십자 모양의 방', '붉은 반암 석관 두 개', '헬레나와 콘스탄티나의 관'],
    keywords: { easy: '붉은 석관', normal: '십자형 구조', expert: '헬레나 성녀' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: []
  },
  {
    id: 's11', name: '촛대의 갤러리', place: '갤러리 복도',
    captions: ['대리석 촛대가 선 복도', '천장의 화려한 장식', '고대 로마 조각들'],
    keywords: { easy: '촛대', normal: '천장 장식', expert: '교황 비오 6세' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['위치: 회화관이 아니라 위층 갤러리 복도', '피우스 6세 → 한국 가톨릭 표기 비오 6세']
  },
  {
    id: 's12', name: '태피스트리 갤러리', place: '갤러리 복도',
    captions: ['라파엘로 제자들의 밑그림', '브뤼셀에서 짠 태피스트리', '따라오는 듯한 예수의 눈'],
    keywords: { easy: '그림 같은 직물', normal: '착시 효과', expert: '플랑드르 직조' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['라파엘로 제자들이 짠 카펫 → 제자들이 밑그림, 브뤼셀 공방이 직조(카펫 아님)']
  },
  {
    id: 's13', name: '지도의 갤러리', place: '갤러리 복도',
    captions: ['40점의 지도가 있는 복도', '16세기 이탈리아 지형', '금빛 천장화'],
    keywords: { easy: '이탈리아 지도', normal: '그레고리오 13세', expert: '이냐치오 단티' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: []
  },
  {
    id: 's14', name: '아테네 학당', place: '라파엘로의 방(서명의 방)',
    captions: ['고대 철학자들의 모임', '플라톤과 아리스토텔레스', '라파엘로의 자화상'],
    keywords: { easy: '철학자들', normal: '원근법', expert: '인물 모델 이야기' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: []
  },
  {
    id: 's15', name: '그리스도의 변모', place: '바티칸 회화관',
    captions: ['라파엘로의 마지막 대작', '위는 빛, 아래는 혼란', '빛과 어둠의 강한 대비'],
    keywords: { easy: '빛나는 예수', normal: '마지막 작품', expert: '줄리오 로마노 마무리' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['제목: 라파엘로의 방 - 변모 → 라파엘로의 방이 아니라 회화관 소장', '미완성 유작 → 사후 제자 줄리오 로마노가 일부 마무리로 정정']
  },
  {
    id: 's16', name: '스테파네스키 세폭화', place: '바티칸 회화관',
    captions: ['조토 공방의 제단화', '앞뒤 양면에 그린 그림', '중세에서 르네상스로'],
    keywords: { easy: '중세 제단화', normal: '조토의 화풍', expert: '원근법의 시작' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: []
  },
  {
    id: 's17', sistine: true, name: '시스티나 천장화', place: '시스티나 예배당',
    captions: ['미켈란젤로 4년의 역작', '천지창조와 아담의 창조', '구약 이야기가 담긴 천장'],
    keywords: { easy: '아담의 손가락', normal: '구약성경', expert: '프레스코 기법' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['예배당 안에서는 해설 금지 — 입장 전 대기 구역에서 재생하는 운영 전제(코라이데이 확인)']
  },
  {
    id: 's18', sistine: true, name: '최후의 심판', place: '시스티나 예배당',
    captions: ['제단 벽 전체의 심판 장면', '두려움과 구원의 드라마', '벗겨진 살가죽 속 자화상'],
    keywords: { easy: '예수의 심판', normal: '단테 신곡의 영향', expert: '바르톨로메오 살가죽' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['예배당 안에서는 해설 금지 — 입장 전 재생 전제']
  },
  {
    id: 's19', name: '바티칸 정원', place: '외곽 정원 구역',
    captions: ['교황의 정원', '르네상스 조경', '언덕 위에서 보는 로마'],
    keywords: { easy: '교황의 정원', normal: '르네상스 조경', expert: '바티칸 언덕 지형' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['일반 박물관 동선이 아니라 별도 예약 투어 — 20곳 포함 여부 코라이데이 판단']
  },
  {
    id: 's20', name: '바티칸 도서관', place: '도서관 구역',
    captions: ['교황청의 오래된 도서관', '귀한 필사본과 고서', '연구자 중심 열람'],
    keywords: { easy: '고대 책들', normal: '필사본', expert: '식스토 4세 설립' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['일반 관람객은 열람실 입장 불가 — 투어 동선에서는 복도 전시만, 포함 여부 코라이데이 판단']
  },
  {
    id: 's21', name: '벨베데레의 아폴로', place: '피오 클레멘티노 · 팔각 안뜰',
    captions: ['라오콘과 같은 팔각 안뜰', '그리스 청동상의 로마 복제', '르네상스가 꿈꾼 이상미'],
    keywords: { easy: '활 쏘는 아폴로', normal: '팔각 안뜰', expert: '레오카레스 원작설' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['v0.2 추가(코라이데이 제안): 정원·도서관 대신 본선 작품']
  },
  {
    id: 's22', name: '나선계단', place: '박물관 출구',
    captions: ['박물관을 나가는 마지막 길', '1932년 주세페 모모 설계', '오르막·내리막이 겹친 이중 나선'],
    keywords: { easy: '나선계단', normal: '마무리 인사', expert: '브라만테 계단과 구분' },
    audio: { easy: null, normal: null, expert: null }, cues: null,
    review: ['v0.2 추가(코라이데이 제안): 마무리 멘트용. 대성당으로 바로 가는 단체 동선에서는 생략']
  }
];

// 운영 카드(작품 아님): 단계·녹음 없이 3줄만. [ ]는 가이드가 현장에 맞게 채울 칸.
export const OPS = [
  {
    id: 'o01', name: '집합·보안검색', place: '운영 카드',
    captions: ['[집합 시각·장소] 확인', '보안검색 줄 · 대기 [예상 분]', '티켓·신분증 미리 준비']
  },
  {
    id: 'o02', name: '화장실·재집결', place: '운영 카드',
    captions: ['다음 화장실: [위치]', '재집결: [지점] [시각]', '놓치면 가이드에게 연락']
  },
  {
    id: 'o03', name: '대성당 복장·재입장', place: '운영 카드',
    captions: ['어깨·무릎 가리는 복장', '박물관은 나가면 재입장 불가', '대성당 보안검색 따로 있음']
  }
];

// 표시 순서. 같은 ID가 두 구간에 들어가지 않게 유지. hidden 구간은 목록에 안 보임.
export const ROUTE = [
  { section: '박물관 본선', ids: ['s04', 's05', 's06', 's21', 's08', 's07', 's09', 's10', 's11', 's12', 's13', 's14', 's17', 's18'] },
  { section: '대성당', ids: ['s01', 's03', 's02'] },
  { section: '출구', ids: ['s22'] },
  { section: '회화관(들르는 날)', ids: ['s15', 's16'] },
  { section: '운영', ids: ['o01', 'o02', 'o03'] },
  { section: '별도 상품', hidden: true, ids: ['s19', 's20'] }
];

// 자막 규격(⑥): 22px 기준 한 줄 18자(띄어쓰기 포함) × 3줄. tools/check-data.mjs로 검사.
export const CAPTION_MAX = 18;
