import React from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import bootstrap5Plugin from '@fullcalendar/bootstrap5'
import interactionPlugin from '@fullcalendar/interaction'

export const Calendar = ({ events, ...props }) => {
	const today = new Date()

	// TODO : fetching events
	const dumpEvents = [
		{
			title: '\uc81c17\ud68c DB\uc190\ud574\ubcf4\ud5d8 \ud504\ub85c\ubbf8 \uc624\ud508',
			start: '2022-04-14',
			end: '2022-04-18',
			seq: '221',
			color: '#6495ed',
		},
		{
			title: '\uc81c12\ud68c \ub370\uc0c1\ud2b8\ucf54\ub9ac\uc544 \uba3c\uc2f1\uc6e8\uc5b4 \ub9e4\uce58\ud50c\ub808\uc774',
			start: '2022-05-19',
			end: '2022-05-23',
			seq: '242',
			color: '#6495ed',
		},
		{
			title: '\ucf54\uc624\ub871 \uc81c64\ud68c \ud55c\uad6d\uc624\ud508',
			start: '2022-06-23',
			end: '2022-06-27',
			seq: '257',
			color: '#6495ed',
		},
		{
			title: 'HONORS K \uc194\ub77c\uace0CC \uc624\ud508',
			start: '2022-07-14',
			end: '2022-07-18',
			seq: '261',
			color: '#6495ed',
		},
		{
			title: '\uc6b0\uc131\uc885\ud569\uac74\uc124 \ubd80\uc0b0\uacbd\ub0a8\uc624\ud508',
			start: '2022-08-11',
			end: '2022-08-15',
			seq: '264',
			color: '#6495ed',
		},
		{
			title: '\ubc14\ub514\ud504\ub79c\ub4dc \ud32c\ud140\ub85c\ubcf4 \uad70\uc0b0CC \uc624\ud508',
			start: '2022-08-25',
			end: '2022-08-29',
			seq: '265',
			color: '#6495ed',
		},
		{
			title: 'LX \ucc54\ud53c\uc5b8\uc2ed',
			start: '2022-09-01',
			end: '2022-09-05',
			seq: '266',
			color: '#6495ed',
		},
		{
			title: '\uc81c18\ud68c DB\uc190\ud574\ubcf4\ud5d8 \ud504\ub85c\ubbf8 \uc624\ud508',
			start: '2023-04-13',
			end: '2023-04-17',
			seq: '281',
			color: '#6495ed',
		},
		{
			title: '\uace8\ud504\uc874 \uc624\ud508 in \uc81c\uc8fc',
			start: '2023-04-20',
			end: '2023-04-24',
			seq: '282',
			color: '#6495ed',
		},
		{
			title: '\ucf54\ub9ac\uc544 \ucc54\ud53c\uc5b8\uc2ed',
			start: '2023-04-27',
			end: '2023-05-01',
			seq: '283',
			color: '#6495ed',
		},
		{
			title: '\ubc31\uc1a1\ud640\ub529\uc2a4-\uc544\uc2dc\uc544\ub4dcCC \ubd80\uc0b0\uc624\ud508',
			start: '2023-10-26',
			end: '2023-10-30',
			seq: '294',
			color: '#6495ed',
		},
	]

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
			events={dumpEvents}
			dateClick={onClickDate}
			eventClick={onClickEvent}
		/>
	)
}
