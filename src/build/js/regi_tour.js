//registerTour_001 click profile image input when click profile image
let rgTour_profileImageBox = document.querySelector('.rgTour_profileImageBox');
let rgTour_profileInput = document.querySelector('#rgTour_profileInput');

rgTour_profileImageBox &&
  rgTour_profileImageBox.addEventListener('click', (_el) => {
    rgTour_profileInput.click();
  });

//registerTour_001 click rgTour_paymentTypeGames btn
let rgTour_paymentTypeGames = document.querySelector('#rgTour_paymentTypeGames');
let rgTour_paymentTypeWeekly = document.querySelector('#rgTour_paymentTypeWeekly');
let rgTour_paymentTypeYear = document.querySelector('#rgTour_paymentTypeYear');
rgTour_paymentTypeGames &&
  rgTour_paymentTypeGames.addEventListener('click', () => {
    if (rgTour_paymentTypeGames.checked == true) {
      regTourGameCountDiv.style.display = 'flex';
      rgTour_paymentTypeWeekly.checked = false;
      rgTour_paymentTypeYear.checked = false;
    } else {
      rgTour_gameCount.value = '';
      regTourGameCountDiv.classList.remove('is-valid');
      regTourGameCountDiv.style.display = 'none';
    }
  });
//임금지급 방식 주급 연봉 경기당 항목부분. 주급 연봉 버튼 클릭시 경기수 입력받는 곳 none처리
rgTour_paymentTypeWeekly &&
  rgTour_paymentTypeWeekly.addEventListener('click', () => {
    rgTour_paymentTypeYear.checked = false;
    rgTour_paymentTypeGames.checked = false;
    rgTour_gameCount.value = '';
    regTourGameCountDiv.style.display = 'none';
  });
rgTour_paymentTypeYear &&
  rgTour_paymentTypeYear.addEventListener('click', () => {
    rgTour_paymentTypeWeekly.checked = false;
    rgTour_paymentTypeGames.checked = false;
    rgTour_gameCount.value = '';
    regTourGameCountDiv.style.display = 'none';
  });

//registerTour_001 jeju_game btn
let rgTour_takeCap_1 = document.querySelector('#rgTour_takeCap_1');
rgTour_takeCap_1 &&
  rgTour_takeCap_1.addEventListener('click', () => {
    hopePriceDiv.style.display = 'block';
  });

let rgTour_takeCap_2 = document.querySelector('#rgTour_takeCap_2');
rgTour_takeCap_2 &&
  rgTour_takeCap_2.addEventListener('click', () => {
    hopePrice.value = '';
    hopePriceDiv.classList.remove('is-valid');
    hopePriceDiv.style.display = 'none';
  });

//   check register_tour_001 email_check start
let rgTour_id = document.querySelector('#rgTour_id');
rgTour_id &&
  rgTour_id.addEventListener('keyup', () => {
    if (validateEmail(rgTour_id.value)) {
      rgTour_id.classList.remove('is-invalid');
      rgTour_id.classList.add('is-valid');
    } else {
      rgTour_id.classList.remove('is-valid');
      rgTour_id.classList.add('is-invalid');
    }
  });
let rgTour_idText = 'rgTour_id';
let rgTour_passText = 'rgTour_password';
let rgTour_checkIdText = 'rgTour_checkId';
let rgTour_checkIdButtonText = 'rgTour_checkIdButton';
let rgTour_checkIdButton = document.querySelector('#rgTour_checkIdButton');

rgTour_checkIdButton &&
  rgTour_checkIdButton.addEventListener('click', () => {
    checkIdFunc(rgTour_idText, rgTour_passText, rgTour_checkIdText, rgTour_checkIdButtonText);
  });

//  check register_house_001 email_check  start
let reg_house_id = document.querySelector('#reg_house_id');
reg_house_id &&
  reg_house_id.addEventListener('keyup', () => {
    if (validateEmail(reg_house_id.value)) {
      reg_house_id.classList.remove('is-invalid');
      reg_house_id.classList.add('is-valid');
    } else {
      reg_house_id.classList.remove('is-valid');
      reg_house_id.classList.add('is-invalid');
    }
  });
let reg_house_idText = 'reg_house_id';
let reg_house_passText = 'reg_house_password';
let reg_house_checkIdText = 'reg_house_checkId';
let reg_house_checkIdButtonText = 'reg_house_checkIdButton';
let reg_house_checkIdButton = document.querySelector('#reg_house_checkIdButton');

