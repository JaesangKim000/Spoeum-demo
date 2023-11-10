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

// change rg002_name
var korAll = /[^가-힣]/g;

let rg002_name = document.querySelector('#rg002_name');
rg002_name &&
  rg002_name.addEventListener('keyup', () => {
    if (rg002_name.value != '') {
      //if (korAll.test(rg002_name.value) && rg002_name.value != "") {
      //if (rg002_name.value != "") {
      // console.log(korAll.test(rg002_name.value));
      // console.log(rg002_name.value);
      rg002_name.classList.remove('is-invalid');
      rg002_name.classList.add('is-valid');
    } else {
      rg002_name.classList.remove('is-valid');
      rg002_name.classList.add('is-invalid');
    }
  });

// change rg_pro_firstName
let checkEngAll = /^[A-Za-z+]*$/; // 21.01.26 update
let rg_pro_firstName = document.querySelector('#rg_pro_firstName');
rg_pro_firstName &&
  rg_pro_firstName.addEventListener('keyup', () => {
    if (checkEngAll.test(rg_pro_firstName.value) && rg_pro_firstName.value != '') {
      rg_pro_firstName.classList.remove('is-invalid');
      rg_pro_firstName.classList.add('is-valid');
    } else {
      rg_pro_firstName.classList.remove('is-valid');
      rg_pro_firstName.classList.add('is-invalid');
    }
  });

// change rg_pro_lastName
let rg_pro_lastName = document.querySelector('#rg_pro_lastName');
rg_pro_lastName &&
  rg_pro_lastName.addEventListener('keyup', () => {
    if (checkEngAll.test(rg_pro_lastName.value) && rg_pro_lastName.value != '') {
      rg_pro_lastName.classList.remove('is-invalid');
      rg_pro_lastName.classList.add('is-valid');
    } else {
      rg_pro_lastName.classList.remove('is-valid');
      rg_pro_lastName.classList.add('is-invalid');
    }
  });

// check phone number
let rg002_phoneNumber = document.querySelector('#rg002_phoneNumber');
rg002_phoneNumber &&
  rg002_phoneNumber.addEventListener('keyup', () => {
    let value = rg002_phoneNumber.value;

    if (validatePhone(value)) {
      rg002_phoneNumber.classList.remove('is-invalid');
      rg002_phoneNumber.classList.add('is-valid');
    } else {
      rg002_phoneNumber.classList.remove('is-valid');
      rg002_phoneNumber.classList.add('is-invalid');
    }
  });

// send certification number
let rg002_certificationCheck;
let rg002_sendCerificationNumber = document.querySelector('#rg002_sendCerificationNumber');
let rg002_certificationCheckBox = document.querySelector('.rg002_certificationCheckBox');
let rg002_certificationTime = document.querySelector('.rg002_certificationTime');
let rg002_certificationText = document.querySelector('.rg002_certificationText');
let check_certivicationTimer = false;

rg002_sendCerificationNumber &&
  rg002_sendCerificationNumber.addEventListener('click', () => {
    if (rg002_phoneNumber.classList.contains('is-valid')) {
      rg002_sendCerificationNumber.classList.remove('is-invalid');
      rg002_sendCerificationNumber.classList.add('is-valid');
      rg002_phoneNumber.classList.remove('is-invalid');
      rg002_phoneNumber.classList.add('is-valid');

      var pNum = $('#rg002_phoneNumber').val();

      $('#rg002_phoneNumber').prop('disabled', true);
      $('#rg002_sendCerificationNumber').prop('disabled', true);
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

      // httpRequest({

      //     url: "./common/sms/sendSMS.php",
      //     method: "POST",
      //     body: {
      //         phone: pNum,
      //     },
      //     success: (res) => {
      //         console.log(res);
      //         openMessageModal("sm", "인증번호가 발송되었습니다!.", "#rgTour_certification");
      //     },
      //     fail: (err) => {
      //         console.log(err);
      //     },
      // });

      rg002_certificationCheckBox.style.display = 'flex';
      rg002_certificationTime.style.display = 'block';
      rg002_certificationText.style.display = 'none';

      countTime(180, '.rg002_certificationTime');
      check_certivicationTimer = true;
      setTimeout(() => {
        rg002_sendCerificationNumber.classList.remove('is-valid');
        rg002_sendCerificationNumber.classList.add('is-invalid');
        rg002_certificationTime.innerHTML = '인증 시간이 만료되었습니다.';
        check_certivicationTimer = false;
      }, 180000);
    } else {
      rg002_sendCerificationNumber.classList.remove('is-valid');
      rg002_sendCerificationNumber.classList.add('is-invalid');
      rg002_phoneNumber.classList.remove('is-valid');
      rg002_phoneNumber.classList.add('is-invalid');
      rg002_certificationCheckBox.style.display = 'none';
      rg002_certificationTime.style.display = 'none';
      rg002_certificationText.style.display = 'none';
      openMessageModal('sm', '휴대폰번호를 정확히 입력해 주세요.', '#rg002_phoneNumber');
    }
  });

// check certification
let rg002_certification = document.querySelector('#rg002_certification');
let rg002_checkCertification = document.querySelector('#rg002_checkCertification');

