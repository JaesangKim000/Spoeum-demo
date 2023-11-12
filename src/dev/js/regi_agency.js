//register_002.js를 그대로 사용하려고 하였으나 nextButton 을 통한 회원가입을 할 때 기존의 폼들과 register_agency는 상이한 부분이 많아 분리

// user type
let inputRadio = document.querySelectorAll('input[name=userType]');

inputRadio &&
  inputRadio.forEach((_radio) => {
    _radio.addEventListener('click', () => {
      inputRadio.forEach((el) => {
        let radioBox = el.closest('.rg001_radioBox'),
          label = el.nextElementSibling,
          label_p = label.querySelector('p'),
          img = label.querySelector('img'),
          imgSrc = img.getAttribute('src');

        if (el == _radio) {
          if (el.checked) {
            radioBox.style.borderColor = 'var(--camel)';
            label_p.style.color = 'var(--camel)';
            if (imgSrc.substr(-6) != '-1.png') {
              img.setAttribute('src', imgSrc.replace('.png', '-1.png'));
            }
          } else {
            radioBox.style.borderColor = 'var(--white-four)';
            label_p.style.color = 'var(--greyish-two)';
            imgSrc = imgSrc.replace('-1', '');
            img.setAttribute('src', imgSrc);
          }
        } else {
          radioBox.style.borderColor = 'var(--white-four)';
          label_p.style.color = 'var(--greyish-two)';
          imgSrc = imgSrc.replace('-1', '');
          img.setAttribute('src', imgSrc);
        }
      });
    });
  });

// click radio when click radioBox
let rg001_radioBox = document.querySelectorAll('.rg001_radioBox');

rg001_radioBox &&
  rg001_radioBox.forEach((_radioBox) => {
    _radioBox.addEventListener('click', () => {
      let radio = _radioBox.querySelector('input[type=radio]');
      radio.click();
    });
  });

// click profile image input when click profile image
let rg002_profileImageBox = document.querySelector('.rg002_profileImageBox');
let rg002_profileInput = document.querySelector('#rg002_profileInput');

rg002_profileImageBox &&
  rg002_profileImageBox.addEventListener('click', (_el) => {
    rg002_profileInput.click();
  });

// change check about service agree
let rg002_checkServiceAgreeImg = document.querySelector('#rg002_checkServiceAgreeImg');
let rg002_checkServiceAgreeInput = document.querySelector('#rg002_checkServiceAgreeInput');

rg002_checkServiceAgreeImg &&
  rg002_checkServiceAgreeImg.addEventListener('click', () => {
    if (rg002_checkServiceAgreeInput.checked == false) {
      rg002_checkServiceAgreeInput.checked = true;
      rg002_checkServiceAgreeImg.setAttribute('src', '../images/register-pro-001-checkbox-bk.png');
    } else {
      rg002_checkServiceAgreeInput.checked = false;
      rg002_checkServiceAgreeImg.setAttribute('src', '../images/register-pro-001-checkbox-gray.png');
    }
  });

// change check about term & privacy policy
let rg002_checkAgreeImg = document.querySelector('#rg002_checkAgreeImg');
let rg002_checkAgreeInput = document.querySelector('#rg002_checkAgreeInput');

rg002_checkAgreeImg &&
  rg002_checkAgreeImg.addEventListener('click', () => {
    if (rg002_checkAgreeInput.checked == false) {
      rg002_checkAgreeInput.checked = true;
      rg002_checkAgreeImg.setAttribute('src', '../images/register-pro-001-checkbox-bk.png');
    } else {
      rg002_checkAgreeInput.checked = false;
      rg002_checkAgreeImg.setAttribute('src', '../images/register-pro-001-checkbox-gray.png');
    }
  });

