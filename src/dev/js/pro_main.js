getCaddieList1(4);

// function getCaddieList1(cnt) {
//     var filter1 = $("#filter1").val();

//     $.ajax({
//         crossOrigin: false,
//         // url: "./common/list/getCaddieList2.php",
//         url: "./common/list/getCaddieList.php",
//         data: {
//             filter2: filter1,
//             cnt: cnt,
//         },
//         type: "POST",
//         dataType: "text",
//         success: function (res) {
//             // console.log(res);
//             $("#caddieList").html(res);
//         },
//     });
// }

function getCaddieList1(cnt, seq) {
  var filter2 = $('#filter2').val();

  $.ajax({
    crossOrigin: false,
    url: './common/list/getCaddieList4.php',
    data: {
      filter2: filter2,
      cnt: cnt,
      seq: seq,
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      $('#caddieList').html(res);
    },
  });
}
// function getCaddieList2(cnt, seq, cc) {
//     var filter2 = $("#filter2").val();

//     $.ajax({
//         crossOrigin: false,
//         url: "./common/list/getCaddieList3.php",
//         data: {
//             filter2: filter2,
//             cnt: cnt,
//             seq: seq,
//             cc: cc,
//         },
//         type: "POST",
//         dataType: "text",
//         success: function (res) {
//             // console.log(res);
//             $("#caddieList2").html(res);
//         },
//     });
// }

function modalOpen(e, type) {
  var id = $(e).data('id');
  getCaddieDetail(id);
  $('#caddieInfoModal').modal('show');
  // if (type == "mycaddie") {
  //     $("#offercaddiebtn").hide()
  // } else {
  //     $("#offercaddiebtn").show()
  // }
  // $("#caddieInfoModal").modal("show");
}

function search() {
  var keyword = $('#pm001_input_searchPeople').val();
  location.href = './pro_caddie_list_001.php?keyword=' + keyword;
}