rg002_checkCertification &&
  rg002_checkCertification.addEventListener('click', () => {
    let value = rg002_certification.value;

    var cNum = $('#rg002_certification').val().trim();
    var cNum2 = $('#cNum2').val().trim();

    if (check_certivicationTimer) {
      if (cNum == cNum2) {
        // if (cNum == '1234') {
        rg002_certification.classList.remove('is-invalid');
        rg002_certification.classList.add('is-valid');
        rg002_checkCertification.classList.add('is-valid');
        rg002_checkCertification.classList.remove('is-invalid');
        rg002_certification.blur();
        rg002_certificationCheckBox.style.display = 'none';
        rg002_certificationTime.style.display = 'none';
        rg002_certificationText.style.display = 'none';

        $('#rg002_certification').prop('disabled', true);
        $('#rg002_checkCertification').prop('disabled', true);

        openMessageModal('sm', '인증되었습니다.');
        rg002_certificationCheck = true;
      } else {
        rg002_certification.classList.remove('is-valid');
        rg002_certification.classList.add('is-invalid');
        rg002_checkCertification.classList.add('is-valid');
        rg002_checkCertification.classList.remove('is-invalid');
        rg002_certificationCheckBox.style.display = 'flex';
        rg002_certificationTime.style.display = 'block';
        rg002_certificationText.style.display = 'block';
        openMessageModal('sm', '인증번호를 정확히 입력해 주세요.', '#rg002_certification');
        rg002_certificationCheck = false;
      }
    } else {
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.');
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
let userLicenseImg = document.querySelector('#userLicenseImg');
rgPro002_delButton &&
  rgPro002_delButton.addEventListener('click', () => {
    rgPro002_uploadFileInput.value = '';
    rgPro002_uploadTextInput.value = '';
    userLicenseImg.src = '';
    rgPro002_doneUploadText.style.display = 'none';
    rgPro002_delButton.style.display = 'none';
    // $.ajax({
    //     url: "./common/auth/delLicence.php",
    //     success: (res) => {
    //         console.log(res);
    //     },
    // });
  });

// click rgPro002_addCBPRButton
let rgPro002_addCBPRButton = document.querySelector('#rgPro002_addCBPRButton');
let rgPro002_addCBPR = document.querySelector('#rgPro002_addCBPR');
rgPro002_addCBPRButton &&
  rgPro002_addCBPRButton.addEventListener('click', () => {
    if (rgPro002_uploadFileInput.value != '') {
      rgPro002_addCBPR.classList.remove('is-invalid');
      rgPro002_addCBPR.classList.add('is-valid');

      let rgPro002_file_SBPR = document.querySelector('input[name=rgPro002_file_SBPR]');
      rgPro002_file_SBPR.value = rgPro002_uploadFileInput.value;
      // console.log("rgPro002_file_SBPR.value ", rgPro002_file_SBPR.value);
      let modal = bootstrap.Modal.getInstance(document.querySelector('#addSBPRModal'));
      modal.hide();
    } else {
      openMessageModal('sm', '파일을 선택해 주세요.', '#rgPro002_uploadTextInput');
    }
  });

//registerTour_001 jeju_game btn
let rgTour_takeCap_1 = document.querySelector('#rgTour_takeCap_1');
rgTour_takeCap_1 &&
  rgTour_takeCap_1.addEventListener('click', () => {
    hopePriceText.style.display = 'block';
  });

let rgTour_takeCap_2 = document.querySelector('#rgTour_takeCap_2');
rgTour_takeCap_2 &&
  rgTour_takeCap_2.addEventListener('click', () => {
    hopePrice.value = '';
    hopePriceText.classList.remove('is-valid');
    hopePriceText.style.display = 'none';
  });

// click rgPro002_checkUserNumberButton
let rgPro002_checkUserNumberButton = document.querySelector('.rgPro002_checkUserNumberButton');
let rgPro002_checkUserNumber = document.querySelector('#rgPro002_checkUserNumber');
rgPro002_checkUserNumberButton &&
  rgPro002_checkUserNumberButton.addEventListener('click', () => {
    if (rgPro002_userNumberInput.value == '') {
      openMessageModal('sm', '정회원 번호를 입력해 주세요.');
      rgPro002_checkUserNumber.checked = false;
    }
    var radioVal = $('input[name="rgPro002_radio"]:checked').val();

    var memberArr = new Array();

    memberArr.push({ tour: radioVal, name: $('#rg002_name').val(), memnum: $('#rgPro002_userNumberInput').val() });
    $.ajax({
      crossOrigin: false,
      url: './common/auth/proMemberCheck.php',
      data: {
        memberArr: JSON.stringify(memberArr),
      },
      type: 'POST',
      dataType: 'text',
      success: function (res) {
        console.log(res);

        if (res == 'error1') {
          openMessageModal('sm', '해당하는 회원의 정보가 없습니다.');
          $('#rgPro002_userNumber').val('');
          $('#rgPro003_addYear').val('');
          rgPro002_checkUserNumber.checked = false;
          return false;
        } else if (res == 'error2') {
          openMessageModal('sm', '이미 소속이 있는 회원입니다.');
          $('#rgPro002_userNumber').val('');
          $('#rgPro003_addYear').val('');
          rgPro002_checkUserNumber.checked = false;
          return false;
        } else {
          var array = JSON.parse(res);
          rgPro002_checkUserNumber.checked = true;
          openMessageModal('sm', '정회원 번호가 확인 되었습니다.', '#rgPro002_userNumber');
          // console.log("else res :", array);
          $('#rgPro002_userNumber').val(array['memNum']);
          $('#rgPro003_addYear').val(array['joinYear']);
          // var arrayComp = array["comp"];

          // for (i = 0; i < arrayComp.length; i++) {
          //     console.log(" log ", arrayComp[i]);
          // }
          careerFunc(array['comp2017'], array['comp2018'], array['comp2019'], array['comp2020'], array['comp2021']);
        }
      },
    });
  });

function careerFunc(arrayComp1, arrayComp2, arrayComp3, arrayComp4, arrayComp5) {
  var array2017 = arrayComp1;
  var array2018 = arrayComp2;
  var array2019 = arrayComp3;
  var array2020 = arrayComp4;
  var array2021 = arrayComp5;
  // console.log(" log ", array2020);

  modalHtml2021 = '';
  modalHtml2020 = '';
  modalHtml2019 = '';
  modalHtml2018 = '';
  modalHtml2017 = '';
  for (i = 0; i < array2021.length; i++) {
    // console.log(" log ", array2020[i]);
    modalHtml2021 += '<div class="rgPro003_careerItem">';
    modalHtml2021 += '<p class="rgPro003_title">' + array2021[i]['comp_name'] + '</p>';
    modalHtml2021 += '<span>' + array2021[i]['comp_sdt'] + ' ~ ' + array2021[i]['comp_edt'] + '</span>';
    modalHtml2021 += '<span> 순위 : ' + array2021[i]['comp_grade'] + '</span></p></div>';
  }

  for (i = 0; i < array2020.length; i++) {
    // console.log(" log ", array2020[i]);
    modalHtml2020 += '<div class="rgPro003_careerItem">';
    modalHtml2020 += '<p class="rgPro003_title">' + array2020[i]['comp_name'] + '</p>';
    modalHtml2020 += '<span>' + array2020[i]['comp_sdt'] + ' ~ ' + array2020[i]['comp_edt'] + '</span>';
    modalHtml2020 += '<span> 순위 : ' + array2020[i]['comp_grade'] + '</span></p></div>';
  }

  for (i = 0; i < array2019.length; i++) {
    // console.log(" log ", array2020[i]);
    modalHtml2019 += '<div class="rgPro003_careerItem">';
    modalHtml2019 += '<p class="rgPro003_title">' + array2019[i]['comp_name'] + '</p>';
    modalHtml2019 += '<span>' + array2019[i]['comp_sdt'] + ' ~ ' + array2019[i]['comp_edt'] + '</span>';
    modalHtml2019 += '<span> 순위 : ' + array2019[i]['comp_grade'] + '</span></p></div>';
  }
  for (i = 0; i < array2018.length; i++) {
    // console.log(" log ", array2020[i]);
    modalHtml2018 += '<div class="rgPro003_careerItem">';
    modalHtml2018 += '<p class="rgPro003_title">' + array2018[i]['comp_name'] + '</p>';
    modalHtml2018 += '<span>' + array2018[i]['comp_sdt'] + ' ~ ' + array2018[i]['comp_edt'] + '</span>';
    modalHtml2018 += '<span> 순위 : ' + array2018[i]['comp_grade'] + '</span></p></div>';
  }
  for (i = 0; i < array2017.length; i++) {
    // console.log(" log ", array2020[i]);
    modalHtml2017 += '<div class="rgPro003_careerItem">';
    modalHtml2017 += '<p class="rgPro003_title">' + array2017[i]['comp_name'] + '</p>';
    modalHtml2017 += '<span>' + array2017[i]['comp_sdt'] + ' ~ ' + array2017[i]['comp_edt'] + '</span>';
    modalHtml2017 += '<span> 순위 : ' + array2017[i]['comp_grade'] + '</span></p></div>';
  }
  $('#cca_collapse_1')
    .find('.accordion-body')
    .html(modalHtml2021 + modalHtml2020 + modalHtml2019 + modalHtml2018 + modalHtml2017);

  $('#cca_collapse_5').find('.accordion-body').html(modalHtml2021);

  $('#cca_collapse_2').find('.accordion-body').html(modalHtml2020);

  $('#cca_collapse_3').find('.accordion-body').html(modalHtml2019);

  $('#cca_collapse_4').find('.accordion-body').html(modalHtml2018);

  $('#cca_collapse_6').find('.accordion-body').html(modalHtml2017);
  // $("#cca_collapse_1").find(".accordion-body").html(res);

  // $.ajax({
  //     crossOrigin: false,
  //     url: "./common/auth/proMemberCareerCheck.php",
  //     data: {
  //         arrayComp: arrayComp,
  //     },
  //     type: "POST",
  //     dataType: "text",
  //     success: function (res) {
  //         console.log(res);

  //         $("#cca_collapse_1").find(".accordion-body").html(res);
  //         // for (i = 0; i < arrayComp.length; i++) {
  //         //     console.log(" log ", arrayComp[i]);
  //         // }
  //     },
  // });
}

// $("#checkCareerModal").on("show.bs.modal", function (e) {
//     console.log("log usernum :", $("#rgPro002_userNumber").val());
// });

// if (){
//     openMessageModal("sm", "정회원 번호가 확인되었습니다.");
//     rgPro002_checkUserNumber.checked = true;
// }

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
      // document.querySelector("input[name=userNumber]").value = rgPro002_userNumberInput.value;
      let modal = bootstrap.Modal.getInstance(document.querySelector('#checkUserNumberModal'));
      modal.hide();
    }
  });

