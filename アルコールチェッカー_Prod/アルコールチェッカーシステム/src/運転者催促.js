//デバッグ用パラメータ作成
function debugDoChatsaisoku(){
  var chaturl = 'https://chat.googleapis.com/v1/spaces/AAAA1zkshM8/messages?key=AIzaSyDdI0hCZtE6vySjMm-WEfRq3CPzqKqqsHI&token=NdW7Iy_44mPqDlgQlxWvXzrtiNTdWF8B2VDFn7lE3YM%3D';
  var chatthread = 'spaces/AAAA1zkshM8/threads/wMDaLdTgUeY';

  let body = "";
  body += "TEST 渡部" + "様の" + "乗車確認" + "がまだされていません。" + "TEST 渡部" + "様の代理確認をお願いします。\n\n";
  body += KakuninForm + "?page=index&row=" + "78" + "&p1=dairi";
  const a = googlechatSend(body,chaturl,chatthread);
}

// 5分間隔のトリガーで、処理されてない申請があったらグループチャットに代理申請のメッセージを一度送信
function saisoku() {
  var date = new Date();
  var datef = new Date();
  var datet = new Date();
  datef.setMinutes(datef.getMinutes() -10);
  datet.setMinutes(datet.getMinutes() -5);
  var strdatetime = Utilities.formatDate(date, "JST", "yyyy/MM/dd HH:mm:ss");
  var fromtime = Utilities.formatDate(datef, "JST", "yyyy/MM/dd HH:mm:ss");
  var totime = Utilities.formatDate(datet, "JST", "yyyy/MM/dd HH:mm:ss");

  // 降順 実施日時が5分以上10分未満の投稿のみ
  //（sheet:アルコールチェッカーシステム）
  let alchkLastRow = kakuninSheet.getLastRow();
  let values = kakuninSheet.getRange(2, 1, alchkLastRow-1, 17).getValues();
  for (let i = values.length - 1; i >= 0; i--){
    // 実施日チェック
    var Jishitime = "";
    if (values[i][6]!=""){
      Jishitime = Utilities.formatDate(values[i][6], "JST", "yyyy/MM/dd HH:mm:ss");
    } else {
      break;
    }  

    if (Jishitime!=""){
      if (Jishitime < fromtime){
        break;
      }
    }
    
    //対象データ：本日分、酒気帯び未､判定顔写真、チェッカー画像のあるデータ
    if (values[i][10]=="" && values[i][13]!="" && values[i][14]!=""){
      if (Jishitime >= fromtime && Jishitime < totime){
        //console.log(Jishitime,fromtime,totime);
        var driver = values[i][3];
        var name = values[i][2];
        var kakuninsha = values[i][0];
        var kakunin = values[i][5];

        // Chat 送信
        var chatvalue = get_chatvalue_driver(values[i][3]);    
        var chaturl = ChatURL;
        var chatthread = ChatThread;
        if (chatvalue[2]!=""){
          chaturl = chatvalue[5];
          chatthread = chatvalue[6];
        }
                
        let body = "";
        var row = i + 2;
        body += name + "様の" + values[i][5] + "がまだされていません。" + name + "様の代理確認をお願いします。\n\n";
        body += KakuninForm + "?page=index&row=" + row + "&p1=dairi";

        //console.log(chaturl,chatthread);
        const a = googlechatSend(body,chaturl,chatthread);
      }
    }
  }
}
