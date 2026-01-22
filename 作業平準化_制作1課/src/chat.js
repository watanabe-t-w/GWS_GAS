//デバッグ用パラメータ作成
function debugDoChat(){
  /*
  let activeacount = Session.getActiveUser().getUserLoginId();
  let user = get_acountname(activeacount);    
  let body = user + "さんが 指示書番号:XXXX-XXXX を通知しました。\n\n";
  body += "https://docs.google.com/spreadsheets/d/" + SHEET_ID +  "/edit#gid=0?usp=share_link";
  body += "&p1=entry";
  */
  // グループChat
  let body = "作業平準化_制作1課\n\n";
  body +=  " chaturl:" + chaturl + "\n\n";
  body += "chatthread:" + chatthread;
  googlechatSend(body,chaturl,chatthread);
}

//スレッドに投稿
function googlechatSend(text,chaturl,chatthread){
  try {
    // 送信内容を生成
    var payload  = {
        'text'      : text,
        "thread": {
          "name": chatthread
        }
    };
    var options = {
        'method'      : 'post'                 ,
        'contentType' : 'application/json'     ,
        'payload'     : JSON.stringify(payload),
    };

    // 送信を実行
    var result = UrlFetchApp.fetch(chaturl, options);
  }
  catch(error) {
    console.error(printError(error));
  }
}
