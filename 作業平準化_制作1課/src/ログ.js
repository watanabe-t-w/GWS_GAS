// Error Log
function printError(error) {
  //LOGシート最終行を取得
  const spsheet = SpreadsheetApp.getActiveSpreadsheet();  // 23.11.16 mouri 追記
  const logSheet = spsheet.getSheetByName(LOG_SHEET); // 23.11.16 mouri 追記
  let logRowLastNo = logSheet.getLastRow();
  let startTime = Utilities.formatDate(new Date(), "JST", "yyyy/MM/dd HH:mm:ss");

  let log = "[名前] " + error.name + "," +
        "[場所] " + error.fileName + "(" + error.lineNumber + "行目)," +
        "[メッセージ]" + error.message + "," +      
        "[StackTrace]," + error.stack;
        
  logSheet.getRange(logRowLastNo + 1, 1).setValue(startTime);
  logSheet.getRange(logRowLastNo + 1, 2).setValue("error");
  logSheet.getRange(logRowLastNo + 1, 3).setValue(log);

  return "[名前] " + error.name + "\n" +
        "[場所] " + error.fileName + "(" + error.lineNumber + "行目)\n" +
        "[メッセージ]" + error.message + "\n" +      
        "[StackTrace]\n" + error.stack;
}

function debugprint(log) {
  // LOGシート最終行を取得
  let logRowLastNo = logSheet.getLastRow();
  let startTime = Utilities.formatDate(new Date(), "JST", "yyyy/MM/dd HH:mm:ss");
  logSheet.getRange(logRowLastNo + 1, 1).setValue(startTime);
  logSheet.getRange(logRowLastNo + 1, 2).setValue("debug");
  logSheet.getRange(logRowLastNo + 1, 3).setValue(log);
}
