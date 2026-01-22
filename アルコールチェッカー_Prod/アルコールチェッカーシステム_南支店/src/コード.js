//デバッグ用パラメータ作成
function debugDoGet(){
  const e = {
    parameter:{
      row: '133',
      page:'taimen',
      p1: 'dairi'
    }
  }
  //const a = doGet(e);
  //const a = get_acountname("yamashita-y@ksinet.co.jp");
  //console.log([a]);

  const webhookurl = 'https://chat.googleapis.com/v1/spaces/AAAAx70KT64/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=ldnwba-evvv3aBTfYsHr9D8LPQJk4hGpLL1qpNRv61k';

  const data = {
    // 投稿したいメッセージ
    'text': 'Hello World!!'
  };
  const options = {
    'method': 'post',
    'headers' : {
      'Content-Type': 'application/json; charset=UTF-8'
    },
    'payload': JSON.stringify(data)
  };
  // Webhook URL に POST
  var response = UrlFetchApp.fetch(webhookurl, options);
  // レスポンスをログ出力
  Logger.log(response.getContentText());
}

function doGet(e) {
  try{
    const today = Utilities.formatDate(new Date(), "JST", "yyyy-MM-dd");
    const activeacount = Session.getActiveUser().getUserLoginId();
    const row = e.parameter.row;
    var page = e.parameter.page;
    var p1 = e.parameter.p1;
    if (!page) {
      page = 'index';
    }

  // msg.html(エラー msgページへ遷移)
    if ((row == "" && page == 'index')||(row == "" && page == 'msg')){
        let errorcheck = "ページが存在しません。";
        var t = HtmlService.createTemplateFromFile('msg');
        t.msg = errorcheck;
        t.row = row;
        return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
                .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
                .setTitle('アルコールチェッカーシステム');
    }
    if (row != "" && p1 == 'result'){
        let errorcheck = "登録しました。";
        var t = HtmlService.createTemplateFromFile('msg');
        t.msg = errorcheck;
        t.row = row;
        return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
                .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
                .setTitle('アルコールチェッカーシステム');
    }

  // index.html(アルコールチェッカーシステム)
    // 条件 本日の日付で顔写真、チェッカー画像があり、酒気帯び有無の確認が「OK」「NG」でないもの
    if(page == 'index'){
      //（sheet:確認者管理）
      let values1 = kakuninSheet.getRange(row, 1, 1, 16).getValues()[0];

      // msg.html(エラー msgページへ遷移)
      if (kakuninSheet.getLastRow() < row){
          let errorcheck = "ページが存在しません。";
          var t = HtmlService.createTemplateFromFile('msg');
          t.msg = errorcheck;
          t.row = 1;
          return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
                  .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
                  .setTitle('アルコールチェッカーシステム');
      }
      // 該当データチェック 本日の日付で、酒気帯び有無の確認が「OK」「NG」でないもの
      var date = Utilities.formatDate(values1[6], "JST", "yyyy-MM-dd");
      if (today != date || values1[10] != ""){
          let errorcheck = "判定済みのデータです。";
          var t = HtmlService.createTemplateFromFile('msg');
          t.msg = errorcheck;
          t.row = row;
          return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
                  .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
                  .setTitle('アルコールチェッカーシステム');
      }

      // 代理確認Link Clicl Check
      if (p1=='dairi'){
        // Chat 送信
        var chatvalue = get_chatvalue_driver(values1[3]);    
        var chaturl = ChatURL;
        var chatthread = ChatThread;
        if (chatvalue[2]!=""){
          chaturl = chatvalue[5];
          chatthread = chatvalue[6];
        }
        var kakuninsha = get_acountname(activeacount);
        var name = values1[2];
        let body = "";
        //body += kakuninsha + "様が" + name + "様の代理確認を行いました。";
        body += kakuninsha + "様が" + name + "様の代理確認ページを開きました。";

        const a = googlechatSend(body,chaturl,chatthread);
      }

      //実施日時
      let day = values1[6];
      values1[6] = Utilities.formatDate(new Date(day), "JST", "yyyy/MM/dd HH:mm:ss");

      //運転者電話番号
      var telnum = get_acountelnum(values1[3]);

      //確認者meeturl
      var meeturl = get_meeturl(activeacount);

      //（sheet:指示内容管理）
      let shijiLastRow = shijiSheet.getLastRow();
      let values2 = shijiSheet.getRange(2, 1, shijiLastRow-1, 2).getValues();

      var t = HtmlService.createTemplateFromFile(page);
      t.values1 = values1;
      t.values2 = JSON.stringify(values2);
      t.row = row;
      t.telnum = telnum;
      t.meeturl = meeturl;
      //console.log(values2);
      //console.log(activeacount);
      return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
              .setTitle('アルコールチェッカーシステム');

  // taimen.html(道路交通法施行規則確認（対面用）登録)
    } else if(page == 'taimen'){
      var t = HtmlService.createTemplateFromFile(page);

      //（sheet:確認者管理）
      let kakuninshaLastRow = kakuninshaSheet.getLastRow();
      let values1 = kakuninshaSheet.getRange(2, 2, kakuninshaLastRow-1, 2).getValues();

      //（sheet:運転者管理）
      //let driverLastRow = driverSheet.getLastRow();
      //let values2 = driverSheet.getRange(2, 2, driverLastRow-1, 3).getValues();
      let values2 = get_todaydriverdata();

      //（sheet:指示内容管理）
      let shijiLastRow = shijiSheet.getLastRow();
      let values3 = shijiSheet.getRange(2, 1, shijiLastRow-1, 2).getValues();

      t.values1 = JSON.stringify(values1);
      t.values2 = JSON.stringify(values2);
      t.values3 = JSON.stringify(values3);
      t.activeacount = activeacount;
      t.row = row;
      return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
              .setTitle('（対面用）道路交通法施行規則確認'); 

  // list.html(アルコールチェッカーシステム 代理確認一覧)
    // 条件 本日の日付で顔写真、チェッカー画像があり、酒気帯び有無の確認が「OK」「NG」でないもの
    } else if(page == 'list'){
      //（sheet:道路交通法施行規則確認内容）
      let values1 = get_kakunindata();
      //console.log(values1);
      
      var t = HtmlService.createTemplateFromFile(page);
      t.kakuninform = KakuninForm;
      t.values1 = values1;
      t.today = today;
      t.row = row;
      return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME) 
              .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
              .setTitle('代理確認一覧');

  // msg.html(アルコールチェッカーシステム 代理確認依頼 msgページへ遷移)
    } else if(page == 'msg'){
      //（sheet:道路交通法施行規則確認内容）
      let values1 = kakuninSheet.getRange(row, 1, 1, 16).getValues()[0];
      var driver = values1[3];
      var name = values1[2];
      var kakuninsha = values1[0];
      var kakunin = values1[5];

      // Chat 送信
      var chatvalue = get_chatvalue_driver(driver);    
      var chaturl = ChatURL;
      var chatthread = ChatThread;
      if (chatvalue[2]!=""){
        chaturl = chatvalue[5];
        chatthread = chatvalue[6];
      }
              
      let body = "";
      body += kakuninsha + "様から代理確認依頼です。" + name + "様の" + kakunin + "をお願いします\n\n";
      body += KakuninForm + "?page=index&row=" + row + "&p1=dairi";

      const a = googlechatSend(body,chaturl,chatthread);

      // msg.html(代理確認依頼 msgページへ遷移)
      let strmsg = kakuninsha + "様から" + name + "様の代理確認依頼をchatに送信しました";
      var t = HtmlService.createTemplateFromFile(page);
      t.msg = strmsg;
      t.row = row;
      return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME) 
              .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
              .setTitle('アルコールチェッカーシステム 代理確認依頼');

  // debug.html()
    } else if(page == 'debug'){
      //（sheet:確認者管理）
      let values1 = kakuninSheet.getRange(row, 1, 1, 16).getValues()[0];

      //実施日時
      var day = values1[6];
      values1[6] = Utilities.formatDate(new Date(day), "JST", "yyyy/MM/dd HH:mm:ss");

      //運転者電話番号
      var telnum = get_acountelnum(values1[3]);

      //確認者meeturl
      var meeturl = get_meeturl(activeacount);

      //確認日時
      if (values1[15]!=""){
        var day = values1[15];
        values1[15] = Utilities.formatDate(new Date(day), "JST", "yyyy/MM/dd HH:mm:ss");
      }

      var t = HtmlService.createTemplateFromFile(page);
      t.values1 = values1;
      t.row = row;
      t.telnum = telnum;
      t.meeturl = meeturl;
      //console.log(values2);
      //console.log(activeacount);
      return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
              .setTitle('確認用Debugページ');


  // msg.html(エラー msgページへ遷移)
    } else {
      let errorcheck = "ページが存在しません。";
      var t = HtmlService.createTemplateFromFile('msg');
      t.msg = errorcheck;
      t.row = row;
      return t.evaluate().setSandboxMode(HtmlService.SandboxMode.IFRAME)
              .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, user-scalable=no')
              .setTitle('アルコールチェッカーシステム');        
    }
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// index.html(アルコールチェッカーシステム)
//--------------------------------------------------
function getAppUrl() {
  return ScriptApp.getService().getUrl();
}