// check email
let rg002_taxEmail = document.querySelector('#rg002_taxEmail');
rg002_taxEmail &&
  rg002_taxEmail.addEventListener('keyup', () => {
    if (validateEmail(rg002_taxEmail.value)) {
      rg002_taxEmail.classList.remove('is-invalid');
      rg002_taxEmail.classList.add('is-valid');
    } else {
      rg002_taxEmail.classList.remove('is-valid');
      rg002_taxEmail.classList.add('is-invalid');
    }
  });

// check tax email
let rg002_id = document.querySelector('#rg002_id');
rg002_id &&
  rg002_id.addEventListener('keyup', () => {
    if (validateEmail(rg002_id.value)) {
      rg002_id.classList.remove('is-invalid');
      rg002_id.classList.add('is-valid');
    } else {
      rg002_id.classList.remove('is-valid');
      rg002_id.classList.add('is-invalid');
    }
  });

let rg002_checkId = document.querySelector('#rg002_checkId');
let rg002_checkIdButton = document.querySelector('#rg002_checkIdButton');

rg002_checkIdButton &&
  rg002_checkIdButton.addEventListener('click', () => {
    if (validateEmail(rg002_id.value)) {
      rg002_id.classList.remove('is-invalid');
      rg002_id.classList.add('is-valid');
      rg002_checkId.checked = true;
      $.ajax({
        crossOrigin: false,
        url: './common/auth/idCheck.php',
        data: {
          id: rg002_id.value,
        },
        async: false,
        cache: false,
        type: 'POST',
        // dataType: 'json',
        success: function (res) {
          if (res == 0) {
            rg002_checkIdButton.classList.remove('is-invalid');
            rg002_checkIdButton.classList.add('is-valid');
            openMessageModal('sm', '사용할 수 있는 아이디 입니다.', '#rg002_password');
            // $("#idCheck").val("1");
          } else {
            rg002_checkIdButton.classList.remove('is-valid');
            rg002_checkIdButton.classList.add('is-invalid');
            openMessageModal('sm', '중복된 아이디 입니다.', '#rg002_password');
            // $("#idCheck").val("0");
          }
        },
      });
    } else {
      rg002_id.classList.remove('is-valid');
      rg002_id.classList.add('is-invalid');
      rg002_checkId.checked = false;
      openMessageModal('sm', '이메일을 정확히 입력하세요.', '#rg002_id');
    }
  });

// check password
let rg002_password = document.querySelector('#rg002_password'),
  rg002_checkPassword = document.querySelector('#rg002_checkPassword');

rg002_password &&
  rg002_password.addEventListener('keyup', () => {
    let value = rg002_password.value;

    if (value.length < 6 || value.length > 16) {
      rg002_password.classList.remove('is-valid');
      rg002_password.classList.add('is-invalid');
    } else {
      rg002_password.classList.remove('is-invalid');
      rg002_password.classList.add('is-valid');
    }
  });

rg002_checkPassword &&
  rg002_checkPassword.addEventListener('keyup', () => {
    let value = rg002_checkPassword.value,
      targetValue = rg002_password.value;

    if (value == targetValue) {
      rg002_checkPassword.classList.remove('is-invalid');
      rg002_checkPassword.classList.add('is-valid');
    } else {
      rg002_checkPassword.classList.remove('is-valid');
      rg002_checkPassword.classList.add('is-invalid');
    }
  });

// register_pro_002 top image checkbox
let rgPro002_radio = document.querySelectorAll('.rgPro002_radio');
rgPro002_radio &&
  rgPro002_radio.forEach((_label) => {
    _label.addEventListener('click', () => {
      rgPro002_radio.forEach((_l) => {
        if (_label == _l) {
          if (_l.previousElementSibling.checked) {
            _l.style.borderColor = 'var(--white-four)';
          } else {
            _l.style.borderColor = 'var(--spruce)';
          }
        } else {
          _l.style.borderColor = 'var(--white-four)';
        }
      });
    });
  });

