function SendMail(recipient, subject, textBody) {
  let options = {name: "KSI社内システム"};
        //{from: "kss@ksinet.co.jp", name: "KSI社内システム"};
  try {
    GmailApp.sendEmail(recipient, subject ,textBody, options);
  }
  catch(error) {
    console.error(printError(error));
  }
}

