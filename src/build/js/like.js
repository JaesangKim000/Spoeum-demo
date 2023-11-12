function toggleLike(seq, id) {
  event.preventDefault();
  event.stopPropagation();

  // stopPropagation();
  let _data = {
    id: id,
  };

  fetch('./common/action/toggleLike.php', { method: 'post', body: JSON.stringify(_data) }).then((response) => {
    response.text().then((restext) => {
      console.log(restext);
      var src = $('#thumb-' + seq).attr('src');
      if (src == 'static/img/pro-main-001-like-01.png') {
        $('#thumb-' + seq).attr('src', 'static/img/pro-main-001-like-02.png');
      } else {
        $('#thumb-' + seq).attr('src', 'static/img/pro-main-001-like-01.png');
      }
      // location.href = form.action;
    });
  });
}