// click register_pro_002 upload input label
let rgPro002_fileInput = document.querySelectorAll('.rgPro002_fileInput');
let rgPro002_uploadFileInput = document.querySelector('#rgPro002_uploadFileInput');
rgPro002_fileInput &&
  rgPro002_fileInput.forEach((el) => {
    el.addEventListener('click', () => {
      rgPro002_uploadFileInput.click();
    });
  });

// change register_pro_002 upload input
let rgPro002_doneUploadText = document.querySelector('.rgPro002_doneUploadText');
let rgPro002_uploadTextInput = document.querySelector('#rgPro002_uploadTextInput');
let rgPro002_delButton = document.querySelector('.rgPro002_delButton');
rgPro002_uploadFileInput &&
  rgPro002_uploadFileInput.addEventListener('change', () => {
    rgPro002_uploadTextInput.value = rgPro002_uploadFileInput.value;
    rgPro002_doneUploadText.querySelector('u').innerHTML = rgPro002_uploadFileInput.files[0].name;
    rgPro002_doneUploadText.style.display = 'block';
    rgPro002_delButton.style.display = 'block';
  });

// click rgPro002_delButton
rgPro002_delButton &&
  rgPro002_delButton.addEventListener('click', () => {
    rgPro002_uploadFileInput.value = '';
    rgPro002_uploadTextInput.value = '';
    rgPro002_doneUploadText.style.display = 'none';
    rgPro002_delButton.style.display = 'none';
    // console.log("asf");
    // $.ajax({
    //     url: "./common/auth/delLicense.php",
    //     success: (res) => {},
    // });
  });

// click rgPro002_addCBPRButton
let rgPro002_addCBPRButton = document.querySelector('#rgPro002_addCBPRButton');
let rgPro002_addCBPR = document.querySelector('#rgPro002_addCBPR');
rgPro002_addCBPRButton &&
  rgPro002_addCBPRButton.addEventListener('click', () => {
    if (rgPro002_uploadFileInput.value != '') {
      // console.log("classList :    ", rgPro002_addCBPR.classList);
      rgPro002_addCBPR.classList.remove('is-invalid');
      rgPro002_addCBPR.classList.add('is-valid');

      let rgPro002_file_SBPR = document.querySelector('input[name=rgPro002_file_SBPR]');
      rgPro002_file_SBPR.value = rgPro002_uploadFileInput.value;

      let modal = bootstrap.Modal.getInstance(document.querySelector('#addSBPRModal'));
      modal.hide();
    } else {
      openMessageModal('sm', '파일을 선택해 주세요.', '#rgPro002_uploadTextInput');
    }
  });

// click rgPro002_checkUserNumberButton
let rgPro002_checkUserNumberButton = document.querySelector('.rgPro002_checkUserNumberButton');
let rgPro002_checkUserNumber = document.querySelector('#rgPro002_checkUserNumber');
rgPro002_checkUserNumberButton &&
  rgPro002_checkUserNumberButton.addEventListener('click', () => {
    if (rgPro002_userNumberInput.value == '') {
      openMessageModal('sm', '정회원 번호를 입력해 주세요.');
      rgPro002_checkUserNumber.checked = false;
    } else {
      openMessageModal('sm', '정회원 번호가 확인되었습니다.');
      rgPro002_checkUserNumber.checked = true;
    }
  });

// // select rgPro002_mainSponsor
// let rgPro002_mainSponsor = document.querySelector("#rgPro002_mainSponsor");
// rgPro002_mainSponsor &&
//     rgPro002_mainSponsor.addEventListener("change", () => {
//         rgPro002_mainSponsor.classList.remove("is-invalid");
//         rgPro002_mainSponsor.classList.add("is-valid");
//     });

// // select rgPro002_agency
// let rgPro002_agency = document.querySelector("#rgPro002_agency");
// rgPro002_agency &&
//     rgPro002_agency.addEventListener("change", () => {
//         rgPro002_agency.classList.remove("is-invalid");
//         rgPro002_agency.classList.add("is-valid");
//     });

