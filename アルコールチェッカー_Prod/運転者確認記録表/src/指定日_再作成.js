  //アルコールチェッカーシステム バックアップ
  const SHEET_ID_BACKUP = "1kGvTEN_TzypBb0rRnWjsCB373TIg5A2E8eejR1oBz58";
  const alchkSpsheet_Backup = SpreadsheetApp.openById(SHEET_ID_BACKUP);  
  const kakuninSheet_Backup = alchkSpsheet_Backup.getSheetByName(KAKUNIN);

function shiteibiloop() {
  
  //for (let i = 1; i <= 31; i++) {
  //  shiteibi(i);
  //}
  
  shiteibi(12);
}

function shiteibi(p) {
  try{
    //（sheet:日時シート）
    //var date = new Date(2023, 0, 25, 9);  //  2023/01/25 09:00:00

    var date = new Date(2024, 10, p, 23);    //  var date = new Date(2024, 0, 10, 23) 2024/01/10 23:00:00
    var strdate = Utilities.formatDate(date, "JST", "yyyy/MM/dd");
    console.log([strdate]);
    var strFilename = "運転者確認記録表 ";
        strFilename += Utilities.formatDate(date, "JST", "yyyy年MM月");
    var strsheetname = Utilities.formatDate(date, "JST", "dd日");

    var strfileid = get_fileid(strFilename);
    if (strfileid){
      if (!isSheetExists(strfileid,strsheetname)){
        //console.log([strFilename,strfileid,strsheetname]);
        copySheet(strfileid,strsheetname);
      }
    }

    const dateSpsheet = SpreadsheetApp.openById(strfileid);
    const dateSheet = dateSpsheet.getSheetByName(strsheetname);
    let dateLastRow = dateSheet.getLastRow();
    dateLastRow = dateLastRow + 2;  //空白+予備
    let valuesd = dateSheet.getRange(1, 1, dateLastRow, 4).getValues();

    //（sheet:アルコールチェッカーシステム）
    
    //アルコールチェッカーシステム バックアップ
    //let alchkLastRow = kakuninSheet_Backup.getLastRow();
    //let values = kakuninSheet_Backup.getRange(2, 1, alchkLastRow-1, 17).getValues();

    let alchkLastRow = kakuninSheet.getLastRow();
    let values = kakuninSheet.getRange(2, 1, alchkLastRow-1, 17).getValues();

    // 対象データ：確認日時:本日分、電話での確認:OK、酒気帯び有無の確認:OK
    // 降順 実施日がstrdate日付以前になればBreak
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

        //その他にセット
        var cnt = 0;
        if (row == 0){
          for(var r = rs-1;r<valuesd.length;r++){
            if (cnt > rowCount-1){
              break;
            }

            if(valuesd[r][3] == ""){
              row = r+1;
              break;
            } 
            cnt++;
          }
        }

        //例外 欄外にセット
        if (row == 0){
          for(var r = valuesd.length+1;r<valuesd.length+100;r++){
            if(valuesd[r][3] == ""){
              row = r+1;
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
        if (values[i][5] == "乗車前確認"){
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
        }else{
          if (value == ""){
        // console.log(i,value);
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

  }
  catch(error) {
    console.error(printError(error));
  }  
}
