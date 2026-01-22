//デバッグ用パラメータ作成
function debugDoGet(){
    var date = new Date();
    var strFilename = "運転者確認記録表 南支店 ";
        strFilename += Utilities.formatDate(date, "JST", "yyyy年MM月");
    var strsheetname = Utilities.formatDate(date, "JST", "dd日");
    var rtndata = "";

    // 月次スプレッドシート作成
    var strfileid = get_fileid(strFilename);
    if (!strfileid){
      copySpreadsheet(strFilename);
    }

    // 日時シート作成
    var strfileid = get_fileid(strFilename);
    if (strfileid){
      if (!isSheetExists(strfileid,strsheetname)){
        //console.log([strFilename,strfileid,strsheetname]);
        copySheet(strfileid,strsheetname);
      }
    }
    rtndata = strfileid;
}

//--------------------------------------------------
// 日時処理
//--------------------------------------------------
function nichiji() {
  try{
    // 日時シート作成
    var fileid = Create_DateSheet();
    if(fileid == ""){
      return true;
    }

    //（sheet:日時シート）
    var date = new Date();
    date.setDate(date.getDate() - 1);
    var strdate = Utilities.formatDate(date, "JST", "yyyy/MM/dd");
    var strsheetname = Utilities.formatDate(date, "JST", "dd日");
    const dateSpsheet = SpreadsheetApp.openById(fileid);
    const dateSheet = dateSpsheet.getSheetByName(strsheetname);
    let dateLastRow = dateSheet.getLastRow();
    dateLastRow = dateLastRow + 2;  //空白+予備
    let valuesd = dateSheet.getRange(1, 1, dateLastRow, 4).getValues();

    //（sheet:アルコールチェッカーシステム）
    let alchkLastRow = kakuninSheet.getLastRow();
    let values = kakuninSheet.getRange(2, 1, alchkLastRow-1, 17).getValues();

    // 対象データ：確認日時:本日分、電話での確認:OK、酒気帯び有無の確認:OK
    // 降順 実施日がstrdate日付以前になればBreak
    for (let i = values.length - 1; i >= 0; i--) {
      // 実施日チェック
      var Jishidate = "";
      if (values[i][6]!=""){
        Jishidate = Utilities.formatDate(values[i][6], "JST", "yyyy/MM/dd");
      }
      if (Jishidate!=""){
        if (strdate > Jishidate){
          break;
        }
      }

      // セットデータチェック
      var kakunintime = "";
      if (values[i][15]!=""){
        kakunintime = Utilities.formatDate(values[i][15], "JST", "yyyy/MM/dd HH:mm:ss");
        values[i][15] = Utilities.formatDate(values[i][15], "JST", "yyyy/MM/dd");
      }
      if (strdate == values[i][15] && values[i][9] == "OK" && values[i][10] == "OK"){
        // セットデータ
        var rs = 0;
        if (values[i][5] == "乗車前確認"){
          rs = Row_Str;
        }else if(values[i][5] == "乗車途中確認"){
          rs = Row_Tochu;
        }else if(values[i][5] == "乗車終了確認"){
          rs = Row_End;
        }

        //運転者account Key
        var row = 0;
        var cnt = 0;
        for(var r = rs-1;r<valuesd.length;r++){
          if (cnt > rowCount-1){
            break;
          }

          if(values[i][3] == valuesd[r][1]){
            row = r+1;
            break;
          } 
          cnt++;
        }

        //車両ナンバー Key
        /*
        var cnt = 0;
        if (row == 0){
          for(var r = rs-1;r<valuesd.length;r++){
            if (cnt > rowCount-1){
              break;
            }

            if(values[i][4] == valuesd[r][3]){
              row = r+1;
              break;
            } 
            cnt++;
          }
        }
        */

        //その他にセット
        var cnt = 0;
        if (row == 0){
          // 運転者確認記録表
          let dateLastRow = dateSheet.getLastRow();
          let valuesd = dateSheet.getRange(1, 1, dateLastRow, 5).getValues();
          for(var r = rs-1;r<valuesd.length;r++){
            if (cnt > rowCount-1){
              break;
            }

            //console.log(valuesd[r]);
            if(valuesd[r][2] == "" && valuesd[r][3] == "" && valuesd[r][4] == ""){
              row = r+1;
              //console.log(row);
              break;
            } 
            cnt++;
          }
        }

        //例外 欄外にセット
        if (row == 0){
          // 運転者確認記録表
          let dateLastRow = dateSheet.getLastRow();
          let valuesd = dateSheet.getRange(1, 1, dateLastRow, 5).getValues();
          for(var r = valuesd.length+1;r<valuesd.length+100;r++){
            if(valuesd[r][3] == ""){
              row = r+1;
              //console.log(row);
              break;
            } 
            cnt++;
          }
        }
        
        var strShuki = "";
        if (values[i][10] == "OK"){
          strShuki = "無"
        }
        if (values[i][10] == "NG"){
          strShuki = "有"
        }

        var strKenchiki = "無";
        if (values[i][7].indexOf('アルコール検知器') != -1) {
          strKenchiki = "有"
        }

        // 確認者 代理確認者があれば代理確認者
        var strKakuninsha = values[i][0];
        if (values[i][16]!=""){
          strKakuninsha = values[i][16];
        }

        //運転者 スプレッドシートのFormat値を使用
        // 最終投稿をセットする
        var value = dateSheet.getRange(row, 5).getValue();
        if (value == ""){
        //console.log(i,value);
          //所属部署
          var busho = get_busho(values[i][3]);
          value = dateSheet.getRange(row, 1).getValue();
          if (value != busho){
            dateSheet.getRange(row, 1).setValue(busho);
          }
          //運転者
          dateSheet.getRange(row, 3).setValue(values[i][2]);
          //車両番号
          dateSheet.getRange(row, 4).setValue(values[i][4]);
          //確認者
          dateSheet.getRange(row, 5).setValue(strKakuninsha);
          //確認時間
          dateSheet.getRange(row, 6).setValue(kakunintime);
          //確認方法
          dateSheet.getRange(row, 7).setValue(values[i][7]);
          //酒気帯び有無
          dateSheet.getRange(row, 8).setValue(strShuki);
          //検知器使用の有無
          dateSheet.getRange(row, 9).setValue(strKenchiki);
          //検知器の値
          dateSheet.getRange(row, 10).setValue(values[i][8]);
          //指示事項
          dateSheet.getRange(row, 11).setValue(values[i][11]);
          //その他必要な事項
          dateSheet.getRange(row, 12).setValue(values[i][12]);
        }
      }
    }

  }
  catch(error) {
    console.error(printError(error));
  }
}