// click rgPro002_doneUserNumberButton
let rgPro002_doneUserNumberButton = document.querySelector('#rgPro002_doneUserNumberButton');
let rgPro002_userNumberInput = document.querySelector('#rgPro002_userNumberInput');
rgPro002_doneUserNumberButton &&
  rgPro002_doneUserNumberButton.addEventListener('click', () => {
    if (rgPro002_checkUserNumber.checked == false) {
      openMessageModal('sm', '정회원 번호를 확인해 주세요.');
    } else {
      document.querySelector('input[name=userNumber]').value = rgPro002_userNumberInput.value;
      let modal = bootstrap.Modal.getInstance(document.querySelector('#checkUserNumberModal'));
      modal.hide();
    }
  });

// change rgPro003_checkbox
let rgPro003_checkbox = document.querySelectorAll('.rgPro003_checkbox');
rgPro003_checkbox &&
  rgPro003_checkbox.forEach((_checkbox) => {
    _checkbox.addEventListener('change', () => {
      let label = _checkbox.nextElementSibling;
      if (_checkbox.checked) {
        label.style.color = 'var(--spruce)';
        label.style.backgroundColor = 'var(--white)';
        label.style.borderColor = 'var(--spruce)';
      } else {
        label.style.color = 'var(--greyish-two)';
        label.style.backgroundColor = 'var(--white)';
        label.style.borderColor = 'var(--white-four)';
      }
    });
  });

//회원가입 에이전시 -> 프로추가에서 추가버튼 클릭시
let tableRowIndex = 0;
let memberAddBtn = document.querySelector('#memberAddBtn');
memberAddBtn &&
  memberAddBtn.addEventListener('click', () => {
    var tourArr = document.getElementsByName('tourArr[]');
    var nameArr = document.getElementsByName('nameArr[]');
    var memnumArr = document.getElementsByName('memnumArr[]');

    for (i = 0; i < memnumArr.length; i++) {
      // console.log(
      //     tourArr[i].innerText,
      //     " : ",
      //     $("#tourType").val(),
      //     " : ",
      //     nameArr[i].innerText,
      //     " : ",
      //     $("#name").val(),
      //     " : ",
      //     memnumArr[i].innerText,
      //     " : ",
      //     $("#memNum").val(),
      // );
      if (tourArr[i].innerText == $('#tourType').val() && nameArr[i].innerText == $('#name').val() && memnumArr[i].innerText == $('#memNum').val()) {
        openMessageModal('sm', '이미 추가된 회원입니다.');
        return false;
      }

      // console.log("data : ", inp[i].innerText);
    }
    var memberArr = new Array();
    memberArr.push({ tour: $('#tourType').val(), name: $('#name').val(), memnum: $('#memNum').val() });
    $.ajax({
      crossOrigin: false,
      url: './common/auth/agencyProMemberCheck.php',
      data: {
        memberArr: JSON.stringify(memberArr),
      },
      type: 'POST',
      dataType: 'text',
      success: function (res) {
        // console.log(res);
        if (res == 'error1') {
          openMessageModal('sm', '해당하는 회원의 정보가 없습니다.', '#memNum');
          return false;
        } else if (res == 'error2') {
          openMessageModal('sm', '이미 소속이 있는 회원입니다.', '#memNum');
          return false;
        } else {
          $('.proTbody').append(res);
        }
      },
    });
  });

// let rgAgen_nextButton = document.querySelector("#rgAgen_nextButton");
// rgAgen_nextButton&& rgAgen_nextButton.addEventListener("click",()=>{

// });
//에이전시 회원가입-> 프로추가에서 X 버튼 클릭시 삭제버튼
function delMemberFunc(e) {
  var row = $(e).closest('tr');
  $(row).remove();
}

