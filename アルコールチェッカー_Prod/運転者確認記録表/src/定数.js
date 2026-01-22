const spsheet = SpreadsheetApp.getActiveSpreadsheet(); 

// 運転者確認記録表_Format
const FORMAT_ID = "1VUy_-b-IdKXrE27_ovFUKCp-2gD-wONpyLf9s20C9co";
const formatSpsheet = SpreadsheetApp.openById(FORMAT_ID);

// 運転者確認記録表
const KIROKU_ID = "1u65lPwVBTFAhi8b-mIvaQL3dmb6uyuexSHvGORY5uCE";
const kirokuSpsheet = SpreadsheetApp.openById(KIROKU_ID);

const LOG = "LOG";
const logSheet = kirokuSpsheet.getSheetByName(LOG);

//アルコールチェッカーシステム
const SHEET_ID = "1TTK5CYVFWlh3JJKMmXZKL41EUg6qPDpsiJ0Uq73foJ4";
const alchkSpsheet = SpreadsheetApp.openById(SHEET_ID);

const KAKUNIN = "道路交通法施行規則確認内容";
const kakuninSheet = alchkSpsheet.getSheetByName(KAKUNIN);

// 保存先GoogleドライブID（アルコールチェッカー管理者フォルダ）
const DOC = "1sz-6oOufq0RykcZdxfYtlNpsNyFZF5oc";
const DocFolder = DriveApp.getFolderById(DOC);

// セル開始位置(行)
const Row_Str = 3;
const Row_Tochu = 28;
const Row_End = 53;
const rowCount = 23;

// セル位置(列)
// (所属部署),account,運転者,車両番号,確認者,確認時間,確認方法,酒気帯び有無,検知器使用の有無,検知器の値,指示事項,その他必要な事項