//change rgPro003_paymentGame
let rgPro003_paymentGame = document.querySelector('#rgPro003_paymentGame');
rgPro003_paymentGame &&
  rgPro003_paymentGame.addEventListener('keyup', () => {
    if (rgPro003_paymentGame.value == '') {
      rgPro003_paymentGameBox.querySelector('.underbarInput').classList.remove('is-valid');
      rgPro003_paymentGameBox.querySelector('.underbarInput').classList.add('is-invalid');
    } else {
      rgPro003_paymentGameBox.querySelector('.underbarInput').classList.remove('is-invalid');
      rgPro003_paymentGameBox.querySelector('.underbarInput').classList.add('is-valid');
    }
  });
// change rgPro003_radio
let rgPro003_paymentGameBox = document.querySelector('#rgPro003_paymentGameBox');
let rgPro003_radio = document.querySelectorAll('.rgPro003_radio');
rgPro003_radio &&
  rgPro003_radio.forEach((_radio) => {
    _radio.addEventListener('change', () => {
      let radioName = _radio.getAttribute('name');
      let radios = document.querySelectorAll(`input[name=${radioName}]`);
      for (let input_radio of radios) {
        let label = input_radio.nextElementSibling;
        label.classList.remove('is-invalid');
        label.classList.remove('actived');
      }
      let label = _radio.nextElementSibling;
      label.classList.add('actived');

      let radioId = _radio.getAttribute('id');
      if (radioName == 'radioPayment') {
        if (radioId == 'rgPro003_radioPayment3') {
          rgPro003_paymentGameBox.style.display = 'inline-block';
        } else {
          rgPro003_paymentGame.value = '';
          rgPro003_paymentGameBox.style.display = 'none';
        }
      }
    });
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

// click nextButton
let forms = document.querySelectorAll('.needs-validation');

let rg002_nextButton = document.querySelector('#rg002_nextButton'),
  rgPro002_nextButton = document.querySelector('#rgPro002_nextButton'),
  register002 = document.querySelector('#rg002Container'),
  registerPro002 = document.querySelector('#rgPro002Container'),
  registerPro003 = document.querySelector('#rgPro003Container');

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
    } else if (rg002_name.value == '') {
      rg002_name.classList.remove('is-valid');
      rg002_name.classList.add('is-invalid');
      openMessageModal('sm', '이름을 입력해 주세요.', '#rg002_name');
    } else if (rg_pro_lastName.value == '') {
      rg_pro_lastName.classList.remove('is-valid');
      rg_pro_lastName.classList.add('is-invalid');
      openMessageModal('sm', '영문 성을 입력해 주세요.', '#rg_pro_lastName');
    } else if (rg_pro_firstName.value == '') {
      rg_pro_firstName.classList.remove('is-valid');
      rg_pro_firstName.classList.add('is-invalid');
      openMessageModal('sm', '영문 이름을 입력해 주세요.', '#rg_pro_firstName');
    } else if (rg002_phoneNumber.classList.contains('is-invalid') || rg002_phoneNumber.value == '') {
      rg002_phoneNumber.classList.remove('is-valid');
      rg002_phoneNumber.classList.add('is-invalid');
      openMessageModal('sm', '휴대폰 번호를 정확히 입력해 주세요.', '#rg002_phoneNumber');
    } else if (!check_certivicationTimer) {
      rg002_sendCerificationNumber.classList.remove('is-valid');
      rg002_sendCerificationNumber.classList.add('is-invalid');
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.', '#rg002_sendCerificationNumber');
    } else if (rg002_certification.classList.contains('is-invalid') || rg002_certification.value == '' || rg002_certificationCheck == false) {
      rg002_certification.classList.remove('is-valid');
      rg002_certification.classList.add('is-invalid');
      openMessageModal('sm', '인증번호를 확인해 주세요.', '#rg002_certification');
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
      registerPro003.style.display = 'none';

      let body = document.querySelector('body');

      window.scrollTo({
        behavio: 'smooth',
        left: 0,
        top: body.offsetTop,
      });
    }
  });