//사이드메뉴의 소속프로 관리 페이지에서 추가버튼 클릭시
function add_proMemberFunc() {
  var memberArr = new Array();

  memberArr.push({ tour: $('#tourType').val(), name: $('#name').val(), memnum: $('#memNum').val() });

  $.ajax({
    crossOrigin: false,
    url: './common/auth/agencyProMemberInsert.php',
    data: {
      memberArr: JSON.stringify(memberArr),
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      if (res == 'error1') {
        openMessageModal('sm', '해당하는 회원의 정보가 없습니다.', '#memNum');
        return false;
      } else if (res == 'error2') {
        openMessageModal('sm', '이미 소속이 있는 회원입니다.', '#memNum');
        return false;
      } else if (res == 'error3') {
        openMessageModal('sm', '스포이음 미회원입니다.', '#memNum');
        return false;
      } else {
        $('.proTbody').html(res);
        location.reload();
      }
    },
  });
}
//사이드메뉴의 소속프로 관리 페이지에서 삭제버튼 클릭시
function del_proMemberFunc(e) {
  var row = $(e).closest('tr');
  var memnum = $(row).find('.mem_num').text();
  // console.log(memnum);
  // let test = 1;
  $.ajax({
    crossOrigin: false,
    url: './common/auth/agencyProMemberDelete.php',
    data: {
      memnum: memnum,
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      $('.proTbody').html(res);
    },
  });
}

//사이드메뉴의 소속프로 관리 페이지에서 계약 해지요청버튼 클릭시
function cancel_proMemberFunc(e) {
  var row = $(e).closest('tr');
  var memnum = $(row).find('.mem_num').text();
  // console.log(memnum);
  // let test = 1;
  $.ajax({
    crossOrigin: false,
    url: './common/auth/agencyProMemberCancel.php',
    data: {
      memnum: memnum,
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      $('.proTbody').html(res);
    },
  });
}

//사이드메뉴의 소속프로 관리 페이지에서 계약 요청취소버튼 클릭시
function remove_proMemberFunc(e) {
  var row = $(e).closest('tr');
  var memnum = $(row).find('.mem_num').text();
  // console.log(memnum);
  // let test = 1;
  $.ajax({
    crossOrigin: false,
    url: './common/auth/agencyProMemberRemove.php',
    data: {
      memnum: memnum,
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      $('.proTbody').html(res);
    },
  });
}

// click nextButton
let forms = document.querySelectorAll('.needs-validation');

let rg002_nextButton = document.querySelector('#rg002_nextButton'),
  rgPro002_nextButton = document.querySelector('#rgPro002_nextButton'),
  register002 = document.querySelector('#rg002Container'),
  registerPro002 = document.querySelector('#rgPro002Container'),
  registerPro003 = document.querySelector('#rgPro003Container'),
  rg002_agency = document.querySelector('#rg002_agency'),
  rg002_repPhoneNumber = document.querySelector('#rg002_repPhoneNumber');

