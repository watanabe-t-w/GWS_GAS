const spsheet = SpreadsheetApp.getActiveSpreadsheet(); 

//アルコールチェッカーシステム
const SHEET_ID = "1TTK5CYVFWlh3JJKMmXZKL41EUg6qPDpsiJ0Uq73foJ4";
const alchkSpsheet = SpreadsheetApp.openById(SHEET_ID);

//アルコールチェッカーシステム(回答)
const ANSWER_ID = "1mrTi0ruRI5LpXgtLNm-oaVXw_NdkcnlcQkZ1_IjlkT8";
const answerSpsheet = SpreadsheetApp.openById(ANSWER_ID);

//管理スプレッドシード
const KANRI_ID = "1eX4YloBZwJpruQAYUmzpnGUDfaimYkuZoPktygqsbNQ";
const kanriSpsheet = SpreadsheetApp.openById(KANRI_ID);

//LOGスプレッドシード
const LOG_ID = "1qmJNN_tp865aBK2KLlvTRE7SPHDveKe1f50343qtMDI";
const logSpsheet = SpreadsheetApp.openById(LOG_ID);

//保存先GoogleドライブID
//顔画像
const honnin = "16JyGzhRGVYpmyLxB5BADPJxieuIgGsQWnRRPLwMajeduz0limvlxytPDMZisvU-cO4pFzGl8";
const HonImgFolder = DriveApp.getFolderById(honnin);
//アルコールチェッカー画像
const alcohol = "1HkjWwP4-8waNcxURxEA2KJh1wCkDW5U3WGClo8KL3eAvTf5bHmQXipg0wPtxdxc359RmZ_3B";
const ArcImgFolder = DriveApp.getFolderById(alcohol);

//アルコールチェッカー画像BK
//顔画像
//const honnin_bk = "1otUsqJpdplNoPEqw3MRK0pBNCQwht3II";
//const HonImgFolder_bk = DriveApp.getFolderById(honnin_bk);
//アルコールチェッカー画像
//const alcohol_bk = "1wrLW8ZpNoVw7wLHwMTPA1YRhOD-5gPue";
//const ArcImgFolder_bk = DriveApp.getFolderById(alcohol_bk);
const dfimageid = "1XI7o1sftrbEoRd7O0xqq37EtqTiaOa1Z";


const KAKUNIN = "道路交通法施行規則確認内容";
const kakuninSheet = alchkSpsheet.getSheetByName(KAKUNIN);

//const MAILADDRESS = "メールアドレス管理";
//const addressSheet = kanriSpsheet.getSheetByName(MAILADDRESS);

const KAKUNINSHA = "確認者管理";
const kakuninshaSheet = kanriSpsheet.getSheetByName(KAKUNINSHA);

const DRIVER = "運転者管理";
const driverSheet = kanriSpsheet.getSheetByName(DRIVER);

const SHIJI = "指示内容管理";
const shijiSheet = kanriSpsheet.getSheetByName(SHIJI);

const LOG_SHEET = "LOG";
const logSheet = logSpsheet.getSheetByName(LOG_SHEET);

const FORMANSWER = "フォームの回答 1";
const answerSheet = answerSpsheet.getSheetByName(FORMANSWER);

const KakuninForm = "https://script.google.com/a/macros/ksinet.co.jp/s/AKfycbzvU6M6wfENpbySyAyETqPLjTDKnZTzqL3ORB8Ax_XLKL5aGPePeczLp-JAU-7LVJCQ/exec";

const ChatURL = 'https://chat.googleapis.com/v1/spaces/AAAA8DKJ4ro/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=rNRZYSOp8AQBa3_qZ2eCrnUUnL5J-d6oR8SlaoWyUCw%3D';

const ChatThread = 'spaces/AAAA8DKJ4ro/threads/EjTbtVzzi0Q';




