function onFormEdit() {
  //------------------------------
  //  回答シート
  //------------------------------
  let answerLastRow = answerSheet.getLastRow();

  let values = answerSheet.getRange(answerLastRow, 1, 1, 7).getValues();
  let timestamp = values[0][0];         //timestamp
  let useracount = values[0][1];        // useracount
  let jyoshakakunin = values[0][2];     //乗車確認区分
  let imguserlink = values[0][3];       // 顔画像
  let imgalcohollink = values[0][4];    // アルコールチェッカー画像
  let kakuninmailadress = values[0][5]; // 確認者メールアドレス
  let carnum = values[0][6];            // 車両ナンバー

  let imguserid = "";
  if (imguserlink.match(/id=(.*)/)){
    imguserid = imguserlink.match(/id=(.*)/)[1];
  }
  let imgalcoholid = "";
  if (imgalcohollink.match(/id=(.*)/)){
    imgalcoholid = imgalcohollink.match(/id=(.*)/)[1];
  }

  //------------------------------
  //  運転者管理シート
  //------------------------------
  let record = driverSheet.getDataRange().getValues();
  let username = "";
  let usertel = "";
  let kakuninname = "";
  for (let j = 1; j < record.length; j++) {
    //console.log([record[j][0],record[j][1],record[j][2],record[j][3],record[j][4]]);
    if (useracount == record[j][2]) {
      username = record[j][1];
      usertel = record[j][4];
    }
  }
  //let kakunintel = "";
  //for (let j = 1; j < record.length; j++) {
  //  if (kakuninmailadress == record[j][2]) {
  //    kakunintel = record[j][3];
  //  }
  //}
  let str_username = username.replace("（","").replace("(","").replace("）","").replace(")","");
  //console.log([timestamp],[useracount],[username]);
  //console.log([imguserlink],[imguserid],[imgalcohollink],[imgalcoholid]);
    
  //確認者名
  kakuninname = get_kakuninshaname(kakuninmailadress);
  //console.log([kakuninname],[kakuninmailadress]);

  //------------------------------
  //  投稿情報チェック
  //------------------------------
  // 顔写真
  try {
    var HonImgFolder = DriveApp.getFolderById(honnin);
  }
  catch(e) {
    errorLog = "[顔写真フォルダ]が見つかりません。";
    //console.log([errorLog]);
    debugprint(errorLog);
    return false;
  } 

  try {
    //検索条件
    //今日
    //var today = Utilities.formatDate(new Date(), "JST", "yyyy-MM-dd");
    //var prams = "modifiedDate = '" + today + "'";
    // 過去一年間
    var datef = new Date();
    datef.setFullYear(datef.getFullYear() - 1);
    var datef = Utilities.formatDate(datef, "JST", "yyyy-MM-dd");
    var prams = "modifiedDate >= '" + datef + "'";

    // ユーザー名
    if (str_username!=""){
      prams = prams + " and title contains " + "'" + str_username + "'" 
    }
    //console.log([prams]);
    //var files = DriveApp.searchFiles(prams);
    var files = HonImgFolder.searchFiles(prams);
    
    let imgusername = "";
    let imguserdate = "";
    while(files.hasNext()){
      let file = files.next();
      let fileName = file.getName();    // ファイル名
      let fileid = file.getId();        // id
      let filedate = Utilities.formatDate(file.getDateCreated(), "JST", "yyyy-MM-dd");
      //console.log([imguserid],[fileid],[fileName],[filedate]);
      if (imguserid == fileid){
        imgusername = fileName;
        imguserdate = filedate;
        break;
      }   
    }
    //console.log([imgusername],[imguserdate]);
    if (imgusername == "" || imguserdate == ""){
      errorLog = "[顔写真フォルダ]顔写真画像を確認してください。(取込エラー)";
      //console.log([errorLog]);
      debugprint(errorLog);

      //投稿者へメール
      let text = "[アルコールチェッカー 顔写真チェック]";
      let textBody = "顔写真画像を確認してください。(取込エラー)";
      SendMail(useracount, text,　textBody);
      return false;
    }

    //ファイル名チェック
    if (imgusername.match(/^image.-.(.*)/)){
    //(iphoneの場合)
    } else {
      //ファイル名正規表現チェック
      if (!imgusername.match(/.[0-9]{28}.-.(.*)/)){
          errorLog = "[顔写真フォルダ]ファイル名正規表現チェックエラー。" + [imgusername];
          //console.log([errorLog]);
          debugprint(errorLog);

          //投稿者へメール
          let text = "[アルコールチェッカー 顔写真チェック]";
          let textBody = "投稿された顔写真に誤りがあります。（ファイル名正規表現エラー）" + "\n\n再度正しく投稿してください。";
          SendMail(useracount, text,　textBody);
          return false;
      }
    }
    //ユーザー名を含む
    if (imgusername.search(str_username)<0){
        errorLog = "[顔写真フォルダ]ファイル名正規表現チェックエラー。(ユーザー名エラー)" + [imgusername];
        //console.log([errorLog]);
        debugprint(errorLog);

        //投稿者へメール
        let text = "[アルコールチェッカー 顔写真チェック]]";
        let textBody = "投稿された顔写真に誤りがあります。(ユーザー名エラー)" + "\n\n再度正しく投稿してください。";
        SendMail(useracount, text,　textBody);
        return false;
    }

    //重複チェック
    if (imgusername.match(/^image.-.(.*)/)){
    //(iphoneの場合)
    }else{
      //検索条件
      // 過去一年間
      var datef = new Date();
      datef.setFullYear(datef.getFullYear() - 1);
      var datef = Utilities.formatDate(datef, "JST", "yyyy-MM-dd");
      var prams = "modifiedDate >= '" + datef + "'";

      var files = HonImgFolder.searchFiles(prams);
      while(files.hasNext()){
        let file = files.next();
        let fileName = file.getName();    // ファイル名
        let fileid = file.getId();        // id
        //console.log([imguserid],[fileid],[imgusername],[fileName]);
        if (imgusername == fileName){
          if (imguserid != fileid){
            errorLog = "[顔写真フォルダ]に同一ファイルが存在します。" + [fileName];
            //console.log([errorLog]);
            debugprint(errorLog);

            //投稿者へメール
            let text = "[アルコールチェッカー 顔写真チェック]]";
            let textBody = "以前に投稿された顔写真が投稿されています。" + "\n\n再度正しく投稿してください。";
            SendMail(useracount, text,　textBody);
            return false;
          }
        }
      }

      var files = HonImgFolder_bk.searchFiles(prams);
      while(files.hasNext()){
        let file = files.next();
        let fileName = file.getName();    // ファイル名
        let fileid = file.getId();        // id
        //console.log([imguserid],[fileid],[imgusername],[fileName]);
        if (imgusername == fileName){
          if (imguserid != fileid){
            errorLog = "[顔写真フォルダ]に同一ファイルが存在します。" + [fileName];
            //console.log([errorLog]);
            debugprint(errorLog);

            //投稿者へメール
            let text = "[アルコールチェッカー 顔写真チェック]]";
            let textBody = "以前に投稿された顔写真が投稿されています。" + "\n\n再度正しく投稿してください。";
            SendMail(useracount, text,　textBody);
            return false;
          }
        }
      }
    }

  }
  catch(error) {
    console.error(printError(error));
  } 

  // アルコールチェッカー画像
  try {
    var AlImgFolder = DriveApp.getFolderById(alcohol);
  }
  catch(e) {
    errorLog = "[アルコールチェッカー画像]が見つかりません。";
    //console.log([errorLog]);
    debugprint(errorLog);
    return false;
  } 

  try {
    //検索条件
    // 過去一年間
    var datef = new Date();
    datef.setFullYear(datef.getFullYear() - 1);
    var datef = Utilities.formatDate(datef, "JST", "yyyy-MM-dd");
    var prams = "modifiedDate >= '" + datef + "'";

    // ユーザー名
    if (str_username!=""){
      prams = prams + " and title contains " + "'" + str_username + "'" 
    }
    //console.log([prams]);
    //var files = DriveApp.searchFiles(prams);
    var files = AlImgFolder.searchFiles(prams);
    
    let imgalcoholname = "";
    let imgalcoholdate = "";
    while(files.hasNext()){
      let file = files.next();
      let fileName = file.getName();    // ファイル名
      let fileid = file.getId();        // id
      let filedate = Utilities.formatDate(file.getDateCreated(), "JST", "yyyy-MM-dd");

      if (imgalcoholid == fileid){
        imgalcoholname = fileName;
        imgalcoholdate = filedate;
        break;
      }   
    }
    //console.log([imgalcoholname],[imgalcoholdate]);
    if (imgalcoholname == "" || imgalcoholdate == ""){
      errorLog = "[アルコールチェッカー画像フォルダ]アルコールチェッカー画像を確認してください。(取込エラー)";
      //console.log([errorLog]);
      debugprint(errorLog);

      //投稿者へメール
      let text = "[アルコールチェッカー アルコールチェッカー画像チェック]";
      let textBody = "アルコールチェッカー画像を確認してください。(取込エラー)";
      SendMail(useracount, text,　textBody);
      return false;
    }

    //ファイル名チェック
    if (imgalcoholname.match(/^image.-.(.*)/)){
    //(iphoneの場合)
    } else {
      //ファイル名正規表現チェック
      if (!imgalcoholname.match(/.[0-9]{28}.-.(.*)/)){
          errorLog = "[アルコールチェッカー画像フォルダ]ファイル名正規表現チェックエラー。" + [imgalcoholname];
          //console.log([errorLog]);
          debugprint(errorLog);

          //投稿者へメール
          let text = "[アルコールチェッカー アルコールチェッカー画像チェック]";
          let textBody = "投稿されたアルコールチェッカー画像に誤りがあります。（ファイル名正規表現エラー）" + "\n\n再度正しく投稿してください。";
          SendMail(useracount, text,　textBody);
          return false;
      }
    }
    //ユーザー名を含む
    if (imgalcoholname.search(str_username)<0){
        errorLog = "[アルコールチェッカー画像フォルダ]ファイル名正規表現チェックエラー。(ユーザー名エラー)" + [imgalcoholname];
        //console.log([errorLog]);
        debugprint(errorLog);

        //投稿者へメール
        let text = "[アルコールチェッカー アルコールチェッカー画像チェック]";
        let textBody = "投稿されたアルコールチェッカー画像に誤りがあります。(ユーザー名エラー)" + "\n\n再度正しく投稿してください。";
        SendMail(useracount, text,　textBody);
        return false;
    }

    //重複チェック
    if (imgalcoholname.match(/^image.-.(.*)/)){
    //(iphoneの場合)
    } else {
      //検索条件
      // 過去一年間
      var datef = new Date();
      datef.setFullYear(datef.getFullYear() - 1);
      var datef = Utilities.formatDate(datef, "JST", "yyyy-MM-dd");
      var prams = "modifiedDate >= '" + datef + "'";

      var files = AlImgFolder.searchFiles(prams);
      while(files.hasNext()){
        let file = files.next();
        let fileName = file.getName();    // ファイル名
        let fileid = file.getId();        // id

        if (imgalcoholname == fileName){
          if (imgalcoholid != fileid){
            errorLog = "[アルコールチェッカー画像フォルダ]に同一ファイルが存在します。" + [fileName];
            //console.log([errorLog]);
            debugprint(errorLog);

            //投稿者へメール
            let text = "[アルコールチェッカー アルコールチェッカー画像チェック]]";
            let textBody = "以前に投稿されたアルコールチェッカー画像が投稿されています。" + "\n\n再度正しく投稿してください。";
            SendMail(useracount, text,　textBody);
            return false;
          }
        }
      }

      var files = ArcImgFolder_bk.searchFiles(prams);
      while(files.hasNext()){
        let file = files.next();
        let fileName = file.getName();    // ファイル名
        let fileid = file.getId();        // id

        if (imgalcoholname == fileName){
          if (imgalcoholid != fileid){
            errorLog = "[アルコールチェッカー画像フォルダ]に同一ファイルが存在します。" + [fileName];
            //console.log([errorLog]);
            debugprint(errorLog);

            //投稿者へメール
            let text = "[アルコールチェッカー アルコールチェッカー画像チェック]]";
            let textBody = "以前に投稿されたアルコールチェッカー画像が投稿されています。" + "\n\n再度正しく投稿してください。";
            SendMail(useracount, text,　textBody);
            return false;
          }
        }
      }
    }
  }
  catch(error) {
    console.error(printError(error));
  } 

  //------------------------------
  //  確認シートへ値代入
  //------------------------------
  let data = [kakuninname, kakuninmailadress, username, useracount, carnum, jyoshakakunin, timestamp, '', '', '', '', '', '', imguserlink, imgalcohollink];
  let kakuninLastRow = kakuninSheet.getLastRow();
  //console.log([data]);
  //console.log([kakuninLastRow]);
  kakuninSheet.getRange(kakuninLastRow + 1, 1, 1, 15).setValues([data]);

  //------------------------------
  //  確認者へメール送信
  //------------------------------
  let tmp = [kakuninmailadress, username, usertel];
  //sendKakuninmail(kakuninLastRow + 1,[tmp])
  sendKakuninmail_html(kakuninLastRow + 1,[tmp])

}

  //--------------------------------------------------
  // 確認者名取得（sheet:確認者管理）
  //--------------------------------------------------
  function get_kakuninshaname(pacount){
    try{
      let kakuninshaLastRow = kakuninshaSheet.getLastRow();
      let values = kakuninshaSheet.getRange(2, 2, kakuninshaLastRow-1, 3).getValues();
      var rtndata = "";

      //対象データ：本日分、顔写真、チェッカー画像のあるデータ
      for(var i = 0;i<values.length;i++){
        if (pacount == values[i][1]){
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