rg002_nextButton &&
  rg002_nextButton.addEventListener('click', () => {
    if (rg002_id.classList.contains('is-invalid') || rg002_id.value == '') {
      rg002_id.classList.remove('is-valid');
      rg002_id.classList.add('is-invalid');
      openMessageModal('sm', '이메일을 정확히 입력해 주세요.', '#rg002_id');
    } else if (rg002_checkId.checked == false) {
      let rg002_checkIdButton = document.querySelector('#rg002_checkIdButton');
      rg002_checkIdButton.classList.add('is-invalid');
      openMessageModal('sm', '중복확인을 해주세요.', '#rg002_checkIdButton');
    } else if (rg002_password.classList.contains('is-invalid') || rg002_password.value.length < 6 || rg002_password.value.length > 16) {
      rg002_password.classList.remove('is-valid');
      rg002_password.classList.add('is-invalid');
      openMessageModal('sm', '비밀번호는 6~16글자로 입력해 주세요.', '#rg002_password');
    } else if (rg002_checkPassword.classList.contains('is-invalid') || rg002_checkPassword.value == '') {
      rg002_checkPassword.classList.remove('is-valid');
      rg002_checkPassword.classList.add('is-invalid');
      openMessageModal('sm', '비밀번호를 확인해 주세요.', '#rg002_checkPassword');
    } else if (rg002_agency.classList.contains('is-invalid') || rg002_agency.value == '') {
      rg002_agency.classList.remove('is-valid');
      rg002_agency.classList.add('is-invalid');
      openMessageModal('sm', '에이전시명을 입력해 주세요.', '#rg002_agency');
    } else if (rg002_agency.classList.contains('is-invalid') || rg002_repPhoneNumber.value == '') {
      rg002_repPhoneNumber.classList.remove('is-valid');
      rg002_repPhoneNumber.classList.add('is-invalid');
      openMessageModal('sm', '대표번호를 확인해 주세요.', '#rg002_repPhoneNumber');
    }
    // else if (rg002_checkServiceAgreeInput.checked == false) {
    //     rg002_checkServiceAgreeImg.setAttribute(
    //         "src",
    //         "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' width='12' height='12' fill='none' stroke='%23dc3545'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e",
    //     );
    //     openMessageModal("sm", "서비스 알림 동의를 체크해 주세요.", "#rg002_checkServiceAgreeImg");
    // }
    else if (rg002_checkAgreeInput.checked == false) {
      rg002_checkAgreeImg.setAttribute('src', "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' width='12' height='12' fill='none' stroke='%23dc3545'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e");
      openMessageModal('sm', '이용약관 및 개인정보취급방침에 동의해 주세요.', '#rg002_checkAgreeImg');
    } else {
      register002.style.display = 'none';
      registerPro002.style.display = 'block';

      let body = document.querySelector('body');

      window.scrollTo({
        behavio: 'smooth',
        left: 0,
        top: body.offsetTop,
      });
    }
  });
//회원가입 누를 시 유효성체크
//rgPro002_uploadFileInput = 사업자등록증 file 객체
let registerNextButton = document.querySelector('#registerNextButton'),
  rg002_corName = document.querySelector('#rg002_corName'),
  rgPro002_ceoName = document.querySelector('#rgPro002_ceoName'),
  rg002_comRegNumber = document.querySelector('#rg002_comRegNumber');

registerNextButton &&
  registerNextButton.addEventListener('click', () => {
    var fileElem = document.getElementById('rgPro002_uploadFileInput');
    var licenseImg = fileElem.files[0];
    // console.log("file  : ", file);
    // console.log("filename  : ", fileElem.files[0].name);

    if (valid()) {
      var form = document.querySelector('#register002');
      var form_data = new FormData(form);
      var memberArr = new Array();

      //membertable의 tbody 자손 클래스인 tr을 찾음. each를 통해 모두 검색
      $('#memberTable')
        .find('tbody > tr')
        .each((index, element) => {
          var tour = $(element).find('td').eq(0).text();
          var name = $(element).find('td').eq(1).text();
          var memnum = $(element).find('td').eq(2).text();

          memberArr.push({ tour: tour, name: name, memnum: memnum });
        });

      form_data.append('memberArr', JSON.stringify(memberArr));
      form_data.append('licenseImg', licenseImg);

      $.ajax({
        crossOrigin: false,
        url: './common/auth/register.php',
        data: form_data,
        type: 'POST',
        contentType: false,
        processData: false,
        // dataType: 'json',
        success: function (res) {
          // console.log("res : ", res);
          window.location.href = './register_agency_002.php';
        },
      });
    }
  }); //함수 끝나는부분

// form submit
Array.prototype.slice.call(forms).forEach(function (form) {
  form.addEventListener(
    'submit',
    function (event) {
      event.preventDefault();
      event.stopPropagation();

      form.submit();
    },
    false,
  );
});
//test license

