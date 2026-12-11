// 가상 데이터 (연습용). 실제 계좌번호·개인정보 없음.
// daysAgo: 오늘로부터 며칠 전 거래인지. 화면에서 오늘 날짜 기준 실제 날짜로 변환한다.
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
    "balance": 500000,
    "transactions": []
  }
];
