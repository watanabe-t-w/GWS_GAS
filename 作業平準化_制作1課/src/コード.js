//デバッグ用パラメータ作成
function debugDoGet(){
  //const a = Delete_Blankrows();
  //const a = set_list(0,1);
  //const b = set_list_p1(2,3,0,"0070");
  //const c = set_list_p2(8,9,0,"0070",2,"0520");

  const a = get_shijisho('2304','0063')
  //const a = doGet(e);
  //const a = openSidebar();

  //var sdate = "2023-02-05";
  //var insertsdate = Utilities.formatDate(new Date(sdate + " 00:00:00"), "JST", "yyyy/MM/dd");       //出校予定日
  //console.log(insertsdate)
}


//--------------------------------------------------
// 空行削除（sheet:依頼リスト）
//--------------------------------------------------
function Delete_Blankrows(){
  try{
    let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
    let iraiSheet = sagyolevelingSpsheet.getSheetByName(IRAI);
    let iraiLastRow = iraiSheet.getLastRow();

    for(var i=2; i<=iraiLastRow; i++){
      var value = iraiSheet.getRange(i,1).getValue();
      if(value==""){
        iraiSheet.deleteRow(i);

        //1行削除 後処理
        i-=1;
        iraiLastRow-=1;
      }
    }
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// カーソル行に色を付ける（sheet:依頼リスト）
//--------------------------------------------------
/*
function onSelectionChange(e) {
  const range = e.range;
  var row = range.getRow();
  var col = range.getColumn();

  if (row<=1){return}

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheetname = ss.getSheetName();
  if (sheetname == IRAI){
    var sheet = ss.getSheetByName(IRAI);    
    sheet.getRange(1, 1, 100, 100).setBackground(null);
    
    var val = sheet.getRange(row, 1).getValue();
    if (val != ""){
      sheet.getRange(row,1,1,11).setBackground('#b7e1cd');
    }
  }  

}
*/

//--------------------------------------------------
// メニューバーに追加
//--------------------------------------------------
function createMenu() {  
  let activeacount = Session.getActiveUser().getUserLoginId();
  let kbn = get_acountkbn(activeacount);

  SpreadsheetApp.getUi()
      .createMenu("サイドバー")
      .addItem("指示書情報入力フォーム", "openSidebar")
      .addItem("立候補フォーム", "openSidebar_entry")
      .addItem("作業進捗入力フォーム", "openSidebar_progress")  // 23.11.16 mouri 追加
      .addToUi();

  if (kbn == "投稿者"){
    var a = openSidebar();
  } else {
    var a = openSidebar_entry();
  }     
}

//--------------------------------------------------
// サイドバー
//--------------------------------------------------
function openSidebar() {
//--------------------------------------------------
// 23.11.16 mouri 追加
// 依頼シートをアクティブにする
  let activeacount = Session.getActiveUser().getEmail();
  let kbn = get_acountkbn(activeacount);
  if (kbn !== "投稿者"){
    Browser.msgBox("投稿者以外の方は操作できません。", Browser.Buttons.OK);
    return;
  }
  
  let sheet = SpreadsheetApp.getActiveSpreadsheet();
  let sh = sheet.getSheetByName(IRAI);
  sh.activate();
//--------------------------------------------------

  var sidebar = HtmlService
              .createTemplateFromFile('shijisho')
              .evaluate()
              .setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .setTitle('指示書情報入力フォーム')
  SpreadsheetApp.getUi().showSidebar(sidebar);
}

function openSidebar_entry() {
//--------------------------------------------------
// 23.11.16 mouri 追加
  let sheet = SpreadsheetApp.getActiveSpreadsheet();
  let sh = sheet.getSheetByName(IRAI);
  sh.activate();
//--------------------------------------------------

  var sidebar = HtmlService
              .createTemplateFromFile('entry')
              .evaluate()
              .setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .setTitle('立候補フォーム')
  SpreadsheetApp.getUi().showSidebar(sidebar);
}

//--------------------------------------------------
// 23.11.16 mouri 追加
function openSidebar_progress() {
  let activeacount = Session.getActiveUser().getEmail();
  let ret = isProgressUser(activeacount);
  if (ret == "") {
    Browser.msgBox("進捗表利用者以外の方は操作できません。\\n利用を希望する方はメンバー管理シートにカラーコードを設定してください。", Browser.Buttons.OK);
    return;
  }

  let sheet = SpreadsheetApp.getActiveSpreadsheet();
  let sh = sheet.getSheetByName(SINCHOKU);
  sh.activate();
  let sidebar = HtmlService
              .createTemplateFromFile('progress')
              .evaluate()
              .setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .setTitle('作業進捗入力フォーム')
  SpreadsheetApp.getUi().showSidebar(sidebar);
}
//--------------------------------------------------


//--------------------------------------------------
// shojisho.html(指示書情報入力フォーム)
//--------------------------------------------------
function get_shijisho(strym,strno){
  let rtndata = [];
  let sdata = importcsv();
  let rtndatak = [];
  let kdata = importcsvk();
  let sdate = "";
  let stime = "";
  let sdatetime = "";

  //D指示書
  for(var i = 0;i<sdata.length;i++){
    var sno = sdata[i][0].substring(2,6) + sdata[i][1];
    if (strym + strno == sno) {
      //D校正内容
      //console.log(kdata.length);
      for(var k = 0;k<kdata.length;k++){
        var snok = kdata[k][0].substring(2,6) + kdata[k][1];
        if (strym + strno == snok) {
          //console.log(kdata[k][2] );
          if (kdata[k][2] != "") {
            sdate = kdata[k][2].substring(0,4) + "-" + kdata[k][2].substring(4,6) + "-" + kdata[k][2].substring(6,8);
          }
          if (kdata[k][3] != "") {
            stime = kdata[k][3].substring(0,2) + ":" + kdata[k][3].substring(2,4);
          }
          break;
        }
      }

      if (sdate!=""){
        if (stime==""){
          stime = "00:00";
        }
        sdatetime = sdate + " " + stime + ":00";
      }

      rtndata.push([sdata[i][0],sdata[i][1],sdata[i][2],sdata[i][3],sdata[i][4],sdata[i][5],sdata[i][6],sdatetime]);
      console.log(rtndata);
      break;
    }
  }
  return JSON.stringify(rtndata);
}

// D指示書.csv データ取込 
function importcsv(){
  try{
    let KSSCSVFolder = DriveApp.getFolderById(KSSCSV);
    let files = KSSCSVFolder.getFilesByType('text/csv');
    let csvData = [];
    let rt = [];

    while (files.hasNext()) {
      let file = files.next();
      if (file.getName()==ShijishoFilename){
        let tsv = file.getBlob().getDataAsString('sjis');
        let tsvFormated = tsv.replace(/¥/g, '').replace(/,/g, '');
        let ary = tsvFormated.split('\n');
        for (let element of ary) {
          csvData.push(element.split('\t'))
        }

        //console.log(csvData.length);
        for(var i = 0;i<csvData.length;i++){
          // 指示書年月 数字6桁 check
          if (csvData[i][0] != null || csvData[i][0] != ""){
            if (!csvData[i][0].match(/\d{6}/)) {
              //console.log(csvData[i][0]);
              continue;
            }
          }
          
          // 指示書番号 数字4桁 check
          if (csvData[i][1] != null || csvData[i][1] != ""){
            if (!csvData[i][1].match(/\d{4}/)) {
              //console.log(csvData[i][1]);
              continue;
            }
          }

          /* 作業種別から作業内容に変更
          //作業種別(作業種別名称_前1,作業種別名称_後1,作業種別名称_後2,作業種別名称_媒体,作業種別名称_WM区分)
          var strssbt = csvData[i][27];
          if (csvData[i][29]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][29];
          }
          if (csvData[i][31]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][31];
          }
          if (csvData[i][33]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][33];
          }
          if (csvData[i][35]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][35];
          }
          */

          //作業内容(作業内容名称1,作業内容名称2,作業内容名称3,作業内容名称4,作業内容名称5)
          var strssbt = csvData[i][37];
          if (csvData[i][39]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][39];
          }
          if (csvData[i][41]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][41];
          }
          if (csvData[i][43]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][43];
          }
          if (csvData[i][45]!=""){
            if (strssbt!=""){strssbt += " "}
            strssbt += csvData[i][45];
          }

          //指示書年月,指示書番号,得意先名称,品名,ページ数,出稿予定,作業内容
          rt.push([csvData[i][0],csvData[i][1],csvData[i][16],csvData[i][22],csvData[i][58],csvData[i][50],strssbt]);
        }
 
      }
    }

    return rt;
  }
  catch(error) {
    console.error(printError(error));
  }
}