rgPro002_nextButton &&
  rgPro002_nextButton.addEventListener('click', () => {
    let rgPro002_userNumber = document.querySelector('#rgPro002_userNumber'),
      rgPro002_ceoName = document.querySelector('#rgPro002_ceoName');

    if (rgPro002_userNumber.value == '') {
      rgPro002_radio.forEach((_l) => {
        _l.style.borderColor = '#dc3545';
      });
      openMessageModal('sm', '투어 선택 및 정회원 번호를 확인해 주세요.', '.rgProCheckTourBox');
      // } else if (rgPro002_mainSponsor.value == 0) {
      //     rgPro002_mainSponsor.classList.remove("is-valid");
      //     rgPro002_mainSponsor.classList.add("is-invalid");
      //     openMessageModal("sm", "메인스폰서를 선택해 주세요.", "#rgPro002_mainSponsor");
      // } else if (rgPro002_agency.value == 0) {
      //     rgPro002_agency.classList.remove("is-valid");
      //     rgPro002_agency.classList.add("is-invalid");
      //     openMessageModal("sm", "에이전시를 선택해 주세요.", "#rgPro002_agency");
      // } else if (rgPro002_uploadFileInput.value == "") {
      //     rgPro002_addCBPR.classList.remove("is-valid");
      //     rgPro002_addCBPR.classList.add("is-invalid");
      //     openMessageModal("sm", "사업자 등록증을 확인해 주세요.", "#rgPro002_uploadFileInput");
      // } else if (rgPro002_ceoName.value == "") {
      //     openMessageModal("sm", "대표자 이름을 입력해 주세요.", "#rgPro002_ceoName");
    }
    // else if (rgPro002_uploadFileInput.value == "") {
    //     rgPro002_addCBPR.classList.remove("is-valid");
    //     rgPro002_addCBPR.classList.add("is-invalid");
    //     openMessageModal("sm", "사업자 등록증을 확인해 주세요.", "#rgPro002_uploadFileInput");
    // }
    // 임시로 사업자등록증 입력하지 않아도 되게 잠시 주석 처리 함
    else {
      register002.style.display = 'none';
      registerPro002.style.display = 'none';
      registerPro003.style.display = 'block';

      let body = document.querySelector('body');

      window.scrollTo({
        behavio: 'smooth',
        left: 0,
        top: body.offsetTop,
      });
    }
  });

// rg002_checkCertification &&
//     rg002_checkCertification.addEventListener("click", () => {
//         let value = rg002_certification.value;

//         if (check_certivicationTimer) {
//             if (value == "1234") {
//                 rg002_certification.classList.remove("is-invalid");
//                 rg002_certification.classList.add("is-valid");
//                 rg002_certification.blur();
//                 rg002_certificationCheckBox.style.display = "none";
//                 rg002_certificationTime.style.display = "none";
//                 rg002_certificationText.style.display = "none";
//                 openMessageModal("sm", "인증되었습니다.");
//                 rg002_certificationCheck = true;
//             } else {
//                 rg002_certification.classList.remove("is-valid");
//                 rg002_certification.classList.add("is-invalid");
//                 rg002_certificationCheckBox.style.display = "flex";
//                 rg002_certificationTime.style.display = "block";
//                 rg002_certificationText.style.display = "block";
//                 openMessageModal("sm", "인증번호를 정확히 입력해 주세요.", "#rg002_certification");
//                 rg002_certificationCheck = false;
//             }
//         } else {
//             openMessageModal("sm", "인증번호 전송 버튼을 눌러주세요.");
//         }
//     });

// register_001 next button
let rg001_nextButton = document.querySelector('#rg001_nextButton');
rg001_nextButton &&
  rg001_nextButton.addEventListener('click', () => {
    let btnChk = document.querySelector('input[name="userType"]:checked').value; //check 된 name selector

    if (btnChk == 'tourPro') {
      window.location.href = './register_002.php';
    } else if (btnChk == 'amateur') {
      window.location.href = './register_amateur_001.php';
    } else if (btnChk == 'tourcaddie') {
      window.location.href = './registerTour_001.php';
    } else if (btnChk == 'housecaddie') {
      window.location.href = './register_house_001.php';
    } else if (btnChk == 'agency') {
      window.location.href = './register_agency_001.php';
    }
  });