reg_house_checkIdButton &&
  reg_house_checkIdButton.addEventListener('click', () => {
    checkIdFunc(reg_house_idText, reg_house_passText, reg_house_checkIdText, reg_house_checkIdButtonText);
  });

//registerTour_001 password
let rgTour_password = document.querySelector('#rgTour_password'),
  rgTour_checkPassword = document.querySelector('#rgTour_checkPassword');

rgTour_password &&
  rgTour_password.addEventListener('keyup', () => {
    let value = rgTour_password.value;

    if (value.length < 6 || value.length > 16) {
      rgTour_password.classList.remove('is-valid');
      rgTour_password.classList.add('is-invalid');
    } else {
      rgTour_password.classList.remove('is-invalid');
      rgTour_password.classList.add('is-valid');
    }
  });

rgTour_checkPassword &&
  rgTour_checkPassword.addEventListener('keyup', () => {
    let value = rgTour_checkPassword.value,
      targetValue = rgTour_password.value;

    if (value == targetValue) {
      rgTour_checkPassword.classList.remove('is-invalid');
      rgTour_checkPassword.classList.add('is-valid');
    } else {
      rgTour_checkPassword.classList.remove('is-valid');
      rgTour_checkPassword.classList.add('is-invalid');
    }
  });
// registerTour_001 rgTour_name
var korAll = /[^가-힣]/g;

let rgTour_name = document.querySelector('#rgTour_name');
rgTour_name &&
  rgTour_name.addEventListener('keyup', () => {
    if (rgTour_name.value != '') {
      //if (korAll.test(rgTour_name.value) && rgTour_name.value != "") {
      //if (rgTour_name.value != "") {
      // console.log(korAll.test(rgTour_name.value));
      // console.log(rgTour_name.value);
      rgTour_name.classList.remove('is-invalid');
      rgTour_name.classList.add('is-valid');
    } else {
      rgTour_name.classList.remove('is-valid');
      rgTour_name.classList.add('is-invalid');
    }
  });

// registerTour_001 registerTour_firstName
let checkEngAll = /^[A-Za-z+]*$/; // 21.01.26 update

let registerTour_firstName = document.querySelector('#rgTour_firstName');
registerTour_firstName &&
  registerTour_firstName.addEventListener('keyup', () => {
    if (checkEngAll.test(rgTour_firstName.value) && rgTour_firstName.value != '') {
      rgTour_firstName.classList.remove('is-invalid');
      rgTour_firstName.classList.add('is-valid');
    } else {
      rgTour_firstName.classList.remove('is-valid');
      rgTour_firstName.classList.add('is-invalid');
    }
  });

// registerTour_001  rgTour_lastName
let rgTour_lastName = document.querySelector('#rgTour_lastName');
rgTour_lastName &&
  rgTour_lastName.addEventListener('keyup', () => {
    if (checkEngAll.test(rgTour_lastName.value) && rgTour_lastName.value != '') {
      rgTour_lastName.classList.remove('is-invalid');
      rgTour_lastName.classList.add('is-valid');
    } else {
      rgTour_lastName.classList.remove('is-valid');
      rgTour_lastName.classList.add('is-invalid');
    }
  });

// registerTour_001 check phone number
let rgTour_phoneNumber = document.querySelector('#rgTour_phoneNumber');
rgTour_phoneNumber &&
  rgTour_phoneNumber.addEventListener('keyup', () => {
    let value = rgTour_phoneNumber.value;

    if (validatePhone(value)) {
      rgTour_phoneNumber.classList.remove('is-invalid');
      rgTour_phoneNumber.classList.add('is-valid');
    } else {
      rgTour_phoneNumber.classList.remove('is-valid');
      rgTour_phoneNumber.classList.add('is-invalid');
    }
  });

// registerTour_001 send certification number
let rgTour_certificationCheck;
let rgTour_sendCerificationNumber = document.querySelector('#rgTour_sendCerificationNumber');
let rgTour_certificationCheckBox = document.querySelector('.rgTour_certificationCheckBox');
let rgTour_certificationTime = document.querySelector('.rgTour_certificationTime');
let rgTour_certificationText = document.querySelector('.rgTour_certificationText');
let check_certivicationTimer = false;

