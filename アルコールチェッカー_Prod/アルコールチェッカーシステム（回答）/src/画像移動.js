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
      //console.log([fileid],[fileName]);
      file.moveTo(HonImgFolder_bk);
    }

    //アルコールチェッカー画像
    var files = ArcImgFolder.searchFiles(prams);
    while (files.hasNext()) {
      var file = files.next();
      let fileName = file.getName();    // ファイル名
      let fileid = file.getId();        // id
      //console.log([fileid],[fileName]);
      file.moveTo(ArcImgFolder_bk);
    }
  }
  catch(e) {
    console.log([errorLog]);
  } 
}