// form submit
Array.prototype.slice.call(forms).forEach(function (form) {
  form.addEventListener(
    'submit',
    function (event) {
      event.preventDefault();
      event.stopPropagation();

      form.submit();

      // let radioTax = document.querySelectorAll("input[name=radioTax]"),
      //     radioPayment = document.querySelectorAll("input[name=radioPayment]"),
      //     paymentWeekly = document.querySelector("input[name=paymentWeekly]"),
      //     paymentDaily = document.querySelector("input[name=paymentDaily]"),
      //     paymentTraining = document.querySelector("input[name=paymentTraining]"),
      //     radioTax2 = document.querySelectorAll("input[name=radioTax2]"),
      //     rgPro003_paymentGame = document.querySelector("#rgPro003_paymentGame"),
      //     incentive = document.querySelectorAll(".rgPro003_incentiveInput"),
      //     paymentJeju = document.querySelector("input[name=paymentJeju]"),
      //     meetingTime = document.querySelectorAll("input[name=meetingTime]"),
      //     meetingPlace = document.querySelectorAll("input[name=meetingPlace]"),
      //     radioTakeOnCap = document.querySelectorAll("input[name=radioTakeOnCap]"),
      //     endDate = document.querySelector("input[name=endDate]");

      // let check_radioTax = false;
      // radioTax.forEach((_radioTax) => {
      //     if (_radioTax.checked) {
      //         check_radioTax = true;
      //     }
      // });

      // let check_radioPayment = false;
      // radioPayment.forEach((_radioPayment) => {
      //     if (_radioPayment.checked) {
      //         check_radioPayment = true;
      //     }
      // });

      // let check_radioTax2 = false;
      // radioTax2.forEach((_radioTax2) => {
      //     if (_radioTax2.checked) {
      //         check_radioTax2 = true;
      //     }
      // });

      // let check_incentive = true;
      // incentive.forEach((_incentive) => {
      //     if (_incentive.value == "") {
      //         check_incentive = false;
      //     }
      // });

      // let check_meetingTime = false;
      // meetingTime.forEach((_meetingTime) => {
      //     if (_meetingTime.checked) {
      //         check_meetingTime = true;
      //     }
      // });

      // let check_meetingPlace = false;
      // meetingPlace.forEach((_meetingTime) => {
      //     if (_meetingTime.checked) {
      //         check_meetingPlace = true;
      //     }
      // });

      // let check_radioTakeOnCap = false;
      // radioTakeOnCap.forEach((_meetingTime) => {
      //     if (_meetingTime.checked) {
      //         check_radioTakeOnCap = true;
      //     }
      // });

      // if (!check_radioTax) {
      //     radioTax.forEach((_radioTax) => {
      //         _radioTax.nextElementSibling.classList.remove("is-valid");
      //         _radioTax.nextElementSibling.classList.add("is-invalid");
      //     });
      //     openMessageModal("sm", "임금 세금포함 여부를 선택해 주세요.", "#rgPro003_radioTax1");
      // } else if (!check_radioPayment) {
      //     radioPayment.forEach((_radioPayment) => {
      //         _radioPayment.nextElementSibling.classList.remove("is-valid");
      //         _radioPayment.nextElementSibling.classList.add("is-invalid");
      //     });
      //     openMessageModal("sm", "임금 지급 방식을 선택해 주세요.", "#rgPro003_radioPayment1");
      // } else if (radioPayment[2].checked && rgPro003_paymentGame.value == "") {
      //     rgPro003_paymentGameBox.querySelector(".underbarInput").classList.remove("is-valid");
      //     rgPro003_paymentGameBox.querySelector(".underbarInput").classList.add("is-invalid");
      //     openMessageModal("sm", "경기수를 입력해 주세요.", "#rgPro003_paymentGame");
      // } else if (paymentWeekly.value == "") {
      //     paymentWeekly.parentElement.classList.remove("is-valid");
      //     paymentWeekly.parentElement.classList.add("is-invalid");
      //     openMessageModal("sm", "투어 캐디 임금 (주급)을 입력해 주세요.", "#rgPro003_paymentWeekly");
      // } else if (paymentDaily.value == "") {
      //     paymentDaily.closest(".underbarInput").classList.remove("is-valid");
      //     paymentDaily.closest(".underbarInput").classList.add("is-invalid");
      //     openMessageModal("sm", "하우스 캐디 임금 (일급)을 입력해 주세요.", "#rgPro003_paymentDaily");
      // } else if (paymentTraining.value == "") {
      //     paymentTraining.closest(".underbarInput").classList.remove("is-valid");
      //     paymentTraining.closest(".underbarInput").classList.add("is-invalid");
      //     openMessageModal("sm", "하우스 캐디 임금 (공식연습)을 입력해 주세요.", "#rgPro003_paymentTraining");
      // } else if (!check_radioTax2) {
      //     radioTax2.forEach((_radioTax2) => {
      //         _radioTax2.nextElementSibling.classList.remove("is-valid");
      //         _radioTax2.nextElementSibling.classList.add("is-invalid");
      //     });
      //     openMessageModal("sm", "인센티브 세금포함 여부를 선택해 주세요.", "#rgPro003_radioTax2_1");
      // } else if (!check_incentive) {
      //     for (let x of incentive) {
      //         if (x.value == "") {
      //             let target = "#" + x.getAttribute("id");
      //             x.parentElement.classList.remove("is-valid");
      //             x.parentElement.classList.add("is-invalid");
      //             openMessageModal("sm", "인센티브를 입력해 주세요.", target);
      //             break;
      //         }
      //     }
      // } else if (paymentJeju.value == "") {
      //     paymentJeju.closest(".underbarInput").classList.remove("is-valid");
      //     paymentJeju.closest(".underbarInput").classList.add("is-invalid");
      //     openMessageModal("sm", "제주대회 출전 시 지급액을 입력해 주세요.", "#rgPro003_paymentJeju");
      // } else if (!check_meetingTime) {
      //     meetingTime.forEach((_meetingTime) => {
      //         _meetingTime.nextElementSibling.classList.remove("is-valid");
      //         _meetingTime.nextElementSibling.classList.add("is-invalid");
      //     });
      //     openMessageModal("sm", "미팅 희망 시간을 선택해 주세요.", "#rgPro003_meetingTime_30");
      // } else if (!check_meetingPlace) {
      //     meetingPlace.forEach((_meetingPlace) => {
      //         _meetingPlace.nextElementSibling.classList.remove("is-valid");
      //         _meetingPlace.nextElementSibling.classList.add("is-invalid");
      //     });
      //     openMessageModal("sm", "미팅 희망 장소를 선택해 주세요.", "#rgPro003_meetingPlace_1");
      // } else if (!check_radioTakeOnCap) {
      //     radioTakeOnCap.forEach((_radioTakeOnCap) => {
      //         _radioTakeOnCap.nextElementSibling.classList.remove("is-valid");
      //         _radioTakeOnCap.nextElementSibling.classList.add("is-invalid");
      //     });
      //     openMessageModal("sm", "선수 스폰서 모자 착용 가능 여부를 선택해 주세요.", "#rgPro003_radioTakeOnCap_1");
      // } else if (endDate.value == "") {
      //     endDate.classList.remove("is-valid");
      //     endDate.classList.add("is-invalid");
      // } else {
      //     form.submit();
      // }
    },
    false,
  );
});
//test license