// 日付データ有無
function datacheck() {
  try{
    var date = new Date();
    date.setDate(date.getDate() - 1);
    var strdate = Utilities.formatDate(date, "JST", "yyyy/MM/dd");
    var rtndata = false;

    //（sheet:アルコールチェッカーシステム）
    let alchkLastRow = kakuninSheet.getLastRow();
    let values = kakuninSheet.getRange(2, 1, alchkLastRow-1, 17).getValues();

    for (let i = values.length - 1; i >= 0; i--) {
      // 実施日チェック
      var Jishidate = "";
      if (values[i][6]!=""){
        Jishidate = Utilities.formatDate(values[i][6], "JST", "yyyy/MM/dd");
      }
      if (Jishidate!=""){
        if (strdate > Jishidate){
          break;
        }
      }

      if(Jishidate == strdate){
        rtndata = true;
        break;
      }
    }

    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// 日時シート作成
//--------------------------------------------------
function Create_DateSheet() {
  try{
    var date = new Date();
    date.setDate(date.getDate() - 1);
    var strFilename = "運転者確認記録表 南支店 ";
        strFilename += Utilities.formatDate(date, "JST", "yyyy年MM月");
    var strsheetname = Utilities.formatDate(date, "JST", "dd日");
    var rtndata = "";

    // 月次スプレッドシート作成
    var strfileid = get_fileid(strFilename);
    if (!strfileid){
      copySpreadsheet(strFilename);
    }

    // 日時シート作成
    if (datacheck()){
      var strfileid = get_fileid(strFilename);
      if (strfileid){
        if (!isSheetExists(strfileid,strsheetname)){
          //console.log([strFilename,strfileid,strsheetname]);
          copySheet(strfileid,strsheetname);
        }
      }
      rtndata = strfileid;
    }
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// シート名チェック
//--------------------------------------------------
function isSheetExists(pfileid,psheetName) {
  var spreadSheet = SpreadsheetApp.openById(pfileid);
  let allSheets = spreadSheet.getSheets();
  for(var i = 0; i < allSheets.length; i++) {
    if(psheetName === allSheets[i].getName()){
      return true;
    } 
  }
  return false;
}

//--------------------------------------------------
// ファイルID取得 (DOCフォルダー内)
//--------------------------------------------------
function get_fileid(pfilename){
  try{
    var rtndata = "";

    //フォルダ内のすべてのファイルを取得
    const filetype = "application/vnd.google-apps.spreadsheet"; //ファイルタイプを指定
    const files = DocFolder.getFilesByType(filetype);

    //各ファイルごとに出力
    while(files.hasNext()){
      let file = files.next();

      let fileName = file.getName();
      let fileId = file.getId();
      let fileURL = file.getUrl();
      if (fileName == pfilename){
        //console.log([fileName,fileId,fileURL]);
        rtndata = fileId;
        break;
      }
    }
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// スプレッドのシートコピー（sheet:運転者確認記録表_Format)
//--------------------------------------------------
function copySheet(pfileid,psheetname) {
  try{
    var destSpreadsheet = SpreadsheetApp.openById(pfileid);
    var FORMAT = "Format";
    var formatSheet = destSpreadsheet.getSheetByName(FORMAT);
    var destSheet = formatSheet.copyTo(destSpreadsheet);
    destSheet.setName(psheetname);
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// スプレッドシートコピー（sheet:運転者確認記録表_Format)
//--------------------------------------------------
function copySpreadsheet(pfilename) {
  try{
    var file = DriveApp.getFileById(FORMAT_ID);
    var newFile = file.makeCopy(pfilename, DocFolder);
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// 月末トリガー
//--------------------------------------------------
function trigger(){
  try{
    date = new Date();
    date.setDate(date.getDate()+1);
    if (date.getDate() === 1){
      // 月次スプレッドシート作成
      var strFilename = "運転者確認記録表 南支店 ";
      strFilename += Utilities.formatDate(date, "JST", "yyyy年MM月");
      
      var strfileid = get_fileid(strFilename);
      if (!strfileid){
        copySpreadsheet(strFilename);
      }
    };
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// 部署取得（sheet:運転者管理）
//--------------------------------------------------
function get_busho(pacount){
  try{
    let driverLastRow = driverSheet.getLastRow();
    let values = driverSheet.getRange(2, 1, driverLastRow-1, 4).getValues();
    var rtndata = "";

    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][2]){
        rtndata = values[i][0];
        break;
      }
    }
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}