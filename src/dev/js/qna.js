let boardnum = 1;
const board = document.getElementById('pboard');
const boardnumtarget = document.getElementById('pboardcount');
let mobileloading = false;

document.addEventListener('DOMContentLoaded', (e) => {
  const width = window.innerWidth;
  if (width < 767) {
    mobile();

    window.addEventListener('scroll', (e) => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        mobile();
      }
    });
  } else {
    pc();
  }
});

/*
 * mobile
 */
const mobile = () => {
  mobileloading = true;
  // document.getElementsByClassName("spinner-mob")[0].style.display = "block";
  getBoardMobile(boardnum);
  boardnum += 1;
};
const getBoardMobile = (page) => {
  httpRequest({
    url: './common/qna.php',
    method: 'POST',
    body: {
      action: 'board',
      page: page,
    },
    success: (res) => {
      var resJson = JSON.parse(res);
      let ctx = '';
      // document.getElementById("qnacnt").innerText = resJson.totalcnt;
      for (var i in resJson.board) {
        ctx += renderItems(resJson.board[i]);
      }
      if (!ctx) {
        ctx = `<div class="text-center"> 문의 내역이 없습니다</div>`;
      }
      board.innerHTML += ctx;
      // document.getElementsByClassName("spinner-mob")[0].style.display = "none";
    },
    fail: (err) => {
      console.log(err);
    },
  });
};

/*
 * PC
 */
document.addEventListener('click', (e) => {
  // 게시판 숫자 클릭
  if (e.target.tagName == 'A' && e.target.parentNode.id == 'pboardcount' && !e.target.classList.contains('selected')) {
    clickBoardnum(e.target);
  }
});

const clickBoardnum = (el) => {
  var page = el.innerText;
  getBoardPc(page);
};
const pc = () => {
  getBoardPc(1);
};

const getBoardPc = (page) => {
  httpRequest({
    url: './common/qna.php',
    method: 'POST',
    body: {
      action: 'board',
      page: page,
    },
    success: (res) => {
      var resJson = JSON.parse(res);
      console.log(res);
      let ctx = '';
      for (var i in resJson.board) {
        ctx += renderItems(resJson.board[i]);
      }
      if (!ctx) {
        ctx = `<div class="text-center"> 문의 내역이 없습니다</div>`;
      }
      const pagination = resJson.pagination;
      board.innerHTML = ctx;
      var totalcnt = resJson.totalcnt;
      ctx = '';
      var chkcnt = 0;
      var last = parseInt(totalcnt / pagination);
      // document.getElementById("qnacnt").innerText = "" + resJson.totalcnt;
      if (totalcnt % pagination > 0) {
        last += 1;
      }
      if (page - 4 > 0) {
        ctx = `<a href="javascript: void(0)">1</a>`;
      }
      if (page - 4 > 1) {
        ctx += `<span>...</span>`;
      }
      for (var i = page - 3; i <= last; i++) {
        chkcnt++;
        if (i < 1) {
          continue;
        } else if (chkcnt > 6) {
          break;
        }

        ctx += `<a href="javascript: void(0)" ${page == i ? 'class="selected"' : ''}>${i}</a>`;
      }
      if (chkcnt > 6) {
        if (last - page >= 3) {
          if (last - page > 3) {
            ctx += `<span>...</span>`;
          }
          ctx += `<a href="javascript: void(0)">${last}</a>`;
        }
      }
      boardnumtarget.innerHTML = ctx;
    },
    fail: (err) => {
      console.log(err);
    },
  });
};

const updown = (el) => {
  var img = el.querySelector('img');
  img.classList.toggle('up');
  img.classList.toggle('down');
  el.querySelector('.pboard-subitem').classList.toggle('itemnone');
};

const renderItems = (data) => {
  let status = '';
  switch (data.status) {
    case '0':
      status = '접수 완료';
      break;
    case '1':
      status = '답변 완료';
      break;
    default:
      status = data.status;
  }
  return `<div class="pboard-item" onclick="updown(this)">
    <div class="item-left">
        <div class="d-flex align-items-center">
        <p class="title">${data.title}</p>
         <!--${data.btn}-->
        </div>

        <p class="subtitle">${data.info}</p>
        <p  class="subtitle" style="font-weight: bold">${status}</p>
    </div>
    <div class="item-right">
        <button class="updownbtn" >
            <img class="up" src="static/img/down.png">
        </button>
    </div>
    <div class="pboard-subitem">
        <p>${data.content}</p>
    </div>
</div>
`;
};