// let licenseUploadBtn = document.querySelector("#licenseUploadBtn");

// licenseUploadBtn &&
//     licenseUploadBtn.addEventListener("click", () => {
//         licenseImgChange.click();
//         console.log("asdf");
//     });

// const licenseImgChange = document.getElementById("licenseImgChange");
// licenseImgChange.addEventListener("change", (e) => {
//     console.log("asdf");
//     selectImage(licenseImgChange, "userLicense");
// });

//소속프로관리 - 정회원번호 숫자만 받는함수
function checkNumber(el) {
  $(el).val(
    $(el)
      .val()
      .replace(/[^0-9]/g, ''),
  );
  // console.log($(el).val());
}

function licenseUploadFunc() {
  // console.log("licenseUpdateFunc");
  var licenseImg = document.querySelector('#rgPro002_uploadFileInput');
  selectImage(licenseImg, 'userLicenseImg');
}

function updateLicenseFunc(event) {
  var form = $(event).closest('form');
  var btnType = $(event)[0].id;

  //파일 정보를 넘기기 위해 폼 객체 생성. 위에서 받은 form 정보를 받아서 객체를 생성한다.
  var form_data = new FormData(form[0]);
  //라이센스 값 있는데 그냥 저장할때와 삭제버튼 누르고 저장했을시 빈값으로 업데이트 할때 사용
  form_data.append('userLicenseImg', $('#userLicenseImg').attr('src'));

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

//이미지 변경 함수
const userProfileImageChange = document.getElementById('userProfileImageChange');

userProfileImageChange &&
  userProfileImageChange.addEventListener('change', (e) => {
    selectImage(userProfileImageChange, 'userProfileIMG');
  });

function selectImage(el, targetId) {
  var file = el.files[0];
  var imgtag = document.getElementById(targetId);
  // console.log("filename  : ", el.files[0].name);
  //userLicense 에 파일이름 입력한것
  $('#userLicense').text(el.files[0].name);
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

//id 찾기 버튼 클릭시(id_find_001)
let idFindBtn = document.querySelector('button[name = idFindBtn]');
idFindBtn &&
  idFindBtn.addEventListener('click', () => {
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
            $('.findIdEmail').text(res);
            $('#findIdModal').modal('show');
          }
        },
      });
    }
  });

// 회원정보 중 한글이름 체크부분
//var korAll = /[^가-힣]/g;

// let korInputName = document.querySelector("input[name = name]");
// korInputName &&
//     korInputName.addEventListener("keyup", () => {
//         if (korInputName.value != "") {
//             //if (korAll.test(rg002_name.value) && rg002_name.value != "") {
//             //if (rg002_name.value != "") {
//             // console.log(korAll.test(rg002_name.value));
//             // console.log(rg002_name.value);
//             korInputName.classList.remove("is-invalid");
//             korInputName.classList.add("is-valid");
//         } else {
//             korInputName.classList.remove("is-valid");
//             korInputName.classList.add("is-invalid");
//         }
//     });

// change firstInputName 영문 이름중 이름을 변경하는 부분
let engAllChk = /^[A-Za-z+]*$/;
let firstInputName = document.querySelector('input[name = firstName]');
firstInputName &&
  firstInputName.addEventListener('keyup', () => {
    if (engAllChk.test(firstInputName.value) && firstInputName.value != '') {
      firstInputName.classList.remove('is-invalid');
      firstInputName.classList.add('is-valid');
    } else {
      firstInputName.classList.remove('is-valid');
      firstInputName.classList.add('is-invalid');
    }
  });

// change lastInputName 영문 이름중 성을 변경하는 부분
let lastInputName = document.querySelector('input[name = lastName]');
lastInputName &&
  lastInputName.addEventListener('keyup', () => {
    if (engAllChk.test(lastInputName.value) && lastInputName.value != '') {
      lastInputName.classList.remove('is-invalid');
      lastInputName.classList.add('is-valid');
    } else {
      lastInputName.classList.remove('is-valid');
      lastInputName.classList.add('is-invalid');
    }
  });

//  --
// 모달창 비밀번호 validation check
let newPw1 = document.querySelector('#newPw1'),
  newPw2 = document.querySelector('#newPw2');
newPw1 &&
  newPw1.addEventListener('keyup', () => {
    let value = newPw1.value;
    if (value.length < 6 || value.length > 16) {
      newPw1.classList.remove('is-valid');
      newPw1.classList.add('is-invalid');
    } else {
      newPw1.classList.remove('is-invalid');
      newPw1.classList.add('is-valid');
    }
  });
newPw2 &&
  newPw2.addEventListener('keyup', () => {
    let value = newPw2.value,
      targetValue = newPw1.value;
    if (value == targetValue) {
      newPw2.classList.remove('is-invalid');
      newPw2.classList.add('is-valid');
    } else {
      newPw2.classList.remove('is-valid');
      newPw2.classList.add('is-invalid');
    }
  });

