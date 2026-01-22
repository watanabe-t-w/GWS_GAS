//デバッグ用パラメータ作成
function debugDoChat(){
  /*
  var url = "https://script.google.com/a/macros/ksinet.co.jp/s/AKfycbzvU6M6wfENpbySyAyETqPLjTDKnZTzqL3ORB8Ax_XLKL5aGPePeczLp-JAU-7LVJCQ/exec?page=taimen";
  var row = 25;
  let body = "";
    body += "○○の代理確認をお願いします。\n";
    body += url;
    //body += "<a href='" + url + "?row=" + row + "'>○○の代理確認をお願いします。</a>";

  const a = googlechatSend(body);
  */

  // グループChat 送信
  var chaturl = 'https://chat.googleapis.com/v1/spaces/AAAAx70KT64/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=ldnwba-evvv3aBTfYsHr9D8LPQJk4hGpLL1qpNRv61k'
  var chatthread = 'spaces/AAAAx70KT64/threads/1zHJ9NC2D7k';

  let body = "";
  body += "南支店 テスト投稿\n\n";
  body += "運転者〇〇の" + "乗車〇確認" + "がまだされていません。" + "運転者〇〇" + "様の代理確認をお願いします。\n\n";
  body += KakuninForm + "?page=index&row=2&p1=dairi";  
  const a = googlechatSend(body,chaturl,chatthread);
}

//スレッド名を取得する
function threadnameget() {
  var url = ChatURL;
  var text = 'thread name確認投稿 南支店';

  var payload = {
    "text" : text
    }
  var json = JSON.stringify(payload); 
  var options = {
    "method" : "POST",
    "contentType" : 'application/json; charset=utf-8',
    "payload" : json
  }

  var response = UrlFetchApp.fetch(url, options);
  Logger.log(response);
}

//スレッドに投稿
// chatthread廃止
/*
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
*/
function googlechatSend(text,chaturl,chatthread){
  try {
    // 送信内容を生成
    var payload  = {
        'text'      : text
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

