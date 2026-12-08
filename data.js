/* ============================================================
 *  경기고등학교 방송부(KHBS) 신입부원 최종 합격자발표 — 데이터 파일
 * ------------------------------------------------------------
 *  이 파일만 수정하면 실제 명단과 안내 문구로 바꿀 수 있습니다.
 *  · 아래 "지원자 명단"의 예시 데이터를 실제 명단으로 교체하세요.
 *  · 각 항목은 다음 형식입니다.
 *      { studentId: "학번", name: "이름", result: "pass" | "fail", part: "배정 파트" }
 *    - 조회할 때는 학번(5자리)과 이름을 모두 입력하며, 둘 다 일치해야 결과가 나옵니다.
 *    - result 가 "pass" 이면 합격, "fail" 이면 불합격으로 표시됩니다.
 *    - part 는 합격자에게만 표시됩니다. (불합격자는 비워 두세요)
 *  · 실제 학생의 개인정보를 넣기 전에 담당 교사의 확인을 받으세요.
 *  · 수정 후 저장하고, 같은 이름으로 GitHub에 올리면 1~2분 뒤 반영됩니다.
 * ============================================================ */

window.SITE_DATA = {

  /* ---- 사이트 기본 정보 ---- */
  meta: {
    school: "경기고등학교",
    club: "방송부",
    year: "2026학년도"
  },

  /* ---- 안내 박스 (조회 버튼 아래) ----
   * text 는 본문, sub 는 아래에 작게 붙는 덧붙임 줄입니다. sub 는 없어도 됩니다. */
  notices: [
    {
      text: "조회 시 <strong>학번(5자리 숫자)</strong>과 <strong>이름</strong>을 입력하여야 합니다.",
      sub: "학번은 입학 시 부여된 5자리 번호입니다. (예: 10101) 이름은 지원서에 기재한 이름을 입력해 주세요."
    },
    {
      text: "조회 결과는 개인정보 보호를 위해 별도로 저장되지 않습니다."
    },
    {
      text: "선발 결과에 대한 문의는 경기고등학교 방송부 인스타그램(<a class=\"notice-link\" href=\"https://www.instagram.com/khbs.official/\" target=\"_blank\" rel=\"noopener noreferrer\">@khbs.official</a>)으로 해 주시기 바랍니다."
    }
  ],

  /* ---- 지원자 명단 (예시 데이터) ----
   * 아래는 화면 확인용 예시입니다. 실제 명단으로 바꿔 주세요. */
  applicants: [
    { studentId: "10101", name: "김민준", result: "pass", part: "영상제작팀" },
    { studentId: "10205", name: "이서준", result: "pass", part: "아나운서팀" },
    { studentId: "10312", name: "최하은", result: "pass", part: "음향기술팀" },
    { studentId: "20104", name: "정우진", result: "pass", part: "영상제작팀" },
    { studentId: "10102", name: "박지호", result: "fail", part: "" },
    { studentId: "20108", name: "강예린", result: "fail", part: "" }
  ],

  /* ---- 결과 화면 문구 ---- */
  messages: {
    pass: {
      title: "합격을 축하합니다",
      lead: "지원자의 열정과 재능을 높이 평가하여,\n경기고등학교 방송부 신입부원으로 선발되었음을 알려드립니다.",
      notice: "향후 공지와 문의는 경기고등학교 방송부 인스타그램(<a class=\"notice-link\" href=\"https://www.instagram.com/khbs.official/\" target=\"_blank\" rel=\"noopener noreferrer\">@khbs.official</a>)을 확인해 주시기 바랍니다."
    },
    fail: {
      title: "선발 결과 안내",
      lead: "이번 경기고등학교 방송부 신입부원 선발에 지원해 주신 점 진심으로 감사드립니다.\n아쉽지만 이번 선발에서는 함께하지 못하게 되었습니다.",
      sub: "보내주신 관심과 성원에 다시 한 번 감사드리며,\n앞으로의 학교 생활에서 좋은 모습으로 만나 뵙기를 기대하겠습니다.",
      notice: "선발 결과에 대한 문의는 경기고등학교 방송부 인스타그램(<a class=\"notice-link\" href=\"https://www.instagram.com/khbs.official/\" target=\"_blank\" rel=\"noopener noreferrer\">@khbs.official</a>)으로 해 주시기 바랍니다."
    },
    notFound: {
      title: "조회 결과가 없습니다",
      sub: "입력하신 학번·이름이 명단과 일치하지 않거나,\n지원서 접수가 완료되지 않은 경우일 수 있습니다."
    }
  },

  /* ---- 우측 하단 "예시 학번" 안내 ----
   * 실제 명단을 넣은 뒤에는 showExamples 를 false 로 바꾸면 안내가 사라집니다. */
  showExamples: false,
  examples: {
    pass: ["10101", "10205"],
    fail: ["10102"]
  }
};
