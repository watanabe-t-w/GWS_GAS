//デバッグ用パラメータ作成
function debugDoMail(){
  const a = sendcheckmail(1);
}

function sendcheckmail(sjs,recipient,body) {
  try{   
    //------------------------------
    //  投稿者へメール送信
    //------------------------------
    const subject = '立候補指示書情報 ' + sjs;

    SendMail(recipient, subject, body);
 }
  catch(error) {
    console.error(printError(error));
  }
}

function SendMail(recipient, subject, textBody) {
  let options = {name: "KSI社内システム"};
        // {from: "kss@ksinet.co.jp", name: "KSI社内システム"};
  try {
    GmailApp.sendEmail(recipient, subject ,textBody, options);
  }
  catch(error) {
    console.error(printError(error));
  }
}
