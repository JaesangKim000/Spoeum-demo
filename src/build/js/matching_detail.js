function getSchedule() {
  var filter = $('input[name=challenge]:checked').val();
  if (filter == 'all') {
    $('#scheduleList').children().removeClass('d-none');
  } else {
    $('#scheduleList')
      .children('.kind_' + filter)
      .removeClass('d-none');
    $('#scheduleList')
      .children()
      .not('.kind_' + filter)
      .addClass('d-none');
  }
}
window.getSchedule = getSchedule;

// getScheduleList();

function getScheduleList() {
  var filter = $('input[name=challenge]:checked').val();

  $.ajax({
    crossOrigin: false,
    url: './common/list/getScheduleList.php',
    data: {
      filter: filter,
      type: 'select',
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      $('#scheduleList').html(res);
    },
  });
}

function confirm() {
  // 체크여부 확인
  var cnt = 1;
  var length = $('.challengechecked:checked').length;
  var sdt = '';
  var edt = '';
  var selected = [];

  $('.challengechecked:checked').each(function () {
    var seq = $(this).data('seq');
    let sd = $(this).data('sdt');
    let ed = $(this).data('edt');
    var context = '';
    selected.push(seq);
    if (cnt == 1) {
      sdt = sd;
    }
    if (cnt == length) {
      edt = ed;
    }

    cnt++;
  });

  context = '<p style="word-break: keep-all;"><span>' + sdt + '</span><span class="text-nowrap me-1"> ~ ' + edt + '</span><span>(총 ' + length + '경기)</span></p>';
  $('#contractTotal').html(context);
  $('input[name=contractTotal]').val(context);
  console.log(selected.toString());
  $('#schedule').val(selected.toString());
  if (length > 1) {
    $('#contract').attr('value', '장기계약');
  } else {
    $('#contract').attr('value', '단기계약');
  }
  // alert ($("input[name=contractTotal]").val());
}

// checkedContractDate();

// function checkedContractDate() {
//     let checkedKey = document.querySelector("input[name=checkedKey]").value;

//     $.ajax({
//         crossOrigin: false,
//         url: "./common/list/getScheduleDate.php",
//         data: {
//             checked_seq: checkedKey,
//         },
//         type: "POST",
//         dataType: "text",
//         success: function (res) {
//             console.log(res);
//         },
//     });
// }

$('input[name=paymentType]').on('change', (e) => {
  if ($('input[name=paymentType]:checked').val() == '경기당') {
    $('#paymentTypeGameBox').show();
  } else {
    $('#paymentTypeGameBox').hide();
  }
});

// $("input[name=paymentType]").on("change", function() {
//     if ($(this).val() == "경기당") {
//         document.getElementById("paymentTypeGameBox").style.cssText = "display: flex"
//     } else {
//         document.getElementById("paymentTypeGameBox").style.cssText = "display: none"
//     }
// })

// 제안서 폼
function offerOpen() {
  if (!$('#form_matchingPro')[0].checkValidity()) {
    alert('필수 항목을 입력 해 주세요.');
    $('#form_matchingPro').find(':invalid').eq(0).focus();
    var id = $('#form_matchingPro').find(':invalid').eq(0)[0].id;
    location.href = '#' + id;
    return false;
  }
  var form = $('#form_matchingPro').serializeArray();
  var object = {};

  for (var i = 0; i < form.length; i++) {
    object[form[i]['name']] = form[i]['value'];
  }

  // var data = JSON.stringify(object);
  console.log(object);

  if (!object['jeju_price']) {
    object['jeju_price'] = 0;
  }
  if (!object['airfare']) {
    object['airfare'] = '';
  }
  if (!object['roomCharge']) {
    object['roomCharge'] = '';
  }

  if (object['paymentWeekly']) {
    var incT = $("#incenBox input[name='incentiveType_[]']");
    var incV = $("#incenBox input[name='incentive_[]']");
    var incF = $("#incenBox input[name='incen_first[]']");
    var incL = $("#incenBox input[name='incen_last[]']");

    console.log(incT);

    var vArr = [];
    var eArr = [];

    incV.each((key, val) => {
      vArr.push($(val).val());
    });

    // f_l
    for (var i = 0; i < incF.length; i++) {
      var first = incF.eq(i).val();
      var last = incL.eq(i).val();
      var iName = 'TOP' + first + '~' + last;
      eArr.push(iName);
    }
    eArr.unshift(incT.eq(0).val());
    eArr.push(incT.eq(incT.length - 1).val());
    var incentive = '';
    for (var i = 0; i < eArr.length; i++) {
      incentive += eArr[i];
      incentive += ':';
      incentive += vArr[i] + '%';
      if (i < eArr.length - 1) {
        incentive += ', ';
      }
    }
    // var incentive =
    //     "우승: " +
    //     $("#mPro_incentive_1").val() +
    //     "%, TOP2~5: " +
    //     $("#mPro_incentive_2").val() +
    //     "%, TOP6~10: " +
    //     $("#mPro_incentive_3").val() +
    //     "%, CUT통과: " +
    //     $("#mPro_incentive_4").val() +
    //     "%";
  } else {
    var incentive = '우승: ' + $('#mPro_incentive_1').val() + '%, TOP3~5: ' + $('#mPro_incentive_2').val() + '%, TOP6~10: ' + $('#mPro_incentive_3').val() + '%';
  }
  var option = '제주 대회 출전 시: ';
  option += object['airjeju'] == '미지원' ? object['airjeju'] : object['jeju_price'] + '원';
  option += ', 해외 출전시: ' + object['airfare'] + ' ' + object['roomCharge'];

  var pp = '전반기:' + object['fh_pay'] + '원, 후반기:' + object['sh_pay'] + '원';

  $('#contract1').html(object['contractTotal']);

  if (object['paymentWeekly']) {
    $('#contract2').closest('.row').show();
    $('#contract3').closest('.row').show();
    $('#contract4').closest('.row').show();
    $('#contract5').closest('.row').show();
    $('#contract6').closest('.row').show();
    $('#contract7').closest('.row').show();
  } else {
    $('#contract2').closest('.row').show();
    $('#contract3').closest('.row').show();
    $('#contract4').closest('.row').hide();
    $('#contract5').closest('.row').show();
    $('#contract6').closest('.row').show();
    $('#contract7').closest('.row').hide();
    $('#contract9').closest('.row').hide();
    $('#contract10').closest('.row').hide();
  }
  $('#contract2').html(object['paymentTax']);
  $('#contract3').html(object['paymentWeekly']);
  $('#contract4').html(object['paymentType']);
  $('#contract5').html(object['incentiveTax']);
  $('#contract6').html(incentive);
  $('#contract7').html(option);
  $('#contract8').html(object['takeCap']);
  $('#contract11').html(object['etcMemo']);
  $('#contract33').html(pp);

  var modal = $('#offerListModal').modal('show');
}

// 제안서 전송
function submitOffer() {
  var form = $('#form_matchingPro').submit();
}

// 골프장 주소 검색 파트
$('#searchBtn').on('click', function () {
  new daum.Postcode({
    oncomplete: function (data) {
      console.log(data);
      var address = data.address;
      var roadAddress = data.roadAddress;
      var buildingName = data.buildingName;
      $('#mPro_meetingPlace').val(address + ' (' + buildingName + ')');
    },
  }).open();
});
