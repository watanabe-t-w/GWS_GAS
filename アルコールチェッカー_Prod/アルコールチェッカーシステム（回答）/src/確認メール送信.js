//デバッグ用パラメータ作成
function debugDoGet(){
  let tmp = ['watanabe-t@ksinet.co.jp', '渡部', '06-6314-1905'];
  const a = sendKakuninmail_html(25,[tmp]);
}

function sendKakuninmail(row,[data]) {
  try{
    let kakuninmailadress = data[0];  //確認者メールアドレス
    let username = data[1];           //username
    let usertel = data[2];            //usertel

    const recipient = kakuninmailadress;  //確認者メールアドレス
    const subject = "アルコールチェッカー 確認メール";
    let body = "";
    body += username;                 //username
    body += "様からアルコールチェッカー 確認メールが届いています。\n\n";
    body += "以下URLをクリックして数値の確認をお願いします。\n";
    body += KakuninForm + "?row=" + row;
    body += "\n\n";
    body += username;                 //username
    body += "様へ電話で健康状態、応答の声の調子等の確認をお願いします。\n\n";
    body += "tel:" + usertel;
    body += "\n\n";
    //console.log([body]);
    SendMail(recipient, subject, body);
  }
  catch(error) {
    console.error(printError(error));
  }
}

function sendKakuninmail_html(row,[data]) {
  try{
    let kakuninmailadress = data[0];  //確認者メールアドレス
    let username = data[1];           //username
    let usertel = data[2];            //usertel

    const recipient = kakuninmailadress;  //確認者メールアドレス
    const subject = "アルコールチェッカー 確認メール";

    let body = "";
    body += username;                 //username
    body += "様からアルコールチェッカー 確認メールが届いています。<br>";
    body += "以下URLをクリックして数値の確認をお願いします。<br>";
    body += "<br>";
    body += KakuninForm + "?row=" + row;
    body += "<br><br>";
    body += username;                 //username
    body += "様へ電話で健康状態、応答の声の調子等の確認をお願いします。<br>";
    body += "<a href='tel:" + usertel + "'>tel:" + usertel + "</a><br>";
    body += "<br>";
    body += "<a href=" + KakuninForm + "?page=msg&row=" + row + "><< 直ぐに対応できないので代理確認依頼をChatに送信する >></a>";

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