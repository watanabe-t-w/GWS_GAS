//保存先GoogleドライブID(フォルダ)
//顔画像
const honnin = "16JyGzhRGVYpmyLxB5BADPJxieuIgGsQWnRRPLwMajeduz0limvlxytPDMZisvU-cO4pFzGl8";
const HonImgFolder = DriveApp.getFolderById(honnin);
const honnin_bk = "1otUsqJpdplNoPEqw3MRK0pBNCQwht3II";
const HonImgFolder_bk = DriveApp.getFolderById(honnin_bk);

//アルコールチェッカー画像
const alcohol = "1HkjWwP4-8waNcxURxEA2KJh1wCkDW5U3WGClo8KL3eAvTf5bHmQXipg0wPtxdxc359RmZ_3B";
const ArcImgFolder = DriveApp.getFolderById(alcohol);
const alcohol_bk = "1wrLW8ZpNoVw7wLHwMTPA1YRhOD-5gPue";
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