rgTour_sendCerificationNumber &&
  rgTour_sendCerificationNumber.addEventListener('click', () => {
    if (rgTour_phoneNumber.classList.contains('is-valid')) {
      rgTour_sendCerificationNumber.classList.remove('is-invalid');
      rgTour_sendCerificationNumber.classList.add('is-valid');
      rgTour_phoneNumber.classList.remove('is-invalid');
      rgTour_phoneNumber.classList.add('is-valid');

      var pNum = $('#rgTour_phoneNumber').val();

      $('#rgTour_phoneNumber').prop('disabled', true);
      $('#rgTour_sendCerificationNumber').prop('disabled', true);
      $.ajax({
        crossOrigin: false,
        url: './common/sms/sendSMS.php',
        data: {
          rphone: pNum,
        },
        type: 'POST',
        success: function (res) {
          // console.log(res);
          $('#cNum2').val(res);
          openMessageModal('sm', '인증번호가 발송되었습니다!.', '#rgTour_certification');
        },
      });

      rgTour_certificationCheckBox.style.display = 'flex';
      rgTour_certificationTime.style.display = 'block';
      rgTour_certificationText.style.display = 'none';

      countTime(180, '.rgTour_certificationTime');
      check_certivicationTimer = true;
      setTimeout(() => {
        rgTour_sendCerificationNumber.classList.remove('is-valid');
        rgTour_sendCerificationNumber.classList.add('is-invalid');
        rgTour_certificationTime.innerHTML = '인증 시간이 만료되었습니다.';
        check_certivicationTimer = false;
      }, 180000);
    } else {
      rgTour_sendCerificationNumber.classList.remove('is-valid');
      rgTour_sendCerificationNumber.classList.add('is-invalid');
      rgTour_phoneNumber.classList.remove('is-valid');
      rgTour_phoneNumber.classList.add('is-invalid');
      rgTour_certificationCheckBox.style.display = 'none';
      rgTour_certificationTime.style.display = 'none';
      rgTour_certificationText.style.display = 'none';
      openMessageModal('sm', '휴대폰번호를 정확히 입력해 주세요.', '#rgTour_phoneNumber');
    }
  });

// check certification
let rgTour_certification = document.querySelector('#rgTour_certification');
let rgTour_checkCertification = document.querySelector('#rgTour_checkCertification');

rgTour_checkCertification &&
  rgTour_checkCertification.addEventListener('click', () => {
    let value = rgTour_certification.value;

    var cNum = $('#rgTour_certification').val().trim();
    var cNum2 = $('#cNum2').val().trim();

    if (check_certivicationTimer) {
      if (cNum == cNum2) {
        // if (cNum == '1234') {
        rgTour_certification.classList.remove('is-invalid');
        rgTour_certification.classList.add('is-valid');
        rgTour_checkCertification.classList.add('is-valid');
        rgTour_checkCertification.classList.remove('is-invalid');
        rgTour_certification.blur();
        rgTour_certificationCheckBox.style.display = 'none';
        rgTour_certificationTime.style.display = 'none';
        rgTour_certificationText.style.display = 'none';

        $('#rgTour_certification').prop('disabled', true);
        $('#rgTour_checkCertification').prop('disabled', true);

        openMessageModal('sm', '인증되었습니다.');
        rgTour_certificationCheck = true;
      } else {
        rgTour_certification.classList.remove('is-valid');
        rgTour_certification.classList.add('is-invalid');
        rgTour_checkCertification.classList.add('is-valid');
        rgTour_checkCertification.classList.remove('is-invalid');
        rgTour_certificationCheckBox.style.display = 'flex';
        rgTour_certificationTime.style.display = 'block';
        rgTour_certificationText.style.display = 'block';
        openMessageModal('sm', '인증번호를 정확히 입력해 주세요.', '#rgTour_certification');
        rgTour_certificationCheck = false;
      }
    } else {
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.');
    }
  });

//registerTour_001 change check about term & privacy policy
let rgTour_checkAgreeImg = document.querySelector('#rgTour_checkAgreeImg');
let rgTour_checkAgreeInput = document.querySelector('#rgTour_checkAgreeInput');

rgTour_checkAgreeImg &&
  rgTour_checkAgreeImg.addEventListener('click', () => {
    if (rgTour_checkAgreeInput.checked == false) {
      rgTour_checkAgreeInput.checked = true;
      rgTour_checkAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-bk.png');
    } else {
      rgTour_checkAgreeInput.checked = false;
      rgTour_checkAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-gray.png');
    }
  });

