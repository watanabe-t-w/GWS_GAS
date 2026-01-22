function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu("パスワード生成")  // メニュー名
    .addItem("宛先ごとに生成", "generatePassword")  // 表示名と関数名
    .addToUi();
}

function generatePassword() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues(); // 全データ取得
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#%&';
  const passwordLength = 10;

  for (let i = 0; i < data.length; i++) {
    const recipientName = data[i][0]; // A列（0列目）

    // A列に宛先名が入っていて、まだB列にパスワードが未入力の行だけ処理
    if (recipientName && !data[i][1]) {
      // パスワード生成
      let password = '';
      for (let j = 0; j < passwordLength; j++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
      }

      // メッセージ本文作成
      const message = `ファイルにパスワードを設定しております\n後程メールにてご連絡させて頂きます\n\nファイルパスワードを送付させて頂きます\n\n[Password]\n${password}\n`

      // セルに書き込み（B列：パスワード、C列：メッセージ、D列：タイムスタンプ）
      sheet.getRange(i + 1, 2).setValue(password);        // B列
      sheet.getRange(i + 1, 3).setValue(message);         // C列
      sheet.getRange(i + 1, 4).setValue(new Date());      // D列
    }
  }
}
