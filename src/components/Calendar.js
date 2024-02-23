import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import bootstrap5Plugin from '@fullcalendar/bootstrap5'
import interactionPlugin from '@fullcalendar/interaction'

export const Calendar = ({ initialDate, events, ...props }) => {
	const today = new Date()

	const onClickDate = (info) => {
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
			initialDate={initialDate}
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
