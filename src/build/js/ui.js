// ui = main + navbar

// main script
function httpRequest(params) {
  let { url, body, method, formData, data, header, success, fail } = params;
  if (!url) {
    return false;
  }
  if (!method) {
    method = 'POST';
  }
  let fd = new FormData();
  if (data) {
    try {
      data.forEach((v, k) => {
        fd.append(k, v);
      });
    } catch (e) {
      for (var i in data) {
        fd.append(i, data[i]);
      }
    }
  } else if (body) {
    for (var i in body) {
      fd.append(i, body[i]);
    }
  } else if (formData) {
    fd = formData;
  }

  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        success && success(xhr.response);
      } else {
        fail && fail(xhr.response);
      }
    }
  };

  xhr.open(method.toUpperCase(), url);
  if (header) {
    for (var i in header) {
      xhr.setRequestHeader(i, header[i]);
    }
  }
  xhr.send(fd);
}

// today
let date = new Date(),
  currentYear = date.getFullYear(),
  currentMonth = date.getMonth() + 1,
  currentDay = date.getDate();

if (currentDay < 10) {
  currentDay = '0' + currentDay;
}

var today = currentYear + '-' + currentMonth + '-' + currentDay;

// validate email
function validateEmail(email) {
  var re = /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
  return re.test(email);
}

// validate phone number
function validatePhone(phoneNumber) {
  phoneNumber = phoneNumber.split('-').join('');
  var regPhone = /^((01[1|6|7|8|9])[1-9]+[0-9]{6,7})|(010[1-9][0-9]{7})$/;
  return regPhone.test(phoneNumber);
}

let messageModal = document.querySelector('#messageModal'),
  messageModalDialog = messageModal.querySelector('.modal-dialog'),
  messageModalBody = messageModal.querySelector('.modal-body');

// open message modal
function openMessageModal(_size, _message, _focusTarget) {
  messageModalDialog.classList.remove(`modal-sm`);
  messageModalDialog.classList.remove(`modal-md`);
  messageModalDialog.classList.remove(`modal-lg`);
  messageModalDialog.classList.remove(`modal-xl`);
  messageModalDialog.classList.add(`modal-${_size}`);
  messageModalBody.innerHTML = _message;

  let modal = new bootstrap.Modal(messageModal);

  modal.show();

  if (_focusTarget) {
    messageModal.dataset.focus_target = _focusTarget;
  }
}

// focus target when closed messageModal
messageModal.addEventListener('hidden.bs.modal', () => {
  let target = messageModal.dataset.focus_target;

  target && document.querySelector(target).focus();
});

// 3자리 콤마 & 첫자리 0 삭제
function getNumber(el) {
  let num01, num02;

  num01 = el.value;
  // num02 = num01.replace(/\D/g, "");
  num02 = num01.replace(/^([^.]*\.)|\.+/g, '$1').replace(/[^\d.]+/g, '');
  num01 = setComma(num02);
  el.value = num01;
}

function setComma(n) {
  // let num = n.replace(/(^0+[0-9]+)/, "");
  let num = '';

  if (n.length > 1) {
    num = n.replace(/^0+([1-9])|^0+(0)/, '$1$2');
  } else {
    num = n;
  }

  let num1 = num.split('.')[0],
    num2 = num.split('.')[1];

  if (num2 == undefined) {
    num2 = '';
  } else {
    num2 = '.' + num2;
  }

  return num1.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + num2;
}

// change color
function changeStyleColor(_target, _color) {
  _target.style.color = _color;
}

// validation input
function input_validation(_target, _prop) {
  if (_prop == undefined) {
    if (_target.value == '') {
      _target.classList.remove('is-valid');
      _target.classList.add('is-invalid');
    } else {
      _target.classList.remove('is-invalid');
      _target.classList.add('is-valid');
    }
  } else {
    eval(`
          if (_target.value == "") {
              _target.${_prop}.classList.remove("is-valid");
              _target.${_prop}.classList.add("is-invalid");
          } else {
              _target.${_prop}.classList.remove("is-invalid");
              _target.${_prop}.classList.add("is-valid");
          }
      `);
  }
}

// clear target
function clearTarget(_target, _prop) {
  eval(`document.querySelector("${_target}").${_prop} = ""`);
}

// timer
function countTime(_s, _target) {
  let timerTime = _s;
  let target = document.querySelector(_target);

  let countTimeSetInterval = setInterval(() => {
    if (timerTime == 0) {
      clearInterval(countTimeSetInterval);
    }

    let m = parseInt(timerTime / 60);
    let s = timerTime % 60;

    if (m > 0) {
      m = `${m}분 `;
    } else if (m == 0) {
      m = '';
    }

    target.innerHTML = `${m}${s}초`;

    timerTime--;
  }, 1000);
}

// only open modal
function onlyModal(_target) {
  event.preventDefault();
  event.stopPropagation();

  let target = document.querySelector(`${_target}`);
  console.log(target);
  let modal = new bootstrap.Modal(target);
  console.log(modal);

  modal.show();
}

// mobile side menu
let mobileSideMenuOuter = document.querySelector('.mobileSideMenuOuter'),
  mobileSideMenu = document.querySelector('.mobileSideMenu');

function showMSM() {
  document.querySelector('body').classList.add('stopScrolling');
  mobileSideMenuOuter.classList.add('actived');
  mobileSideMenu.classList.add('actived');

  if (mobileSideMenu.classList.contains('actived')) {
    mobileSideMenuOuter.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
  }
}

function closeMSM() {
  document.querySelector('body').classList.remove('stopScrolling');
  mobileSideMenuOuter.classList.remove('actived');
  mobileSideMenu.classList.remove('actived');
}

function toggleMSMSubMenu(_this) {
  let subMenu = _this.querySelector('.msm_subMenu');
  subMenu.classList.toggle('actived');
}

// header navbar
let topAlert = document.querySelector('.topAlert');
let topAlertEscButton = document.querySelector('#topAlertEscButton');

topAlertEscButton &&
  topAlertEscButton.addEventListener('click', () => {
    topAlert.classList.add('closed');
  });

// (일정) 계약취소 팝업
function showcancelmodal(seq, sche) {
  new bootstrap.Modal($('#challengeCancelModal')[0]).show();
  $('#challengeCancelModal')
    .find('#canclebtn')
    .attr('onclick', "cancelContract('" + seq + "','" + sche + "');");
}

function cancelAcceptmodal(seq, sche) {
  new bootstrap.Modal($('#cancelAcceptModal')[0]).show();
  $('#cancelAcceptModal')
    .find('#canclebtn')
    .attr('onclick', "cancelContract('" + seq + "','" + sche + "');");
}
