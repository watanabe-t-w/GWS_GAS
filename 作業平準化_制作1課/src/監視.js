/**
 * トリガーで設定時間に実行する
 * 設定時間は午前3時-4時
 * 作業進捗表シートの作業完了列にチェックがあるものは作業完了シートに移動させる
 * チェックがないものはそのまま
 */
function fncCheckTasks() {
  // スプレッドシートを指定
  const spsheet = SpreadsheetApp.getActiveSpreadsheet();
  const mSh = spsheet.getSheetByName(SINCHOKU); // 作業進捗表
  const kSh = spsheet.getSheetByName(SAGYOKANRYO); // 作業完了
  const aSh = spsheet.getSheetByName(Atena);  // 宛名作業完了
  const TIME = 30;

  // 24.03.20 mouri
  // 宛名作業完了シートの処理
  fncCreateCompletedAtenaList(aSh);

  let date = Moment.moment(); //現在日時
  let date1;
  let diff;
  let newKArry = [];
  let kData = kSh.getDataRange().getValues();

  // 完了シートから現在と比較して30日以内のものだけピックアップ
  for (let i = 1; i < kData.length; i++) {
    date1 = kData[i][12];
    diff = date.diff(date1, "days");

    if (diff <= TIME) {
      newKArry.push(kData[i]);
    }
  }

  let date2 = date.subtract(1, "days"); //現在日時 - 1日
  let yesterday = date2.format("YYYY/MM/DD");
  let mData = mSh.getDataRange().getValues();
  let arrCompleteTasks = [];  // 完了チェック用の配列
  let arrYetTasks = []; // それ以外の配列
  
  // セル結合した状態だと行毎の移動に問題があるので移動前に結合を解除する
  let apartRange = mSh.getRange("A:A");
  apartRange.breakApart();  // 結合解除
  apartRange.setBackground("#ffffff");  // 背景を白に戻す
  mSh.getRange("A2:M500").setBorder(false, false, false, false, false, false);  // 罫線も初期化

  // 結合を解除すると、結合していたセルの一番上にのみ値が入っており、他のセルは空白になっている
  // 空白セルに値を再代入していく
  let strTantou = "";
  for (let i = 1; i < mData.length; i++) {
    if (mData[i][0] !== "") {
      strTantou = mData[i][0];
    } else {
      mSh.getRange(i + 1, 1).setValue(strTantou);
    }
  }

  mData = mSh.getDataRange().getValues(); // A列の空白セルに担当者を追加したので再取得
  let cCnt = 0; // 完了分のカウント
  // 作業進捗表シートをループし、完了チェックが入っているものとそうでないものを分ける
  for (let i = 1; i < mData.length; i++) {
    // 完了分の最終列に昨日の日付を追加（トリガーが翌日の朝実行されるため、実際の作業完了日は昨日）
    if (mData[i][11] === true) {
      mData[i].push(yesterday);
      arrCompleteTasks.push(mData[i]);
      cCnt = cCnt + 1;
    } else if ((mData[i][11] === false || mData[i][11] === "") && mData[i][1] !== "") {
      arrYetTasks.push(mData[i]);
    }
  }

  // 完了分のカウントが0なら行の構成が変わらないので、ここで処理終了
  if (cCnt == 0) {
    fncRl(); // 罫線をつける
    fncMergedRange(); // 結合解除したA列を再び結合させる
    fncGetUsersColor(); // 背景色を設定する
    fncCheck_sdate();
    
    fncSheetReset(kSh, newKArry); // 作業完了シートを初期化して、30日以内のものを貼り付け
    return;
  }
  
  // 作業進捗表シートを初期化
  let mLastRow = mSh.getRange(mSh.getMaxRows(), 1).getNextDataCell(SpreadsheetApp.Direction.UP).getRow();
  mSh.getRange(2, 1, mLastRow, 11).clearContent();

  let removeRange = mSh.getRange(2, 9, mLastRow, 1);  // 入力規則のある範囲を取得
  removeRange.clearDataValidations(); // 入力規則初期化
  removeRange = mSh.getRange(2, 12, mLastRow, 1);  // チェックボックスのある範囲を取得
  removeRange.removeCheckboxes(); // チェックボックスを削除

  // 完了チェックが入ってなかったもの
  if (arrYetTasks.length > 0) {
    let rule = SpreadsheetApp.newDataValidation().requireValueInList(Pulldown).build();
    mSh.getRange(2, 9, arrYetTasks.length, 1).setDataValidation(rule); // 入力規則をセット
    mSh.getRange(2, 12, arrYetTasks.length, 1).insertCheckboxes(); // チェックボックスをセット
    mSh.getRange(2, 1, arrYetTasks.length, arrYetTasks[0].length).setValues(arrYetTasks);

    fncRl(); // 罫線をつける
    fncMergedRange(); // 結合解除したA列を再び結合させる
    fncGetUsersColor(); // 背景色を設定する
    fncCheck_sdate();
  }
  
  fncSheetReset(kSh, newKArry); // 作業完了シートを初期化して、30日以内のものを貼り付け
  
  let kLastRow = kSh.getLastRow() + 1;  // 貼り付け後の完了シート最終行を取得
  if (arrCompleteTasks.length > 0) {
    kSh.getRange(kLastRow, 1, arrCompleteTasks.length, arrCompleteTasks[0].length).setValues(arrCompleteTasks);
  }
}