//비밀번호 변경 함수
function changePw() {
  var prePw = $('#prePw').val();
  var newPw1 = $('#newPw1').val();
  var newPw2 = $('#newPw2').val();

  //비밀번호 안쓰고 저장하기 누를시 및 글자 유효성체크
  if (prePw == '') {
    $('#prePw')[0].classList.add('is-invalid');
    openMessageModal('sm', '기존 비밀번호를 잘못 입력 하셨습니다.', '#' + $('#prePw')[0].id);
    return false;
  } else if (newPw1 == '' || newPw1.length < 6 || newPw1.length > 16) {
    $('#newPw1')[0].classList.add('is-invalid');
    openMessageModal('sm', '비밀번호는 6~16글자로 입력해 주세요.', '#' + $('#newPw1')[0].id);
    return false;
  } else if (newPw1 != newPw2) {
    openMessageModal('sm', '새 비밀번호는 같게 입력 하셔야 합니다.', '#' + $('#newPw2')[0].id);
    return false;
  }
  $.ajax({
    crossOrigin: false,
    url: './common/auth/pwCheck.php',
    data: {
      prePw: prePw,
      newPw1: newPw1,
      newPw2: newPw2,
    },
    type: 'POST',

    // dataType: 'json',
    success: function (res) {
      if (res == 'error01') {
        $('#prePw')[0].classList.add('is-invalid');
        openMessageModal('sm', '기존 비밀번호를 잘못 입력 하셨습니다.', '#' + $('#prePw')[0].id);
        return false;
      } else if (res == 'error02') {
        openMessageModal('sm', '새 비밀번호는 같게 입력 하셔야 합니다.', '');
        return false;
      } else if (res == 'success') {
        openMessageModal('sm', '비밀번호가 수정 되었습니다.', '');
        $('#changepwModal').modal('toggle');
      }
    },
  });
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
//정보수정에서 탈퇴모달에서 탈퇴버튼 클릭시
let idDelBtn = document.querySelector('.idDelBtn');
idDelBtn &&
  idDelBtn.addEventListener('click', () => {
    $.ajax({
      crossOrigin: false,
      url: './common/auth/userInfoDelete.php',
      type: 'POST',
      success: function (res) {
        // console.log("res : ", res);
        if (res == 'success') {
          openMessageModal('sm', '탈퇴 되었습니다.');
          $('#withdrawBtnModal').modal('toggle');
          setTimeout(() => {
            window.location.href = './index.html';
          }, 1000);
        } else {
          openMessageModal('sm', '오류가 발생하였습니다.<br>잠시후에 다시 시도하여 주십시오.');
        }
      },
    });
  });

// 인증번호전송 버튼 클릭 이벤트 type_name
let certificationCheck;
let sendCerificationNumber = document.querySelector('button[name = sendCerificationNumber]');
let certificationCheckBox = document.querySelector('.certificationCheckBox');
let certificationTime = document.querySelector('.certificationTime');
let certificationText = document.querySelector('.certificationText');

sendCerificationNumber &&
  sendCerificationNumber.addEventListener('click', () => {
    if (phoneNumber.classList.contains('is-valid')) {
      sendCerificationNumber.classList.remove('is-invalid');
      sendCerificationNumber.classList.add('is-valid');
      phoneNumber.classList.remove('is-invalid');
      phoneNumber.classList.add('is-valid');

      var pNum = $('#phoneNumber').val();

      $('#_phoneNumber').prop('disabled', true);
      $('#sendCerificationNumber').prop('disabled', true);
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
          openMessageModal('sm', '인증번호가 발송되었습니다!.', '#certification');
        },
      });

      certificationCheckBox.style.display = 'flex';
      certificationTime.style.display = 'block';
      certificationText.style.display = 'none';

      countTime(180, '.certificationTime');
      check_certivicationTimer = true;
      setTimeout(() => {
        sendCerificationNumber.classList.remove('is-valid');
        sendCerificationNumber.classList.add('is-invalid');
        certificationTime.innerHTML = '인증 시간이 만료되었습니다.';
        check_certivicationTimer = false;
      }, 180000);
    } else {
      sendCerificationNumber.classList.remove('is-valid');
      sendCerificationNumber.classList.add('is-invalid');
      phoneNumber.classList.remove('is-valid');
      phoneNumber.classList.add('is-invalid');
      certificationCheckBox.style.display = 'none';
      certificationTime.style.display = 'none';
      certificationText.style.display = 'none';
      openMessageModal('sm', '휴대폰번호를 정확히 입력해 주세요.', '#phoneNumber');
    }
  });

// check certification
let certification = document.querySelector('#certification');
let checkCertification = document.querySelector('#checkCertification');

checkCertification &&
  checkCertification.addEventListener('click', () => {
    let value = certification.value;

    var cNum = $('#certification').val().trim();
    var cNum2 = $('#cNum2').val().trim();

    if (check_certivicationTimer) {
      if (cNum == cNum2) {
        // if (cNum == '1234') {
        certification.classList.remove('is-invalid');
        certification.classList.add('is-valid');
        checkCertification.classList.add('is-valid');
        checkCertification.classList.remove('is-invalid');
        certification.blur();
        certificationCheckBox.style.display = 'none';
        certificationTime.style.display = 'none';
        certificationText.style.display = 'none';

        $('#certification').prop('disabled', true);
        $('#checkCertification').prop('disabled', true);

        openMessageModal('sm', '인증되었습니다.');
        certificationCheck = true;
      } else {
        certification.classList.remove('is-valid');
        certification.classList.add('is-invalid');
        checkCertification.classList.add('is-valid');
        checkCertification.classList.remove('is-invalid');
        certificationCheckBox.style.display = 'flex';
        certificationTime.style.display = 'block';
        certificationText.style.display = 'block';
        openMessageModal('sm', '인증번호를 정확히 입력해 주세요.', '#certification');
        certificationCheck = false;
      }
    } else {
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.');
    }
  });

