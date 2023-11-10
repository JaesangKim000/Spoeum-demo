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
        if (!mobileloading) {
          mobile();
        }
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
  getBoardMobile(boardnum);
  boardnum += 1;
};
const getBoardMobile = (page) => {
  // httpRequest({
  //   url: './common/notice.php',
  //   method: 'POST',
  //   body: {
  //     action: 'board',
  //     page: page,
  //   },
  //   success: (res) => {
  //     var resJson = JSON.parse(res);
  //     let ctx = '';
  //     document.getElementById('noticecnt').innerText = resJson.totalcnt;
  //     for (var i in resJson.board) {
  //       ctx += renderItems(resJson.board[i]);
  //     }
  //     board.innerHTML += ctx;
  //   },
  //   fail: (err) => {
  //     console.log(err);
  //   },
  // });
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
  var keyword = $('#pm001_input_searchcaddie').val();
  // httpRequest({
  //   url: './common/notice.php',
  //   method: 'POST',
  //   body: {
  //     action: 'board',
  //     page: page,
  //     keyword: keyword,
  //   },
  //   success: (res) => {
  //     var resJson = JSON.parse(res);
  //     let ctx = '';
  //     for (var i in resJson.board) {
  //       ctx += renderItems(resJson.board[i]);
  //     }
  //     const pagination = resJson.pagination;
  //     board.innerHTML = ctx;
  //     var totalcnt = resJson.totalcnt;
  //     ctx = '';
  //     var chkcnt = 0;
  //     var last = parseInt(totalcnt / pagination);
  //     document.getElementById('noticecnt').innerText = '' + resJson.totalcnt;
  //     if (totalcnt % pagination > 0) {
  //       last += 1;
  //     }
  //     if (page - 4 > 0) {
  //       ctx = `<a href="javascript: void(0)">1</a>`;
  //     }
  //     if (page - 4 > 1) {
  //       ctx += `<span>...</span>`;
  //     }
  //     for (var i = page - 3; i <= last; i++) {
  //       chkcnt++;
  //       if (i < 1) {
  //         continue;
  //       } else if (chkcnt > 6) {
  //         break;
  //       }

  //       ctx += `<a href="javascript: void(0)" ${page == i ? 'class="selected"' : ''}>${i}</a>`;
  //     }
  //     if (chkcnt > 6) {
  //       if (last - page >= 3) {
  //         if (last - page > 3) {
  //           ctx += `<span>...</span>`;
  //         }
  //         ctx += `<a href="javascript: void(0)">${last}</a>`;
  //       }
  //     }
  //     boardnumtarget.innerHTML = ctx;
  //   },
  //   fail: (err) => {
  //     console.log(err);
  //   },
  // });
};

const updown = (el) => {
  var img = el.querySelector('img');
  img.classList.toggle('up');
  img.classList.toggle('down');
  el.querySelector('.pboard-subitem').classList.toggle('itemnone');
};

const renderItems = (data) => {
  const login = $('#idcheck').val();
  var updown = '';
  if (login == '') {
    updown = "<a href='./login.html'>상세 내용확인은 로그인이 필요합니다</a>";
  } else {
    updown = data.content;
  }
  return `<div class="pboard-item" onclick="updown(this)">
    <div class="item-left">
        <p class="title">${data.title}</p>
        <p class="subtitle">${data.info}</p>
    </div>
    <div class="item-right">
        <button class="updownbtn" >
            <img class="up" src="static/img/down.png">
        </button>
    </div>
    <div class="pboard-subitem">
        <p>${updown}</p>
    </div>
</div>
`;
};
