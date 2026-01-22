const spsheet = SpreadsheetApp.getActiveSpreadsheet(); 

//アルコールチェッカーシステム_南支店
const SHEET_ID = "1VUdvcNmOVC8VkErZ_qU2BZ5S58p07DH5iGZieNk5F28";
const alchkSpsheet = SpreadsheetApp.openById(SHEET_ID);

//アルコールチェッカーシステム_南支店(回答)
const ANSWER_ID = "1jjfB4VsERJnBkPyhuWEuhuTxIP6BOuYL36lbuIdtxCE";
const answerSpsheet = SpreadsheetApp.openById(ANSWER_ID);

//管理ファイル_南支店スプレッドシード
const KANRI_ID = "1X-a-IuEfY8hbJ_mgVBREGvKbfCZ-77hGJPQHnY4l5Hg";
const kanriSpsheet = SpreadsheetApp.openById(KANRI_ID);

//LOG_南支店 スプレッドシード
const LOG_ID = "1maLLayDZf4BxlTdm5z_QDMZK8hfJYGjTrlI9JxOeaHc";
const logSpsheet = SpreadsheetApp.openById(LOG_ID);

//保存先GoogleドライブID
//顔画像
const honnin = "1iF8JLkSAaG3hApZMSJrDR_YcBr3bSuSaqCm7I5U03uFqIzGISCdDSNW243PGdyWmhhQtLdOe";
const HonImgFolder = DriveApp.getFolderById(honnin);
//アルコールチェッカー画像
const alcohol = "1BKrB7qXKp6Sqc2-rylGmsPfrtK3yGVafoN-KAjrjLvdwczE3LsYIDI73wuqR1-Btl7ji56CJ";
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

const KakuninForm = "https://script.google.com/a/macros/ksinet.co.jp/s/AKfycbwk-zn_U_IGOLnyR9zA7A9O64naJeb5riX8lXbljspCIh1-T_535YJqesU7OwKWLMRN/exec";

const ChatURL = 'https://chat.googleapis.com/v1/spaces/AAAAx70KT64/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=ldnwba-evvv3aBTfYsHr9D8LPQJk4hGpLL1qpNRv61k'
const ChatThread = 'spaces/AAAAx70KT64/threads/1zHJ9NC2D7k';