//전화번호 변경하기
function changePhoneNum() {
  var inputPhone = $('.phoneChangeBox').find($('input[name=phoneNumber]'));
  var inputCertNum = $('.phoneChangeBox').find($('input[name=certificationNum]'));

  //var invalidChk = test.find(".is-invalid");
  // 회원가입 백엔드,
  // 값 입력없이 저장하기를 눌렀을 시. is-invalid ,is-valid 클래스 둘 다 없거나 is-invalid 만 있을때 저장하기 누를시 거르기 위함
  if ((!$(inputPhone[0]).is('.is-invalid') && !$(inputPhone[0]).is('.is-valid')) || $(inputPhone[0]).is('.is-invalid')) {
    inputPhone[0].classList.add('is-invalid');
    openMessageModal('sm', inputPhone.data('message'), '#' + inputPhone[0].id);
    return false;
  } else if ((!$(inputCertNum[0]).is('.is-invalid') && !$(inputCertNum[0]).is('.is-valid')) || $(inputCertNum[0]).is('.is-invalid')) {
    openMessageModal('sm', inputCertNum.data('message'), '#' + inputCertNum[0].id);
    return false;
  } else {
    //모달 띄우고 저장
    $.ajax({
      crossOrigin: false,
      url: './common/auth/updatePhoneNum.php',
      data: {
        phoneNum: $('input[name=phoneNumber]').val(),
      },
      type: 'POST',
      // dataType: 'json',
      success: function (res) {
        // console.log("res : ", res);
        if (res == 'success') {
          openMessageModal('sm', '전화번호가 변경되었습니다.', '');
          $('#changephoneModal').modal('toggle'); //모달창 닫기 $("#modalBox").modal("hide"); 는 안먹힘
        } else {
          openMessageModal('sm', '오류가 발생하였습니다. 다시 시도하여 주십시오.', '');
          return false;
        }
      },
    });
  }

  return false;
}

//회원가입 함수. 사업자등록증이 모달에 저장되서 submit으로 안되기 때문에 form객체 생성한 뒤 append로 값을 넘기기 위해 사용
function registerUserFunc() {
  var fileElem = document.getElementById('rgPro002_uploadFileInput');
  var licenseImg = fileElem.files[0];

  var form = document.querySelector('#register002');
  var form_data = new FormData(form);

  form_data.append('licenseImg', licenseImg);

  let replace_phoneNumber = $('#rg002_phoneNumber').val().replace(/-/g, '');
  form_data.append('phoneNumber', replace_phoneNumber);

  let rgPro003_paymentWeekly = document.querySelector('#rgPro003_paymentWeekly');
  let incen_win = document.querySelector('#incen_win');
  let incen_cut = document.querySelector('#incen_cut');
  let incenBox = document.querySelector('#incenBox');

  if (rgPro003_paymentWeekly.value == '') {
    openMessageModal('sm', '주급을 입력해주세요.', '#rgPro003_paymentWeekly');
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
      // console.log("res : ", res);
      window.location.href = './register_004.php';
      // openMessageModal("sm", "회원 가입 되었습니다.", "");
      // setTimeout(() => {
      //     window.location.href = "./index.php";
      // }, 1000);
    },
  });
}

// 정보수정에서 저장하기 버튼 클릭시

function updateInfo(event) {
  var form = $(event).closest('form');

  //validation check jquery 부분.
  if (!form[0].checkValidity()) {
    var invalidChk = form.find('*:invalid').eq(0);
    openMessageModal('sm', invalidChk.data('message'), '#' + invalidChk[0].id);
    return false;
  }
  if ($('#rgPro002_uploadTextInput').val() == '') {
    openMessageModal('sm', '사업자 등록증을 확인해 주세요.', '');
    return false;
  }

  //파일 정보를 넘기기 위해 폼 객체 생성. 위에서 받은 form 정보를 받아서 객체를 생성한다.
  var form_data = new FormData(form[0]);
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

//계약정보수정
function updateContactInfo() {
  // if ($("#rgPro002_uploadFileInput").val() == "") {
  //     openMessageModal("sm", "사업자 등록증을 확인해 주세요.", "");
  //     return false;
  // }
  var form = document.querySelector('#form_matchingPro');
  var form_data = new FormData(form);

  if (!form.checkValidity()) {
    var invalidChk = $(form).find('*:invalid').eq(0);
    var iname = invalidChk.attr('name');
    var message = '';
    switch (iname) {
      case 'incentive_[]':
        // invalidChk.parent().addClass("is-invalid");
        message = '인센티브를 입력해주세요.';
        break;
      case 'incen_first[]':
        // invalidChk.addClass("is-invalid");
        message = '등수를 입력해주세요.';
        break;
      case 'incen_last[]':
        // invalidChk.addClass("is-invalid");
        message = '등수를 입력해주세요.';
        break;
      default:
        message = '값을 입력해주세요.';
    }

    openMessageModal('sm', message);
    return false;
  }

  console.log('updateContactInfo');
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
      openMessageModal('sm', '정보가 수정 되었습니다.');
    },
  });
}

// const userProfileImageChange = document.getElementById("userProfileImageChange");
// userProfileImageChange.addEventListener("change", (e) => {
//     selectImage(userProfileImageChange, "userProfileIMG");
// });

// function selectImage(el, targetId) {
//     var file = el.files[0];
//     var imgtag = document.getElementById(targetId);
//     if (file) {
//         var FR = new FileReader();
//         FR.onload = function (e) {
//             $(imgtag).attr("src", e.target.result);
//         };
//         FR.readAsDataURL(file);
//     } else {
//         $(imgtag).attr("src", "../images/web_cu_job_profile_001_nopictur.png");
//     }
// }

function changeFname(_this) {
  let str = _this.value;
  newStr1 = str.charAt(0).toUpperCase();
  newStr2 = str.slice(1);
  _this.value = newStr1 + newStr2;
}
try {
  window.ReactNativeWebView.postMessage('login');
} catch (e) {}

document.addEventListener('message', function (data) {
  // alert(data.data)
  window.ReactNativeWebView.postMessage('get Token : ' + data.data);
  $('#myToken').val(data.data);
});

try {
  webkit.messageHandlers.sendToken.postMessage('');
} catch (e) {}

function setToken(token) {
  $('#myToken').val(token);
}
