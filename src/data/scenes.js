// src/data/scenes.js
// 엑셀 시트0 (씬 목록) 변환
// choices 구조:
//   label        : 버튼에 표시되는 텍스트
//   nextScene    : 아이템 없을 때 이동할 씬 ID
//   nextSceneWithItem : 아이템 있을 때 이동할 씬 ID (null이면 아이템 체크 안 함)
//   requiredItem : 체크할 아이템 ID (null이면 체크 안 함)
// gainItem  : 이 씬에서 획득하는 아이템 ID (없으면 null)
// type      : "normal" | "minigame" | "ending"

const scenes = {

  // ───────────────────────────────
  // 301호
  // ───────────────────────────────
  "room301_start": {
    name: "301호", roomId: "301", location: "301호 중앙",
    bgm: "E0105_Love_In_the_flower_garden_Harp_Piano_T80",
    choices: [
      { label: "문을 살펴본다.",       nextScene: "room301_door",     nextSceneWithItem: null, requiredItem: null },
      { label: "캣타워를 살펴본다.",   nextScene: "room301_catTower", nextSceneWithItem: null, requiredItem: null },
      { label: "장난감 통을 살펴본다.", nextScene: "room301_toy",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_choice": {
    name: "301호", roomId: "301", location: "301호 중앙",
    bgm: "E0105_Love_In_the_flower_garden_Harp_Piano_T80",
    choices: [
      { label: "문을 살펴본다.",       nextScene: "room301_door",     nextSceneWithItem: null, requiredItem: null },
      { label: "캣타워를 살펴본다.",   nextScene: "room301_catTower", nextSceneWithItem: null, requiredItem: null },
      { label: "장난감 통을 살펴본다.", nextScene: "room301_toy",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_door": {
    name: "301호", roomId: "301", location: "301호 문",
    bgm: null,
    choices: [
      { label: "문고리를 확인한다.",   nextScene: "room301_door_knob", nextSceneWithItem: null, requiredItem: null,
         unlockedBy: { visitedScene: "room301_door_knob_key", label: "방을 나간다.", nextScene: "corridorB4_start", revisitScene: "corridorB4_choice" }
      },
      { label: "문 앞 러그를 들춰본다.", nextScene: "room301_door_rug", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_knife" },
      { label: "방을 더 살펴본다.",    nextScene: "room301_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_door_knob": {
    name: "301호", roomId: "301", location: "301호 문 - 문고리",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",     nextScene: "room301_door_knob_notool", nextSceneWithItem: "room301_door_knob_key", requiredItem: "Item_key2006" },
      { label: "문 앞으로 돌아간다.", nextScene: "room301_door",   nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room301_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_door_knob_notool": {
    name: "301호", roomId: "301", location: "301호 문 - 도구 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room301_door_knob_notool", nextSceneWithItem: "room301_door_knob_key", requiredItem: "Item_key2006" },
      { label: "문 앞으로 돌아간다.",  nextScene: "room301_door",   nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",    nextScene: "room301_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_door_knob_key": {
    name: "301호", roomId: "301", location: "301호 문 - 도구 (열쇠)",
    bgm: null,
    sfx: "turning_a_lock3",
    choices: [
      { label: "방을 나간다.",         nextScene: "corridorB4_start", nextSceneWithItem: null, requiredItem: null },
      { label: "문 앞으로 돌아간다.", nextScene: "room301_door",     nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room301_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_door_rug": {
    name: "301호", roomId: "301", location: "301호 문 - 러그",
    bgm: null,
    choices: [
      { label: "문 앞으로 돌아간다.", nextScene: "room301_door",   nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room301_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_knife",
  },
  "room301_catTower": {
    name: "301호", roomId: "301", location: "301호 캣타워",
    bgm: null,
    choices: [
      { label: "참치 캔을 열어본다.",  nextScene: "room301_catTower_tuna",    nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_tuna" },
      { label: "사료 봉투를 열어본다.", nextScene: "room301_catTower_catFood", nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room301_catTower_catFood" },
      { label: "그릇 밑을 살펴본다.", nextScene: "room301_catTower_bowl",    nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_artA" },
      { label: "방을 더 살펴본다.",   nextScene: "room301_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_catTower_tuna": {
    name: "301호", roomId: "301", location: "301호 캣타워 - 참치캔",
    bgm: null,
    choices: [
      // { label: "먹어본다.",           nextScene: "room301_catTower_eat", nextSceneWithItem: null, requiredItem: null },
      { label: "캣타워로 돌아간다.", nextScene: "room301_catTower",     nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",  nextScene: "room301_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_tuna",
  },
  "room301_catTower_catFood": {
    name: "301호", roomId: "301", location: "301호 캣타워 - 사료",
    bgm: null,
    choices: [
      { label: "캣타워로 돌아간다.", nextScene: "room301_catTower", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",  nextScene: "room301_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_chocolate",
  },
  "room301_catTower_bowl": {
    name: "301호", roomId: "301", location: "301호 캣타워 - 그릇",
    bgm: null,
    choices: [
      { label: "캣타워로 돌아간다.", nextScene: "room301_catTower", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",  nextScene: "room301_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_artA",
  },
  "room301_toy": {
    name: "301호", roomId: "301", location: "301호 장난감 통",
    bgm: null,
    choices: [
      { label: "인형을 살펴본다.",       nextScene: "room301_toy_doll", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_key2006" },
      { label: "통 안을 더 살펴본다.",   nextScene: "room301_toy_deep", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_artB" },
      { label: "방을 더 살펴본다.",      nextScene: "room301_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_toy_deep": {
    name: "301호", roomId: "301", location: "301호 장난감 통 - 깊게",
    bgm: null,
    choices: [
      { label: "장난감 통을 살펴본다.", nextScene: "room301_toy",    nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room301_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_artB",
  },
  "room301_toy_doll": {
    name: "301호", roomId: "301", location: "301호 장난감 통 - 인형",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",            nextScene: "room301_toy_doll_notool", nextSceneWithItem: "room301_toy_doll_knife", requiredItem: "Item_knife" },
      { label: "손으로 뜯어본다.",            nextScene: "room301_toy_hand",        nextSceneWithItem: null, requiredItem: null },
      { label: "다시 장난감 통을 살펴본다.", nextScene: "room301_toy",             nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",           nextScene: "room301_choice",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_toy_hand": {
    name: "301호", roomId: "301", location: "301호 장난감 통 - 힘",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",            nextScene: "room301_toy_doll_notool", nextSceneWithItem: "room301_toy_knife", requiredItem: "Item_knife" },
      { label: "다시 장난감 통을 살펴본다.", nextScene: "room301_toy",        nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",           nextScene: "room301_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_toy_doll_notool": {
    name: "301호", roomId: "301", location: "301호 장난감 통 - 인형 - 도구 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.",       nextScene: "room301_toy_doll_notool", nextSceneWithItem: "room301_toy_doll_knife", requiredItem: "Item_knife" },
      { label: "다시 장난감 통을 살펴본다.", nextScene: "room301_toy",             nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",           nextScene: "room301_choice",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room301_toy_doll_knife": {
    name: "301호", roomId: "301", location: "301호 장난감 통 - 인형 - 도구 (커터칼)",
    bgm: null,
    sfx: "cutter",
    choices: [
      { label: "문으로 향한다.",              nextScene: "room301_door", nextSceneWithItem: null, requiredItem: null },
      { label: "다시 장난감 통을 살펴본다.", nextScene: "room301_toy",  nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",           nextScene: "room301_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_key2006",
  },

  // ───────────────────────────────
  // B4 복도
  // ───────────────────────────────
  "corridorB4_start": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도",
    bgm: null,
    choices: [
      { label: "왼쪽으로 간다.",    nextScene: "corridorB4_left",  nextSceneWithItem: null, requiredItem: null },
      { label: "오른쪽으로 간다.",  nextScene: "corridorB4_right", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "corridorB4_right", label: "오른쪽으로 간다.", nextScene: "corridorB4_right_choice", revisitScene: null }
      },
      { label: "301호로 돌아간다.", nextScene: "room301_choice",   nextSceneWithItem: null, requiredItem: null },
      { label: "거울을 확인한다.", nextScene: "corridorB4_after", nextSceneWithItem: null, requiredItem: null, showIfVisited: "corridorF1_start" },
    ],
    gainItem: null,
  },
  "corridorB4_choice": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도",
    bgm: null,
    choices: [
      { label: "왼쪽으로 간다.",    nextScene: "corridorB4_left",  nextSceneWithItem: null, requiredItem: null },
      { label: "오른쪽으로 간다.",  nextScene: "corridorB4_right", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "corridorB4_right", label: "오른쪽으로 간다.", nextScene: "corridorB4_right_choice", revisitScene: null }
      },
      { label: "301호로 돌아간다.", nextScene: "room301_choice",   nextSceneWithItem: null, requiredItem: null },
      { label: "거울을 확인한다.", nextScene: "corridorB4_after", nextSceneWithItem: null, requiredItem: null, showIfVisited: "corridorF1_start" },
    ],
    gainItem: null,
  },
  "corridorB4_after": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 (512호 이후)",
    bgm: null,
    choices: [
      { label: "거울을 밀어본다.", nextScene: "corridorB4_mirror", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_mirror": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 거울 (512호 이후)",
    bgm: null,
    choices: [
      { label: "지하 4층의 갈라진 바닥", nextScene: "ending_bad_c",  nextSceneWithItem: null, requiredItem: null },
      { label: "지하 2층의 금이 간 벽",  nextScene: "ending_merry_bad", nextSceneWithItem: null, requiredItem: null },
      { label: "1층의 금이 간 벽",        nextScene: "ending_happy",  nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_pick",
  },
  "corridorB4_left": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 왼쪽",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB4_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "301호 앞으로 돌아간다.", nextScene: "corridorB4_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_elevator": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 왼쪽 - 엘리베이터",
    bgm: null,
    type: "elevator", floor: "B4",
    choices: [],
    cancelScene: "corridorB4_left",
    gainItem: null,
  },
  "corridorB4_elevator_up": {
    name: "B4 복도", roomId: "B4", location: "엘리베이터 내부",
    bgm: null, type: "elevator_inside", floor: "B4",
    choices: [], gainItem: null,
  },
  "corridorB4_arrive": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 왼쪽 - 엘리베이터 - 도착",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB4_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "301호 앞으로 돌아간다.", nextScene: "corridorB4_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_right": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽",
    bgm: null,
    choices: [
      { label: "714호 문에 접근한다.",    nextScene: "room714_before",       nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room714_before_key", label: "714호로 들어간다.", nextScene: "room714_start", revisitScene: "room714_choice" }
      },
      { label: "오른쪽으로 계속 간다.",  nextScene: "corridorB4_stairs",    nextSceneWithItem: null, requiredItem: null },
      { label: "301호 앞으로 돌아간다.", nextScene: "corridorB4_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_right_choice": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽",
    bgm: null,
    choices: [
      { label: "714호 문에 접근한다.",    nextScene: "room714_before",       nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room714_before_key", label: "714호로 들어간다.", nextScene: "room714_start", revisitScene: "room714_choice" }
      },
      { label: "오른쪽으로 계속 간다.",  nextScene: "corridorB4_stairs", nextSceneWithItem: null, requiredItem: null },
      { label: "301호 앞으로 돌아간다.", nextScene: "corridorB4_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_before": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 714호 문",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",   nextScene: "room714_before_notool", nextSceneWithItem: "room714_before_key", requiredItem: "Item_key2006" },
      { label: "문에서 멀어진다.",  nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_before_notool": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 714호 문 - 도구 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room714_before_notool", nextSceneWithItem: "room714_before_key", requiredItem: "Item_key2006" },
      { label: "문에서 멀어진다.",      nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_before_key": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 714호 문 - 도구 (열쇠)",
    bgm: null,
    sfx: "turning_a_lock3",
    choices: [
      { label: "714호로 들어간다.", nextScene: "room714_start",           nextSceneWithItem: null, requiredItem: null },
      { label: "문에서 멀어진다.",  nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_stairs": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 계단",
    bgm: null, type: "B4_stairs",
    choices: [
      { label: "위층으로 향한다.",         nextScene: "corridorB4_stairs_up",    nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "corridorB4_stairs_up_key", label: "위층으로 향한다.", nextScene: "corridorB3_start", revisitScene: "corridorB3_choice" }
      },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_stairs_up": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 계단 잠김",
    bgm: null, type: "B4_stairs",
    choices: [
      { label: "도구를 사용한다.",      nextScene: "corridorB4_stairs_up_notool", nextSceneWithItem: "corridorB4_stairs_up_key", requiredItem: "Item_keyIron" },
      { label: "왔던 층으로 돌아간다.", nextScene: "corridorB4_right_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_stairs_up_notool": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 계단 잠김 (틀림)",
    bgm: null, type: "B4_stairs",
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "corridorB4_stairs_up_notool", nextSceneWithItem: "corridorB4_stairs_up_key", requiredItem: "Item_keyIron" },
      { label: "왔던 층으로 돌아간다.", nextScene: "corridorB4_right_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB4_stairs_up_key": {
    name: "B4 복도", roomId: "B4", location: "지하4층 복도 - 오른쪽 - 계단 잠김 (열쇠)",
    bgm: null, type: "B4_stairs",
    sfx: "iron_door2_O",
    choices: [
      { label: "문을 열고 들어간다.",   nextScene: "corridorB3_start",        nextSceneWithItem: null, requiredItem: null },
      { label: "왔던 층으로 돌아간다.", nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // 714호
  // ───────────────────────────────
  "room714_start": {
    name: "714호", roomId: "714", location: "714호 중앙",
    bgm: "E0975_Horror_Scarry_Sub_ST",
    choices: [
      { label: "수영장을 살펴본다.", nextScene: "room714_pool",  nextSceneWithItem: null, requiredItem: null,        
        unlockedBy: { visitedScene: "room714_pool_key", label: "수영장을 살펴본다.", nextScene: "room714_pool_after", revisitScene: null }
      },
      { label: "테이블을 살펴본다.", nextScene: "room714_table", nextSceneWithItem: null, requiredItem: null },
      { label: "튜브를 살펴본다.",   nextScene: "room714_tube",  nextSceneWithItem: null, requiredItem: null,        
        unlockedBy: { visitedScene: "room714_tube_red_key", label: "튜브를 살펴본다.", nextScene: "room714_tube_choice", revisitScene: null }
      },
      { label: "방을 나간다.",        nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_choice": {
    name: "714호", roomId: "714", location: "714호 중앙",
    bgm: "E0975_Horror_Scarry_Sub_ST",
    choices: [
      { label: "수영장을 살펴본다.", nextScene: "room714_pool",  nextSceneWithItem: null, requiredItem: null,        
        unlockedBy: { visitedScene: "room714_pool_key", label: "수영장을 살펴본다.", nextScene: "room714_pool_after", revisitScene: null }
      },
      { label: "테이블을 살펴본다.", nextScene: "room714_table", nextSceneWithItem: null, requiredItem: null },
      { label: "튜브를 살펴본다.",   nextScene: "room714_tube",  nextSceneWithItem: null, requiredItem: null,        
        unlockedBy: { visitedScene: "room714_tube_red_key", label: "튜브를 살펴본다.", nextScene: "room714_tube_choice", revisitScene: null }
      },
      { label: "방을 나간다.",        nextScene: "corridorB4_right_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_pool": {
    name: "714호", roomId: "714", location: "714호 수영장",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.", nextScene: "room714_pool_notool", nextSceneWithItem: "room714_pool_key", hideIfItem: "Item_doll", requiredItem: "Item_net" },
      { label: "물속으로 들어간다.",        nextScene: "ending_bad_a",        nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room714_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_pool_after": {
    name: "714호", roomId: "714", location: "714호 수영장",
    bgm: null,
    choices: [
      { label: "물속으로 들어간다.",        nextScene: "ending_bad_a",        nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room714_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_pool_notool": {
    name: "714호", roomId: "714", location: "714호 수영장 - 도구 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room714_pool_notool", nextSceneWithItem: "room714_pool_key", requiredItem: "Item_net" },
      { label: "물속으로 들어간다.",             nextScene: "ending_bad_a",        nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room714_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_pool_key": {
    name: "714호", roomId: "714", location: "714호 수영장 - 도구 (뜰채)",
    bgm: null,
    choices: [
      { label: "물속으로 들어간다.",         nextScene: "ending_bad_a",  nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room714_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_doll",
  },
  "room714_table": {
    name: "714호", roomId: "714", location: "714호 테이블",
    bgm: null,
    choices: [
      { label: "테이블 위를 살펴본다.",  nextScene: "room714_table_up",   nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_artC" },
      { label: "테이블 아래를 살펴본다.", nextScene: "room714_table_down", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_keyIron" },
      { label: "방을 더 살펴본다.",       nextScene: "room714_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_table_up": {
    name: "714호", roomId: "714", location: "714호 테이블 - 위",
    bgm: null,
    choices: [
      { label: "일기장 버튼을 눌러본다.", nextScene: "room714_table_circle", nextSceneWithItem: null, requiredItem: null },
      { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",        nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",        nextScene: "room714_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_pen",
  },
  "room714_table_circle": {
    name: "714호", roomId: "714", location: "714호 테이블 - 위 - 일기장 원형 다이얼",
    bgm: null,
    type: "minigame",
    hint: "수영장에서 건져낸 인형의 단추 눈을 살펴보기.",
    requiredItem: null,
    choices: [
      { label: "확인", nextScene: "room714_table_circle_fail", nextSceneWithItem: "room714_table_circle_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room714_table_up", 
  },
  "room714_table_circle_fail": {
    name: "714호", roomId: "714", location: "714호 테이블 - 위 - 일기장 원형 다이얼 (오답)",
    bgm: null,
    choices: [
        { label: "다시 시도해본다.",    nextScene: "room714_table_circle", nextSceneWithItem: null, requiredItem: null },
        { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",  nextSceneWithItem: null, requiredItem: null },
        { label: "방을 더 살펴본다.",   nextScene: "room714_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_table_circle_clear": {
    name: "714호", roomId: "714", location: "714호 테이블 - 위 - 일기장 원형 다이얼 (클리어)",
    bgm: null,
    choices: [
        { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",  nextSceneWithItem: null, requiredItem: null },
        { label: "방을 더 살펴본다.",   nextScene: "room714_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_diaryA",
    gainItemExtra: "Item_artC",
  },
  "room714_table_down": {
    name: "714호", roomId: "714", location: "714호 테이블 - 아래",
    bgm: null,
    choices: [
      { label: "잠겨있는 상자를 살핀다.", nextScene: "room714_table_down_notool", nextSceneWithItem: "room714_table_input", requiredItem: "Item_pen" },
      { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",       nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",        nextScene: "room714_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_table_down_notool": {
    name: "714호", roomId: "714", location: "714호 테이블 - 아래 - 잠긴 상자 (도구 없음)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room714_table_down_notool", nextSceneWithItem: "room714_table_input", requiredItem: "Item_pen" },
      { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",  nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room714_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_table_input": {
    name: "714호", roomId: "714", location: "714호 테이블 - 아래 - 잠긴 상자",
    bgm: null,
    type: "minigame",
    hint: "나의 일기장 속 특이점 살피기.",
    requiredItem: "Item_pen",
    answer: "살인",
    choices: [
      { label: "확인", nextScene: "room714_table_input_fail", nextSceneWithItem: "room714_table_input_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room714_table_down", 
  },
  "room714_table_input_fail": {
    name: "714호", roomId: "714", location: "714호 테이블 - 아래 - 잠긴 상자 (오답)",
    bgm: null,
    choices: [
        { label: "다시 시도해본다.",    nextScene: "room714_table_input", nextSceneWithItem: null, requiredItem: null },
        { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",  nextSceneWithItem: null, requiredItem: null },
        { label: "방을 더 살펴본다.",   nextScene: "room714_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_table_input_clear": {
    name: "714호", roomId: "714", location: "714호 테이블 - 아래 - 잠긴 상자 (클리어)",
    bgm: null,
    choices: [
        { label: "테이블 앞으로 돌아간다.", nextScene: "room714_table",  nextSceneWithItem: null, requiredItem: null },
        { label: "방을 더 살펴본다.",   nextScene: "room714_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_keyIron",
  },
  "room714_tube": {
    name: "714호", roomId: "714", location: "714호 튜브",
    bgm: null,
    choices: [
      { label: "빨간색 튜브를 살펴본다.", nextScene: "room714_tube_red",    nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room714_tube_red_key" },
      { label: "파란색 튜브를 살펴본다.", nextScene: "room714_tube_blue",   nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_artD" },
      { label: "노란색 튜브를 살펴본다.", nextScene: "room714_tube_yellow", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_net" },
      { label: "방을 더 살펴본다.",        nextScene: "room714_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_tube_choice": {
    name: "714호", roomId: "714", location: "714호 튜브",
    bgm: null,
    choices: [
      { label: "빨간색 튜브를 살펴본다.", nextScene: "room714_tube_red",    nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room714_tube_red_key" },
      { label: "파란색 튜브를 살펴본다.", nextScene: "room714_tube_blue",   nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_artD" },
      { label: "노란색 튜브를 살펴본다.", nextScene: "room714_tube_yellow", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_net" },
      { label: "방을 더 살펴본다.",        nextScene: "room714_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_tube_red": {
    name: "714호", roomId: "714", location: "714호 튜브 - 빨강",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",       nextScene: "room714_tube_red_notool", nextSceneWithItem: "room714_tube_red_key", requiredItem: "Item_knife" },
      { label: "다른 튜브를 살펴본다.", nextScene: "room714_tube",       nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",      nextScene: "room714_choice",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_tube_red_notool": {
    name: "714호", roomId: "714", location: "714호 튜브 - 빨강 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room714_tube_red_notool", nextSceneWithItem: "room714_tube_red_key", requiredItem: "Item_knife" },
      { label: "다른 튜브를 살펴본다.", nextScene: "room714_tube",       nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",      nextScene: "room714_choice",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room714_tube_red_key": {
    name: "714호", roomId: "714", location: "714호 튜브 - 빨강 (커터칼)",
    bgm: null,
    sfx: "cutter",
    choices: [
      { label: "다른 튜브를 살펴본다.", nextScene: "room714_tube_choice", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",      nextScene: "room714_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_trophy",
  },
  "room714_tube_blue": {
    name: "714호", roomId: "714", location: "714호 튜브 - 파랑",
    bgm: null,
    choices: [
      { label: "다른 튜브를 살펴본다.", nextScene: "room714_tube", nextSceneWithItem: null, requiredItem: null,        
        unlockedBy: { visitedScene: "room714_tube_red_key", label: "다른 튜브를 살펴본다.", nextScene: "room714_tube_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.",      nextScene: "room714_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_artD",
  },
  "room714_tube_yellow": {
    name: "714호", roomId: "714", location: "714호 튜브 - 노랑",
    bgm: null,
    choices: [
      { label: "다른 튜브를 살펴본다.", nextScene: "room714_tube", nextSceneWithItem: null, requiredItem: null,        
        unlockedBy: { visitedScene: "room714_tube_red_key", label: "다른 튜브를 살펴본다.", nextScene: "room714_tube_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.",      nextScene: "room714_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_net",
  },

  // ───────────────────────────────
  // B3 복도
  // ───────────────────────────────
  "corridorB3_start": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 중앙",
    bgm: null,
    choices: [
      { label: "복도를 살펴본다.",      nextScene: "corridorB3_hall",             nextSceneWithItem: null, requiredItem: null },
      { label: "엘리베이터로 향한다.", nextScene: "corridorB3_before_elevator",  nextSceneWithItem: null, requiredItem: null },
      { label: "계단으로 향한다.",      nextScene: "corridorB3_stairs",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_choice": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 중앙",
    bgm: null,
    choices: [
      { label: "복도를 살펴본다.",      nextScene: "corridorB3_hall",            nextSceneWithItem: null, requiredItem: null },
      { label: "엘리베이터로 향한다.", nextScene: "corridorB3_before_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "계단으로 향한다.",      nextScene: "corridorB3_stairs",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_hall": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 교실앞",
    bgm: null,
    choices: [
      { label: "왼쪽 교실을 살핀다.",  nextScene: "corridorB3_hall_left",  nextSceneWithItem: null, requiredItem: null },
      { label: "오른쪽 교실을 살핀다.", nextScene: "corridorB3_hall_right", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.", nextScene: "corridorB3_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_hall_left": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 교실앞 - 왼쪽",
    bgm: null,
    choices: [
      { label: "복도 중앙으로 돌아간다.", nextScene: "corridorB3_hall",   nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",   nextScene: "corridorB3_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_hall_right": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 교실앞 - 오른쪽",
    bgm: null,
    choices: [
      { label: "복도 중앙으로 돌아간다.", nextScene: "corridorB3_hall",   nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",   nextScene: "corridorB3_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_before_elevator": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 엘리베이터 앞",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB3_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",  nextScene: "corridorB3_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_elevator": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 엘리베이터",
    bgm: null,
    type: "elevator", floor: "B3",
    choices: [],
    cancelScene: "corridorB3_before_elevator",
    gainItem: null,
  },
  "corridorB3_elevator_up": {
    name: "B3 복도", roomId: "B3", location: "엘리베이터 내부",
    bgm: null, type: "elevator_inside", floor: "B3",
    choices: [], gainItem: null,
  },
  "corridorB3_arrive": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 엘리베이터 - 도착",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB3_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",  nextScene: "corridorB3_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_stairs": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 계단",
    bgm: null,
    choices: [
      { label: "위층으로 향한다.",      nextScene: "corridorB3_stairs_up", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "corridorB3_stairs_switch_clear", label: "위층으로 향한다.", nextScene: "corridorB2_start", revisitScene: "corridorB2_choice" }
      },
      { label: "아래층으로 향한다.",    nextScene: "corridorB4_stairs",    nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB3_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_stairs_up": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 계단 잠김",
    bgm: null,
    choices: [
      { label: "잠금 장치를 살핀다.",   nextScene: "corridorB3_stairs_switch", nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB3_choice",        nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB3_stairs_switch": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 계단 잠김 - 스위치 퍼즐",
    bgm: null,
    type: "minigame",
    hint: "눈을 뜨고 진실을 보는 쪽을 기준으로 활성화. ABCD 순으로 좌측상단, 우측상단, 좌측하단, 우측하단.",
    requiredItems: ["Item_artA", "Item_artB", "Item_artC", "Item_artD"],
    choices: [
      { label: "확인", nextScene: "corridorB3_stairs_switch_fail", nextSceneWithItem: "corridorB3_stairs_switch_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "corridorB3_stairs_up", 
  },
  "corridorB3_stairs_switch_fail":  { 
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 계단 잠김 - 스위치 퍼즐 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "corridorB3_stairs_switch", nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB3_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "corridorB3_stairs_switch_clear": {
    name: "B3 복도", roomId: "B3", location: "지하3층 복도 - 계단 잠김 - 스위치 퍼즐 (클리어)",
    bgm: null,
    choices: [
      { label: "문을 열고 들어간다.",   nextScene: "corridorB2_start", nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB3_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // B2 복도
  // ───────────────────────────────
  "corridorB2_start": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 중앙",
    bgm: "waterdrops",
    choices: [
      { label: "복도를 살펴본다.",      nextScene: "corridorB2_hall",            nextSceneWithItem: null, requiredItem: null },
      { label: "엘리베이터로 향한다.", nextScene: "corridorB2_before_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "계단으로 향한다.",      nextScene: "corridorB2_stairs",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_choice": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 중앙",
    bgm: "waterdrops",
    choices: [
      { label: "복도를 살펴본다.",      nextScene: "corridorB2_hall",            nextSceneWithItem: null, requiredItem: null },
      { label: "엘리베이터로 향한다.", nextScene: "corridorB2_before_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "계단으로 향한다.",      nextScene: "corridorB2_stairs",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_hall": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 복도",
    bgm: null,
    choices: [
      { label: "액자를 살펴본다.",      nextScene: "corridorB2_hall_frame", nextSceneWithItem: null, requiredItem: null },
      { label: "402호를 살펴본다.",     nextScene: "room402_before",        nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.", nextScene: "corridorB2_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_hall_frame": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 복도 - 액자",
    bgm: null,
    choices: [
      { label: "액자에서 멀어진다.",      nextScene: "corridorB2_hall", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 중앙으로 돌아간다.", nextScene: "corridorB2_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_before": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 복도 - 402호 문",
    bgm: "waterdrops",
    choices: [
      { label: "잠금 장치를 살펴본다.", nextScene: "room402_before_dials", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_before_dials_clear", label: "402호로 들어간다.", nextScene: "room402_start", revisitScene: "room402_choice" }
      },
      { label: "문에서 멀어진다.",      nextScene: "corridorB2_hall",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_before_dials": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 복도 - 402호 문 - 다이얼 퍼즐",
    bgm: null,
    type: "minigame",
    hint: "트로피에 적힌 연도.",
    answer: "2016",
    choices: [
      { label: "확인", nextScene: "room402_before_dials_fail", nextSceneWithItem: "room402_before_dials_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room402_before", 
  },
  "room402_before_dials_fail":  { 
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 복도 - 402호 문 - 다이얼 퍼즐 (오답)",
    bgm: null,
    choices: [
        { label: "다시 시도해본다.",    nextScene: "room402_before_dials", nextSceneWithItem: null, requiredItem: null },
        { label: "문에서 멀어진다.", nextScene: "corridorB2_hall",  nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "room402_before_dials_clear": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 복도 - 402호 문 - 다이얼 퍼즐 (클리어)",
    bgm: null,
    choices: [
      { label: "402호로 들어간다.", nextScene: "room402_start",    nextSceneWithItem: null, requiredItem: null },
      { label: "문에서 멀어진다.",  nextScene: "corridorB2_hall", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_before_elevator": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 엘리베이터 앞",
    bgm: "waterdrops",
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB2_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",  nextScene: "corridorB2_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_elevator": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 엘리베이터",
    bgm: null,
    type: "elevator", floor: "B2",
    choices: [],
    cancelScene: "corridorB2_before_elevator",
    gainItem: null,
  },
  "corridorB2_elevator_up": {
    name: "B2 복도", roomId: "B2", location: "엘리베이터 내부",
    bgm: null, type: "elevator_inside", floor: "B2",
    choices: [], gainItem: null,
  },
  "corridorB2_arrive": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 엘리베이터 - 도착",
    bgm: "waterdrops",
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB2_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",  nextScene: "corridorB2_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_stairs": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 계단",
    bgm: "waterdrops",
    choices: [
      { label: "위층으로 향한다.",      nextScene: "corridorB2_stairs_up", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "corridorB2_stairs_up_key", label: "위층으로 향한다.", nextScene: "corridorB1_start", revisitScene: "corridorB1_choice" }
      },
      { label: "아래층으로 향한다.",    nextScene: "corridorB3_stairs",    nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB2_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_stairs_up": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 계단 잠김",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",      nextScene: "corridorB2_stairs_up_notool", nextSceneWithItem: "corridorB2_stairs_up_key", requiredItem: "Item_keyHome" },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB2_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_stairs_up_notool": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 계단 잠김 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "corridorB2_stairs_up_notool", nextSceneWithItem: "corridorB2_stairs_up_key", requiredItem: "Item_keyHome" },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB2_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB2_stairs_up_key": {
    name: "B2 복도", roomId: "B2", location: "지하2층 복도 - 계단 잠김 (열쇠)",
    bgm: null,
    sfx: "iron_door2_O",
    choices: [
      { label: "문을 열고 들어간다.",   nextScene: "corridorB1_start", nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB2_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // 402호
  // ───────────────────────────────
  "room402_start": {
    name: "402호", roomId: "402", location: "402호 중앙",
    bgm: "E0262_Jealousy_Error_of_mind_Pad_Nylon_guitar_T72",
    choices: [
      { label: "침대를 살펴본다.",  nextScene: "room402_bed",      nextSceneWithItem: null, requiredItem: null },
      { label: "책장을 살펴본다.", nextScene: "room402_bookcase", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 살펴본다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "장롱을 살펴본다.", nextScene: "room402_wardrobe", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 나간다.",      nextScene: "room402_before",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_choice": {
    name: "402호", roomId: "402", location: "402호 중앙",
    bgm: "E0262_Jealousy_Error_of_mind_Pad_Nylon_guitar_T72",
    choices: [
      { label: "침대를 살펴본다.",  nextScene: "room402_bed",      nextSceneWithItem: null, requiredItem: null },
      { label: "책장을 살펴본다.", nextScene: "room402_bookcase", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 살펴본다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "장롱을 살펴본다.", nextScene: "room402_wardrobe", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 나간다.",      nextScene: "room402_before",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bed": {
    name: "402호", roomId: "402", location: "402호 침대",
    bgm: null,
    choices: [
      { label: "베개를 들춰본다.",   nextScene: "room402_bed_pillow", nextSceneWithItem: null, requiredItem: null },
      { label: "침대 밑을 살펴본다.", nextScene: "room402_bed_down",   nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_diaryB" },
      { label: "방을 더 살펴본다.",  nextScene: "room402_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bed_pillow": {
    name: "402호", roomId: "402", location: "402호 침대 - 베개",
    bgm: null,
    choices: [
      { label: "침대를 더 본다.",   nextScene: "room402_bed",    nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bed_down": {
    name: "402호", roomId: "402", location: "402호 침대 - 밑",
    bgm: null,
    choices: [
      { label: "침대를 더 본다.",   nextScene: "room402_bed",    nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_diaryB",
  },
  "room402_bookcase": {
    name: "402호", roomId: "402", location: "402호 책장",
    bgm: null,
    choices: [
      { label: "빈 공간을 살핀다.",  nextScene: "room402_bookcase_gap",    nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room402_bookcase_gap_key" },
      { label: "책을 살펴본다.",     nextScene: "room402_bookcase_book",   nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room402_bookcase_book_sym_clear" },
      { label: "수납장을 열어본다.", nextScene: "room402_bookcase_drawer", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_keyHome",
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "수납장을 열어본다.", nextScene: "room402_bookcase_gap_key", revisitScene: null }
      },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_choice": {
    name: "402호", roomId: "402", location: "402호 책장",
    bgm: null,
    choices: [
      { label: "빈 공간을 살핀다.",  nextScene: "room402_bookcase_gap",    nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room402_bookcase_gap_key" },
      { label: "책을 살펴본다.",     nextScene: "room402_bookcase_book",   nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room402_bookcase_book_sym_clear" },
      { label: "수납장을 열어본다.", nextScene: "room402_bookcase_drawer", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_keyHome",
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "수납장을 열어본다.", nextScene: "room402_bookcase_gap_key", revisitScene: null }
      },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_drawer": {
    name: "402호", roomId: "402", location: "402호 책장 - 수납장",
    bgm: null,
    choices: [
      { label: "책장을 더 살핀다.",  nextScene: "room402_bookcase", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_gap": {
    name: "402호", roomId: "402", location: "402호 책장 - 빈공간",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",   nextScene: "room402_bookcase_gap_notool", nextSceneWithItem: "room402_bookcase_gap_key", requiredItem: "Item_trophy" },
      { label: "책장을 더 살펴본다.", nextScene: "room402_bookcase",           nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",  nextScene: "room402_choice",              nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_gap_notool": {
    name: "402호", roomId: "402", location: "402호 책장 - 빈공간 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room402_bookcase_gap_notool", nextSceneWithItem: "room402_bookcase_gap_key", requiredItem: "Item_trophy" },
      { label: "책장을 더 살펴본다.",   nextScene: "room402_bookcase",           nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room402_choice",             nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_gap_key": {
    name: "402호", roomId: "402", location: "402호 책장 - 빈공간 (트로피)",
    bgm: null,
    choices: [
      { label: "액자 퍼즐을 살펴본다.", nextScene: "room402_bookcase_frame", nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room402_bookcase_frame_clear" },
      { label: "책장을 더 살펴본다.",   nextScene: "room402_bookcase",       nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.",     nextScene: "room402_choice",         nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_frame": {
    name: "402호", roomId: "402", location: "402호 책장 - 수납장 - 액자 퍼즐",
    bgm: null,
    type: "minigame",
    hint: "10회 이동 시 스킵버튼 노출.",
    choices: [
      { label: "확인", nextScene: "room402_bookcase_frame_fail", nextSceneWithItem: "room402_bookcase_frame_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room402_bookcase_gap_key", 
  },
  "room402_bookcase_frame_fail":  { 
    name: "402호", roomId: "402", location: "402호 책장 - 수납장 - 액자 퍼즐 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "room402_bookcase_frame", nextSceneWithItem: null, requiredItem: null },
      { label: "책장을 더 살핀다.",  nextScene: "room402_bookcase", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null },
  "room402_bookcase_frame_clear": {
    name: "402호", roomId: "402", location: "402호 책장 - 수납장 - 액자 퍼즐 (클리어)",
    bgm: null,
    choices: [
      { label: "책장을 더 살핀다.",  nextScene: "room402_bookcase", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_family",
    gainItemExtra: "Item_keyHome",
  },
  "room402_bookcase_book": {
    name: "402호", roomId: "402", location: "402호 책장 - 책",
    bgm: null,
    choices: [
      { label: "잠금 장치를 살펴본다.", nextScene: "room402_bookcase_book_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "책장을 더 살핀다.",     nextScene: "room402_bookcase",          nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.",     nextScene: "room402_choice",            nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_bookcase_book_sym": {
    name: "402호", roomId: "402", location: "402호 책장 - 책 - 심볼게임",
    bgm: null,
    type: "minigame",
    answer: "FAMILY",
    hint: "애너그램 퍼즐. 가족을 뜻할 것.",
    choices: [
      { label: "확인", nextScene: "room402_bookcase_book_sym_fail", nextSceneWithItem: "room402_bookcase_book_sym_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room402_bookcase_book", 
  },
  "room402_bookcase_book_sym_fail":  { 
    name: "402호", roomId: "402", location: "402호 책장 - 책 - 심볼게임 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "room402_bookcase_book_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "책장을 더 살핀다.",     nextScene: "room402_bookcase",          nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.",   nextScene: "room402_choice",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "room402_bookcase_book_sym_clear": {
    name: "402호", roomId: "402", location: "402호 책장 - 책 - 심볼게임 (클리어)",
    bgm: null,
    choices: [
      { label: "책장을 더 살핀다.",  nextScene: "room402_bookcase", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room402_bookcase_gap_key", label: "책장을 더 살핀다.", nextScene: "room402_bookcase_choice", revisitScene: null }
      },
      { label: "방을 더 살펴본다.", nextScene: "room402_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null, // 정보 획득 처리
  },
  "room402_wardrobe": {
    name: "402호", roomId: "402", location: "402호 장롱",
    bgm: null,
    choices: [
      { label: "바지 주머니를 뒤져본다.", nextScene: "room402_wardrobe_pants", nextSceneWithItem: null, requiredItem: null },
      { label: "코트 주머니를 뒤져본다.", nextScene: "room402_wardrobe_coat",  nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_clock" },
      { label: "방을 더 살펴본다.",        nextScene: "room402_choice",         nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_wardrobe_pants": {
    name: "402호", roomId: "402", location: "402호 장롱 - 바지",
    bgm: null,
    choices: [
      { label: "장롱을 더 살펴본다.", nextScene: "room402_wardrobe", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room402_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room402_wardrobe_coat": {
    name: "402호", roomId: "402", location: "402호 장롱 - 코트",
    bgm: null,
    choices: [
      { label: "장롱을 더 살펴본다.", nextScene: "room402_wardrobe", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room402_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_clock",
  },

  // ───────────────────────────────
  // B1 복도
  // ───────────────────────────────
  "corridorB1_start": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 중앙",
    bgm: null,
    choices: [
      { label: "511호를 살펴본다.",    nextScene: "room511_before",             nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room511_before_sym_clear", label: "511호를 살펴본다.", nextScene: "room511_start", revisitScene: "room511_choice" }
      },
      { label: "엘리베이터로 향한다.", nextScene: "corridorB1_before_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "계단으로 향한다.",     nextScene: "corridorB1_stairs",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB1_choice": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 중앙",
    bgm: null,
    choices: [
      { label: "511호를 살펴본다.",    nextScene: "room511_before",             nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room511_before_sym_clear", label: "511호를 살펴본다.", nextScene: "room511_start", revisitScene: "room511_choice" }
      },
      { label: "엘리베이터로 향한다.", nextScene: "corridorB1_before_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "계단으로 향한다.",     nextScene: "corridorB1_stairs",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_before": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 511호 문",
    bgm: null,
    choices: [
      { label: "잠금 장치를 살펴본다.", nextScene: "room511_before_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "문에서 멀어진다.",      nextScene: "corridorB1_choice",  nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_before_sym": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 511호 문 - 도어락 퍼즐",
    bgm: null,
    type: "minigame",
    answer: "1145",
    hint: "손목시계의 시간. 분침의 9는 9분이 아니다.",
    requiredItem: "Item_clock",
    choices: [
      { label: "확인", nextScene: "room511_before_sym_fail", nextSceneWithItem: "room511_before_sym_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room511_before", 
  },
  "room511_before_sym_fail":  { 
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 511호 문 - 도어락 퍼즐 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "room511_before_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "문에서 멀어진다.", nextScene: "corridorB1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null },
  "room511_before_sym_clear": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 511호 문 - 도어락 퍼즐 (클리어)",
    bgm: null,
    choices: [
      { label: "511호로 들어간다.", nextScene: "room511_start",   nextSceneWithItem: null, requiredItem: null },
      { label: "문에서 멀어진다.", nextScene: "corridorB1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB1_before_elevator": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 엘리베이터 앞",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB1_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",  nextScene: "corridorB1_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB1_elevator": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 엘리베이터",
    bgm: null,
    type: "elevator", floor: "B1",
    choices: [],
    cancelScene: "corridorB1_before_elevator",
    gainItem: null,
  },
  "corridorB1_elevator_up": {
    name: "B1 복도", roomId: "B1", location: "엘리베이터 내부",
    bgm: null, type: "elevator_inside", floor: "B1",
    choices: [], gainItem: null,
  },
  "corridorB1_arrive": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 엘리베이터 - 도착",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorB1_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "복도 입구로 돌아간다.",  nextScene: "corridorB1_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorB1_stairs": {
    name: "B1 복도", roomId: "B1", location: "지하1층 복도 - 계단",
    bgm: null,
    choices: [
      { label: "아래층으로 향한다.",    nextScene: "corridorB2_stairs", nextSceneWithItem: null, requiredItem: null },
      { label: "해당 층으로 돌아간다.", nextScene: "corridorB1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // 511호
  // ───────────────────────────────
  "room511_start": {
    name: "511호", roomId: "511", location: "511호 중앙",
    bgm: "E0109_Sorrow_Black_eyes_Piano_Strings_T70",
    choices: [
      { label: "식탁을 살펴본다.",  nextScene: "room511_table", nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room511_table" },
      { label: "냉장고를 살펴본다.", nextScene: "room511_fridge", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: [
          { visitedScene: "room512_before", label: "냉장고를 살펴본다.", nextScene: "room512_before" },
          { visitedScene: "room512_start", label: "냉장고를 살펴본다.", nextScene: "room511_fridge" },
        ]
      },
      { label: "싱크대를 살펴본다.", nextScene: "room511_sink",   nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room511_sink", label: "싱크대를 살펴본다.", nextScene: "room511_sink_choice", revisitScene: null }
      },
      { label: "방을 나간다.",       nextScene: "corridorB1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_choice": {
    name: "511호", roomId: "511", location: "511호 중앙",
    bgm: "E0109_Sorrow_Black_eyes_Piano_Strings_T70",
    choices: [
      { label: "식탁을 살펴본다.",  nextScene: "room511_table",     nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room511_table"  },
      { label: "냉장고를 살펴본다.", nextScene: "room511_fridge", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: [
          { visitedScene: "room512_before", label: "냉장고를 살펴본다.", nextScene: "room512_before" },
          { visitedScene: "room512_start", label: "냉장고를 살펴본다.", nextScene: "room511_fridge" },
        ]
      },
      { label: "싱크대를 살펴본다.", nextScene: "room511_sink",     nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room511_sink", label: "싱크대를 살펴본다.", nextScene: "room511_sink_choice", revisitScene: null }
      },
      { label: "방을 나간다.",       nextScene: "corridorB1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_after": {
    name: "511호", roomId: "511", location: "511호 중앙",
    bgm: null,
    choices: [
      // { label: "식탁을 살펴본다.",  nextScene: "room511_table",     nextSceneWithItem: null, requiredItem: null },
      { label: "냉장고를 살펴본다.", nextScene: "room511_fridge", nextSceneWithItem: null, requiredItem: null,
        unlockedBy: [
          { visitedScene: "room512_before", label: "냉장고를 살펴본다.", nextScene: "room512_before" },
          { visitedScene: "room512_start", label: "냉장고를 살펴본다.", nextScene: "room511_fridge" },
        ]
      },
      { label: "싱크대를 살펴본다.", nextScene: "room511_sink",     nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room511_sink", label: "싱크대를 살펴본다.", nextScene: "room511_sink_choice", revisitScene: null }
      },
      { label: "방을 나간다.",       nextScene: "corridorB1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_table": {
    name: "511호", roomId: "511", location: "511호 식탁",
    bgm: null,
    choices: [
      { label: "나는 살인범이다.",     nextScene: "ending_bad",   nextSceneWithItem: null, requiredItem: null },
      { label: "나는 살인범이 아니다.", nextScene: "room511_after", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_fridge": {
    name: "511호", roomId: "511", location: "511호 냉장고",
    bgm: null,
    choices: [
      { label: "반찬통을 열어본다.",  nextScene: "room511_fridge_dish",     nextSceneWithItem: null, requiredItem: null },
      { label: "막걸리 병을 열어본다.", nextScene: "room511_fridge_makgeolli", nextSceneWithItem: null, requiredItem: null },
      { label: "냉동실을 열어본다.",  nextScene: "room511_fridge_freezing", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_diaryC" },
      { label: "방을 더 살펴본다.",   nextScene: "room511_choice",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_fridge_dish": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 반찬통",
    bgm: null,
    choices: [
      { label: "먹어본다.",           nextScene: "room511_fridge_dish_eat", nextSceneWithItem: null, requiredItem: null },
      { label: "냉장고를 더 살펴본다.", nextScene: "room511_fridge",         nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room511_choice",          nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_fridge_dish_eat": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 반찬통 - 먹는다",
    bgm: null,
    choices: [
      { label: "냉장고를 더 살펴본다.", nextScene: "room511_fridge", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room511_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_fridge_makgeolli": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 막걸리",
    bgm: null,
    choices: [
      { label: "마셔본다.",           nextScene: "ending_bad_b",   nextSceneWithItem: null, requiredItem: null },
      { label: "냉장고를 더 살펴본다.", nextScene: "room511_fridge", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room511_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_fridge_freezing": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 냉동실",
    bgm: null,
    choices: [
      { label: "냉장고를 더 살펴본다.", nextScene: "room511_fridge", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room511_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_diaryC",
  },
  "room512_before": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 512호 문",
    bgm: null,
    sfx: "turning_a_lock3",
    choices: [
      { label: "도구를 사용한다.",    nextScene: "room512_before_notool", nextSceneWithItem: "room512_before_key", requiredItem: "Item_card" },
      { label: "방을 더 살펴본다.",  nextScene: "room511_choice",        nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_before_notool": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 512호 문 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room512_before_notool", nextSceneWithItem: "room512_before_key", requiredItem: "Item_card" },
      { label: "싱크대를 더 살펴본다.", nextScene: "room511_sink",          nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room511_choice",        nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_before_key": {
    name: "511호", roomId: "511", location: "511호 냉장고 - 512호 문 (카드키)",
    bgm: null,
    sfx: "button02b",
    choices: [
      { label: "512호로 들어간다.", nextScene: "room512_start", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_sink": {
    name: "511호", roomId: "511", location: "511호 싱크대",
    bgm: null,
    choices: [
      { label: "주전자를 살펴본다.",   nextScene: "room511_sink_kettle", nextSceneWithItem: null, requiredItem: null },
      { label: "가스레인지 불을 끈다.", nextScene: "room511_sink_fire",   nextSceneWithItem: null, requiredItem: null  },
      { label: "수도꼭지를 잠근다.",   nextScene: "room512_before",      nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room512_before" },
      { label: "방을 더 살펴본다.",    nextScene: "room511_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_sink_choice": {
    name: "511호", roomId: "511", location: "511호 싱크대",
    bgm: null,
    choices: [
      { label: "주전자를 살펴본다.",   nextScene: "room511_sink_kettle", nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_card" },
      { label: "가스레인지 불을 끈다.", nextScene: "room511_sink_fire",  nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room511_sink_fire" },
      { label: "수도꼭지를 잠근다.",   nextScene: "room512_before",     nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room512_before" },
      { label: "방을 더 살펴본다.",    nextScene: "room511_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_sink_kettle": {
    name: "511호", roomId: "511", location: "511호 싱크대 - 주전자",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",     nextScene: "room511_sink_kettle_notool", nextSceneWithItem: "room511_sink_kettle_key", requiredItem: "Item_chocolate" },
      { label: "싱크대를 더 살펴본다.", nextScene: "room511_sink_choice",       nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",    nextScene: "room511_choice",             nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_sink_kettle_notool": {
    name: "511호", roomId: "511", location: "511호 싱크대 - 주전자 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room511_sink_kettle_notool", nextSceneWithItem: "room511_sink_kettle_key", requiredItem: "Item_chocolate" },
      { label: "싱크대를 더 살펴본다.", nextScene: "room511_sink_choice",        nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room511_choice",             nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room511_sink_kettle_key": {
    name: "511호", roomId: "511", location: "511호 싱크대 - 주전자 (초콜릿)",
    bgm: null,
    choices: [
      { label: "싱크대를 더 살펴본다.", nextScene: "room511_sink_choice", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room511_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_card",
  },
  "room511_sink_fire": {
    name: "511호", roomId: "511", location: "511호 싱크대 - 가스레인지",
    bgm: null,
    choices: [
      { label: "싱크대를 더 살펴본다.", nextScene: "room511_sink_choice", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room511_choice",      nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // 512호
  // ───────────────────────────────
  "room512_start": {
    name: "512호", roomId: "512", location: "512호 암흑",
    bgm: null, 
    choices: [
      { label: "오른쪽 벽을 더듬어본다.", nextScene: "room512_right", nextSceneWithItem: null, requiredItem: null },
      { label: "왼쪽 벽을 더듬어본다.",   nextScene: "room512_left",  nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_right": {
    name: "512호", roomId: "512", location: "512호 암흑 - 오른쪽",
    bgm: null, 
    choices: [
      { label: "왼쪽 벽을 더듬어본다.", nextScene: "room512_left", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_left": {
    name: "512호", roomId: "512", location: "512호 암흑 - 왼쪽",
    bgm: null, 
    choices: [
      { label: "열어본다.",             nextScene: "room512_wire_before",  nextSceneWithItem: null, requiredItem: null },
      { label: "오른쪽 벽을 더듬어본다.", nextScene: "room512_right", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_wire_before": {
    name: "512호", roomId: "512", location: "512호 암흑 - 왼쪽 - 전선오픈",
    bgm: null,
    choices: [
      { label: "확인해본다.",             nextScene: "room512_wire",  nextSceneWithItem: null, requiredItem: null },
      { label: "닫는다.", nextScene: "room512_left", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_wire": {
    name: "512호", roomId: "512", location: "512호 암흑 - 왼쪽 - 전선",
    bgm: null,
    type: "minigame",
    hint: "애너그램 퍼즐. 사악함을 뜻할 것.",
    choices: [
      { label: "확인", nextScene: "room512_wire_fail", nextSceneWithItem: "room512_wire_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room512_wire_before", 
  },
  "room512_wire_fail":  { 
    name: "512호", roomId: "512", location: "512호 암흑 - 왼쪽 - 전선 (오답)",
    bgm: null,
    choices: [
        { label: "다시 시도해본다.",    nextScene: "room512_wire", nextSceneWithItem: null, requiredItem: null },
        { label: "방을 더 살펴본다.",   nextScene: "room512_left",       nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "room512_wire_clear": {
    name: "512호", roomId: "512", location: "512호 암흑 - 왼쪽 - 전선 (클리어)",
    bgm: "E0174_Timidity_Before_death_Clarinet_Piano_T60",
    choices: [
      { label: "방을 살펴봅시다.", nextScene: "room512_open", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_open": {
    name: "512호", roomId: "512", location: "512호 중앙",
    bgm: "E0174_Timidity_Before_death_Clarinet_Piano_T60",
    choices: [
      { label: "TV를 살펴본다.",    nextScene: "room512_tv",       nextSceneWithItem: null, requiredItem: null },
      { label: "벽장을 살펴본다.", nextScene: "room512_cupboard", nextSceneWithItem: null, requiredItem: null,
         unlockedBy: { visitedScene: "room512_cupboard_dials_clear", label: "벽장을 살펴본다.", nextScene: "room512_cupboard_dials_clear", revisitScene: null }
      },
      { label: "서랍장을 살펴본다.", nextScene: "room512_drawer",  nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room512_drawer_sym_clear", label: "서랍장을 살펴본다.", nextScene: "room512_drawer_sym_clear", revisitScene: null }
      },
      { label: "문을 살펴본다.",    nextScene: "room512_door",     nextSceneWithItem: null, requiredItem: null,
         unlockedBy: { visitedScene: "room512_door_knob_key", label: "문을 살펴본다.", nextScene: "room512_door_knob_key", revisitScene: null }
      },
    ],
    gainItem: null,
  },
  "room512_choice": {
    name: "512호", roomId: "512", location: "512호 중앙",
    bgm: "E0174_Timidity_Before_death_Clarinet_Piano_T60",
    choices: [
      { label: "TV를 살펴본다.",    nextScene: "room512_tv",       nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room512_tv_sym_clear" },
      { label: "벽장을 살펴본다.", nextScene: "room512_cupboard", nextSceneWithItem: null, requiredItem: null,
         unlockedBy: { visitedScene: "room512_cupboard_dials_clear", label: "벽장을 살펴본다.", nextScene: "room512_cupboard_dials_clear", revisitScene: null }
      },
      { label: "서랍장을 살펴본다.", nextScene: "room512_drawer",  nextSceneWithItem: null, requiredItem: null,
        unlockedBy: { visitedScene: "room512_drawer_sym_clear", label: "서랍장을 살펴본다.", nextScene: "room512_drawer_sym_clear", revisitScene: null }
      },
      { label: "문을 살펴본다.",    nextScene: "room512_door",     nextSceneWithItem: null, requiredItem: null,
         unlockedBy: { visitedScene: "room512_door_knob_key", label: "문을 살펴본다.", nextScene: "room512_door_knob_key", revisitScene: null }
      },
    ],
    gainItem: null,
  },
  "room512_tv": {
    name: "512호", roomId: "512", location: "512호 TV",
    bgm: null,
    choices: [
      { label: "리모컨을 사용하여 번호를 입력한다.", nextScene: "room512_tv_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room512_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_tv_sym": {
    name: "512호", roomId: "512", location: "512호 TV - 리모컨",
    bgm: null,
    type: "minigame",
    answer: "119",
    hint: "714호의 튜브 최종 개수 (빨강+파랑+노랑)",
    choices: [
      { label: "확인", nextScene: "room512_tv_sym_fail", nextSceneWithItem: "room512_tv_sym_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room512_tv", 
  },
  "room512_tv_sym_fail":  { 
    name: "512호", roomId: "512", location: "512호 TV - 리모컨 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "room512_tv_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room512_choice",  nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "room512_tv_sym_clear": {
    name: "512호", roomId: "512", location: "512호 TV - 리모컨 (클리어)",
    bgm: null,
    choices: [
      { label: "방을 더 살펴본다.", nextScene: "room512_choice",  nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null, // 엄마의 영상 획득
  },
  "room512_cupboard": {
    name: "512호", roomId: "512", location: "512호 벽장",
    bgm: null,
    choices: [
      { label: "잠금장치를 살펴본다.", nextScene: "room512_cupboard_dials", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",    nextScene: "room512_choice",         nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_cupboard_dials": {
    name: "512호", roomId: "512", location: "512호 벽장 - 숫자 다이얼",
    bgm: null,
    type: "minigame",
    answer: "2",
    hint: "511호를 제외하고 모두 같은 법칙을 갖는다. 5 - ( 1 + 2 )",
    choices: [
      { label: "확인", nextScene: "room512_cupboard_dials_fail", nextSceneWithItem: "room512_cupboard_dials_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room512_cupboard", 
  },
  "room512_cupboard_dials_fail":  { 
    name: "512호", roomId: "512", location: "512호 벽장 - 숫자 다이얼 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "room512_cupboard_dials", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room512_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "room512_cupboard_dials_clear": {
    name: "512호", roomId: "512", location: "512호 벽장 - 숫자 다이얼 (클리어)",
    bgm: null,
    choices: [
      { label: "방을 더 살펴본다.", nextScene: "room512_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_key512",
    // 힌트: 거울 뒤 벽의 문구
  },
  "room512_drawer": {
    name: "512호", roomId: "512", location: "512호 서랍장",
    bgm: null,
    choices: [
      { label: "잠금장치를 살펴본다.", nextScene: "room512_drawer_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",    nextScene: "room512_choice",     nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_drawer_sym": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 에너그램",
    bgm: null,
    type: "minigame",
    answer: "CRIME",
    hint: "애너그램 퍼즐. 범죄를 뜻할 것.",
    choices: [
      { label: "확인", nextScene: "room512_drawer_sym_fail", nextSceneWithItem: "room512_drawer_sym_clear", requiredItem: null },
    ],
    gainItem: null,
    cancelScene: "room512_drawer", 
  },
  "room512_drawer_sym_fail":  { 
    name: "512호", roomId: "512", location: "512호 서랍장 - 에너그램 (오답)",
    bgm: null,
    choices: [
      { label: "다시 시도해본다.",    nextScene: "room512_drawer_sym", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",   nextScene: "room512_choice",    nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null 
  },
  "room512_drawer_sym_clear": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 에너그램 (클리어)",
    bgm: null,
    choices: [
      { label: "상비약을 살펴본다.",  nextScene: "room512_drawer_pill",    nextSceneWithItem: null, requiredItem: null, hideIfItem: "Item_diaryD" },
      { label: "밴드를 살펴본다.",    nextScene: "room512_drawer_bandaid", nextSceneWithItem: null, requiredItem: null },
      { label: "알코올 솜을 살펴본다.", nextScene: "room512_drawer_alcohol", nextSceneWithItem: null, requiredItem: null, hideIfVisited: "room512_drawer_alcohol_key" },
      { label: "방을 더 살펴본다.",   nextScene: "room512_choice",         nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_drawer_pill": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 상비약",
    bgm: null,
    choices: [
      { label: "서랍장을 더 살펴본다.", nextScene: "room512_drawer_sym_clear", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room512_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_diaryD",
  },
  "room512_drawer_bandaid": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 밴드",
    bgm: null,
    choices: [
      { label: "서랍장을 더 살펴본다.", nextScene: "room512_drawer_sym_clear", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room512_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_drawer_alcohol": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 알코올 솜",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",     nextScene: "room512_drawer_alcohol_notool", nextSceneWithItem: "room512_drawer_alcohol_key", requiredItem: "Item_family" },
      { label: "서랍장을 더 살펴본다.", nextScene: "room512_drawer_sym_clear",     nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",    nextScene: "room512_choice",               nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_drawer_alcohol_notool": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 알코올 솜 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room512_drawer_alcohol_notool", nextSceneWithItem: "room512_drawer_alcohol_key", requiredItem: "Item_family" },
      { label: "서랍장을 더 살펴본다.", nextScene: "room512_drawer_sym_clear",               nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room512_choice",               nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_drawer_alcohol_key": {
    name: "512호", roomId: "512", location: "512호 서랍장 - 알코올 솜 (가족사진)",
    bgm: null,
    choices: [
      { label: "서랍장을 더 살펴본다.", nextScene: "room512_drawer_sym_clear", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",     nextScene: "room512_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: "Item_family_on", // 수영장에서의 기억 (정보 획득)
  },
  "room512_door": {
    name: "512호", roomId: "512", location: "512호 문",
    bgm: null,
    choices: [
      { label: "문고리를 확인한다.", nextScene: "room512_door_knob", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.",  nextScene: "room512_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_door_knob": {
    name: "512호", roomId: "512", location: "512호 문 - 문고리",
    bgm: null,
    choices: [
      { label: "도구를 사용한다.",  nextScene: "room512_door_knob_notool", nextSceneWithItem: "room512_door_knob_key", requiredItem: "Item_key512" },
      { label: "방을 더 살펴본다.", nextScene: "room512_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_door_knob_notool": {
    name: "512호", roomId: "512", location: "512호 문 - 문고리 (틀림)",
    bgm: null,
    choices: [
      { label: "다른 도구를 사용한다.", nextScene: "room512_door_knob_notool", nextSceneWithItem: "room512_door_knob_key", requiredItem: "Item_key512" },
      { label: "방을 더 살펴본다.",     nextScene: "room512_choice",           nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "room512_door_knob_key": {
    name: "512호", roomId: "512", location: "512호 문 - 문고리 (열쇠)",
    bgm: null,
    sfx: "turning_a_lock3",
    choices: [
      { label: "문을 열고 나간다.", nextScene: "corridorF1_start", nextSceneWithItem: null, requiredItem: null },
      { label: "방을 더 살펴본다.", nextScene: "room512_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // 1층 복도
  // ───────────────────────────────
  "corridorF1_start": {
    name: "1층 복도", roomId: "F1", location: "1층 복도 중앙",
    bgm: null,
    choices: [
      { label: "벽을 살펴본다.",     nextScene: "corridorF1_wall",            nextSceneWithItem: null, requiredItem: null },
      { label: "512호를 살펴본다.", nextScene: "room512_choice",             nextSceneWithItem: null, requiredItem: null },
      { label: "엘리베이터로 향한다.", nextScene: "corridorF1_before_elevator", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorF1_choice": {
    name: "1층 복도", roomId: "F1", location: "1층 복도 중앙",
    bgm: null,
    choices: [
      { label: "벽을 살펴본다.",     nextScene: "corridorF1_wall",            nextSceneWithItem: null, requiredItem: null },
      { label: "512호를 살펴본다.", nextScene: "room512_choice",             nextSceneWithItem: null, requiredItem: null },
      { label: "엘리베이터로 향한다.", nextScene: "corridorF1_before_elevator", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorF1_wall": {
    name: "1층 복도", roomId: "F1", location: "1층 복도 벽",
    bgm: null,
    choices: [
      { label: "512호 앞으로 돌아간다.", nextScene: "corridorF1_choice", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorF1_before_elevator": {
    name: "1층 복도", roomId: "F1", location: "1층 복도 - 엘리베이터 앞",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorF1_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "512호 앞으로 돌아간다.", nextScene: "corridorF1_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "corridorF1_elevator": {
    name: "1층 복도", roomId: "F1", location: "1층 복도 - 엘리베이터",
    bgm: null,
    type: "elevator", floor: "F1",
    choices: [],
    cancelScene: "corridorF1_before_elevator",
    gainItem: null,
  },
  "corridorF1_elevator_up": {
    name: "1층 복도", roomId: "F1", location: "엘리베이터 내부",
    bgm: null, type: "elevator_inside", floor: "F1",
    choices: [], gainItem: null,
  },
  "corridorF1_arrive": {
    name: "1층 복도", roomId: "F1", location: "1층 복도 - 엘리베이터 - 도착",
    bgm: null,
    choices: [
      { label: "엘리베이터로 접근한다.", nextScene: "corridorF1_elevator", nextSceneWithItem: null, requiredItem: null },
      { label: "512호 앞으로 돌아간다.", nextScene: "corridorF1_choice",   nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },

  // ───────────────────────────────
  // 엔딩
  // ───────────────────────────────
  "ending_happy": {
    name: "함께 살아가다", roomId: "ending", location: "엔딩",
    type: "ending",
    endingId: "ending_happy",
    bgm: "E0150_Sorrow_Child_left_alone_Piano_Nylon_guitar_T70",
    choices: [],
    gainItem: null,
  },
  "ending_merry_bad": {
    name: "홀로 살아가다", roomId: "ending", location: "엔딩",
    type: "ending",
    endingId: "ending_merry_bad",
    bgm: "E0171_Sorrow_Time_remaining_Piano_Percussion_T65",
    choices: [],
    gainItem: null,
  },
  "ending_bad": {
    name: "나는 살인범이다", roomId: "ending", location: "엔딩",
    type: "ending",
    endingId: "ending_bad",
    bgm: "E0149_Sorrow_Falling_leaves_Piano_Cello_T75",
    choices: [],
    gainItem: null,
  },
  "ending_bad_a": {
    name: "익사", roomId: "ending", location: "엔딩",
    type: "ending",
    endingId: "ending_bad_a",
    bgm: "E0149_Sorrow_Falling_leaves_Piano_Cello_T75",
    subBgm: "kicking_water",
    choices: [
      { label: "처음부터 다시 되짚어보자", nextScene: "room301_start", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "ending_bad_b": {
    name: "독살", roomId: "ending", location: "엔딩",
    type: "ending",
    endingId: "ending_bad_b",
    bgm: "E0149_Sorrow_Falling_leaves_Piano_Cello_T75",
    subBgm: "heartbeats",
    choices: [
      { label: "처음부터 다시 되짚어보자", nextScene: "room301_start", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
  "ending_bad_c": {
    name: "추락", roomId: "ending", location: "엔딩",
    type: "ending",
    endingId: "ending_bad_c",
    bgm: "E0149_Sorrow_Falling_leaves_Piano_Cello_T75",
    choices: [
      { label: "처음부터 다시 되짚어보자", nextScene: "room301_start", nextSceneWithItem: null, requiredItem: null },
    ],
    gainItem: null,
  },
};

export default scenes;