// change check about service agree
let rgTour_checkServiceAgreeImg = document.querySelector('#rgTour_checkServiceAgreeImg');
let rgTour_checkServiceAgreeInput = document.querySelector('#rgTour_checkServiceAgreeInput');

rgTour_checkServiceAgreeImg &&
  rgTour_checkServiceAgreeImg.addEventListener('click', () => {
    if (rgTour_checkServiceAgreeInput.checked == false) {
      rgTour_checkServiceAgreeInput.checked = true;
      rgTour_checkServiceAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-bk.png');
    } else {
      rgTour_checkServiceAgreeInput.checked = false;
      rgTour_checkServiceAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-gray.png');
    }
  });

//registerTour_001 card display on off
// let rgTour_nextButton = document.querySelector("#rgTour_nextButton");
// rgTour_nextButton &&
//     rgTour_nextButton.addEventListener("click", () => {
//         registerTour1_card.style.display = "none";
//         registerTour2_card.style.display = "flex";

//         window.scrollTo(0, 0);
//     });

// registerTour_001 #rgTour_gameCount ,updateInfo(this) #hopePrice validation
// let rgTour_submitBtn = document.querySelector("#rgTour_submitBtn");
// rgTour_submitBtn &&
//     rgTour_submitBtn.addEventListener("click", () => {
//         let gameChk = document.getElementById("rgTour_paymentTypeGames");
//         hopePriceChk = document.getElementById("rgTour_takeCap_1");
//         gameChkBox = $(gameChk).is(":checked");
//         hopeChkBox = $(hopePriceChk).is(":checked"); //check값 변경

//         if (gameChkBox && rgTour_gameCount.value == "") {
//             openMessageModal("sm", "경기수를 입력하여 주십시오.", "#rgTour_gameCount");
//             return false;
//         }
//         if (hopeChkBox && hopePrice.value == "") {
//             openMessageModal("sm", "희망 금액을 입력하여 주십시오.", "#hopePrice");
//             return false;
//         }
//     });

//이미지 변경 함수
const userProfileImageChange = document.getElementById('userProfileImageChange');

userProfileImageChange &&
  userProfileImageChange.addEventListener('change', (e) => {
    selectImage(userProfileImageChange, 'userProfileIMG');
  });

function selectImage(el, targetId) {
  var file = el.files[0];
  var imgtag = document.getElementById(targetId);
  if (file) {
    var FR = new FileReader();
    FR.onload = function (e) {
      $(imgtag).attr('src', e.target.result);
    };
    FR.readAsDataURL(file);
  } else {
    $(imgtag).attr('src', 'static/img/register-pro-001-nopictur.png');
  }
}

