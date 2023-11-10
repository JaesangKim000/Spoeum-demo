//id 찾기 버튼 클릭시(id_find_001)
let changepwBtn = document.querySelector('button[name = changepwBtn]');
changepwBtn &&
  changepwBtn.addEventListener('click', () => {
    // console.log("test");
    let user_name = document.querySelector('input[name = name]');
    let phoneNumber = document.querySelector('input[name = phoneNumber]');
    let checkCert = $(phoneNumber).is('.is-valid');
    if (checkCert) {
      $.ajax({
        crossOrigin: false,
        url: './common/auth/idFind.php',
        data: {
          user_name: user_name.value,
          phoneNumber: phoneNumber.value,
        },
        type: 'POST',
        // dataType: 'json',
        success: function (res) {
          if (res == 'error01') {
            openMessageModal('sm', '해당하는 정보의 아이디가 없습니다.', '');
          } else {
            console.log('res :', res);
            $('.changePwEmail').text(res);
            $('#imsi').val(res);
            $('#changePwModal').modal('show');
          }
        },
      });
    }
  });

// 메세지 모달2
let messageModal2 = document.querySelector('#messageModal2'),
  messageModalDialog2 = messageModal2.querySelector('.modal-dialog'),
  messageModalBody2 = messageModal2.querySelector('.modal-body');

// open message modal
function openMessageModal2(_size, _message, _focusTarget) {
  messageModalDialog2.classList.remove(`modal-sm`);
  messageModalDialog2.classList.remove(`modal-md`);
  messageModalDialog2.classList.remove(`modal-lg`);
  messageModalDialog2.classList.remove(`modal-xl`);
  messageModalDialog2.classList.add(`modal-${_size}`);
  messageModalBody2.innerHTML = _message;

  let modal = new bootstrap.Modal(messageModal2);

  modal.show();
}

// 비번 변경 함수
function changePw() {
  var email = $('#email').val();
  var newPw1 = $('#newPw1').val();
  var newPw2 = $('#newPw2').val();

  //비밀번호 안쓰고 저장하기 누를시 및 글자 유효성체크
  if (newPw1 == '' || newPw1.length < 6 || newPw1.length > 16) {
    $('#newPw1')[0].classList.add('is-invalid');
    openMessageModal('sm', '비밀번호는 6~16글자로 입력해 주세요.', '#' + $('#newPw1')[0].id);
    return false;
  } else if (newPw1 != newPw2) {
    openMessageModal('sm', '새 비밀번호는 같게 입력 하셔야 합니다.', '#' + $('#newPw2')[0].id);
    return false;
  }
  $.ajax({
    crossOrigin: false,
    url: './common/auth/pwChange.php',
    data: {
      email: email,
      newPw1: newPw1,
      newPw2: newPw2,
    },
    type: 'POST',

    // dataType: 'json',
    success: function (res) {
      if (res == 'error01') {
        $('#email')[0].classList.add('is-invalid');
        openMessageModal('sm', 'E-Mail을 확인해주세요.', '');
        return false;
      } else if (res == 'error02') {
        openMessageModal('sm', '새 비밀번호는 같게 입력 하셔야 합니다.', '');
        return false;
      } else if (res == 'success') {
        openMessageModal2('sm', '비밀번호가 수정 되었습니다.', '');
      }
    },
  });
}