function doSubmitAjax(req) {
    const params = req.parameters;
    const resObj = {};
    insertRecord(params);
    return resObj;
  }
  function insertRecord(param){
    const activeacount = Session.getActiveUser().getUserLoginId();
    let time = Utilities.formatDate(new Date(), "JST", "yyyy/MM/dd HH:mm:ss");
    const data = [[
      param.insertrow,
      param.numval,
      param.text4,
      param.checkvalue,
      param.checkvalue1
    ]];
    //スプレッドシートに書きこむAPI
    try {
      let insertRow = 0;
      let insertkakunin = "アルコール検知器､写真、電話";
      let insertNumval = "";
      let insertText = "";
      let insertcheck = "";
      let insertcheck1 = "";
      if (data[0]){
        insertRow = data[0][0];
        insertNumval = data[0][1];    //検知器
        insertText = data[0][2];      //指示内容
        insertcheck = data[0][3];     //電話での確認
        insertcheck1 = data[0][4];    //酒気帯び有無の確認
      }
      //代理確認者
      const kacount = kakuninSheet.getRange(insertRow, 1).getValue();
      if (kacount != activeacount ){
        var name = get_acountname(activeacount);
        kakuninSheet.getRange(insertRow, 17).setValue(name);
        kakuninSheet.getRange(insertRow, 18).setValue(activeacount);
      }
      kakuninSheet.getRange(insertRow, 8).setValue(insertkakunin);
      kakuninSheet.getRange(insertRow, 9).setValue(insertNumval);
      kakuninSheet.getRange(insertRow, 10).setValue(insertcheck);
      kakuninSheet.getRange(insertRow, 11).setValue(insertcheck1);
      kakuninSheet.getRange(insertRow, 12).setValue(insertText);
      kakuninSheet.getRange(insertRow, 16).setValue(time);
      kakuninSheet.getRange(insertRow, 18).setValue(activeacount);  //代理確認者アカウント

      //投稿者に判定メール
      sendcheckmail(insertRow);
    }
    catch(error) {
      console.error(printError(error));
    }
  }

