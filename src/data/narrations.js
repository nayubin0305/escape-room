// src/data/narrations.js
// 엑셀 시트1 (1 - 나레이션) 변환
//
// 각 씬의 나레이션은 배열로 관리해요. 순서대로 한 줄씩 넘겨요.
//
// type 종류:
//   "me"       : 일반 나레이션 (name_box 미노출)
//   "narration": 시스템/진행자 대사 (name_box 노출 → "???" 표시)
//   "item"     : 아이템 획득 나레이션 (name_box 미노출)
//   "modal"    : 모달창 트리거 나레이션 (name_box 미노출)
//   "sub_a"    : 맵 힌트 A (name_box 미노출)
//   "sub_b"    : 맵 힌트 B (name_box 미노출)
//   "mom"      : 엄마 대사 (name_box 노출 → "엄마" 표시)
//   "player"   : 플레이어 대사 (name_box 노출 → "나" 표시)
//   "sister_2" : 둘째 언니 대사 (name_box 노출 → "둘째 언니" 표시)
//   "extra"    : 기타 인물 대사 (name_box 노출 → typeName 표시)
//
// typeName: type이 있는 경우 name_box에 표시할 이름
//   → type이 "me" / "item" / "modal" / "sub_a" / "sub_b" 이면 null (name_box 미노출)
//   → 나머지는 아래 typeNameMap 참고

// name_box에 표시할 이름 매핑
export const typeNameMap = {
  narration: "???",
  mom:       "엄마",
  player:    "나",
  sister_2:  "둘째 언니",
  extra:     "", // 씬별로 다름, typeName 필드 직접 참고
};

// name_box를 노출할 type 목록
export const namedTypes = ["narration", "mom", "player", "sister_2", "extra"];