// D校正内容.csv データ取込 
function importcsvk(){
  try{
    let KSSCSVFolder = DriveApp.getFolderById(KSSCSV);
    let files = KSSCSVFolder.getFilesByType('text/csv');
    let csvData = [];
    let rt = [];

    while (files.hasNext()) {
      let file = files.next();
      if (file.getName()==KoseinaiyoFilename){
        let tsv = file.getBlob().getDataAsString('sjis');
        let tsvFormated = tsv.replace(/¥/g, '').replace(/,/g, '');
        let ary = tsvFormated.split('\n');
        for (let element of ary) {
          csvData.push(element.split('\t'))
        }

        //console.log(csvData.length);
        for(var i = 0;i<csvData.length;i++){
          // 指示書年月 数字6桁 check
          if (csvData[i][0] != null || csvData[i][0] != ""){
            if (!csvData[i][0].match(/\d{6}/)) {
              //console.log(csvData[i][0]);
              continue;
            }
          }
          
          // 指示書番号 数字4桁 check
          if (csvData[i][1] != null || csvData[i][1] != ""){
            if (!csvData[i][1].match(/\d{4}/)) {
              //console.log(csvData[i][1]);
              continue;
            }
          }

          //指示書年月,指示書番号,出校予定日,出校時間,回数
          rt.push([csvData[i][0],csvData[i][1],csvData[i][5],csvData[i][6],csvData[i][4]]);
        }
 
      }
    }

    return rt;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// shijisho.html
//--------------------------------------------------
function doSubmitAjax(req) {
  //権限チェック
  let activeacount = Session.getActiveUser().getUserLoginId();
  let kbn = get_acountkbn(activeacount);

  if (kbn != "投稿者"){
    Browser.msgBox("投稿者以外の方操作できません。", Browser.Buttons.OK);
    return false;
  }   

    const params = req.parameters;
    const resObj = {};
    insertRecord(params);
    return resObj;
}
function insertRecord(param){
  let activeacount = Session.getActiveUser().getUserLoginId();
  let user = get_acountname(activeacount);
  let group = get_acountG(activeacount);
  let time = Utilities.formatDate(new Date(), "JST", "yyyy/MM/dd HH:mm:ss");
  const data = [[
    param.Fsjsym,
    param.Fsjsno,
    param.Ftokuisakinm,
    param.Fhinnm,
    param.Fpage,
    param.Fsdate,
    param.Fsize,
    param.Fnaiyo,
    param.Fbiko,
    param.Fpoint,
    param.Fsvsjs
  ]];

  //スプレッドシートに書きこむAPI
  try {
    let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
    let iraiSheet = sagyolevelingSpsheet.getSheetByName(IRAI);
    let iraiLastRow = iraiSheet.getLastRow();
    let insertsjs = "";
    let inserttokuisakinm = "";
    let inserthinnm  = "";
    let insertpage = "";
    let insertsdate = "";
    let insertsize = "";
    //let insertshubetsu = "";
    let insertnaiyo = "";
    let insertbiko = "";
    let insertpoint = "";
    if (data[0]){
      insertsjs = data[0][0] + "-" + data[0][1];  //指示書番号
      inserttokuisakinm = data[0][2]; //得意先
      inserthinnm = data[0][3];       //品名
      insertpage = data[0][4];        //ページ数
      if (data[0][5]!=""){
        insertsdate = Utilities.formatDate(new Date(data[0][5]), "JST", "yyyy/MM/dd HH:mm:ss");       //出校予定日
      } 
      insertsize = data[0][6];        //用紙サイズ
      //insertshubetsu  = data[0][7];   //作業種別
      insertnaiyo  = data[0][7];      //作業内容
      insertbiko = data[0][8];        //備考
      insertpoint = data[0][9];        //ポイント
    }

    //指示書重複チェック
    if (iraiLastRow>1){
      var values = iraiSheet.getRange(2, 1, iraiLastRow-1, 1).getValues();
      for(var i = 0;i<values.length;i++){
        if (insertsjs == values[i][0]){
          Browser.msgBox("この指示書番号は依頼リスト登録済みです。", Browser.Buttons.OK);
          return false;
          break;
        }
      }
    }

    let kanryoSheet = sagyolevelingSpsheet.getSheetByName(KANRYO);
    let kanryoLastRow = kanryoSheet.getLastRow();
    if (kanryoLastRow>1){
      var values = kanryoSheet.getRange(2, 1, kanryoLastRow-1, 1).getValues();
      for(var i = 0;i<values.length;i++){
        if (insertsjs == values[i][0]){
          Browser.msgBox("この指示書番号は完了済みです。", Browser.Buttons.OK);
          return false;
          break;
        }
      }      
    }

    iraiSheet.getRange(iraiLastRow + 1, 1).setValue(insertsjs);
    iraiSheet.getRange(iraiLastRow + 1, 2).setValue(inserttokuisakinm);
    iraiSheet.getRange(iraiLastRow + 1, 3).setValue(inserthinnm);
    iraiSheet.getRange(iraiLastRow + 1, 4).setValue(insertpage);
    iraiSheet.getRange(iraiLastRow + 1, 5).setValue(insertsdate);
    iraiSheet.getRange(iraiLastRow + 1, 6).setValue(insertsize);
    //iraiSheet.getRange(iraiLastRow + 1, 7).setValue(insertshubetsu);
    iraiSheet.getRange(iraiLastRow + 1, 7).setValue(insertnaiyo);
    iraiSheet.getRange(iraiLastRow + 1, 8).setValue(insertbiko);
    iraiSheet.getRange(iraiLastRow + 1, 9).setValue(insertpoint);
    iraiSheet.getRange(iraiLastRow + 1, 10).setValue(group);
    iraiSheet.getRange(iraiLastRow + 1, 11).setValue(time);

    // 通知Chat
    let body = user + "さんが 指示書番号:" + insertsjs + " を通知しました。\n\n";
    body += "https://docs.google.com/spreadsheets/d/" + SHEET_ID +  "/edit#gid=0?usp=share_link";
    body += "&p1=entry";
    googlechatSend(body,chaturl,chatthread);

    Browser.msgBox("指示書番号：" + insertsjs + " を登録しました。", Browser.Buttons.OK);
    return true;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// entry.html(立候補入力フォーム)
//--------------------------------------------------
function doSubmitAjax_entry() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetname = ss.getSheetName();
    if (sheetname != IRAI){
      Browser.msgBox("立候補する場合は、依頼リストのシートを開いてください。", Browser.Buttons.OK);
      return false;      
    }  

    const activeacount = Session.getActiveUser().getUserLoginId();
    let user = get_acountname(activeacount);
    let time = Utilities.formatDate(new Date(), "JST", "yyyy/MM/dd HH:mm:ss");

    //アクティブなスプレッドシートのシートを取得する
    let mySheet = SpreadsheetApp.getActiveSheet();
    let myActiveCell = mySheet.getActiveCell();
    let selectedRow = myActiveCell.getRow();
    let val = mySheet.getRange(selectedRow,1).getValue();
    const regex = /^[0-9]{4}-[0-9]{4}$/;
    if (!regex.test(val)){
      Browser.msgBox("立候補したい指示書の行を選択してください。", Browser.Buttons.OK);
      return false;
    }

    // 排他処理
    var lock = LockService.getScriptLock();
    //3秒間他の処理が終わるのを待ち
    if (lock.tryLock(3000)) { 
      let values = mySheet.getRange(selectedRow, 1, 1, 11).getValues();
      let sjs = values[0][0];       //指示書番号
      let tokuisaki = values[0][1]; //得意先
      let hinmei = values[0][2];    //品名
      let page = values[0][3];      //ページ数
      let shukobi = values[0][4];   //出校予定日
      let size = values[0][5];      //用紙サイズ
      //let shubetsu = values[0][6];  //作業種別
      let naiyo = values[0][6];     //作業内容
      let biko = values[0][7];      //備考
      let point = values[0][8];     //ポイント
      let iraig = values[0][9];     //依頼グループ
      let tuchibi = Utilities.formatDate(values[0][10], "JST", "yyyy/MM/dd HH:mm:ss");   //通知日時 
      //let data = [sjs, user, tokuisaki, hinmei, page, shukobi, size, shubetsu, biko, point, iraig, tuchibi, time];
      let data = [sjs, user, tokuisaki, hinmei, page, shukobi, size, naiyo, biko, point, iraig, tuchibi, time];

      let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
      let kanryoSheet = sagyolevelingSpsheet.getSheetByName(KANRYO);
      let kanryoLastRow = kanryoSheet.getLastRow();
      kanryoSheet.getRange(kanryoLastRow + 1, 1, 1, 13).setValues([data]);

      // 通知Chat
      let body = "指示書番号:" + sjs + " " + user + "さんが立候補しました。";
      googlechatSend(body,chaturl,chatthread);

      // 通知メール
      sendcheckmail(sjs,activeacount,body);

      //行を消す
      //mySheet.deleteRow(selectedRow);

      //行をクリアする
      let iraiSheet = sagyolevelingSpsheet.getSheetByName(IRAI);
      iraiSheet.getRange(selectedRow, 1, 1, 11).clearContent();

      lock.releaseLock(); //ロックを解除

      return true;
    }else {
      Browser.msgBox("他の方が立候補中です", Browser.Buttons.OK);
      return false;
    }
  }
  catch(error) {
    console.error(printError(error));
  }
}


//--------------------------------------------------
// progress.html
// 23.11.16 mouri 追加
//--------------------------------------------------
function doSubmitAjax_progress(req) {   
  const params = req.parameters;
  const resObj = {};
  insertRecord_progress(params);
  return resObj;
}


function insertRecord_progress(param){
  let activeacount = Session.getActiveUser().getEmail();
  let user = get_acountname(activeacount);
  let color = isProgressUser(activeacount);
  const data = [[
    param.Fsjsym,
    param.Fsjsno,
    param.Ftokuisakinm,
    param.Fhinnm,
    param.Fpage,
    param.Fsdate,
    param.Fsize,
    param.Fnaiyo,
    param.Fbiko,
    param.Fpoint,
    param.Fsvsjs
  ]];


  //スプレッドシートに書きこむAPI
  try {
    let sheet = SpreadsheetApp.openById(SHEET_ID);
    let sinchokuSh = sheet.getSheetByName(SINCHOKU);
    let sLastRow = sinchokuSh.getLastRow();
    let insertsjs = "";
    let inserttokuisakinm = "";
    let inserthinnm  = "";
    let insertpage = "";
    let insertsdate = "";
    let insertsize = "";
    let insertnaiyo = "";
    let insertbiko = "";

    if (data[0]) {
      insertsjs = data[0][0] + "-" + data[0][1];  //指示書番号
      inserttokuisakinm = data[0][2]; //得意先
      inserthinnm = data[0][3];       //品名
      insertpage = data[0][4];        //ページ数
      if (data[0][5] != "") {
        insertsdate = Utilities.formatDate(new Date(data[0][5]), "JST", "yyyy/MM/dd HH:mm:ss");       //出校予定日
      } 
      insertsize = data[0][6];        //用紙サイズ
      insertnaiyo  = data[0][7];      //作業内容
      insertbiko  = data[0][8];      //備考
    }

    Logger.log(insertsjs);

    // 23.11.22 mouri 指示書の重複登録ができるように修正
    // //指示書重複チェック
    // if (sLastRow > 1) {
    //   let values = sinchokuSh.getRange(2, 2, sLastRow, 1).getValues();
    //   for(var i = 0; i < values.length; i++) {
    //     if (insertsjs == values[i][0]){
    //       Browser.msgBox("この指示書番号は作業進捗表リストに登録済みです。", Browser.Buttons.OK);
    //       return false;
    //       break;
    //     }
    //   }
    // }

    // let kanryoSheet = sheet.getSheetByName(SAGYOKANRYO);
    // let kanryoLastRow = kanryoSheet.getLastRow();
    // if (kanryoLastRow > 1) {
    //   let kValues = kanryoSheet.getRange(2, 2, kanryoLastRow, 2).getValues();
    //   for(var i = 0; i < kValues.length; i++) {
    //     if (insertsjs == kValues[i][1]) {
    //       Browser.msgBox("この指示書番号は完了済みです。", Browser.Buttons.OK);
    //       return false;
    //       break;
    //     }
    //   }      
    // }

    let userLastRow = "";
    let uValues = sinchokuSh.getRange(2, 1, sLastRow, 1).getValues();
    uValues = uValues.flat();
    Logger.log(uValues);
    userLastRow = uValues.lastIndexOf(user);

    let topRow = "";  // 担当者の最終行
    let tRow = "";
    let mergedRowsCount = "";

    // 担当者最終行が空、つまり新規なら普通にシートの最終行
    if (userLastRow === -1 || userLastRow === "") {
      tRow = sLastRow + 1;
    } else {
      userLastRow = userLastRow + 2;
      let columnA = sinchokuSh.getRange("A:A");
      // A列の結合セルの範囲を取得
      let mergedRanges = columnA.getMergedRanges();
      
      // 結合されたセルがある場合の処理
      if (mergedRanges.length > 0) {
        for (let i = 0; i < mergedRanges.length; i++) {
          if (user === mergedRanges[i].getCell(1, 1).getValue()) {
            mergedRowsCount = mergedRanges[i].getNumRows();
            // 一番上のセルの行番号を取得
            topRow = mergedRanges[i].getCell(1, 1).getRow();
            break;
          }
        }

        // 結合されたセルのなかに担当者の名前がない場合
        if (mergedRowsCount == "") {
          topRow = userLastRow;
          sinchokuSh.insertRowAfter(topRow);
          tRow = topRow + 1;
          mergedRowsCount = 1;
        } else {
          tRow = (topRow + mergedRowsCount) - 1;
          sinchokuSh.insertRowAfter(tRow);
          tRow = tRow + 1;
        }
      
      // 結合されたセルがない場合の処理
      } else {
        topRow = userLastRow;
        sinchokuSh.insertRowAfter(topRow);
        tRow = topRow + 1;
        mergedRowsCount = 1;
      }
    }

    sinchokuSh.getRange(tRow, 1).setValue(user);
    sinchokuSh.getRange(tRow, 2).setValue(insertsjs);
    sinchokuSh.getRange(tRow, 3).setValue(inserttokuisakinm);
    sinchokuSh.getRange(tRow, 4).setValue(inserthinnm);
    sinchokuSh.getRange(tRow, 5).setValue(insertpage);
    sinchokuSh.getRange(tRow, 6).setValue(insertsdate);
    sinchokuSh.getRange(tRow, 7).setValue(insertsize);
    sinchokuSh.getRange(tRow, 8).setValue(insertnaiyo);

    let rule = SpreadsheetApp.newDataValidation().requireValueInList(Pulldown).build(); // プルダウン
    sinchokuSh.getRange(tRow, 9).setDataValidation(rule);
    sinchokuSh.getRange(tRow, 10).setValue(insertbiko);
    sinchokuSh.getRange(tRow, 11).setValue(1);  // 回数
    sinchokuSh.getRange(tRow, 12).insertCheckboxes();  // 完了チェック

    // 担当者列の結合
    let range;
    let sortRange;
    if (userLastRow !== -1 && userLastRow !== "") {
      sinchokuSh.getRange(topRow, 1, mergedRowsCount + 1, 13).setBorder(false, false, false, false, false, false);  // 罫線初期化
      range = sinchokuSh.getRange(topRow, 1, mergedRowsCount + 1, 1);

      sortRange = sinchokuSh.getRange(topRow, 2, mergedRowsCount + 1, 11);
      sortRange.sort({column: 2, ascending: true});

      // 長井さんのみ対応
      // 得意先にクボタがあるものを下に固める
      if (user.indexOf("長井美紀") !== -1) {
        let sortRangeValues = sortRange.getValues();
        let arr1 = [];
        let arr2 = [];

        for (let i = 0; i < sortRangeValues.length; i++) {
          if (sortRangeValues[i][1].indexOf("クボタ") !== -1 ) {
            arr1.push(sortRangeValues[i]);
          } else {
            arr2.push(sortRangeValues[i]);
          }
        }

        arr2 = arr2.concat(arr1);
        sinchokuSh.getRange(topRow, 2, arr2.length, arr2[0].length).setValues(arr2);
      }

      // 開始行が2行目でなければ罫線をつける
      if (topRow !== 2) {
        sinchokuSh.getRange(topRow, 1, 1, 13).setBorder(true, false, false, false, false, true, 'black', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
      }
      sinchokuSh.getRange(topRow + mergedRowsCount, 1, 1, 13).setBorder(false, false, true, false, false, true, 'black', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
    } else {
      range = sinchokuSh.getRange(tRow, 1);
      if (tRow !== 2) {
        sinchokuSh.getRange(tRow, 1, 1, 13).setBorder(true, false, true, false, false, true, 'black', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
      } else {
        sinchokuSh.getRange(ttRow, 1, 1, 13).setBorder(false, false, true, false, false, true, 'black', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
      }
    }

    range.merge();
    range.setVerticalAlignment("middle");
    range.setBackground(color); // 担当者列に色を付ける
  }
  catch(error) {
    console.error(printError(error));
  }
}




//-----------------------------------------------
//		指示書(YM) Change
//-----------------------------------------------
function change_snoYM(strym){
  try{
    var rtnstr = "";

    if (strym==""){
      rtnstr = "指示書年月を入力してください。";
    }

    if (!chkMskNum(strym)) {
      rtnstr = "指示書年月 数字を入力してください。";
    }
    return rtnstr;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//-----------------------------------------------
//		指示書(NO) Change
//-----------------------------------------------
function change_snoNO(strno){
  try{
    var rtnstr = "";

    if (strno==""){
      rtnstr = "指示書番号を入力してください。";
    }

    if (!chkMskNum(strno)) {
      rtnstr = "指示書番号 数字を入力してください。";
    }
    return rtnstr;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//------------------------------
// 文字typeチェック(数字のみ)
//------------------------------
function chkMskNum(chkStr){
     for (i = 0; i < chkStr.length; i++){
        ch=chkStr.substring(i,i+1);
        if (ch >= "0" && ch <= "9"){ 
        } else {
          return false;
        }
    }
    return true; 
}

//--------------------------------------------------
// アカウント名取得（sheet:メンバー管理）
//--------------------------------------------------
function get_acountname(pacount){
  try{
    let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
    let kanriSheet = sagyolevelingSpsheet.getSheetByName(KANRI);
    let kanriLastRow = kanriSheet.getLastRow();
    let values = kanriSheet.getRange(2, 1, kanriLastRow-1, 4).getValues();
    var rtndata = "";

    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][2]){
        rtndata = values[i][1];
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
// 管理者区分取得（sheet:メンバー管理）
//--------------------------------------------------
function get_acountkbn(pacount){
  try{
    let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
    let kanriSheet = sagyolevelingSpsheet.getSheetByName(KANRI);
    let kanriLastRow = kanriSheet.getLastRow();
    let values = kanriSheet.getRange(2, 1, kanriLastRow-1, 4).getValues();
    var rtndata = "";

    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][2]){
        rtndata = values[i][3];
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
// 所属G取得（sheet:メンバー管理）
//--------------------------------------------------
function get_acountG(pacount){
  try{
    let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
    let kanriSheet = sagyolevelingSpsheet.getSheetByName(KANRI);
    let kanriLastRow = kanriSheet.getLastRow();
    let values = kanriSheet.getRange(2, 1, kanriLastRow-1, 4).getValues();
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

//--------------------------------------------------
// 項目グループ取得（sheet:ランク）
//--------------------------------------------------
function set_list(colcd,colnm) {
  let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
  let rankSheet = sagyolevelingSpsheet.getSheetByName(RANK);
  var values = rankSheet.getDataRange().getValues();
  let rtndata = [];

  var str="";
  for (var i=1; i < values.length; i++) {
    if (str != values[i][colcd]){
      rtndata.push([values[i][colcd],values[i][colnm]]);
      str = values[i][colcd];
    }
  }
  return JSON.stringify(rtndata);
}

//--------------------------------------------------
// 進捗表利用者確認（sheet:メンバー管理）
// 23.11.16 mouri 追加
//--------------------------------------------------
function isProgressUser(pacount) {
  try {
    let sheet = SpreadsheetApp.openById(SHEET_ID);
    let kanriSheet = sheet.getSheetByName(KANRI);
    let kLastRow = kanriSheet.getLastRow();
    let values = kanriSheet.getRange(2, 1, kLastRow, 5).getValues();
    let rtndata = "";

    for (let i = 0; i < values.length; i++) {
      if (pacount == values[i][2]) {
        rtndata = values[i][4];
        break;
      }
    }
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}


function set_list_p1(colcd,colnm,pcol,pcd) {
  let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
  let rankSheet = sagyolevelingSpsheet.getSheetByName(RANK);
  var values = rankSheet.getDataRange().getValues();
  let rtndata = [];

  var str="";
  for (var i=1; i < values.length; i++) {
    if (values[i][pcol]==pcd){
      if (str != values[i][colcd]){
        rtndata.push([values[i][colcd],values[i][colnm]]);
        str = values[i][colcd];
      }
    }
  }
  console.log(rtndata);
  return JSON.stringify(rtndata);
}

function set_list_p2(colcd,colnm,pcol1,pcd1,pcol2,pcd2) {
  let sagyolevelingSpsheet = SpreadsheetApp.openById(SHEET_ID);
  let rankSheet = sagyolevelingSpsheet.getSheetByName(RANK);
  var values = rankSheet.getDataRange().getValues();
  let rtndata = [];

  var str="";
  for (var i=1; i < values.length; i++) {
    if (values[i][pcol1]==pcd1 && values[i][pcol2]==pcd2){
      if (str != values[i][colcd]){
        rtndata.push([values[i][colcd],values[i][colnm]]);
        str = values[i][colcd];
      }
    }
  }
  console.log(rtndata);
  return JSON.stringify(rtndata);
}