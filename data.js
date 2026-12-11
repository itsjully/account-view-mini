// 가상 데이터 (연습용). 실제 계좌번호·개인정보 없음.
// daysAgo: 오늘로부터 며칠 전 거래인지. 화면에서 오늘 날짜 기준 실제 날짜로 변환한다.
// monthsAgo + daysOffset: 조회 기간 경계 테스트용. "N개월 전 같은 날"(조회 시작일)에서
//   daysOffset일 더 이전 날짜. 예) monthsAgo 1, daysOffset 0, time "00:00" = 1개월 조회 시작 시각.
// balance: 현재 잔액. 거래 후 잔액은 app.js에서 이 값으로부터 거꾸로 계산한다.
const ACCOUNTS = [
  {
    "id": "acc-1",
    "productName": "연습 입출금통장",
    "accountNumber": "000-00-000001",
    "balance": 7432100,
    "transactions": [
      { "daysAgo": 0,  "time": "08:41", "description": "편의점",        "type": "withdrawal", "amount": 4800 },
      { "daysAgo": 2,  "time": "12:30", "description": "점심식사",      "type": "withdrawal", "amount": 9500 },
      { "daysAgo": 5,  "time": "18:20", "description": "이체입금",      "type": "deposit",    "amount": 150000 },
      { "daysAgo": 9,  "time": "07:55", "description": "교통카드 충전", "type": "withdrawal", "amount": 50000 },
      { "daysAgo": 14, "time": "10:00", "description": "관리비",        "type": "withdrawal", "amount": 182300 },
      { "daysAgo": 25, "time": "09:00", "description": "급여",          "type": "deposit",    "amount": 3000000 },
      { "daysAgo": 27, "time": "20:15", "description": "온라인쇼핑",    "type": "withdrawal", "amount": 67900 },
      { "daysAgo": 40, "time": "11:11", "description": "예금이자",      "type": "deposit",    "amount": 1234 },
      { "daysAgo": 48, "time": "15:40", "description": "통신요금",      "type": "withdrawal", "amount": 55000 },
      { "daysAgo": 55, "time": "09:00", "description": "급여",          "type": "deposit",    "amount": 3000000 },
      { "daysAgo": 70, "time": "13:05", "description": "카페",          "type": "withdrawal", "amount": 6500 }
    ]
  },
  {
    "id": "acc-2",
    "productName": "연습 정기적금",
    "accountNumber": "000-00-000002",
    "balance": 1200000,
    "transactions": [
      { "daysAgo": 40, "time": "09:30", "description": "적금 자동이체", "type": "deposit", "amount": 300000 },
      { "daysAgo": 70, "time": "09:30", "description": "적금 자동이체", "type": "deposit", "amount": 300000 }
    ]
  },
  {
    "id": "acc-3",
    "productName": "연습 비상금통장",
    "accountNumber": "000-00-000003",
    "balance": 1234568390000,
    "transactions": [
      { "daysAgo": 5, "time": "14:00", "description": "대량 입금", "type": "deposit", "amount": 1234567890000 },
      { "monthsAgo": 1, "daysOffset": 0, "time": "00:00", "description": "경계: 1개월 시작 시각", "type": "deposit",    "amount": 100000 },
      { "monthsAgo": 1, "daysOffset": 1, "time": "23:59", "description": "경계: 1개월 직전",      "type": "withdrawal", "amount": 50000 },
      { "monthsAgo": 3, "daysOffset": 0, "time": "00:00", "description": "경계: 3개월 시작 시각", "type": "deposit",    "amount": 200000 },
      { "monthsAgo": 3, "daysOffset": 1, "time": "23:59", "description": "경계: 3개월 직전",      "type": "deposit",    "amount": 200000 }
    ]
  },
  {
    "id": "acc-4",
    "productName": "연습 생활비통장",
    "accountNumber": "000-00-000004",
    "balance": 0,
    "transactions": [
      { "daysAgo": 3,  "time": "10:20", "description": "카드대금", "type": "withdrawal", "amount": 120000 },
      { "daysAgo": 10, "time": "09:05", "description": "이체입금", "type": "deposit",    "amount": 120000 },
      { "daysAgo": 20, "time": "08:30", "description": "자동이체", "type": "withdrawal", "amount": 30000 },
      { "daysAgo": 22, "time": "17:45", "description": "이체입금", "type": "deposit",    "amount": 30000 }
    ]
  },
  {
    "id": "acc-5",
    "productName": "연습 미사용통장",
    "accountNumber": "000-00-000005",
    "balance": 10000,
    "transactions": []
  }
];