function licenseUploadFunc() {
  var licenseImg = document.querySelector('#rgPro002_uploadFileInput');
  selectImage(licenseImg, 'userLicenseImg');
}

function updateLicenseFunc(event) {
  var form = $(event).closest('form');
  var btnType = $(event)[0].id;

  //파일 정보를 넘기기 위해 폼 객체 생성. 위에서 받은 form 정보를 받아서 객체를 생성한다.
  var form_data = new FormData(form[0]);

  form_data.append('userLicenseImg', $('#rgPro002_uploadFileInput').val()); //라이센스 있는데 변경안하고 그냥 저장했을때 사용하기 위한것

  $.ajax({
    crossOrigin: false,
    url: './common/auth/updateLicenseImg.php',
    data: form_data,
    type: 'POST',
    contentType: false,
    processData: false,
    // dataType: 'json',
    success: function (res) {
      // console.log("res : ", res);
      openMessageModal('sm', '사업자등록증이 수정 되었습니다.', '');
      $('#addSBPRModal').modal('toggle');
    },
  });
}

//이미지 변경 함수 변경중

const userProfileImageChange = document.getElementById('userProfileImageChange');
//파일 input의 파일이 변경되면 selectImage함수를 실행시킨다. 해당 함수에는 파일 input 객체와 이미지를 화면에 출력할 이미지객체의 id값을 매개변수로 보낸다.
userProfileImageChange &&
  userProfileImageChange.addEventListener('change', (e) => {
    selectImage(userProfileImageChange, 'userProfileIMG');
  });
//파일객체를 가져와서 파일객체가 존재하면 파일리더 객체 생성, 파일 불러온 후 이미지 객체의 src 부분에 파일정보를 넣는다. 그 뒤 readAsDataURL 메서드를 통해 파일을 읽어들인다.
function selectImage(el, targetId) {
  var file = el.files[0];
  var imgtag = document.getElementById(targetId);
  //userLicense 에 파일이름 입력한것
  //  $("#userLicense").text(el.files[0].name);
  if (file) {
    var FR = new FileReader();
    FR.onload = function (e) {
      $(imgtag).attr('src', e.target.result);
    };
    FR.readAsDataURL(file);
  } else {
    $(imgtag).attr('src', '../images/register-pro-001-nopictur.png');
  }
}

// target
// check phone number type_name
let phoneNumber = document.querySelector('input[name = phoneNumber]');
phoneNumber &&
  phoneNumber.addEventListener('keyup', () => {
    let value = phoneNumber.value;

    if (validatePhone(value)) {
      phoneNumber.classList.remove('is-invalid');
      phoneNumber.classList.add('is-valid');
    } else {
      phoneNumber.classList.remove('is-valid');
      phoneNumber.classList.add('is-invalid');
    }
  });

// check repPhoneNumber
let repPhoneNumber = document.querySelector('input[name = repPhoneNumber]');
repPhoneNumber &&
  repPhoneNumber.addEventListener('keyup', () => {
    let value = repPhoneNumber.value;

    if (validatePhone(value)) {
      repPhoneNumber.classList.remove('is-invalid');
      repPhoneNumber.classList.add('is-valid');
    } else {
      repPhoneNumber.classList.remove('is-valid');
      repPhoneNumber.classList.add('is-invalid');
    }
  });

// // 인증번호 확인 버튼 클릭시
let certification = document.querySelector('input[name = certificationNum]');
let checkCertification = document.querySelector('button[name=checkCertification]');