//registerTour_001 click nextButton
let forms = document.querySelectorAll('.needs-validation');
let rgTour_nextButton = document.querySelector('#rgTour_nextButton');
rgTour_nextButton &&
  rgTour_nextButton.addEventListener('click', () => {
    if (rgTour_id.classList.contains('is-invalid') || rgTour_id.value == '') {
      rgTour_id.classList.remove('is-valid');
      rgTour_id.classList.add('is-invalid');
      openMessageModal('sm', '이메일을 정확히 입력해 주세요.', '#rgTour_id');
    } else if (rgTour_checkId.checked == false) {
      let rgTour_checkIdButton = document.querySelector('#rgTour_checkIdButton');
      rgTour_checkIdButton.classList.add('is-invalid');
      openMessageModal('sm', '중복확인을 해주세요.', '#rgTour_checkIdButton');
    } else if (rgTour_password.classList.contains('is-invalid') || rgTour_password.value.length < 6 || rgTour_password.value.length > 16) {
      rgTour_password.classList.remove('is-valid');
      rgTour_password.classList.add('is-invalid');
      openMessageModal('sm', '비밀번호는 6~16글자로 입력해 주세요.', '#rgTour_password');
    } else if (rgTour_checkPassword.classList.contains('is-invalid') || rgTour_checkPassword.value == '') {
      rgTour_checkPassword.classList.remove('is-valid');
      rgTour_checkPassword.classList.add('is-invalid');
      openMessageModal('sm', '비밀번호를 확인해 주세요.', '#rgTour_checkPassword');
    } else if (rgTour_name.value == '') {
      rgTour_name.classList.remove('is-valid');
      rgTour_name.classList.add('is-invalid');
      openMessageModal('sm', '이름을 입력해 주세요.', '#rgTour_name');
    } else if (rgTour_lastName.value == '') {
      rgTour_lastName.classList.remove('is-valid');
      rgTour_lastName.classList.add('is-invalid');
      openMessageModal('sm', '영문 성을 입력해 주세요.', '#rgTour_lastName');
    } else if (rgTour_firstName.value == '') {
      rgTour_firstName.classList.remove('is-valid');
      rgTour_firstName.classList.add('is-invalid');
      openMessageModal('sm', '영문 이름을 입력해 주세요.', '#rgTour_firstName');
    } else if (rgTour_phoneNumber.classList.contains('is-invalid') || rgTour_phoneNumber.value == '') {
      rgTour_phoneNumber.classList.remove('is-valid');
      rgTour_phoneNumber.classList.add('is-invalid');
      openMessageModal('sm', '휴대폰 번호를 정확히 입력해 주세요.', '#rgTour_phoneNumber');
    } else if (!check_certivicationTimer) {
      rgTour_sendCerificationNumber.classList.remove('is-valid');
      rgTour_sendCerificationNumber.classList.add('is-invalid');
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.', '#rgTour_sendCerificationNumber');
    } else if (rgTour_certification.classList.contains('is-invalid') || rgTour_certification.value == '' || rgTour_certificationCheck == false) {
      rgTour_certification.classList.remove('is-valid');
      rgTour_certification.classList.add('is-invalid');
      rgTour_checkCertification.classList.remove('is-valid');
      rgTour_checkCertification.classList.add('is-invalid');
      openMessageModal('sm', '인증번호를 확인해 주세요.', '#rgTour_certification');
    }
    // else if (rgTour_checkServiceAgreeInput.checked == false) {
    //     rgTour_checkServiceAgreeImg.setAttribute(
    //         "src",
    //         "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' width='12' height='12' fill='none' stroke='%23dc3545'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e",
    //     );
    //     openMessageModal("sm", "서비스 알림 동의를 체크해 주세요.", "#rgTour_checkServiceAgreeImg");
    // }
    else if (rgTour_checkAgreeInput.checked == false) {
      rgTour_checkAgreeImg.setAttribute('src', "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' width='12' height='12' fill='none' stroke='%23dc3545'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e");
      openMessageModal('sm', '이용약관 및 개인정보취급방침에 동의해 주세요.', '#rgTour_checkAgreeImg');
    } else {
      registerTour1_card.style.display = 'none';
      registerTour2_card.style.display = 'flex';

      let body = document.querySelector('body');

      window.scrollTo({
        behavio: 'smooth',
        left: 0,
        top: body.offsetTop,
      });
    }
  });

//임금주기-경기당 클릭하고 경기수 입력 안했을시, 제주대회출전시 누르고 희망금액 입력 안했을시 체크용
let gameChk = document.getElementById('rgTour_paymentTypeGames'),
  hopePriceChk = document.getElementById('rgTour_takeCap_1'),
  gameChkBox = $(gameChk).is(':checked'), //check 되어있는지 유무 확인
  hopeChkBox = $(hopePriceChk).is(':checked');

