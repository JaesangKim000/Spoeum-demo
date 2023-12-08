import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import bootstrap5Plugin from '@fullcalendar/bootstrap5'
import interactionPlugin from '@fullcalendar/interaction'

export const Calendar = ({ events, ...props }) => {
	const today = new Date()

	console.log(events)

	const onClickDate = (info) => {
		document
			.getElementById('scheduleCalendar')
			.querySelectorAll('.fc-daygrid-day')
			.forEach((t) => {
				t.style.backgroundColor = 'transparent'
			})
		info.dayEl.style.backgroundColor = '#FFC3C3AA'
	}

	const onClickEvent = (info) => {
		const seq = info.event.extendedProps.seq
		// getContract(seq, 'player')
		info.el.style.borderColor = 'black'
	}

	return (
		<FullCalendar
			id="scheduleCalendar"
			className="fc fc-media-screen fc-direction-ltr fc-theme-bootstrap"
			plugins={[dayGridPlugin, bootstrap5Plugin, interactionPlugin]}
			firstDay={1}
			initialDate={today}
			locale="en"
			initialView="dayGridMonth"
			themeSystem="bootstrap5"
			headerToolbar={{
				start: 'prev',
				center: 'title',
				end: 'next',
			}}
			aspectRatio={5}
			height="auto"
			contentHeight="auto"
			events={events}
			dateClick={onClickDate}
			eventClick={onClickEvent}
		/>
	)
}
