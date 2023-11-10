function incenPlus() {
  var incenBox = $('#incenBox');

  var validity = incenValidity(incenBox);
  if (validity < 1) {
    return;
  }

  var incencutBox = $('#incencutBox');
  var incen_new = $('#incen_new').clone();
  incen_new.removeAttr('id');
  incen_new.find('input[name^=incen_first]').eq(0).val(validity);

  incen_new.insertBefore(incencutBox);

  incenNum();
}

function incenValidity(incenBox) {
  var last = incenBox.find('input[name^=incen_last]').last();
  if (last.length < 1) {
    return 2;
  }
  if (last.val() != '') {
    if (lastchange(last[0])) {
      return parseInt(last.val()) + 1;
    } else {
      0;
    }
  }
  return 0;
}

function lastchange(el) {
  var last = $(el);
  if (last.val() == '') {
    return false;
  }

  var first = $(el).prev();
  if (parseInt(last.val()) <= parseInt(first.val())) {
    openMessageModal('sm', '등수를 확인해주세요.');
    last.val(parseInt(first.val()) + 1);
    return false;
  }
  incenChanged();
  return true;
}

function incenChanged() {
  var box = $('#incenBox .newincebox');
  var checkval = 3;
  box.each((key, el) => {
    var parent = $(el);
    var first = $(el).find('input[name^=incen_first]');
    var last = $(el).find('input[name^=incen_last]');
    if (key > 0) {
      if (checkval >= parseInt(first.val())) {
        first.val(parseInt(checkval) + 1);
      } else if (checkval != parseInt(first.val() - 1)) {
        first.val(parseInt(checkval) + 1);
      }
    }

    if (parseInt(first.val()) >= parseInt(last.val())) {
      last.val(parseInt(first.val()) + 1);
    }

    checkval = parseInt(last.val());
  });
}

function incenNum() {
  var incenBox = $('#incenBox');
  var cnt = incenBox.find('.incenNum');
  for (var i = 0; i < cnt.length; i++) {
    var number = cnt[i];
    var parent = $(number).closest('.newincebox');
    console.log(parent);
    if (parent.length > 0) {
      var btn = parent.find('.btn-danger').parent();

      if (i == cnt.length - 2) {
        btn.css('visibility', 'visible');
      } else {
        btn.css('visibility', 'hidden');
      }
    }
    $(number).text(i + 1);
  }
}

function numdel(number) {
  $(number).closest('.newincebox').remove();
  incenNum();
}
