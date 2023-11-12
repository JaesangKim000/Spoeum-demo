const INVALID_MESSAGE = {
  userType: { msg: '파트너를 선택 해 주세요.', isCustom: true },
  contract: { msg: '계약 유형을 선택 해 주세요.', isCustom: true },
  challengechecked: { msg: '대회를 선택 해 주세요.', isCustom: true },
  caddieType: { msg: '하나 이상의 캐디 유형을 선택하세요.', isCustom: true },
  paymentTax: { msg: '임금 세금 포함 여부를 선택하세요.', isCustom: true },
  paymentWeekly: { msg: '지급 가능 액수를 입력해 주세요', isCustom: false },
  noticeTitle: { msg: '공고 제목을 입력해 주세요', isCustom: false },
  paymentTypeGames: { msg: '경기 회수를 입력해 주세요', isCustom: false },
  paymentDaily: { msg: '고정일급을 입력해 주세요.', isCustom: false },
  paymentTraning: { msg: '고정연습비용을 입력해 주세요.', isCustom: false },
  airjejuCost: { msg: '희망 금액을 입력해 주세요.' },
};

const nextRecruit = (element) => {
  var form = element.closest('form');
  console.log(form);

  if (!form.checkValidity()) {
    var invalid = form.querySelector('*:invalid');
    if (INVALID_MESSAGE[invalid.name].isCustom) {
      invalid
        .closest('.input-group-box')
        .querySelectorAll('.input-group-target')
        .forEach((t) => {
          t.classList.remove('is-valid');
          t.classList.add('is-invalid');
        });
    } else {
      invalid.classList.remove('is-valid');
      invalid.classList.add('is-invalid');
    }

    openMessageModal('sm', INVALID_MESSAGE[invalid.name].msg);
    return false;
  }

  const formdata = new FormData(form);
  fetch('./common/recruit/setSession.php', { method: 'post', body: formdata }).then((res) => {
    res.text().then((restext) => {
      // console.log(restext);
      location.href = form.action;
    });
  });
};

window.nextRecruit = nextRecruit;

$(document).on('click', (e) => {
  // $(this).removeClass("is-invalid");
  if (e.target.closest('.input-group-box')) {
    e.target
      .closest('.input-group-box')
      .querySelectorAll('.is-invalid')
      .forEach((t) => {
        t.classList.remove('is-invalid');
      });
  } else {
    e.target.classList.remove('is-invalid');
  }
});

// checkbox
$(document).on('change', '.challengechecked', (e) => {
  var type = $('#scheduleList').data('checktype');
  if (type == 'only') {
    $('#scheduleList').find('input[type=checkbox]:checked').not($(e.target)).prop('checked', false);
  } else if (type == 'all') {
    if (e.target.checked) {
      var _this = e.target.closest('.challengecheckedBox');
      // console.log(_this.classList)
      let match = [..._this.classList].find((t) => {
        return /kind_/.test(t);
      });
      $('#scheduleList')
        .find('.challengecheckedBox')
        .each((i, e) => {
          if (!e.classList.contains(match)) {
            e.querySelector('input[type=checkbox]').checked = false;
            e.querySelector('input[type=checkbox]').disabled = true;
            e.classList.add('disabled');
          }
        });
    } else {
      var cnt = $('#scheduleList').find('input[type=checkbox]:checked').length;
      if (cnt < 1) {
        $('#scheduleList')
          .find('.challengecheckedBox')
          .each((i, e) => {
            if (!e.classList.contains('originDisable')) {
              e.querySelector('input[type=checkbox]').disabled = false;
              e.classList.remove('disabled');
            }
          });
      }
    }
  }

  var checked = new Array();
  $('#scheduleList')
    .find('input[type=checkbox]:checked')
    .each((idx, ele) => {
      checked.push(ele.dataset.seq);
    });
  $('#challengechecked').val(checked.join(','));
});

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

function checkboxRequired(el) {
  var parent = el.closest('.input-group-box');
  var arr = new Array();
  parent.querySelectorAll('input[type=checkbox]:checked').forEach((t) => {
    arr.push(t.value);
  });

  parent.querySelector('input[type=text]').setAttribute('value', arr.join(','));
}
window.checkboxRequired = checkboxRequired;

const offercheck = async (element) => {
  var form = element.closest('form');

  if (!form.checkValidity()) {
    var invalid = form.querySelector('*:invalid');
    if (INVALID_MESSAGE[invalid.name].isCustom) {
      invalid
        .closest('.input-group-box')
        .querySelectorAll('.input-group-target')
        .forEach((t) => {
          t.classList.remove('is-valid');
          t.classList.add('is-invalid');
        });
    } else {
      invalid.classList.remove('is-valid');
      invalid.classList.add('is-invalid');
    }
    var cls = invalid.closest('div').querySelector('*[id]');
    openMessageModal('sm', INVALID_MESSAGE[invalid.name].msg, '#' + cls.id);
    return false;
  }

  const formdata = new FormData(form);
  await fetch('./common/recruit/setSession.php', { method: 'post', body: formdata });
  var modalElement = await fetch('./common/recruit/getModalInfo.php');
  modalElement.text().then((resText) => {
    // console.log(resText);
    $('#recruitModalBody').html(resText);
    var modal = new bootstrap.Modal(document.getElementById('offerListModal'), {
      backdrop: 'static',
      keyboard: false,
      focus: true,
    });
    modal.show();
  });
};
window.offercheck = offercheck;

const offercheck_pro = async (element) => {
  var form = element.closest('form');

  if (!form.checkValidity()) {
    var invalid = form.querySelector('*:invalid');
    if (INVALID_MESSAGE[invalid.name].isCustom) {
      invalid
        .closest('.input-group-box')
        .querySelectorAll('.input-group-target')
        .forEach((t) => {
          t.classList.remove('is-valid');
          t.classList.add('is-invalid');
        });
    } else {
      invalid.classList.remove('is-valid');
      invalid.classList.add('is-invalid');
    }
    var cls = invalid.closest('div').querySelector('*[id]');
    openMessageModal('sm', INVALID_MESSAGE[invalid.name].msg, '#' + cls.id);
    return false;
  }

  const formdata = new FormData(form);
  await fetch('./common/recruit/setSession.php', { method: 'post', body: formdata });
  var modalElement = await fetch('./common/recruit/getModalInfo_a.php');
  modalElement.text().then((resText) => {
    // console.log(resText);
    $('#recruitModalBody').html(resText);
    var modal = new bootstrap.Modal(document.getElementById('offerListModal'), {
      backdrop: 'static',
      keyboard: false,
      focus: true,
    });
    modal.show();
  });
};
window.offercheck_pro = offercheck_pro;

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

// 대회 중복 판단
function checkOverlap() {
  // 체크된 경기 확인
  $('input[type=checkbox]:checked').each(function () {
    // 경기 ID
    var mId = $(this).data('seq');

    // 경기 포함 여부 확인
    if (mId) {
      $.ajax({
        url: './common/action/checkOverlap.php',
        data: {
          match: mId,
        },
        success: (res) => {
          if (res == 'false') {
            return false;
          } else {
            return true;
          }
        },
      });
    }
  });
}
window.checkOverlap = checkOverlap;
