//register_house_001 click profile image input when click profile image
let reg_house_profileImageBox = document.querySelector('.rgTour_profileImageBox');
let reg_house_profileInput = document.querySelector('#reg_house_profileInput');

reg_house_profileImageBox &&
  reg_house_profileImageBox.addEventListener('click', (_el) => {
    reg_house_profileInput.click();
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

//register_house_001 password
let reg_house_password = document.querySelector('#reg_house_password'),
  reg_house_checkPassword = document.querySelector('#reg_house_checkPassword');

reg_house_password &&
  reg_house_password.addEventListener('keyup', () => {
    let value = reg_house_password.value;

    if (value.length < 6 || value.length > 16) {
      reg_house_password.classList.remove('is-valid');
      reg_house_password.classList.add('is-invalid');
    } else {
      reg_house_password.classList.remove('is-invalid');
      reg_house_password.classList.add('is-valid');
    }
  });

reg_house_checkPassword &&
  reg_house_checkPassword.addEventListener('keyup', () => {
    let value = reg_house_checkPassword.value,
      targetValue = reg_house_password.value;

    if (value == targetValue) {
      reg_house_checkPassword.classList.remove('is-invalid');
      reg_house_checkPassword.classList.add('is-valid');
    } else {
      reg_house_checkPassword.classList.remove('is-valid');
      reg_house_checkPassword.classList.add('is-invalid');
    }
  });
// register_house_001 reg_house_name
var korAll = /[^가-힣]/g;

let reg_house_name = document.querySelector('#reg_house_name');
reg_house_name &&
  reg_house_name.addEventListener('keyup', () => {
    if (reg_house_name.value != '') {
      //if (korAll.test(reg_house_name.value) && reg_house_name.value != "") {
      //if (reg_house_name.value != "") {
      // console.log(korAll.test(reg_house_name.value));
      // console.log(reg_house_name.value);
      reg_house_name.classList.remove('is-invalid');
      reg_house_name.classList.add('is-valid');
    } else {
      reg_house_name.classList.remove('is-valid');
      reg_house_name.classList.add('is-invalid');
    }
  });

// register_house_001 registerTour_firstName
let checkEngAll = /^[A-Za-z+]*$/; // 21.01.26 update

let registerTour_firstName = document.querySelector('#reg_house_firstName');
registerTour_firstName &&
  registerTour_firstName.addEventListener('keyup', () => {
    if (checkEngAll.test(reg_house_firstName.value) && reg_house_firstName.value != '') {
      reg_house_firstName.classList.remove('is-invalid');
      reg_house_firstName.classList.add('is-valid');
    } else {
      reg_house_firstName.classList.remove('is-valid');
      reg_house_firstName.classList.add('is-invalid');
    }
  });

// register_house_001  reg_house_lastName
let reg_house_lastName = document.querySelector('#reg_house_lastName');
reg_house_lastName &&
  reg_house_lastName.addEventListener('keyup', () => {
    if (checkEngAll.test(reg_house_lastName.value) && reg_house_lastName.value != '') {
      reg_house_lastName.classList.remove('is-invalid');
      reg_house_lastName.classList.add('is-valid');
    } else {
      reg_house_lastName.classList.remove('is-valid');
      reg_house_lastName.classList.add('is-invalid');
    }
  });

// register_house_001 check phone number
let reg_house_phoneNumber = document.querySelector('#reg_house_phoneNumber');
reg_house_phoneNumber &&
  reg_house_phoneNumber.addEventListener('keyup', () => {
    let value = reg_house_phoneNumber.value;

    if (validatePhone(value)) {
      reg_house_phoneNumber.classList.remove('is-invalid');
      reg_house_phoneNumber.classList.add('is-valid');
    } else {
      reg_house_phoneNumber.classList.remove('is-valid');
      reg_house_phoneNumber.classList.add('is-invalid');
    }
  });

// register_house_001 send certification number
let reg_house_certificationCheck;
let reg_house_sendCerificationNumber = document.querySelector('#reg_house_sendCerificationNumber');
let reg_house_certificationCheckBox = document.querySelector('.rgTour_certificationCheckBox');
let reg_house_certificationTime = document.querySelector('.rgTour_certificationTime');
let reg_house_certificationText = document.querySelector('.rgTour_certificationText');
let check_certivicationTimer = false;

reg_house_sendCerificationNumber &&
  reg_house_sendCerificationNumber.addEventListener('click', () => {
    if (reg_house_phoneNumber.classList.contains('is-valid')) {
      reg_house_sendCerificationNumber.classList.remove('is-invalid');
      reg_house_sendCerificationNumber.classList.add('is-valid');
      reg_house_phoneNumber.classList.remove('is-invalid');
      reg_house_phoneNumber.classList.add('is-valid');

      var pNum = $('#reg_house_phoneNumber').val();

      $('#reg_house_phoneNumber').prop('disabled', true);
      // console.log("test    number :", $("#reg_house_phoneNumber").val());
      $('#reg_house_sendCerificationNumber').prop('disabled', true);
      $.ajax({
        crossOrigin: false,
        url: './common/sms/sendSMS.php',
        data: {
          rphone: pNum,
        },
        type: 'POST',
        success: function (res) {
          // console.log("return test", res);
          $('#cNum2').val(res);
          openMessageModal('sm', '인증번호가 발송되었습니다!.', '#reg_house_certification');
        },
      });

      reg_house_certificationCheckBox.style.display = 'flex';
      reg_house_certificationTime.style.display = 'block';
      reg_house_certificationText.style.display = 'none';

      countTime(180, '.rgTour_certificationTime');
      check_certivicationTimer = true;
      setTimeout(() => {
        reg_house_sendCerificationNumber.classList.remove('is-valid');
        reg_house_sendCerificationNumber.classList.add('is-invalid');
        reg_house_certificationTime.innerHTML = '인증 시간이 만료되었습니다.';
        check_certivicationTimer = false;
      }, 180000);
    } else {
      reg_house_sendCerificationNumber.classList.remove('is-valid');
      reg_house_sendCerificationNumber.classList.add('is-invalid');
      reg_house_phoneNumber.classList.remove('is-valid');
      reg_house_phoneNumber.classList.add('is-invalid');
      reg_house_certificationCheckBox.style.display = 'none';
      reg_house_certificationTime.style.display = 'none';
      reg_house_certificationText.style.display = 'none';
      openMessageModal('sm', '휴대폰번호를 정확히 입력해 주세요.', '#reg_house_phoneNumber');
    }
  });
//register_house_001 check certification
let reg_house_certification = document.querySelector('#reg_house_certification');
let reg_house_checkCertification = document.querySelector('#reg_house_checkCertification');

reg_house_checkCertification &&
  reg_house_checkCertification.addEventListener('click', () => {
    let value = reg_house_certification.value;

    var cNum = $('#reg_house_certification').val().trim();
    var cNum2 = $('#cNum2').val().trim();

    if (check_certivicationTimer) {
      if (cNum == cNum2) {
        // if (value == "1234") {
        reg_house_certification.classList.remove('is-invalid');
        reg_house_certification.classList.add('is-valid');
        reg_house_checkCertification.classList.remove('is-invalid');
        reg_house_checkCertification.classList.add('is-valid');
        reg_house_certification.blur();
        // rgTour_certificationCheckBox.style.display = "none";
        reg_house_certificationCheckBox.style.display = 'none';
        reg_house_certificationTime.style.display = 'none';
        reg_house_certificationText.style.display = 'none';

        $('#reg_house_certification').prop('disabled', true);
        $('#reg_house_checkCertification').prop('disabled', true);

        openMessageModal('sm', '인증되었습니다.');
        reg_house_certificationCheck = true;
      } else {
        reg_house_certification.classList.remove('is-valid');
        reg_house_certification.classList.add('is-invalid');
        reg_house_checkCertification.classList.add('is-valid');
        reg_house_checkCertification.classList.remove('is-invalid');
        reg_house_certificationCheckBox.style.display = 'flex';
        reg_house_certificationTime.style.display = 'block';
        reg_house_certificationText.style.display = 'block';
        openMessageModal('sm', '인증번호를 정확히 입력해 주세요.', '#reg_house_certification');
        reg_house_certificationCheck = false;
      }
    } else {
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.');
    }
  });

// change check about service agree
let reg_house_checkServiceAgreeImg = document.querySelector('#reg_house_checkServiceAgreeImg');
let reg_house_checkServiceAgreeInput = document.querySelector('#reg_house_checkServiceAgreeInput');

reg_house_checkServiceAgreeImg &&
  reg_house_checkServiceAgreeImg.addEventListener('click', () => {
    if (reg_house_checkServiceAgreeInput.checked == false) {
      reg_house_checkServiceAgreeInput.checked = true;
      reg_house_checkServiceAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-bk.png');
    } else {
      reg_house_checkServiceAgreeInput.checked = false;
      reg_house_checkServiceAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-gray.png');
    }
  });

//register_house_001 change check about term & privacy policy
let reg_house_checkAgreeImg = document.querySelector('#reg_house_checkAgreeImg');
let reg_house_checkAgreeInput = document.querySelector('#reg_house_checkAgreeInput');

reg_house_checkAgreeImg &&
  reg_house_checkAgreeImg.addEventListener('click', () => {
    if (reg_house_checkAgreeInput.checked == false) {
      reg_house_checkAgreeInput.checked = true;
      reg_house_checkAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-bk.png');
    } else {
      reg_house_checkAgreeInput.checked = false;
      reg_house_checkAgreeImg.setAttribute('src', 'static/img/register-pro-001-checkbox-gray.png');
    }
  });

//register_house_001 click nextButton validation check
let forms = document.querySelectorAll('.needs-validation');

let reg_house_nextButton = document.querySelector('#reg_house_nextButton');
reg_house_nextButton &&
  reg_house_nextButton.addEventListener('click', () => {
    if (reg_house_id.classList.contains('is-invalid') || reg_house_id.value == '') {
      reg_house_id.classList.remove('is-valid');
      reg_house_id.classList.add('is-invalid');
      openMessageModal('sm', '이메일을 정확히 입력해 주세요.', '#reg_house_id');
    } else if (reg_house_checkId.checked == false) {
      let reg_house_checkIdButton = document.querySelector('#reg_house_checkIdButton');
      reg_house_checkIdButton.classList.add('is-invalid');
      openMessageModal('sm', '중복확인을 해주세요.', '#reg_house_checkIdButton');
    } else if (reg_house_password.classList.contains('is-invalid') || reg_house_password.value.length < 6 || reg_house_password.value.length > 16) {
      reg_house_password.classList.remove('is-valid');
      reg_house_password.classList.add('is-invalid');
      openMessageModal('sm', '비밀번호는 6~16글자로 입력해 주세요.', '#reg_house_password');
    } else if (reg_house_checkPassword.classList.contains('is-invalid') || reg_house_checkPassword.value == '') {
      reg_house_checkPassword.classList.remove('is-valid');
      reg_house_checkPassword.classList.add('is-invalid');
      openMessageModal('sm', '비밀번호를 확인해 주세요.', '#reg_house_checkPassword');
    } else if (reg_house_name.value == '') {
      reg_house_name.classList.remove('is-valid');
      reg_house_name.classList.add('is-invalid');
      openMessageModal('sm', '이름을 입력해 주세요.', '#reg_house_name');
    } else if (reg_house_firstName.value == '') {
      reg_house_firstName.classList.remove('is-valid');
      reg_house_firstName.classList.add('is-invalid');
      openMessageModal('sm', '영문 성을 입력해 주세요.', '#reg_house_firstName');
    } else if (reg_house_lastName.value == '') {
      reg_house_lastName.classList.remove('is-valid');
      reg_house_lastName.classList.add('is-invalid');
      openMessageModal('sm', '영문 이름을 입력해 주세요.', '#reg_house_lastName');
    } else if (reg_house_phoneNumber.classList.contains('is-invalid') || reg_house_phoneNumber.value == '') {
      reg_house_phoneNumber.classList.remove('is-valid');
      reg_house_phoneNumber.classList.add('is-invalid');
      openMessageModal('sm', '휴대폰 번호를 정확히 입력해 주세요.', '#reg_house_phoneNumber');
    } else if (!check_certivicationTimer) {
      reg_house_sendCerificationNumber.classList.remove('is-valid');
      reg_house_sendCerificationNumber.classList.add('is-invalid');
      openMessageModal('sm', '인증번호 전송 버튼을 눌러주세요.', '#reg_house_sendCerificationNumber');
    } else if (reg_house_certification.classList.contains('is-invalid') || reg_house_certification.value == '' || reg_house_certificationCheck == false) {
      reg_house_certification.classList.remove('is-valid');
      reg_house_certification.classList.add('is-invalid');
      openMessageModal('sm', '인증번호를 확인해 주세요.', '#reg_house_certification');
    }
    // else if (reg_house_checkServiceAgreeInput.checked == false) {
    //     reg_house_checkServiceAgreeImg.setAttribute(
    //         "src",
    //         "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' width='12' height='12' fill='none' stroke='%23dc3545'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e",
    //     );
    //     openMessageModal("sm", "서비스 알림 동의를 체크해 주세요.", "#reg_house_checkServiceAgreeImg");
    // }
    else if (reg_house_checkAgreeInput.checked == false) {
      reg_house_checkAgreeImg.setAttribute('src', "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' width='12' height='12' fill='none' stroke='%23dc3545'%3e%3ccircle cx='6' cy='6' r='4.5'/%3e%3cpath stroke-linejoin='round' d='M5.8 3.6h.4L6 6.5z'/%3e%3ccircle cx='6' cy='8.2' r='.6' fill='%23dc3545' stroke='none'/%3e%3c/svg%3e");
      openMessageModal('sm', '이용약관 및 개인정보취급방침에 동의해 주세요.', '#reg_house_checkAgreeImg');
    } else {
      register_house1_card.style.display = 'none';
      register_house2_card.style.display = 'flex';

      let body = document.querySelector('body');

      window.scrollTo({
        behavio: 'smooth',
        left: 0,
        top: body.offsetTop,
      });
    }
  });

//이미지 변경 함수 변경중

const userProfileImageChange = document.getElementById('userProfileImageChange');

userProfileImageChange &&
  userProfileImageChange.addEventListener('change', (e) => {
    selectImage(userProfileImageChange, 'userProfileIMG');
  });

function selectImage(el, targetId) {
  var file = el.files[0];
  var imgtag = document.getElementById(targetId);
  $('#userLicense').text(el.files[0].name);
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

//에이전시 회원가입-> 프로추가에서 X 버튼 클릭시 삭제버튼
function reg_careerDeleteFunc(e) {
  // console.log("delCareerFunc ", e);
  var row = $(e).closest('tr');
  $(row).remove();
}

let comp_addBtn = document.querySelector('#comp_addBtn');
comp_addBtn &&
  comp_addBtn.addEventListener('click', () => {
    var tourArr = document.getElementsByName('tourArr[]');
    var house_yearArr = document.getElementsByName('house_year[]');
    var comp_nameArr = document.getElementsByName('comp_nameArr[]');
    var dateArr = document.getElementsByName('dateArr[]');
    // var edtArr = document.getElementsByName("edt[]");
    var gradeArr = document.getElementsByName('gradeArr[]');

    for (i = 0; i < comp_nameArr.length; i++) {
      if (tourArr[i].innerText == $('#tourType').val() && house_yearArr[i].innerText == $('#house_year').val() && comp_nameArr[i].innerText == $('#comp_name').val() && dateArr[i].innerText == $('#comp_sdt').val() + '~' + $('#comp_edt').val() && gradeArr[i].innerText == $('#comp_grade').val()) {
        openMessageModal('sm', '이미 추가된 데이터입니다.');
        return false;
      }
      // console.log("data : ", inp[i].innerText);
    }

    careerHtml = '';

    careerHtml += '<tr class="tableRow">';
    careerHtml += '<td class="data-tour" name="tourArr[]">' + $('#tourType').val() + '</td>';
    careerHtml += '<td class="data-year" name="house_year[]">' + $('#house_year').val() + '</td>';
    careerHtml += '<td class="data-comp_name" name="comp_nameArr[]">' + $('#comp_name').val() + '</td>';
    careerHtml += '<td class="data-date" name="dateArr[]">' + $('#comp_sdt').val() + '~' + $('#comp_edt').val() + '</td>';
    careerHtml += '<td class="data-grade" name="gradeArr[]">' + $('#comp_grade').val() + '</td>';
    careerHtml += '<td><button type="button" class="btn" onClick="reg_careerDeleteFunc(this)">X</button> </td></tr>';

    $('.proTbody').append(careerHtml);
  });

// let rgAgen_nextButton = document.querySelector("#rgAgen_nextButton");
// rgAgen_nextButton&& rgAgen_nextButton.addEventListener("click",()=>{

// });

//골프장 검색 기능 함수. selected 된 option의 data속성에 값을 가져온다
$('#golfzone').on('change', function () {
  var status = $(this).find(':selected').data('golfname');
  $('#mPro_golfZone').val(status);
});

//회원가입 마지막 버튼 클릭시 함수
function updateInfo(event) {
  var form = $(event).closest('form');

  //파일 정보를 넘기기 위해 폼 객체 생성. 위에서 받은 form 정보를 받아서 객체를 생성한다.
  var form_data = new FormData(form[0]);
  var check_incentive = true;
  var incentive = document.querySelectorAll('.rgPro003_incentiveInput');
  incentive.forEach((_incentive) => {
    if (_incentive.value == '') {
      check_incentive = false;
    }
  });

  // $(".carrerDiv")
  //     .find(".dataDiv")
  //     .each((index, element) => {
  //         var careerName = $(element).find(".data-name").text();
  //         var careerDate = $(element).find(".data-sdt").text();
  //         careerArr.push({ careerName: careerName, careerDate: careerDate });
  //     });

  //배열 생성해서 경력추가 데이터들을 저장한다.
  var careerArr = new Array();
  $('.proTbody')
    .find('.tableRow')
    .each((index, element) => {
      var careerTour = $(element).find('.data-tour').text();
      var careerYear = $(element).find('.data-year').text();
      var careerComp_name = $(element).find('.data-comp_name').text();
      var careerDate = $(element).find('.data-date').text();
      var careerGrade = $(element).find('.data-grade').text();

      careerArr.push({
        careerTour: careerTour,
        careerYear: careerYear,
        careerComp_name: careerComp_name,
        careerDate: careerDate,
        careerGrade: careerGrade,
      });
    });
  form_data.append('careerArr', JSON.stringify(careerArr));

  // 전화번호 - 부분 삭제. 밑의 append 해준것은 전화번호 인증할 때 전화번호 수정을 막기 위해 disable 되기때문에 db쪽으로 값이 안넘어가서 따로 값을 넘겨주기 위해 추가
  let replace_phoneNumber = $('#reg_house_phoneNumber').val().replace(/-/g, '');
  form_data.append('phoneNumber', replace_phoneNumber);

  $.ajax({
    crossOrigin: false,
    url: './common/auth/register.php',
    // url: "./common/auth/test.php",
    data: form_data,
    type: 'POST',
    contentType: false,
    processData: false,
    // dataType: 'json',
    success: function (res) {
      // console.log(res);
      window.location.href = './register_005.php';
      // openMessageModal("sm", "회원가입 되었습니다.", "");

      // setTimeout(() => {
      //     window.location.href = "./index.php";
      // }, 1000);
    },
  });
}

//경력추가 버튼 클릭시의 모달에서 날짜, 경기타입 버튼 클릭시 디스플레이 표시 필터링
function getSchedule() {
  var filter1 = $('#filter1').val();
  var filter2 = $('#filter2')[0].checked ? 'KPGA' : '';
  var filter3 = $('#filter3')[0].checked ? 'KLPGA' : '';
  var keyword = $('#keyword').val();

  $.ajax({
    crossOrigin: false,
    url: './common/list/house_comp.php',
    data: {
      filter1: filter1,
      filter2: filter2,
      filter3: filter3,
      keyword: keyword,
    },
    type: 'POST',
    dataType: 'text',
    success: function (res) {
      // console.log(res);
      $('#scheduleList').html(res);
    },
  });
}
window.getSchedule = getSchedule;

//경력추가 기능 함수
function addCareer() {
  //console.log(event);
  let chekObj = document.getElementsByClassName('challengechecked');
  let lenth = chekObj.length;
  // let checked = 0;
  // let checkboxTest;

  for (i = 0; i < lenth; i++) {
    if (chekObj[i].checked === true) {
      // checked += 1;
      // checkboxTest = chekObj[i].getAttribute("id");

      var html = '';

      html += "<div class='row cmb-20 careerRow'>";
      html += "<div class='col-md-10 cmb-10'>";
      html += "<div class='border-bottom dataDiv'>";
      html += "<div class='data-name'>" + chekObj[i].getAttribute('data-name') + '</div>';
      html += "<div class='data-sdt' style='color: #aeaeae;'><span class='me-2'>" + chekObj[i].getAttribute('data-sdt') + '</span>';
      html += "<span class='text-nowrap data-rank'></span></div>";
      html += '</div>';
      html += '</div>';
      html += "<div class='col-md-2 cmb-10'>";
      html += "   <button class='btn btn-danger' type='button' style='width: 100%;height: 100%;' onclick='delCareerFunc(this)'>";
      html += "       <div class='d-flex justify-content-center align-items-center h-100'>삭제</div>";
      html += '   </button>';
      html += '</div>';
      html += '</div>';

      $('.carrerDiv').append(html);
      $('#chkCareerModal').modal('toggle');
    }
  }
}
//경력추가 테이블에서 삭제 버튼 클릭시 삭제버튼
function delCareerFunc(e) {
  var row = $(e).closest('.careerRow');
  $(row).remove();
}

//경력추가 모달에서 키워드 검색 함수
let pm001_input_searchcaddie = document.querySelector('#pm001_input_searchcaddie');
pm001_input_searchcaddie &&
  pm001_input_searchcaddie.addEventListener('keyup', () => {
    var value, name, item, i;

    value = document.getElementById('pm001_input_searchcaddie').value.toUpperCase();
    item = document.getElementsByClassName('challengecheckedBox');

    for (i = 0; i < item.length; i++) {
      name = item[i].getElementsByClassName('challengechecked');

      if (name[0].getAttribute('data-name').toUpperCase().indexOf(value) > -1) {
        item[i].style.display = 'flex';
      } else {
        item[i].style.display = 'none';
      }
    }
  });

function updateContactInfo() {
  var form = document.querySelector('#form_matchingPro');
  var form_data = new FormData(form);

  //배열 생성해서 경력추가 데이터들을 저장한다.
  //공백지우는 부분 적용되는지 추후 확인할것
  var careerArr = new Array();
  $('.proTbody')
    .find('.tableRow')
    .each((index, element) => {
      var careerTour = $(element).find('.data-tour').text();
      var careerYear = $(element).find('.data-year').text();
      var careerComp_name = $(element).find('.data-comp_name').text();
      var careerDate = $(element).find('.data-date').text();
      var careerGrade = $(element).find('.data-grade').text();

      careerArr.push({
        careerTour: careerTour,
        careerYear: careerYear,
        careerComp_name: careerComp_name,
        careerDate: careerDate,
        careerGrade: careerGrade,
      });
    });
  form_data.append('career', JSON.stringify(careerArr));
  $.ajax({
    crossOrigin: false,
    url: './common/auth/userContactInfoUpdate.php',
    data: form_data,
    type: 'POST',
    contentType: false,
    processData: false,
    // dataType: 'json',
    success: function (res) {
      openMessageModal('sm', '정보가 수정 되었습니다.', '');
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
          // $("#idCheck").val("1");
        } else {
          checkBtnVal.classList.remove('is-valid');
          checkBtnVal.classList.add('is-invalid');
          openMessageModal('sm', '중복된 아이디 입니다.', '#' + element_idText);
          // $("#idCheck").val("0");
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

// 년도 셀렉트박스 임시
function setDateBox() {
  var dt = new Date();
  var year = '';
  var com_year = dt.getFullYear();
  // 발행 뿌려주기
  $('#reg_house_yearStartWork').append("<option value=''>년도</option>");
  // 올해 기준으로 -1년부터 +5년을 보여준다.
  for (var y = 2010; y <= com_year + 5; y++) {
    $('#reg_house_yearStartWork').append("<option value='" + y + "'>" + y + ' 년' + '</option>');
  }
  // console.log("test", y);
  // // 월 뿌려주기(1월부터 12월)
  // var month;
  // $("#MONTH").append("<option value=''>월</option>");
  // for(var i = 1; i <= 12; i++){
  //     $("#MONTH").append("<option value='"+ i +"'>"+ i + " 월" +"</option>");
  // }
}
// setDateBox();

// 골프장 주소 검색 파트
https: $('#searchBtn').on('click', function () {
  new daum.Postcode({
    oncomplete: function (data) {
      var address = data.address;
      var roadAddress = data.roadAddress;
      var buildingName = data.buildingName;
      $('#mPro_golfZone').val(address + ' (' + buildingName + ')');
    },
  }).open();
});

// for (var i of form_data.keys()) {
//     console.log(i, form_data.values()[i]);
// }

function changeFname(_this) {
  let str = _this.value;
  newStr1 = str.charAt(0).toUpperCase();
  newStr2 = str.slice(1);
  _this.value = newStr1 + newStr2;
}