// https://teratail.com/questions/359325
function fncMergedRange() {
  const colNo = 1; // マージする列番号(A:1 , B:2 ,...)
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("作業進捗表");
  const data = sheet.getDataRange().getValues();
  // Logger.log(data);

  const mergeData = data.reduce((acc, cur) => {
    const targetValue = cur[colNo - 1];
    if(acc.length === 0) {
      acc.push({value:targetValue, count: 1});
    } else if (targetValue === '') {
      acc[acc.length - 1].count++;
    } else if (targetValue === acc[acc.length -1].value) {
      acc[acc.length - 1].count++;
    } else {
      acc.push({value:targetValue, count: 1});
    }
    return acc;
  },[]);
  
  mergeData.reduce((acc, x) => {
    if(x.count > 1) {
      sheet.getRange(acc, colNo, x.count).merge();
    }
    acc += x.count;
    return acc;
  }, 1);
}


/**
 * 背景色を設定する
 */
function fncGetUsersColor() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("作業進捗表");
  const data = sheet.getDataRange().getValues();
  const kanriSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(KANRI);
  const kanriData = kanriSheet.getDataRange().getValues();

  let userName = "";
  let userColor = "";
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] !== "") {
      userName = data[i][0];

      for (let j = 1; j < kanriData.length; j++) {
        if (userName === kanriData[j][1]) {
          userColor = kanriData[j][4];
          break;
        }
      }
      sheet.getRange(i + 1, 1).setBackground(userColor);
    }
  }
}


/**
 * 罫線をひく
 */
function fncRl() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("作業進捗表");
  let mData = sheet.getDataRange().getValues();
  let strTantou = "";

  for (let i = 1; i < mData.length; i++) {
    if (mData[i][0] !== "") {
      strTantou = mData[i][0];

      if (sheet.getRange(i + 2, 1).getValue() !== strTantou) {
        // 罫線　bottom black bold
        sheet.getRange(i + 1, 1, 1, 13).setBorder(null, null, true, null, false, true, 'black', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
      }
    }
  }
}


/**
 * シートを初期化する、配列を貼り付ける
 */
function fncSheetReset(sheet, arry) {
  // 作業完了シートを初期化
  sheet.getRange(2, 1, sheet.getRange(sheet.getMaxRows(), 1).getNextDataCell(SpreadsheetApp.Direction.UP).getRow(), 13).clearContent();
  // ピックアップした配列（30日以内のもの）を貼り付け
  if (arry.length > 0) {
    sheet.getRange(2, 1, arry.length, arry[0].length).setValues(arry);
  }
}



/**
 * 24.03.20 mouri 追加実装
 * 宛名作業が完了したリストを作成する
 * 毎朝発火するトリガーから実行
 * 指示書番号から品名と作業完了日を取得、削除予定日は作業完了日＋30日
 */
function fncCreateCompletedAtenaList(aSh) {
  // スプレッドシートを指定
  // const spsheet = SpreadsheetApp.getActiveSpreadsheet();
  // const aSh = spsheet.getSheetByName(Atena);  // 宛名作業完了

  let KSSCSVFolder = DriveApp.getFolderById(KSSCSV);
  let files = KSSCSVFolder.getFilesByType('text/csv');
  let csvData = [];
  let rt = [];
  let sijisho = "";

  while (files.hasNext()) {
    let file = files.next();
    if (file.getName() == ShijishoFilename) {
      let tsv = file.getBlob().getDataAsString('sjis');
      let tsvFormated = tsv.replace(/¥/g, '').replace(/,/g, '');
      let ary = tsvFormated.split('\n');
      for (let element of ary) {
        csvData.push(element.split('\t'))
      }

      //console.log(csvData.length);
      for (var i = 0; i < csvData.length; i++) {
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
        // 指示書番号を作成しておく
        sijisho = csvData[i][0].substring(2, 6).toString() + "-" + csvData[i][1].toString();
        // 指示書番号, 品名, 作業完了日
        rt.push([sijisho, csvData[i][22], csvData[i][7]]);
      }
    }
  }

  // 現在の条件付き書式ルールをクリア
  aSh.clearConditionalFormatRules();

  // 宛名作業完了シートのデータを取得して、D指示書データと比較
  // 指示書番号が一致しているものをピックアップ
  let aData = aSh.getDataRange().getValues();
  let aSijisho = "";
  let ret;
  let flg;
  for (let i = 1; i < aData.length; i++) {
    flg = false;
    if (aData[i][2] === "") {  // 作業完了日がすでに入っているものは無視
      aSijisho = aData[i][0];
      for (let j = 0; j < rt.length; j++) {
        if (aSijisho == rt[j][0]) {
          // D指示書の作業完了日は"20240101”とわかりにくいので日付になるように整形
          ret = convertStringToDate(rt[j][2]);
          aSh.getRange(i + 1, 2, 1, 3).setValues([[rt[j][1], ret[0], ret[1]]]);
          aSh.getRange(i + 1, 5).insertCheckboxes(); // チェックボックスをセット
          flg = true;
          break;
        }
      }

      // 指示書番号が一致しなかった場合
      if (flg == false) {
        aSh.getRange(i + 1, 2).setValue("指示書データが見つかりませんでした");
      }
    }
  }

  // カスタム数式を設定する範囲を指定
  let range1 = aSh.getRange('A2:E1000');
  let range2 = aSh.getRange('D2:D1000');
  
  // カスタム数式
  // チェックボックスにチェックがあると行をグレーアウトする
  let rule1 = SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=$E2=TRUE')
      .setBackground('#b7b7b7')
      .setRanges([range1])
      .build();

  // 削除予定日が近づくと背景色を変える
  let rule2 = SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=AND($D2<>"",($D2-TODAY()) < 7)')
      .setBackground('#f4cccc')
      .setRanges([range2])
      .build();
  
  let rules = [rule1, rule2];
  // 新しい条件付き書式ルールを適用
  aSh.setConditionalFormatRules(rules);

}