function getFileUrl(url){
  try{
    let imgid = "";
    if (url.match(/id=(.*)/)){
      imgid = url.match(/id=(.*)/)[1];
    }
    var url = DriveApp.getFileById(imgid).getDownloadUrl();
    return url + '&access_token=' + ScriptApp.getOAuthToken();    
  }
  catch(error) {
    var url = DriveApp.getFileById(dfimageid).getDownloadUrl();
    return url + '&access_token=' + ScriptApp.getOAuthToken();    
    console.error(printError(error));
  }
}

function getFileUrl_idpre(url){
  try{
    let imgid = "";
    let rturl = "";
    if (url.match(/id=(.*)/)){
      imgid = url.match(/id=(.*)/)[1];
      rturl = 'https://drive.google.com/file/d/' + imgid + '/preview'; 
    }else{
      // ksi logo
      rturl = 'https://drive.google.com/file/d/14HG1xaXmwB4cFlO8JtYMMOykBhtkHXgI/preview'; 
    }
    return rturl; 
  }
  catch(error) {
    return "";    
  }
}

//--------------------------------------------------
// taimen.html(道路交通法施行規則確認（対面用）登録)
//--------------------------------------------------
function doSubmitAjax_taimen(req) {
    const params = req.parameters;
    const resObj = {};
    insertRecord_taimen(params);
    return resObj;
  }
  function insertRecord_taimen(param){
    const activeacount = Session.getActiveUser().getUserLoginId();
    let time = Utilities.formatDate(new Date(), "JST", "yyyy/MM/dd HH:mm:ss");
    const data = [[
      param.text1,
      param.numval1,
      param.text2,
      param.numval2,
      param.text3,
      param.carnum,
      param.numval,
      param.checkvalue,
      param.checkvalue1,
      param.checkvalue2
    ]];
    //スプレッドシートに書きこむAPI
    try {
      let kakuninLastRow = kakuninSheet.getLastRow();
      let insertkakunin = "アルコール検知器､対面";
      let insertText1 = "";
      let insertText2 = "";
      let insertText3 = "";
      let insertNumval  = "";
      let insertNumval1 = "";
      let insertNumval2 = "";
      let insertCarnum = "";
      let insertcheck = "";
      let insertcheck1 = "";
      let insertcheck2 = "";
      if (data[0]){
        insertText1 = data[0][0];     //確認者
        insertNumval1 = data[0][1];   //確認者アカウント
        insertText2 = data[0][2];     //運転者
        insertNumval2 = data[0][3];   //運転者アカウント
        insertText3 = data[0][4];     //指示内容
        insertCarnum = data[0][5];    //車両ナンバー
        insertNumval  = data[0][6];   //検知器
        insertcheck = data[0][7];     //乗車確認
        insertcheck1 = data[0][8];    //対面での確認
        insertcheck2 = data[0][9];    //酒気帯び有無の確認
      }
      kakuninSheet.getRange(kakuninLastRow + 1, 1).setValue(insertText1);
      kakuninSheet.getRange(kakuninLastRow + 1, 2).setValue(insertNumval1);
      kakuninSheet.getRange(kakuninLastRow + 1, 3).setValue(insertText2);
      kakuninSheet.getRange(kakuninLastRow + 1, 4).setValue(insertNumval2);
      kakuninSheet.getRange(kakuninLastRow + 1, 5).setValue(insertCarnum);
      kakuninSheet.getRange(kakuninLastRow + 1, 6).setValue(insertcheck);
      kakuninSheet.getRange(kakuninLastRow + 1, 7).setValue(time);
      kakuninSheet.getRange(kakuninLastRow + 1, 8).setValue(insertkakunin);
      kakuninSheet.getRange(kakuninLastRow + 1, 9).setValue(insertNumval);
      kakuninSheet.getRange(kakuninLastRow + 1, 10).setValue(insertcheck1);
      kakuninSheet.getRange(kakuninLastRow + 1, 11).setValue(insertcheck2);
      kakuninSheet.getRange(kakuninLastRow + 1, 12).setValue(insertText3);
      kakuninSheet.getRange(kakuninLastRow + 1, 16).setValue(time);
    }
    catch(error) {
      console.error(printError(error));
    }
  }