const narrations = {

  // ───────────────────────────────
  // 301호
  // ───────────────────────────────
  "room301_start": [
    { type: "narration", typeName: "???",  text: "당신은 낯선 방에서 눈을 뜹니다." },
    { type: "narration", typeName: "???",  text: "하지만, 무서운 공간은 아닙니다. \n무엇이 있는지 한번 잘 살펴봅시다." },
    { type: "me",        typeName: null,   text: "파스텔 톤의 아늑한 방이 보인다. \n주위를 둘러보니, 고양이가 쓸만한 장난감과 도구들이 어질러져 있다." },
  ],
  "room301_choice": [
    { type: "me", typeName: null, text: "고양이가 쓸만한 장난감과 도구들이 어질러져 있는 파스텔 톤의 방이다." },
  ],
  "room301_door": [
    { type: "me", typeName: null, text: "연한 분홍색 파스텔 톤의 방문이다. \n어쩐지 익숙하고 그리운 느낌이 들지만 이질적일 정도로 사용감이 없어보인다." },
  ],
  "room301_door_knob": [
    { type: "me", typeName: null, text: "문손잡이를 돌려보지만, 열리지 않는다. \n손잡이에는 열쇠 구멍이 있다. 어딘가에 열쇠가 있을까?" },
  ],
  "room301_door_knob_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room301_door_knob_key": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true },
    { type: "me", typeName: null, text: "방을 나갈까?" },
  ],
  "room301_door_rug": [
    { type: "item", typeName: null, text: "커터칼이 있다. 유용해 보인다." },
  ],
  "room301_catTower": [
    { type: "me", typeName: null, text: "캣타워 선반 위에는 고양이 털 한 가닥도 보이지 않는다. \n대신, 캣타워 옆에 고양이의 그릇과 먹을거리들이 놓여 있다." },
  ],
  "room301_catTower_tuna": [
    { type: "item", typeName: null, text: "맛있어 보인다. 먹어보니 평범한 참치 캔이다." },
  ],
  "room301_catTower_catFood": [
    { type: "item", typeName: null, text: "고양이의 사료 대신 초콜릿이 들어있다. 왠지 먹기가 껄끄럽다." },
  ],
  "room301_catTower_bowl": [
    { type: "item", typeName: null, text: "흙먼지로 지저분한 그릇 밑에 쪽지 한 장이 붙어 있다. 알 수 없는 그림이 그려져 있다." },
  ],
  "room301_toy": [
    { type: "me", typeName: null, text: "장난감 통 안에 여러 고양이용 장난감들이 들어있다. 모두 새것으로 보인다." },
  ],
  "room301_toy_deep": [
    { type: "me", typeName: null, text: "평범한 장난감들 사이로 알 수 없는 그림이 그려진 쪽지 한 장이 놓여 있다." },
  ],
  "room301_toy_doll": [
    { type: "me", typeName: null, text: "인형의 배 안에서 이질적으로 딱딱한 무언가가 만져진다. 꺼낼 방법이 있을까?" },
  ],
  "room301_toy_hand": [
    { type: "me", typeName: null, text: "아무리 힘을 써봐도 뜯어지지 않는다." },
  ],
  "room301_toy_doll_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room301_toy_doll_knife": [
    { type: "item", typeName: null, text: "커터칼로 인형의 배를 갈라보니, '2006'이라 새겨져 있는 열쇠가 들어있다." },
  ],

  // ───────────────────────────────
  // B4 복도
  // ───────────────────────────────
  "corridorB4_start": [
    { type: "me",    typeName: null, text: "문을 열고 나오니 기다란 복도가 보인다. 양쪽 끝이 보이지 않을 정도로 방들이 늘어서 있다. \n평범한 아파트 복도처럼 생겼지만, 바깥을 볼 수 있는 창문은 보이지 않는다." },
    { type: "me",    typeName: null, text: "대신 맞은편 벽 위에 거울이 걸려 있다. 겁을 먹은 한 어린 아이가 서있다."},
    { type: "me",    typeName: null, text: "나는 몇 살이지?" },
    { type: "me",    typeName: null, text: "기억이 나지 않는다. 막 탈출한 방을 돌아본다." },
    { type: "sub_a", typeName: null, text: "[ 301호 ]" },
    { type: "me",    typeName: null, text: "3층에 있는 것일까. 하지만, 무언가 이상하다." },
    { type: "sub_a", typeName: null, text: "[ TWO호 ]" },
    { type: "me",    typeName: null, text: "양 옆에 있는 방문에는 숫자 대신 의미를 알 수 없는 문양이 모두 똑같이 그려져 있다. 주변에 있는 대부분의 문이 마찬가지다." },
    { type: "me",    typeName: null, text: "열리지도 않고, 가지고 있는 열쇠와 맞지도 않는다. \n보이지 않는 양쪽 끝을 바라본다. 출구로 향하는 계단이 있을까?" },
  ],
  "corridorB4_choice": [
    { type: "me", typeName: null, text: "[ 301호 ] 앞으로 돌아왔다. 양쪽 끝으로 복도가 길게 나있다." },
  ],
  "corridorB4_after": [
    { type: "me", typeName: null, text: "처음 봤던 복도로 다시 돌아왔다. 거울 속의 모습은 어느새 어른으로 자라있다." },
    { type: "me", typeName: null, text: "하얀 벽 위의 거울을 자세히 보니, 문 손잡이처럼 홈이 패어 있다." },
  ],
  "corridorB4_mirror": [
    { type: "me", typeName: null, text: "손잡이를 잡고 옆으로 밀어보니 거울 뒤에 공간이 나타난다. 그 안엔 곡괭이가 들어 있다." },
    { type: "me", typeName: null, text: "무게가 거의 느껴지지 않는 새하얀 곡괭이를 손에 쥐었다. 이제 나는 어디로 가야 할까?" },
  ],
  "corridorB4_left": [
    { type: "me", typeName: null, text: "왼쪽 끝으로 향하며 문들을 살펴보았지만, 마찬가지로 숫자 대신 기호만 그려져 있다. \n벽만 살피며 걷다가 바닥의 틈에 발이 걸린다. 금이 간 바닥에 붉은 페인트로 무언가 쓰여 있다." },
    { type: "sub_b", typeName: null, text: "[ 512호로 ]" },
    { type: "me", typeName: null, text: "512호에 무엇이 있는 걸까? 왠지 꺼림칙하다." },
    { type: "me", typeName: null, text: "끝에 도달하자 약간 녹슬어 보이는 엘리베이터가 있다." },
  ],
  "corridorB4_elevator": [
    { type: "me", typeName: null, text: "일반적인 엘리베이터처럼 상하 버튼만 존재한다." },
  ],
  "corridorB4_elevator_up": [
    { type: "me", typeName: null, text: "한평 정도 되어보이는 은색의 공간이다." },
  ],
  "corridorB4_arrive": [
    { type: "me", typeName: null, text: "B4층으로 되돌아왔다." },
  ],
  "corridorB4_right": [
    { type: "me", typeName: null, text: "오른쪽 끝으로 향하며 문들을 살펴보았지만, 마찬가지로 숫자 대신 기호만 그려져 있다." },
    { type: "me", typeName: null, text: "잠깐, 기호 대신 숫자가 박힌 문패가 보인다." },
    { type: "sub_a", typeName: null, text: "[ 714호 ]" },
    { type: "me", typeName: null, text: "[ 714호 ] 말고는 살펴볼 수 있는 방은 없는 듯 하다. 오른쪽 복도 끝에 계단이 보인다." },
  ],
  "corridorB4_right_choice": [
    { type: "me", typeName: null, text: "[ 714호 ] 앞이다. 오른쪽으로는 계단이 있으며, 왼쪽으로는 길게 복도가 나있다." },
  ],
  "room714_before": [
    { type: "me", typeName: null, text: "문손잡이를 돌려 보지만, 열리지 않는다. 손잡이에 열쇠 구멍이 있다. 지금 쓸 수 있는 도구가 있을까?" },
  ],
  "room714_before_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room714_before_key": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true },
    { type: "me", typeName: null, text: "방으로 들어갈까?" },
  ],
  "corridorB4_stairs": [
    { type: "me", typeName: null, text: "위층으로 향하는 계단 중간에 철문이 보인다. \n아래층으로 가는 계단은 중간에 끊겨 있어 암흑만이 아래로 뻗어 있다." },
  ],
  "corridorB4_stairs_up": [
    { type: "me", typeName: null, text: "철문은 거대한 자물쇠로 잠겨있다. 지금 쓸 수 있는 도구가 있을까?" },
  ],
  "corridorB4_stairs_up_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "corridorB4_stairs_up_key": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true },
    { type: "me", typeName: null, text: "위층으로 올라갈까?" },
  ],

  // ───────────────────────────────
  // 714호
  // ───────────────────────────────
  "room714_start": [
    { type: "me", typeName: null, text: "방으로 들어가자, 펜션 같은 곳에 있을 법한 작은 수영장이 보인다. \n수영장 주변에는 쉴 수 있는 테이블과 물놀이용 튜브가 있다.", firstVisitOnly: true },
  ],
  "room714_choice": [
    { type: "me", typeName: null, text: "펜션 같은 곳에 있을 법한 작은 수영장이 보인다. \n수영장 주변에는 쉴 수 있는 테이블과 물놀이용 튜브가 있다." },
  ],
  "room714_pool": [
    { type: "me", typeName: null, text: "수영장 바닥에 무언가 가라앉아 있다. 건져내고 싶지만, 물에 들어가기가 머뭇거려진다. \n일렁이는 물을 계속 내려다보고 있으니 속이 울렁거린다." },
  ],
  "room714_pool_after": [
    { type: "me", typeName: null, text: "일렁이는 물을 계속 내려다보고 있으니 속이 울렁거린다." },
  ],
  "room714_pool_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room714_pool_key": [
    { type: "item", typeName: null, text: "축축해진 인형을 건져냈다. 인형의 눈은 각각 스페이드와 다이아몬드 모양의 단추로 장식되어 있다." },
  ],
  "room714_table": [
    { type: "me", typeName: null, text: "수영장에서 흔하게 볼 수 있을 법한 새하얀 비치 테이블이다." },
  ],
  "room714_table_up": [
    { type: "me", typeName: null, text: "테이블 위에 익숙한 표지의 일기장과 펜이 놓여 있다. \n일기장을 펼쳐보고 싶지만, 잠금 장치가 걸려 있어 열 수 없다. '♠♣♥◆' 모양의 버튼이 있다." },
  ],
  "room714_table_circle": [
    { type: "modal", typeName: null, text: "원형다이얼 미니게임 모달창 '♠♣♥◆'" },
  ],
  "room714_table_circle_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room714_table_circle_clear": [
    { type: "me",    typeName: null, text: "잠금 장치가 풀렸다! 일기장을 펼치니 과거의 기억들이 떠오른다." },
    { type: "modal", typeName: null, text: "일기장 a 모달창" },
    { type: "item",  typeName: null, text: "다른 내용이 더 있을까 살펴보니, 뒷장은 모두 백지다. \n대신, 마지막 장에서 그림이 그려진 쪽지 한 장을 찾았다." },
  ],
  "room714_table_down": [
    { type: "me", typeName: null, text: "잠겨 있는 상자가 달려 있다. 윗면에 펜으로 무언가를 작성해야 하는 것 같다." },
  ],
  "room714_table_down_notool": [
    { type: "me", typeName: null, text: "이 도구로는 글씨를 쓸 수 없다." },
  ],
  "room714_table_input": [
    { type: "modal", typeName: null, text: "텍스트 박스 미니게임 모달창" },
  ],
  "room714_table_input_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room714_table_input_clear": [
    { type: "item", typeName: null, text: "열린 상자에서 묵직한 쇠 열쇠가 나왔다." },
  ],
  "room714_tube": [
    { type: "me", typeName: null, text: "빨간색, 파란색, 노란색의 튜브가 각각 2개, 1개, 9개씩 쌓여 있다." },
  ],
  "room714_tube_choice": [
    { type: "me", typeName: null, text: "빨간색, 파란색, 노란색의 튜브가 각각 1개, 1개, 9개씩 쌓여 있다." },
  ],
  "room714_tube_red": [
    { type: "me", typeName: null, text: "밑에 있는 튜브에서 바람 빠지는 소리가 난다. 공기주입구는 잘 막혀 있다. \n하지만, 어딘가 작은 구멍이 있는지 튜브를 누르면 금세 바람이 다 빠진다." },
    { type: "me", typeName: null, text: "흐물흐물해진 튜브 위로 무언가 볼록하게 드러난다. 도움이 될만한 도구가 있을까?" },
  ],
  "room714_tube_red_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room714_tube_red_key": [
    { type: "item", typeName: null, text: "커터칼을 이용해 뜯어보니, 피가 묻은 트로피가 있다. \n첫째 언니가 2016년도에 수상한 것이다." },
  ],
  "room714_tube_blue": [
    { type: "item", typeName: null, text: "튜브 구멍 사이에 쪽지가 놓여 있다." },
  ],
  "room714_tube_yellow": [
    { type: "item", typeName: null, text: "튜브 구멍 사이에 기다란 뜰채가 놓여 있다." },
  ],

  // ───────────────────────────────
  // B3 복도
  // ───────────────────────────────
  "corridorB3_start": [
    { type: "me", typeName: null, text: "위층으로 올라오자, 아래층과 다른 형태의 복도가 보인다. \n아파트라기 보다는 학교에서 볼 수 있는 복도의 모습이다. 문도 미닫이로 되어 있다.", firstVisitOnly: true },
  ],
  "corridorB3_choice": [
    { type: "me", typeName: null, text: "나무마루가 깔려있는 학교 복도 모습의 복도이다. \n양측의 벽에는 미닫이 문과 커튼이 내려져 있는 유리창들이 존재한다." },
  ],
  "corridorB3_hall": [
    { type: "me", typeName: null, text: "복도를 살피니 문이 모두 나무 판자로 막혀 있어 안으로 들어갈 수 없어 보인다. \n대신, 교실 안을 들여다볼 수 있는 유리창이 몇개 보인다." },
  ],
  "corridorB3_hall_left": [
    { type: "me", typeName: null, text: "유리창을 통해 안을 들여다보니 익숙한 교복을 입은 학생들이 자리에 앉아 있다. 그 중에 '나'도 보인다." },
    { type: "me", typeName: null, text: "'나'의 공허한 눈과 마주치자, 애정에 목말랐던 학창 시절의 기억이 떠오른다." },
    { type: "me", typeName: null, text: "재능이 없는 공부에 매달렸던 '나', \n억지로 외향적인 사람을 가장했던 '나', \n선택받지 못하는 기분을 더는 느끼고 싶지 않아 발버둥치는 '나'를 본다." },
  ],
  "corridorB3_hall_right": [
    { type: "me",    typeName: null,     text: "창문 반대편에는 학교에서 쓸 법한 사물함과 도구들이 있다. \n사물함 위에 놓여 있는 칠판지우개를 보는 순간, \n누군가가 일부러 내 앞에서 칠판지우개를 털어 분필가루를 들이마신 기억이 떠오른다." },
    { type: "extra", typeName: "#$&%$#", text: '"%$^%$&%#%"' },
    { type: "me",    typeName: null,     text: "그 말을 듣는 순간, 아이의 머리채를 잡아채는 내 손이 보인다. \n고통으로 일그러지는 아이의 얼굴을 보며 나는 가슴 속에 쌓여 있던 분노가 자유로워지는 것을 느낀다." },
  ],
  "corridorB3_before_elevator": [
    { type: "me", typeName: null, text: "약간 녹슬어 보이는 엘리베이터가 보인다." },
  ],
  "corridorB3_elevator": [
    { type: "me", typeName: null, text: "일반적인 엘리베이터처럼 상하 버튼만 존재한다." },
  ],
  "corridorB3_elevator_up": [
    { type: "me", typeName: null, text: "한평 정도 되어보이는 은색의 공간이다." },
  ],
  "corridorB3_arrive": [
    { type: "me", typeName: null, text: "B3층으로 되돌아왔다." },
  ],
  "corridorB3_stairs": [
    { type: "me", typeName: null, text: "위층으로 향하는 계단 중간에 철문이 보인다. \n아래층으로 가는 계단은 아까 올라온 길이다." },
  ],
  "corridorB3_stairs_up": [
    { type: "me", typeName: null, text: "철문에 퍼즐로 보이는 패드가 붙어있다." },
  ],
  "corridorB3_stairs_switch": [
    { type: "modal", typeName: null, text: "스위치 퍼즐 미니게임 모달창" },
  ],
  "corridorB3_stairs_switch_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "corridorB3_stairs_switch_clear": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true },
    { type: "me", typeName: null, text: "위층으로 올라갈까?" },
  ],

  // ───────────────────────────────
  // B2 복도
  // ───────────────────────────────
  "corridorB2_start": [
    { type: "me", typeName: null, text: "위층으로 올라오자, 성당처럼 천장이 아치형인 복도가 보인다. \n하지만, 신성한 분위기도, 마음이 편안해지는 분위기도 아니다. \n습한 공기에 곰팡이 냄새가 난다. 이따금씩 물방울 떨어지는 소리가 들려온다.", firstVisitOnly: true },
  ],
  "corridorB2_choice": [
    { type: "me", typeName: null, text: "성당처럼 천장이 아치형인 복도가 보인다. \n습한 공기에 곰팡이 냄새가 난다. 이따금씩 물방울 떨어지는 소리가 들려온다." },
  ],
  "corridorB2_hall": [
    { type: "me", typeName: null, text: "역시나 대부분의 문이 잠겨 있고, 그 위에는 알 수 없는 문양이 그려져 있다. \n문이 있어야 할 자리에 금이 간 벽이 보인다. \n벽에 걸린 액자에 알 수 없는 말이 적혀 있다." },
  ],
  "corridorB2_hall_frame": [
    { type: "sub_b", typeName: null, text: "[ 피를 나눈 자만이 진실한 사랑을 얻을 수 있나니, 사랑받기 원하는 자는 피를 바치라. ]" },
    { type: "me",    typeName: null, text: "어쩐지 낯설지 않은 문구이다." },
  ],
  "room402_before": [
    { type: "me", typeName: null, text: "고급스러운 문양이 그려진 문에 어울리지 않는 현대식 다이얼이 걸려 있다." },
  ],
  "room402_before_dials": [
    { type: "modal", typeName: null, text: "숫자 상하 다이얼 미니게임 모달창" },
  ],
  "room402_before_dials_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room402_before_dials_clear": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true },
    { type: "me", typeName: null, text: "방으로 들어갈까?" },
  ],
  "corridorB2_before_elevator": [
    { type: "me", typeName: null, text: "약간 녹슬어 보이는 엘리베이터가 보인다." },
  ],
  "corridorB2_elevator": [
    { type: "me", typeName: null, text: "일반적인 엘리베이터처럼 상하 버튼만 존재한다." },
  ],
  "corridorB2_elevator_up": [
    { type: "me", typeName: null, text: "한평 정도 되어보이는 은색의 공간이다." },
  ],
  "corridorB2_arrive": [
    { type: "me", typeName: null, text: "B2층으로 되돌아왔다." },
  ],  
  "corridorB2_stairs": [
    { type: "me", typeName: null, text: "위층으로 향하는 계단 중간에 철문이 보인다. \n아래층으로 가는 계단은 아까 올라온 길이다." },
  ],
  "corridorB2_stairs_up": [
    { type: "me", typeName: null, text: "철문이 거대한 자물쇠로 잠겨있다. 지금 쓸 수 있는 도구가 있을까?" },
  ],
  "corridorB2_stairs_up_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "corridorB2_stairs_up_key": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true  },
    { type: "me", typeName: null, text: "위층으로 올라갈까?" },
  ],

  // ───────────────────────────────
  // 402호
  // ───────────────────────────────
  "room402_start": [
    { type: "me", typeName: null, text: "문을 열고 들어가자, 익숙한 원룸이 보인다. \n기억을 더듬어보니 첫째 언니의 자취방이라는 것이 떠오른다. \n첫째 언니는 어디 있는 걸까?" },
  ],
  "room402_choice": [
    { type: "me", typeName: null, text: "첫째언니의 아담한 원룸 자취방이다." },
  ],
  "room402_bed": [
    { type: "me", typeName: null, text: "이불을 들추니 핏물이 배어 있는 베개가 보인다. \n손에 들린 트로피를 내려다본다. \n첫째 언니의 피일까?" },
  ],
  "room402_bed_pillow": [
    { type: "me", typeName: null, text: "붉은 피로 T – (W+O) 라고 적혀 있다." },
  ],
  "room402_bed_down": [
    { type: "me",    typeName: null, text: "침대 밑에 무언가 있어 꺼내 보니, 첫째 언니의 일기장이다. \n책갈피가 꽂힌 장을 먼저 펼쳐본다. \n예전에도 이런 일이 있었던 것만 같은 기시감이 든다." },
    { type: "modal", typeName: null, text: "첫째 언니의 일기장 모달창" },
    { type: "item",  typeName: null, text: "대충 휘갈겨진 마지막 일기와는 달리 먼저 쓴 일기들은 모두 글자가 또박또박 쓰여 있다. \n마지막 일기를 쓸 때는 감정이 북받쳤던 걸까? 그렇다기엔 글씨체가 많이 다른 것도 같다." },
  ],
  "room402_bookcase": [
    { type: "me", typeName: null, text: "책장 선반에는 책과 트로피가 놓여 있고, 하단에는 수납장이 있다. \n선반에 놓여 있는 많은 트로피들을 보자, 사람들의 사랑을 쉽게 얻을 수 있었던 첫째 언니의 재능을 질투했던 기억이 난다. \n가지런히 정렬된 트로피들 사이에 빈 공간이 보인다." },
  ],
  "room402_bookcase_choice": [
    { type: "me", typeName: null, text: "책장 선반에는 책과 트로피가 놓여 있고, 하단에는 수납장이 있다. \n선반에 놓여 있는 많은 트로피들을 보자, 사람들의 사랑을 쉽게 얻을 수 있었던 첫째 언니의 재능을 질투했던 기억이 난다." },
  ],
  "room402_bookcase_drawer": [
    { type: "me", typeName: null, text: "열리지 않는다. 잠금 장치도 따로 없는 것 같다." },
  ],
  "room402_bookcase_gap": [
    { type: "me", typeName: null, text: "이 공간에 놓을만한 도구를 가지고 있을까?" },
  ],
  "room402_bookcase_gap_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room402_bookcase_gap_key": [
    { type: "me", typeName: null, text: "트로피를 올려놓자, 수납장 쪽에서 덜커덩 소리가 난다. \n수납장을 열어보니 액자가 들어 있다.", firstVisitOnly: true  },
    { type: "me", typeName: null, text: "수납장 속 액자를 살펴볼까?" },
  ],
  "room402_bookcase_frame": [
    { type: "modal", typeName: null, text: "슬라이드 퍼즐 미니게임 모달창" },
  ],
  "room402_bookcase_frame_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room402_bookcase_frame_clear": [
    { type: "item", typeName: null, text: "끼워 맞춘 가족사진과 열쇠를 얻었다." },
    { type: "me",   typeName: null, text: "그림 일기 속 내용과는 다르게 모두가 웃고 있는 모습이다. \n엄마와 아빠, 첫째 언니, 막내… 잠시만, 둘째 언니와 내 얼굴이 까만 사인펜으로 지워져 있다. \n한 사람은 막내가 죽었을 때 가지고 있던 인형을 들고 있다." },
  ],
  "room402_bookcase_book": [
    { type: "me", typeName: null, text: "'LIMAFY'라고 적혀 있는 책이 눈에 띄어 살펴보니, 진녹색의 겉 표지 위에 익숙한 문양이 그려져 있다. \n쪽지를 합쳤을 때 나타났던 문양이다. 책에 잠금 장치가 걸려 있다." },
  ],
  "room402_bookcase_book_sym": [
    { type: "modal", typeName: null, text: "심볼버튼 미니게임 모달창 (에너그램) LIMAFY 버튼" },
  ],
  "room402_bookcase_book_sym_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room402_bookcase_book_sym_clear": [
    { type: "me", typeName: null, text: "책을 펼치자, 목차에 종교에서 쓸법한 교리들이 나열되어 있다. \n내용을 더 살펴보면, 이해할 수 없는 구절들이 가득하다." },
    { type: "sub_b", typeName: null, text: "[ 피를 나눈 자만이 진실한 사랑을 얻을 수 있나니, 사랑받기 원하는 자는 피를 바치라. ]" },
    { type: "me", typeName: null, text: "복도에서 보았던 구절이 형광펜으로 밑줄 쳐져 있다." },
  ],
  "room402_wardrobe": [
    { type: "me", typeName: null, text: "장롱 문을 여니 첫째 언니의 옷들이 보인다. \n어렸을 때 언니의 옷을 종종 빼앗아 입던 기억이 난다." },
  ],
  "room402_wardrobe_pants": [
    { type: "me", typeName: null, text: "아무것도 없다." },
  ],
  "room402_wardrobe_coat": [
    { type: "item", typeName: null, text: "피가 굳어 있는 손목시계를 찾았다. 알바를 해서 모았던 돈으로 아빠에게 선물해줬던 것이 기억난다. \n시침과 분침은 각각 11과 9를 가리키고 있다." },
  ],

  // ───────────────────────────────
  // B1 복도
  // ───────────────────────────────
  "corridorB1_start": [
    { type: "me",    typeName: null, text: "위층으로 올라오자, 더 이상 올라갈 계단이 보이지 않는다. \n좁은 복도에 문패가 없는 문 한 개와 엘리베이터가 보인다. 바닥에 무언가 밟혀 보니 문패가 떨어져 있다." },
    { type: "sub_a", typeName: null, text: "[ 511호 ]" },
    { type: "me",    typeName: null, text: "[ 511호 ] 라고 적혀 있다." },
  ],
  "corridorB1_choice": [
    { type: "me", typeName: null, text: "좁은 복도에 문패가 없는 문 한 개와 엘리베이터가 보인다. \n바닥에는 여전히 511호 문패가 떨어져있다." },
  ],
  "room511_before": [
    { type: "me", typeName: null, text: "문에는 도어락이 걸려 있다." },
  ],
  "room511_before_sym": [
    { type: "modal", typeName: null, text: "숫자 패드 미니게임 모달창" },
  ],
  "room511_before_sym_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room511_before_sym_clear": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true  },
    { type: "me", typeName: null, text: "방으로 들어갈까?" },
  ],
  "corridorB1_before_elevator": [
    { type: "me", typeName: null, text: "약간 녹슬어 보이는 엘리베이터가 보인다." },
  ],
  "corridorB1_elevator": [
    { type: "me", typeName: null, text: "일반적인 엘리베이터처럼 상하 버튼만 존재한다." },
  ],
  "corridorB1_elevator_up": [
    { type: "me", typeName: null, text: "한평 정도 되어보이는 은색의 공간이다." },
  ],
  "corridorB1_arrive": [
    { type: "me", typeName: null, text: "B1층으로 되돌아왔다." },
  ],
  "corridorB1_stairs": [
    { type: "me", typeName: null, text: "위층으로 향하는 계단이 있어야 할 자리는 벽으로 막혀있다. \n아래층으로 가는 계단은 아까 올라온 길이다." },
  ],

  // ───────────────────────────────
  // 511호
  // ───────────────────────────────
  "room511_start": [
    { type: "me", typeName: null, text: "문을 열고 들어가니, 물 끓는 소리가 들린다. \n방에는 식탁과 싱크대, 냉장고가 놓여 있다." },
  ],
  "room511_choice": [
    { type: "me", typeName: null, text: "일반적으로 부엌이라고 부를 수 있을 것만 같은 풍경의 방이다. \n식탁과 싱크대, 냉장고가 놓여 있다." },
  ],
  "room511_after": [
    { type: "narration", typeName: "???", text: "좋습니다. 조금 더 단서를 찾아봅니다." },
    { type: "me",        typeName: null,  text: "방에는 식탁과 싱크대, 냉장고가 놓여 있다." },
  ],
  "room511_table": [
    { type: "me",  typeName: null,  text: "먹다 남은 음식들이 담긴 그릇들이 놓여 있고, 그 위로 붉은 점들이 흩뿌려져 있다. \n컵은 쓰러져 알코올 냄새가 나는 하얀 액체가 바닥까지 흘러내린다." },
    { type: "me",  typeName: null,  text: "식탁 위에 쓰러져 있던 아빠의 모습이 떠오른다. 피를 토한 흔적이 있다." },
    { type: "me",  typeName: null,  text: "엄마가 충혈된 눈으로 날 노려본다. 엄마가 울부짖는다." },
    { type: "mom", typeName: "엄마", text: '"역시 널 입양하는 게 아니었어!"' },
    { type: "me",  typeName: null,  text: "엄마도 곧 호흡 곤란을 일으키며 쓰러진다." },
    { type: "narration",  typeName: null,  text: "이 모든 일이 정말 당신이 벌인 짓일까요?" },
  ],
  "room511_fridge": [
    { type: "me", typeName: null, text: "냉장고를 열어보면, 딱히 별다른 것이 없어 보인다." },
  ],
  "room511_fridge_dish": [
    { type: "me", typeName: null, text: "내가 좋아하는 진미채무침이다. 별다른 이상은 없어 보인다." },
  ],
  "room511_fridge_dish_eat": [
    { type: "me", typeName: null, text: "엄마가 늘 해주던 달달한 진미채다." },
  ],
  "room511_fridge_makgeolli": [
    { type: "me", typeName: null, text: "막걸리 대신 무색 무취의 액체가 담겨 있다. 왠지 먹으면 안 될 것 같다." },
  ],
  "room511_fridge_freezing": [
    { type: "me",    typeName: null, text: "첫째 언니의 일기장에서 찢긴 종이를 찾았다." },
    { type: "modal", typeName: null, text: "첫째 언니의 일기장에서 찢긴 종이 모달창 a" },
    { type: "me",    typeName: null, text: "일기장에서 찢어진 부분으로 보인다." },
  ],
  "room512_before": [
    { type: "me", typeName: null, text: "수도꼭지를 잠그자, 냉장고 쪽에서 덜커덩 소리가 난다.", firstVisitOnly: true },
    { type: "me", typeName: null, text: "냉장고를 다시 열어보니 문이 보인다." },
    { type: "me", typeName: null, text: "드디어 '512호'를 찾았다! 하지만, 문은 잠겨 있다. \n카드키가 필요해 보인다." },
  ],
  "room512_before_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room512_before_key": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true  },
    { type: "me", typeName: null, text: "위층으로 올라가는 계단이 보인다. 올라가볼까?" },
  ],
  "room511_sink": [
    { type: "me", typeName: null, text: "수도꼭지가 틀어져 있어 싱크대에 물이 가득하다. 가스레인지 위 주전자에서는 물이 끓고 있다." },
  ],
  "room511_sink_choice": [
    { type: "me", typeName: null, text: "싱크대에 물이 가득하다. 가스레인지 위에는 주전자가 있다." },
  ],
  "room511_sink_kettle": [
    { type: "me", typeName: null, text: "무언가 넣어볼까?" },
  ],
  "room511_sink_kettle_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room511_sink_kettle_key": [
    { type: "me", typeName: null, text: "끓는 물에 초콜릿을 넣으니 초콜릿이 녹으면서 무언가 떠오른다. 검은색의 카드다." },
  ],
  "room511_sink_fire": [
    { type: "me", typeName: null, text: "아무 일도 일어나지 않는다." },
  ],

  // ───────────────────────────────
  // 512호
  // ───────────────────────────────
  "room512_start": [
    { type: "me",        typeName: null,  text: "계단을 올라 512호에 들어서니 아무것도 보이지 않는다." },
    { type: "me",        typeName: null,  text: "그저 검은, 빈 방이다." },
    { type: "narration", typeName: "???", text: "무엇이 보이나요?" },
    { type: "me",        typeName: null,  text: "아무것도 안 보여요." },
    { type: "narration", typeName: "???", text: "자, 다시 한 번 천천히 둘러봅시다." },
  ],
  "room512_right": [
    { type: "me", typeName: null, text: "아무것도 만져지지 않는다." },
  ],
  "room512_left": [
    { type: "me", typeName: null, text: "손잡이 같은 것이 만져진다." },
  ],
  "room512_wire_before": [
    { type: "me",    typeName: null, text: "그것을 당겨보니, 작은 조명이 달린 공간에 연결되지 않은 전선들이 보인다." },
  ],
  "room512_wire": [
    { type: "modal", typeName: null, text: "전선 미니게임 모달창 LIVE = EVIL" },
  ],
  "room512_wire_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room512_wire_clear": [
    { type: "me", typeName: null, text: "전선을 연결하자 방이 환해진다." },
  ],
  "room512_open": [
    { type: "me", typeName: null, text: "평범한 거실이 눈앞에 나타났다. 여러 가구들이 눈에 들어온다. \n내가 올라왔을 계단은 보이지 않고 낯선 문이 있다.", firstVisitOnly: true  },
  ],
  "room512_choice": [
    { type: "me", typeName: null, text: "평범한 거실의 모습이다. 여러 가구들이 눈에 들어온다." },
  ],
  "room512_tv": [
    { type: "me",       typeName: null,       text: "TV화면에 둘째 언니와 내가 몸싸움을 하고 있는 영상이 재생되고 있다.", firstVisitOnly: true },
    { type: "me",       typeName: null,       text: "나보다 조금 더 체격이 큰 둘째 언니가 내 위에 올라탄다.", firstVisitOnly: true },
    { type: "sister_2", typeName: "둘째 언니", text: '"엄마 딸은 나만 할 수 있어!"', firstVisitOnly: true },
    { type: "me",       typeName: null,       text: "언니가 주변에 있던 유리병을 집어 든다. \n나는 겁에 질려 보고만 있다.", firstVisitOnly: true },
    { type: "me",       typeName: null,       text: "TV 화면이 꺼진다.", firstVisitOnly: true },
    { type: "me",       typeName: null,       text: "화면에 빨강, 파랑, 노랑색의 세 개의 점이 뜬다. 리모컨이 선반에 놓여 있다." },
  ],
  "room512_tv_sym": [
    { type: "modal", typeName: null, text: "숫자 패널 미니게임 모달창" },
  ],
  "room512_tv_sym_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room512_tv_sym_clear": [
    { type: "me", typeName: null, text: "번호를 누르자, 병동 침대에 누워 있는 엄마의 모습이 보인다." },
    { type: "me", typeName: null, text: "다행히 엄마는 아직 살아있는 것 같다! \n엄마는 어디에 있는 걸까?" },
  ],
  "room512_cupboard": [
    { type: "me", typeName: null, text: "벽장에 잠금 장치가 걸려 있다. 물음표 자리에 숫자를 입력해야 하는 것 같다." },
  ],
  "room512_cupboard_dials": [
    { type: "modal", typeName: null, text: "숫자 상하 다이얼 미니게임 모달창" },
  ],
  "room512_cupboard_dials_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room512_cupboard_dials_clear": [
    { type: "me",    typeName: null, text: "잠금 장치가 풀렸다. 벽장 안에 화려한 금색 열쇠가 놓여있다. \n벽면에는 메시지가 적혀 있다.", firstVisitOnly: true },
    { type: "sub_b", typeName: null, text: "'가장 낮은 곳에 존재하는 거울로'" },
    { type: "narration",    typeName: null, text: "당신은 거울을 분명 본 적이 있습니다. \n그곳이 어디었는지 기억하시나요?", firstVisitOnly: true },
    { type: "me", typeName: null, text: "거울을 찾아가봐야 할 듯하다." },
  ],
  "room512_drawer": [
    { type: "me", typeName: null, text: "잠금 장치가 걸려 있어 열 수가 없다." },
  ],
  "room512_drawer_sym": [
    { type: "modal", typeName: null, text: "심볼 버튼 미니게임 모달창 MERCI = CRIME 버튼 퍼즐" },
  ],
  "room512_drawer_sym_fail": [
    { type: "me", typeName: null, text: "답이 아닌듯 하다." },
  ],
  "room512_drawer_sym_clear": [
    { type: "me", typeName: null, text: "서랍을 열어보니 상비약과 밴드, 알코올솜이 들어 있다." },
  ],
  "room512_drawer_pill": [
    { type: "me",    typeName: null, text: "상자를 열어보니 약 대신 종이 조각이 들어 있다. \n종이를 펼치자 첫째 언니의 일기가 적혀 있다." },
    { type: "modal", typeName: null, text: "첫째 언니의 일기장에서 찢긴 종이 모달창 b" },
    { type: "me",    typeName: null, text: "일기장에서 찢어진 부분으로 보인다." },
  ],
  "room512_drawer_bandaid": [
    { type: "me", typeName: null, text: "지금은 필요하지 않을 것 같다." },
  ],
  "room512_drawer_alcohol": [
    { type: "me", typeName: null, text: "알코올 솜을 사용할 만한 물건을 가지고 있었나?" },
  ],
  "room512_drawer_alcohol_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room512_drawer_alcohol_key": [
    { type: "me", typeName: null, text: "알코올 솜으로 가지고 있던 액자의 얼룩을 지우니 둘째 언니와 나의 얼굴이 드러난다. \n가족사진 속 모두의 얼굴을 보고 있으니 기억이 난다." },
    { type: "me", typeName: null, text: "우리는 크리스마스에 모두 각자 인형을 하나씩 선물 받았었다. \n그 중 동생이 죽을때 함께 있던 곰돌이 인형의 원래 주인은 둘째 언니였다." },
    { type: "me", typeName: null, text: "2006년 7월 14일, \n둘째 언니가 자신의 인형을 갖고 놀고 있는 막내를 찌푸린 얼굴로 바라보고 있는 장면이 떠오른다." },
    { type: "me", typeName: null, text: "아빠가 가까이 다가오자 둘째 언니의 표정이 환하게 바뀐다. \n하지만, 아빠의 손길이 막내에게 닿자, 둘째 언니의 입꼬리가 내려간다. 막내를 보는 눈빛이 서늘해진다." },
  ],
  "room512_door": [
    { type: "me", typeName: null, text: "어느 집에서나 볼 수 있는 평범한 현관문이다. \n문손잡이를 돌려보지만, 역시나 열리지 않는다." },
  ],
  "room512_door_knob": [
    { type: "me", typeName: null, text: "맞는 열쇠가 나에게 있을까?" },
  ],
  "room512_door_knob_notool": [
    { type: "me", typeName: null, text: "이 도구가 아닌 듯 하다." },
  ],
  "room512_door_knob_key": [
    { type: "me", typeName: null, text: "잠김이 풀리는 소리가 난다. 문이 열렸다.", firstVisitOnly: true  },
    { type: "me", typeName: null, text: "방을 나갈까?" },
  ],

  // ───────────────────────────────
  // 1층 복도
  // ───────────────────────────────
  "corridorF1_start": [
    { type: "me", typeName: null, text: "가장 낮은 곳에 있는 거울을 찾아야 한다." },
    { type: "me", typeName: null, text: "복도로 나오니 밝은 공간에 의자가 늘어서 있다. \n계단은 보이지 않고, 왼쪽 끝으로 엘리베이터가 보인다." },
  ],
  "corridorF1_choice": [
    { type: "me", typeName: null, text: "밝은 공간에 의자가 늘어서 있다. \n계단은 보이지 않고, 왼쪽 끝으로 엘리베이터가 있다." },
  ],
  "corridorF1_wall": [
    { type: "me", typeName: null, text: "오른쪽 끝에 있는 벽을 자세히 살펴보니 미세하게 갈라진 틈이 보인다. \n벽에 귀를 대자, 희미하게 경고음 소리 같은 것이 들려온다." },
  ],
  "corridorF1_before_elevator": [
    { type: "me", typeName: null, text: "약간 녹슬어 보이는 엘리베이터가 보인다." },
  ],
  "corridorF1_elevator": [
    { type: "me", typeName: null, text: "일반적인 엘리베이터처럼 상하 버튼만 존재한다." },
  ],
  "corridorF1_elevator_up": [
    { type: "me", typeName: null, text: "한평 정도 되어보이는 은색의 공간이다." },
  ],
  "corridorF1_arrive": [
    { type: "me", typeName: null, text: "지상 1층으로 되돌아왔다." },
  ],

  // ───────────────────────────────
  // 엔딩
  // ───────────────────────────────
  "ending_happy": [
    { type: "me",       typeName: null,  text: "1층으로 올라가 왼쪽 벽을 곡괭이로 내리치자, 침상에 누워 있는 엄마가 보인다." },
    { type: "me",       typeName: null,  text: "가까이 다가가 엄마의 손을 잡자 엄마가 눈을 뜬다." },
    { type: "mom",      typeName: "엄마", text: '"미안해, 우리 딸."' },
    { type: "me",       typeName: null,  text: "주변을 둘러보니 활짝 열려 있는 문이 보인다." },
    { type: "me",       typeName: null,  text: "엄마의 침상을 밀어 함께 건물을 탈출한다." },
    { type: "me",       typeName: null,  text: "" },
    { type: "me",       typeName: null,  text: "깨달음을 얻고 눈을 뜬다." },
    { type: "me",       typeName: null,  text: "최면수사관이 의미심장한 표정으로 나를 내려다보고 있다." },
    { type: "player",   typeName: "나",  text: '"다 기억났어요."' },
    { type: "me",       typeName: null,  text: "모든 기억이 돌아왔다." },
    { type: "me",       typeName: null,  text: "죽은 아버지, 충격으로 쓰러진 엄마, 그리고 나를 혐오의 눈으로 쳐다보던 둘째 언니까지. \n이 모든 광경을 본 둘째 언니와 싸우다가 정신을 잃은 것도 기억이 난다." },
    { type: "me",       typeName: null,  text: "둘째 언니는 내가 아버지를 죽이고, 자기까지 죽이려 했다고 주장하고 있다." },
    { type: "me",       typeName: null,  text: "내가 다 바로잡아야 한다." },
    { type: "player",   typeName: "나",  text: '"둘째 언니가 한 짓이에요. 둘째 언니가 숨긴 첫째 언니의 일기장이 있어요. \n어쩌면, 첫째 언니의 죽음도… 자살이 아닐지도 몰라요."' },
    { type: "me",       typeName: null,  text: "……." },
    { type: "me",       typeName: null,  text: "며칠 후, 둘째 언니의 손에 수갑이 채워진다." },
    { type: "me",       typeName: null,  text: "언니의 살인은 절대로 이해할 수 없지만, 애정을 갈구했던 마음만큼은 이해할 수 있다. \n그런데 아빠는 왜 죽인 걸까? \n나는 진실을 알고 싶어 언니를 찾아간다." },
    { type: "sister_2", typeName: "둘째 언니", text: '"항상 거슬렸거든. 첫째 언니, 나, 너. \n모두 똑같이 대하려고 애쓰는 게. \n마침, 피가 더 필요하다는 계시를 받기도 했고."' },
    { type: "me",       typeName: null,  text: "더 이상 대화하고 싶은 마음이 사라진다. \n앞으로 언니를 찾아올 일은 없을 것 같다." },
    { type: "me",       typeName: null,  text: "둘째 언니가 정당한 처벌을 받게 된 후, 얼마 안 있어 병원에서 소식이 들려온다." },
    { type: "me",       typeName: null,  text: "다행히도 엄마가 깨어났다." },
    { type: "me",       typeName: null,  text: "많은 가족들을 잃었지만, 그래도 내 곁엔 엄마가 남아 있다." },
    { type: "me",       typeName: null,  text: "씻을 수 없는 상처가 남았음에도 우리는 함께 살아나갈 것이다." },
    { type: "me",       typeName: null,  text: "[HAPPY ENDING]", isEndingTitle: true },
  ],
  "ending_merry_bad": [
    { type: "me",       typeName: null,  text: "벽을 곡괭이로 내리치자, 어두운 터널이 드러난다. \n저 멀리 빛이 보이는 것도 같다." },
    { type: "me",       typeName: null,  text: "밖으로 나가는 출구일까? \n곡괭이는 부러져 더 이상 쓸 수 없다. 빛을 향해 나아갈 수밖에 없을 것 같다." },
    { type: "me",       typeName: null,  text: "" },
    { type: "me",       typeName: null,  text: "깨달음을 얻고 눈을 뜬다." },
    { type: "me",       typeName: null,  text: "최면수사관이 의미심장한 표정으로 나를 내려다보고 있다." },
    { type: "player",   typeName: "나",  text: '"다 기억났어요."' },
    { type: "me",       typeName: null,  text: "모든 기억이 돌아왔다." },
    { type: "me",       typeName: null,  text: "죽은 아버지, 충격으로 쓰러진 엄마, 그리고 나를 혐오의 눈으로 쳐다보던 둘째 언니까지. \n이 모든 광경을 본 둘째 언니와 싸우다가 정신을 잃은 것도 기억이 난다." },
    { type: "me",       typeName: null,  text: "둘째 언니는 내가 아버지를 죽이고, 자기까지 죽이려 했다고 주장하고 있다." },
    { type: "me",       typeName: null,  text: "내가 다 바로잡아야 한다." },
    { type: "player",   typeName: "나",  text: '"둘째 언니가 한 짓이에요. 둘째 언니가 숨긴 첫째 언니의 일기장이 있어요. \n어쩌면, 첫째 언니의 죽음도… 자살이 아닐지도 몰라요."' },
    { type: "me",       typeName: null,  text: "……." },
    { type: "me",       typeName: null,  text: "며칠 후, 둘째 언니의 손에 수갑이 채워진다." },
    { type: "me",       typeName: null,  text: "언니의 살인은 절대로 이해할 수 없지만, 애정을 갈구했던 마음만큼은 이해할 수 있다. \n그런데 아빠는 왜 죽인 걸까? \n나는 진실을 알고 싶어 언니를 찾아간다." },
    { type: "sister_2", typeName: "둘째 언니", text: '"항상 거슬렸거든. 첫째 언니, 나, 너. \n모두 똑같이 대하려고 애쓰는 게. \n마침, 피가 더 필요하다는 계시를 받기도 했고."' },
    { type: "me",       typeName: null,  text: "더 이상 대화하고 싶은 마음이 사라진다. \n앞으로 언니를 찾아올 일은 없을 것 같다." },
    { type: "sister_2", typeName: "둘째 언니", text: '"엄마의 사랑은 나만 가질 수 있어. 내가 못 가지면 너도 못 가져."' },
    { type: "me",       typeName: null,  text: "자리를 뜨기 전, 언니가 마지막으로 남긴 말이 귓가에 맴돈다." },
    { type: "me",       typeName: null,  text: "그리고 얼마 안 있어 병원에서 비보가 들려온다." },
    { type: "me",       typeName: null,  text: "둘째 언니는 정당한 처벌을 받았지만, 엄마는 세상을 떠났다." },
    { type: "me",       typeName: null,  text: "나는 다시 혼자가 되었다." },
    { type: "me",       typeName: null,  text: "[MERRY BAD ENDING]", isEndingTitle: true },
  ],
  "ending_bad": [
    { type: "me",       typeName: null,  text: "" },
    { type: "me",       typeName: null,  text: "깨달음을 얻고 눈을 뜬다." },
    { type: "me",       typeName: null,  text: "최면수사관이 의미심장한 표정으로 나를 내려다보고 있다." },
    { type: "player",   typeName: "나",  text: '"다 기억났어요."' },
    { type: "me",       typeName: null,  text: "모든 기억이 돌아왔다." },
    { type: "me",       typeName: null,  text: "죽은 아버지, 충격으로 쓰러진 엄마, 그리고 나를 혐오의 눈으로 쳐다보던 둘째 언니까지. \n이 모든 광경을 본 둘째 언니와 싸우다가 정신을 잃은 것도 기억이 난다." },
    { type: "me",       typeName: null,  text: "병원에서 잠든 동안, 둘째 언니가 유력한 용의자가 되어 있었다." },
    { type: "me",       typeName: null,  text: "내가 다 바로잡아야 한다." },
    { type: "player",   typeName: "나",  text: '"둘째 언니는 아무런 잘못 없어요. 다 내가 한 짓이에요."' },
    { type: "me",       typeName: null,  text: "나는 자수를 했다." },
    { type: "me",       typeName: null,  text: "……." },
    { type: "me",       typeName: null,  text: "며칠 후, 내 손에 수갑이 채워진다. \n구치소로 둘째 언니가 찾아온다." },
    { type: "sister_2", typeName: "둘째 언니", text: '"너 때문에 아빠도 죽고 엄마도 쓰러졌어. 다 너 때문이야."' },
    { type: "me",       typeName: null,  text: "죄책감에 둘째 언니의 얼굴을 볼 수가 없다." },
    { type: "sister_2", typeName: "둘째 언니", text: '"앞으로 다시는 보지 말자."' },
    { type: "me",       typeName: null,  text: "겨우 올려다본 언니의 얼굴은 웃는 건지, 우는 건지 알 수 없다." },
    { type: "me",       typeName: null,  text: "이제 나는 가족을 모두 잃었다." },
    { type: "me",       typeName: null,  text: "나는 사랑하는 가족을 죽인 살인범이다." },
    { type: "me",       typeName: null,  text: "[BAD ENDING]", isEndingTitle: true },
  ],
  "ending_bad_a": [
    { type: "me", typeName: null, text: "물에 몸을 담그는 순간, \n누군가가 발목을 쥐고 끌어당기는 듯 물속으로 빨려 들어간다." },
    { type: "me", typeName: null, text: "얼어붙은 겨울 공기처럼 차가운 물이 온몸을 휘어 감는다." },
    { type: "me", typeName: null, text: "숨통이 조여온다. \n의식이 흐려진다." },
    { type: "me", typeName: null, text: "멀리서 누군가의 목소리가 들린 것만 같다…." },
    { type: "me", typeName: null, text: "[BAD ENDING - A]", isEndingTitle: true },
  ],
  "ending_bad_b": [
    { type: "me", typeName: null, text: "액체가 식도를 따라 내려가며 액체가 닿는 모든 부위가 불에 타듯이 뜨겁다. " },
    { type: "me", typeName: null, text: "모든 내장이 타들어가는 것만 같다. 비리고 뜨거운 액체가 역류한다." },
    { type: "me", typeName: null, text: "숨을 쉴 수 없다. \n의식이 흐려진다." },
    { type: "me", typeName: null, text: "멀리서 누군가의 목소리가 들린 것만 같다…." },
    { type: "me", typeName: null, text: "[BAD ENDING - B]", isEndingTitle: true },
  ],
  "ending_bad_c": [
    { type: "me", typeName: null, text: "바닥을 곡괭이로 내리치자, 바닥의 금이 내가 서있는 자리까지 퍼져온다." },
    { type: "me", typeName: null, text: "바닥이 무너져 내리고, 나는 어둠 속으로 빨려 들어간다." },
    { type: "me", typeName: null, text: "끝없이 떨어져 내리다 푹신한 바닥에 몸을 부딪힌다. 아프지 않다." },
    { type: "me", typeName: null, text: "하지만, 마침내 도달한 이곳은 몇 층인지조차 알 수가 없다. \n계단은 얼기설기 얽혀 있고, 엘리베이터는 보이지 않는다." },
    { type: "me", typeName: null, text: "나는 어떤 해답도 얻지 못한 채, 어두운 기억 속을 헤매고 있다." },
    { type: "me", typeName: null, text: "멀리서 누군가의 목소리가 들린 것만 같다…." },
    { type: "me", typeName: null, text: "[BAD ENDING - C]", isEndingTitle: true },
  ],
};

export default narrations;