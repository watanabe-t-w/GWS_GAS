const spsheet = SpreadsheetApp.getActiveSpreadsheet(); 

// 運転者確認記録表南支店_Format
const FORMAT_ID = "1riswuD9DcSvY7gTOQS_xt5IxxtoSZ8XnorTz13CRUbA";
const formatSpsheet = SpreadsheetApp.openById(FORMAT_ID);

// 運転者確認記録表_南支店
const KIROKU_ID = "1r9TMQM_Pm6jUckT6nDMMJ2YyeNupLuXINjqicZEo0P8";
const kirokuSpsheet = SpreadsheetApp.openById(KIROKU_ID);

const LOG = "LOG";
const logSheet = kirokuSpsheet.getSheetByName(LOG);

//アルコールチェッカーシステム_南支店
const SHEET_ID = "1VUdvcNmOVC8VkErZ_qU2BZ5S58p07DH5iGZieNk5F28";
const alchkSpsheet = SpreadsheetApp.openById(SHEET_ID);

const KAKUNIN = "道路交通法施行規則確認内容";
const kakuninSheet = alchkSpsheet.getSheetByName(KAKUNIN);

//管理ファイル_南支店スプレッドシード
const KANRI_ID = "1X-a-IuEfY8hbJ_mgVBREGvKbfCZ-77hGJPQHnY4l5Hg";
const kanriSpsheet = SpreadsheetApp.openById(KANRI_ID);

const DRIVER = "運転者管理";
const driverSheet = kanriSpsheet.getSheetByName(DRIVER);

// 保存先GoogleドライブID（アルコールチェッカー管理者フォルダ）
const DOC = "1rdOHVt4XfM-IaWWm5TfnMQp4tn8qTl-p";
const DocFolder = DriveApp.getFolderById(DOC);

// セル開始位置(行)
const Row_Str = 3;
const Row_Tochu = 28;
const Row_End = 53;
const rowCount = 23;

// セル位置(列)
// (所属部署),account,運転者,車両番号,確認者,確認時間,確認方法,酒気帯び有無,検知器使用の有無,検知器の値,指示事項,その他必要な事項
