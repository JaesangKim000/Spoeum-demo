// fullcalendar
let fullcalendarVal;
document.addEventListener('DOMContentLoaded', function () {
  var calendarEl = document.getElementById('scheduleCalendar');
  if (calendarEl) {
    fullcalendarVal = new FullCalendar.Calendar(calendarEl, {
      locale: 'en',
      initialView: 'dayGridMonth',
      themeSystem: 'bootstrap',
      headerToolbar: {
        start: 'prev',
        center: 'title',
        end: 'next',
      },
      aspectRatio: 5,
      height: 'auto',
      contentHeight: 'auto',
      dateClick: (info) => {
        document
          .getElementById('scheduleCalendar')
          .querySelectorAll('.fc-daygrid-day')
          .forEach((t) => {
            t.style.backgroundColor = 'transparent';
          });
        info.dayEl.style.backgroundColor = '#FFC3C3AA';
      },
    });

    fullcalendarVal.render();
  }
});