//--------------------------------------------------
// 条件 本日のdata
//--------------------------------------------------
function get_todaydriverdata(){
  try{
    //（sheet:運転者管理）
    let driverLastRow = driverSheet.getLastRow();
    let values = driverSheet.getRange(2, 2, driverLastRow-1, 3).getValues();
    var rtndata = [];

    // 本日のデータ
    let valuest = get_todaydata();

    for(var i = 0;i<values.length;i++){
      var todaydata = "";

      //対象データ：本日分
      for(var k = 0;k<valuest.length;k++){
        if (values[i][1] == valuest[k][1]){
          if (todaydata!=""){todaydata = todaydata + " ";}
          todaydata = todaydata + valuest[k][2];
        }
      }
      rtndata.push([values[i][0],values[i][1],values[i][2],todaydata]);
    }
    //console.log(rtndata);
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// 条件 本日のdata
//--------------------------------------------------
function get_todaydata(){
  try{
    var today = Utilities.formatDate(new Date(), "JST", "yyyy-MM-dd");
    let kakuninLastRow = kakuninSheet.getLastRow();
    let values = kakuninSheet.getRange(2, 1, kakuninLastRow-1, 17).getValues();//最終列:行番代入
    var rtndata = [];

    //対象データ：本日分
    for(var i = 0;i<values.length;i++){
      if (values[i][6]!=""){
        var date = Utilities.formatDate(values[i][6], "JST", "yyyy-MM-dd");
        if (today == date){
          var str = "";
          // 電話での確認、酒気帯び有無の確認が「OK」
          if (values[i][9]=="OK" && values[i][10]=="OK"){
            if (values[i][5]=="乗車前確認"){
              str = "前済";
            } else if (values[i][5]=="乗車終了確認"){
              str = "終済";
            } else if (values[i][5]=="乗車途中確認"){
              str = "中済";
            }
          }
          rtndata.push([values[i][2],values[i][3],str]);
        }
      }
    }
    //console.log(rtndata);
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// list.html(アルコールチェッカーシステム 代理確認一覧)
//--------------------------------------------------
// 条件 本日の日付で顔写真、チェッカー画像があり、酒気帯び有無の確認が「OK」「NG」でないもの
//--------------------------------------------------
function get_kakunindata(){
  try{
    var today = Utilities.formatDate(new Date(), "JST", "yyyy-MM-dd");
    let kakuninLastRow = kakuninSheet.getLastRow();
    let values = kakuninSheet.getRange(2, 1, kakuninLastRow-1, 17).getValues();//最終列:行番代入
    var rtndata = [];

    //対象データ：本日分、顔写真、チェッカー画像のあるデータ
    for(var i = 0;i<values.length;i++){
      if (values[i][6]!="" && values[i][13]!="" && values[i][14]!=""){
        //酒気帯び有無の確認
        if (values[i][10] == ""){
          values[i][16] = i+2;
          var date = Utilities.formatDate(values[i][6], "JST", "yyyy-MM-dd");
          if (today == date){
            rtndata.push(values[i]);
          }
        }
      }
    }
    //console.log(rtndata);
    return JSON.stringify(rtndata);
  }
  catch(error) {
    console.error(printError(error));
  }
}

//--------------------------------------------------
// アカウント名取得（sheet:運転者管理）
//--------------------------------------------------
function get_acountname(pacount){
  try{
    let driverLastRow = driverSheet.getLastRow();
    let values = driverSheet.getRange(2, 2, driverLastRow-1, 4).getValues();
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

//--------------------------------------------------
// 電話番号取得（sheet:運転者管理）
//--------------------------------------------------
function get_acountelnum(pacount){
  try{
    let driverLastRow = driverSheet.getLastRow();
    let values = driverSheet.getRange(2, 2, driverLastRow-1, 4).getValues();
    var rtndata = "";

    //対象データ：本日分、顔写真、チェッカー画像のあるデータ
    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][1]){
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
// ChatRoom 情報取得（sheet:確認者管理）
//--------------------------------------------------
function get_chatvalue(pacount){
  try{
    let kakuninshaLastRow = kakuninshaSheet.getLastRow();
    let values = kakuninshaSheet.getRange(2, 1, kakuninshaLastRow-1, 6).getValues();
    var rtndata=[];

    //対象データ：本日分、顔写真、チェッカー画像のあるデータ
    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][2]){
        rtndata = values[i];
        //console.log(rtndata);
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
// ChatRoom 情報取得（sheet:運転者管理）
//--------------------------------------------------
function get_chatvalue_driver(pacount){
  try{
    let driverLastRow = driverSheet.getLastRow();
    let values = driverSheet.getRange(2, 1, driverLastRow-1, 7).getValues();
    var rtndata=[];

    //対象データ：本日分、顔写真、チェッカー画像のあるデータ
    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][2]){
        rtndata = values[i];
        //console.log(rtndata);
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
// MeetURL取得（sheet:確認者管理）
//--------------------------------------------------
function get_meeturl(pacount){
  try{
    let kakuninshaLastRow = kakuninshaSheet.getLastRow();
    let values = kakuninshaSheet.getRange(2, 2, kakuninshaLastRow-1, 5).getValues();
    var rtndata = "";

    //対象データ：本日分、顔写真、チェッカー画像のあるデータ
    for(var i = 0;i<values.length;i++){
      if (pacount == values[i][1]){
        rtndata = values[i][2];
        break;
      }
    }
    return rtndata;
  }
  catch(error) {
    console.error(printError(error));
  }
}
