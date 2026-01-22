const spsheet = SpreadsheetApp.getActiveSpreadsheet(); 

// test用スプレッドシード
//アルコールチェッカーシステム
const SHEET_ID = "1981VNsddvvM_ZM69aMtzmvysiwsA-QYkVcefHa_VpaM";
const alchkSpsheet = SpreadsheetApp.openById(SHEET_ID);

//アルコールチェッカーシステム(回答)
const ANSWER_ID = "1uPxRNgKNf31yWiH60-nRdoml1mJ_d3tjEd3fZRoOhvs";
const answerSpsheet = SpreadsheetApp.openById(ANSWER_ID);

//管理スプレッドシード
const KANRI_ID = "1eX4YloBZwJpruQAYUmzpnGUDfaimYkuZoPktygqsbNQ";
const kanriSpsheet = SpreadsheetApp.openById(KANRI_ID);

//LOGスプレッドシード
const LOG_ID = "1qmJNN_tp865aBK2KLlvTRE7SPHDveKe1f50343qtMDI";
const logSpsheet = SpreadsheetApp.openById(LOG_ID);

//保存先GoogleドライブID test用 マイドライブ\GAS\W_アルコールチェッカーシステム\SV_アルコールチェッカーシステム (File responses)
//顔画像
const honnin = "1HQRR5pBQO6Hfstv2U33xG-3D4q59tgpOeY-uu5OPGRgoS3x3On6cVtoypMhDkCcKdHwAz5g1";
const HonImgFolder = DriveApp.getFolderById(honnin);
//アルコールチェッカー画像
const alcohol = "1rD4yla13uvdNwIsH0Cfw14ytD8i926sEMI3fP0GY5Bl0CDYUdXR_q9z1ZtLFmejXbklFapMf";
const ArcImgFolder = DriveApp.getFolderById(alcohol);

const dfimageid = "1XI7o1sftrbEoRd7O0xqq37EtqTiaOa1Z";
const KAKUNIN = "道路交通法施行規則確認内容";
const kakuninSheet = alchkSpsheet.getSheetByName(KAKUNIN);

const MAILADDRESS = "メールアドレス管理";
const addressSheet = kanriSpsheet.getSheetByName(MAILADDRESS);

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

const KakuninForm = "https://script.google.com/a/macros/ksinet.co.jp/s/AKfycbxBrEbIG0WGW5Olwu2d6uXqs0ubJ9vsVTCGhU0zoAWlQb8telZHxzaex7KeEEXtJiej/exec";
const ChatURL = 'https://chat.googleapis.com/v1/spaces/AAAAavWq9j4/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=3R2L9lCHrq3-942fOuKzY0EVVB5pAj_27_VsS4SvaLM';

const ChatThread = 'spaces/AAAAavWq9j4/threads/63VN45t4SrI';

