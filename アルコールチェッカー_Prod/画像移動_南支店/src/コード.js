//保存先GoogleドライブID(フォルダ)
//顔画像
const honnin = "1iF8JLkSAaG3hApZMSJrDR_YcBr3bSuSaqCm7I5U03uFqIzGISCdDSNW243PGdyWmhhQtLdOe";
const HonImgFolder = DriveApp.getFolderById(honnin);
const honnin_bk = "1ZjmyUcAb29uo1-wFeXsTLKWwwJxqX4tK";
const HonImgFolder_bk = DriveApp.getFolderById(honnin_bk);

//アルコールチェッカー画像
const alcohol = "1BKrB7qXKp6Sqc2-rylGmsPfrtK3yGVafoN-KAjrjLvdwczE3LsYIDI73wuqR1-Btl7ji56CJ";
const ArcImgFolder = DriveApp.getFolderById(alcohol);
const alcohol_bk = "1mY3P4zT6fcoBkbxvm5Bq8Ci-R3WBUSQO";
const ArcImgFolder_bk = DriveApp.getFolderById(alcohol_bk);

//--------------------------------------------------
// 画像移動
//--------------------------------------------------
function gazoido(){
  try {
    var date = new Date();
    date.setDate(date.getDate() - 1);
    var datef = Utilities.formatDate(date, "JST", "yyyy-MM-dd");
    var prams = "modifiedDate < '" + datef + "'";
    //console.log([prams]);

    //顔画像
    var files = HonImgFolder.searchFiles(prams);
    while (files.hasNext()) {
      var file = files.next();
      let fileName = file.getName();    // ファイル名
      let fileid = file.getId();        // id
      console.log([fileid],[fileName]);
      file.moveTo(HonImgFolder_bk);
    }

    //アルコールチェッカー画像
    var files = ArcImgFolder.searchFiles(prams);
    while (files.hasNext()) {
      var file = files.next();
      let fileName = file.getName();    // ファイル名
      let fileid = file.getId();        // id
      console.log([fileid],[fileName]);
      file.moveTo(ArcImgFolder_bk);
    }
  }catch(e){
    console.log(e.message);
  }
}