checkCertification &&
  checkCertification.addEventListener('click', () => {
    let value = certification.value;
    if (check_certivicationTimer) {
      if (value == '1234') {
        certification.classList.remove('is-invalid');
        certification.classList.add('is-valid');
        checkCertification.classList.add('is-valid');
        checkCertification.classList.remove('is-invalid');
        certification.blur();
        certificationCheckBox.style.display = 'none';
        certificationTime.style.display = 'none';
        certificationText.style.display = 'none';
        openMessageModal('sm', '인증되었습니다.');
        certificationCheck = true;
      } else {
        certification.classList.remove('is-valid');
        certification.classList.add('is-invalid');
        checkCertification.classList.remove('is-valid');
        checkCertification.classList.add('is-invalid');
        certificationCheckBox.style.display = 'flex';
        certificationTime.style.display = 'block';
        certificationText.style.display = 'block';
        openMessageModal('sm', '인증번호를 정확히 입력해 주세요.');
        certificationCheck = false;
      }
    } else {
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.');
    }
  });
//소속프로관리 - 정회원번호 숫자만 받는함수
function checkNumber(el) {
  $(el).val(
    $(el)
      .val()
      .replace(/[^0-9]/g, ''),
  );
  // console.log($(el).val());
}

// 정보수정에서 저장하기 버튼 클릭시

function updateInfo() {
  var form = document.querySelector('#register002');
  var fileElem = document.getElementById('rgPro002_uploadFileInput');
  var licenseImg = fileElem.files[0];
  var form_data = new FormData(form);
  form_data.append('licenseImg', licenseImg);

  //파일 정보를 넘기기 위해 폼 객체 생성. 위에서 받은 form 정보를 받아서 객체를 생성한다.

  //console.log("file :", form_data.get("memberNum"));
  if (valid()) {
    $.ajax({
      crossOrigin: false,
      url: './common/auth/userInfoUpdate.php',
      data: form_data,
      type: 'POST',
      contentType: false,
      processData: false,
      // dataType: 'json',
      success: function (res) {
        // console.log("res : ", res);
        openMessageModal('sm', '정보가 수정 되었습니다.', '');
      },
    });
  }
}
//항목들 keyup validation check 함수
function validationFunc(event) {
  if (event.value != '') {
    event.classList.remove('is-invalid');
    event.classList.add('is-valid');
  } else {
    event.classList.remove('is-valid');
    event.classList.add('is-invalid');
  }
}

function valid() {
  if (rg002_corName.classList.contains('is-invalid') || rg002_corName.value == '') {
    rg002_corName.classList.remove('is-valid');
    rg002_corName.classList.add('is-invalid');
    openMessageModal('sm', '법인명을 입력해 주세요.', '#rg002_corName');
    return false;
  } else if (rgPro002_addCBPR.classList.contains('is-invalid') || rgPro002_uploadTextInput.value == '') {
    rgPro002_addCBPR.classList.remove('is-valid');
    rgPro002_addCBPR.classList.add('is-invalid');
    openMessageModal('sm', '사업자등록증을 등록해 주세요.', '#rgPro002_addCBPR');
    return false;
  } else if (rgPro002_ceoName.classList.contains('is-invalid') || rgPro002_ceoName.value == '') {
    rgPro002_ceoName.classList.remove('is-valid');
    rgPro002_ceoName.classList.add('is-invalid');
    openMessageModal('sm', '대표자이름을 입력해 주세요.', '#rgPro002_ceoName');
    return false;
  } else if (rg002_comRegNumber.classList.contains('is-invalid') || rg002_comRegNumber.value == '') {
    rg002_comRegNumber.classList.remove('is-valid');
    rg002_comRegNumber.classList.add('is-invalid');
    openMessageModal('sm', '사업자 등록번호를 입력해 주세요.', '#rg002_comRegNumber');
    return false;
  } else if (rg002_taxEmail.classList.contains('is-invalid') || rg002_taxEmail.value == '') {
    rg002_taxEmail.classList.remove('is-valid');
    rg002_taxEmail.classList.add('is-invalid');
    openMessageModal('sm', '세금계산서 발행 이메일을 입력해 주세요.', '#rg002_taxEmail');
    return false;
  } else {
    return true;
  }
}