/** 
 * 作業完了日を日付に整形する
 * fncCreateCompletedAtenaList()から実行する
*/
function convertStringToDate(dateString) {
  let year = dateString.substring(0, 4);
  let month = dateString.substring(4, 6);
  let day = dateString.substring(6, 8);
  let date = new Date(year, month - 1, day); // 月は0から始まるため、1を引きます
  let date2 = new Date();
  date2.setFullYear(date.getFullYear(), date.getMonth(), date.getDate() + 30);
  // Logger.log(date);

  let ret = [date, Utilities.formatDate(date2, 'JST', 'yyyy/MM/dd')];
  return ret;
}


/**
 * 出校予定日を更新する
 * 毎朝発火するトリガーから実行する
 * 上から順に上書きしていく
 */
function fncCheck_sdate() {
  // スプレッドシートを指定
  const spsheet = SpreadsheetApp.getActiveSpreadsheet();
  const mSh = spsheet.getSheetByName(SINCHOKU); // 作業進捗表

  let mData = mSh.getDataRange().getValues();
  let strym = "";
  let strno = "";
  let d = "";

  // 指示書番号を渡して出校予定日を取得する
  for (let i = 1; i < mData.length; i++) {

    if (mData[i][1] !== "") {
      strym = mData[i][1].substring(0, 4);
      strno = mData[i][1].substring(5);
      if (mData[i][5] !== "") { // 出校予定日が空のものは無視
        d = Utilities.formatDate(mData[i][5], 'JST', 'yyyyMMdd');

        let {sdatetime, cnt} = fncGet_sdate(strym, strno, d);
        if (sdatetime !== "") {
          mSh.getRange(i + 1, 6).setValue(sdatetime);
          mSh.getRange(i + 1, 11).setValue(cnt);
        } else {
          mSh.getRange(i + 1, 11).setValue(cnt);
        }
      }
    }
  }
}


/**
 * D校正内容.csvから出校予定日を取得する
 * fncCheck_sdateから呼び出す
 */
function fncGet_sdate(strym, strno, d) {
  let kdata = importcsvk();
  let sdate = "";
  let stime = "";
  let cnt = "";
  let sdatetime = "";

  for (let k = 0; k < kdata.length; k++) {
    let snok = kdata[k][0].substring(2,6) + kdata[k][1];
    if (strym + strno == snok) {
      //console.log(kdata[k][2] );
      
      // 出校予定日が空でなければ
      if (kdata[k][2] != "") {
        if (d < kdata[k][2]) {  // 日付が大きければ
          sdate = kdata[k][2].substring(0,4) + "-" + kdata[k][2].substring(4,6) + "-" + kdata[k][2].substring(6,8);
          cnt = kdata[k][4];
          // 時間があれば取得
          if (kdata[k][3] != "") {
            stime = kdata[k][3].substring(0,2) + ":" + kdata[k][3].substring(2,4);
          }
          break;
        } else if (d == kdata[k][2]) {
          if (cnt !== "") {
            if (cnt < kdata[k][4]) {
              cnt = kdata[k][4];
            }
          } else {
            cnt = kdata[k][4];
          }
        }
      }
    }
  }

  if (sdate != "") {
    if (stime == "") {
      stime = "00:00";
    }
    sdatetime = sdate + " " + stime + ":00";
  }

  return {sdatetime, cnt};
}