function updateContactInfo() {
  // if ($("#rgPro002_uploadFileInput").val() == "") {
  //     openMessageModal("sm", "사업자 등록증을 확인해 주세요.", "");
  //     return false;
  // }
  // console.log(gameChkBox);
  // console.log(hopeChkBox);
  // if (gameChkBox && rgTour_gameCount.value == "") {
  //     openMessageModal("sm", "경기수를 입력하여 주십시오.", "#rgTour_gameCount");
  //     return false;
  // }
  // if (hopeChkBox && hopePrice.value == "") {
  //     openMessageModal("sm", "희망 금액을 입력하여 주십시오.", "#hopePrice");
  //     return false;
  // }

  var form = document.querySelector('#form_matchingPro');
  var form_data = new FormData(form);
  $.ajax({
    crossOrigin: false,
    url: './common/auth/userContactInfoUpdate.php',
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

//회원가입 마지막 버튼 클릭시 함수
// let weekIncenKPGA = document.querySelector("#weekIncenKPGA");
// let weekIncenKLPGA = document.querySelector("#weekIncenKLPGA");
// let incentiveChamp = document.querySelector("#incentiveChamp");
// let incentiveTop2_5 = document.querySelector("#incentiveTop2_5");
// let incentiveTop6_10 = document.querySelector("#incentiveTop6_10");
// let incentiveCut = document.querySelector("#incentiveCut");

// let weekIncenKPGA =  document.querySelector("#weekIncenKPGA");
// weekIncenKPGA &&
// weekIncenKPGA.addEventListener("keyup", () => {
//     if (weekIncenKPGA.value != "") {
//         //if (korAll.test(rgTour_name.value) && rgTour_name.value != "") {
//         //if (rgTour_name.value != "") {
//         // console.log(korAll.test(rgTour_name.value));
//         // console.log(rgTour_name.value);
//         weekIncenKPGA.classList.remove("is-invalid");
//         weekIncenKPGA.classList.add("is-valid");
//     } else {
//         weekIncenKPGA.classList.remove("is-valid");
//         weekIncenKPGA.classList.add("is-invalid");
//     }
// });

function updateInfo(event) {
  var form = $(event).closest('form');
  var form_data = new FormData(form[0]);

  let rgTour_gameCount = document.querySelector('#rgTour_gameCount');
  let hopePrice = document.querySelector('#hopePrice');
  let weekIncenKPGA = document.querySelector('#weekIncenKPGA');
  let weekIncenKLPGA = document.querySelector('#weekIncenKLPGA');
  let incen_win = document.querySelector('#incen_win');
  let incen_cut = document.querySelector('#incen_cut');
  let incenBox = document.querySelector('#incenBox');

  if (gameChkBox && rgTour_gameCount.value == '') {
    openMessageModal('sm', '경기수를 입력하여 주십시오.', '#rgTour_gameCount');
    return false;
  }
  if (hopeChkBox && hopePrice.value == '') {
    openMessageModal('sm', '희망 금액을 입력하여 주십시오.', '#hopePrice');
    return false;
  }

  if (weekIncenKPGA.value == '') {
    openMessageModal('sm', '금액을 입력해주세요', '#weekIncenKPGA');
    return false;
  }
  if (weekIncenKLPGA.value == '') {
    openMessageModal('sm', '금액을 입력해주세요', '#weekIncenKLPGA');
    return false;
  }
  if (incen_win.value == '') {
    openMessageModal('sm', '인센티브를 입력해주세요.', '#incen_win');
    return false;
  }

  if (incen_cut.value == '') {
    openMessageModal('sm', '인센티브를 입력해주세요.', '#incen_cut');
    return false;
  }

  let incenBox_input = incenBox.querySelectorAll('input');
  for (let item of incenBox_input) {
    console.log(item);
    if (item.value == '') {
      openMessageModal('sm', '인센티브를 입력해주세요.', '#incen_win');
      return false;
    }
  }

  $.ajax({
    crossOrigin: false,
    url: './common/auth/register.php',
    data: form_data,
    type: 'POST',
    contentType: false,
    processData: false,
    // dataType: 'json',
    success: function (res) {
      // console.log(res);
      // openMessageModal("sm", "회원가입 되었습니다.", "");
      window.location.href = './register_005.php';
    },
  });
}

function checkIdFunc(element_idText, element_passText, element_checkIdText, element_checkIdButtonText) {
  let idVal = document.getElementById(element_idText);
  let checkIdVal = document.getElementById(element_checkIdText);
  let checkBtnVal = document.getElementById(element_checkIdButtonText);

  if (validateEmail(idVal.value)) {
    idVal.classList.remove('is-invalid');
    idVal.classList.add('is-valid');
    checkIdVal.checked = true;
    $.ajax({
      crossOrigin: false,
      url: './common/auth/idCheck.php',
      data: {
        id: idVal.value,
      },
      async: false,
      cache: false,
      type: 'POST',
      // dataType: 'json',
      success: function (res) {
        if (res == 0) {
          checkBtnVal.classList.remove('is-invalid');
          checkBtnVal.classList.add('is-valid');
          openMessageModal('sm', '사용할 수 있는 아이디 입니다.', '#' + element_passText);
        } else {
          checkBtnVal.classList.remove('is-valid');
          checkBtnVal.classList.add('is-invalid');
          openMessageModal('sm', '중복된 아이디 입니다.', '#' + element_idText);
        }
      },
    });
  } else {
    idVal.classList.remove('is-valid');
    idVal.classList.add('is-invalid');
    checkIdVal.checked = false;
    openMessageModal('sm', '이메일을 정확히 입력하세요.', '#' + element_idText);
  }
}
function changeFname(_this) {
  let str = _this.value;
  newStr1 = str.charAt(0).toUpperCase();
  newStr2 = str.slice(1);
  _this.value = newStr1 + newStr2;
}
