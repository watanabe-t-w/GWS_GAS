//デバッグ用パラメータ作成
function debugDoSendmail(){
  var row = 106;
  const a = sendcheckmail(row);
}

function sendcheckmail(row) {
  try{   
    //------------------------------
    //  投稿者へメール送信
    //------------------------------
    let values = kakuninSheet.getRange(row, 1, 1, 18).getValues()[0];
    let useracount = values[3];    //useracount
    let kakuninname = values[0];   //確認者名
    let dairiname = values[16];    //代理確認者名
    let kakunincheck = values[10]; //酒気帯び有無の確認
    let kakuninShiji = values[11]; //指示内容

    const recipient = useracount;                  //useracount
    const subject = 'アルコールチェッカー 判定メール';

    let body = "";
    if (dairiname!=kakuninname){
      body += dairiname + '様から';                 //代理確認者名
    }else{
      body += kakuninname + '様から';               //確認者名
    }
    body += kakunincheck + 'の判定がされました。\n';  //確認チェック

    //指示内容
    if (kakunincheck=="NG"){
      body += "\n";
      body += kakuninShiji;                       
    }

    if (kakunincheck=="OK"){
      body += "\n";
      if (values[5] == "乗車前確認" || values[5] == "乗車途中確認"){
        body += "安全運転でいってらっしゃい。";
      } else if (values[5] == "乗車終了確認"){
        body += "安全運転おつかれさまでした。";
      }
    }

    SendMail(recipient, subject, body);
 }
  catch(error) {
    console.error(printError(error));
  }
}

//Meet mail
function sendmeetmail_html(row) {
  try{
    //（sheet:確認者管理）
    let values1 = kakuninSheet.getRange(row, 1, 1, 16).getValues()[0];
    let useracount = values1[3];    //useracount名

    const activeacount = Session.getActiveUser().getUserLoginId();
    var name = get_acountname(activeacount);
    var meeturl = get_meeturl(activeacount);  //確認者meeturl

    const recipient = useracount;                  //useracount
    const subject = 'アルコールチェッカー Google Meet招待';

    let body = "";
    body += name + '様との';
    body += 'Google Meetに参加する<br><br>';
    body += 'Meetのリンク<br>';
    body += "<a href='" + meeturl + "'>" + meeturl + "</a><br>";
    body += "<br>";

    let options = {
      from: "watanabe-t@ksinet.co.jp",
      name: "KSI社内システム",
      "htmlBody":body,
    };

    MailApp.sendEmail(recipient, subject, body, options);
  }
  catch(error) {
    console.error(printError(error));
  }
}

// 投稿者へChat送信
function sendchat(row) {
  try{   
    //（sheet:確認者管理）
    let values1 = kakuninSheet.getRange(row, 1, 1, 16).getValues()[0];
    var name = values1[2];
    var kakuninsha = values1[0];
    var kakunin = values1[5];

    // Chat 送信
    let body = "";
    body += kakuninsha + "様から代理確認依頼です。" + name + "様の" + kakunin + "をお願いします\n\n";
    body += KakuninForm + "?page=index&row=" + row;

    const a = googlechatSend(body);
  }
  catch(error) {
    console.error(printError(error));
  }
}
