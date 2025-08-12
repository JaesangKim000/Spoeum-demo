import React from 'react'
import styles from './NotificationListView.module.scss'
import { useEffect, useState } from 'react'
import axios from 'axios'
import NotificationItem from '../../components/NotificationItem/NotificationItem'

const NotificationListView = () => {
	const [notifications, setNotifications] = useState(null)
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	useEffect(() => {
		const fetchNotification = async () => {
			const response = await axios.get(`${API_ENDPOINT}/notifications`, {
				headers: {
					Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
				},
			})
			console.log('response:', response.data)
			setNotifications(response.data.notifications)
		}
		fetchNotification()
	}, [])

	// disabled 상태인 알림들을 뒤로 정렬하는 함수
	const sortNotifications = (notifications) => {
		if (!notifications) return []

		return [...notifications].sort((a, b) => {
			// disabled 상태인 알림을 뒤로 정렬
			if (a.disabled && !b.disabled) return 1
			if (!a.disabled && b.disabled) return -1

			// disabled 상태가 같다면 생성일 기준으로 정렬 (최신순)
			return new Date(b.created_at) - new Date(a.created_at)
		})
	}

	// 정렬된 알림 목록
	const sortedNotifications = sortNotifications(notifications)

	// disabled 상태가 변경된 알림을 처리하는 함수
	const handleDisabledChange = (notificationId, isDisabled) => {
		setNotifications((prevNotifications) => {
			if (!prevNotifications) return prevNotifications

			return prevNotifications.map((notification) => {
				if (notification.id === notificationId) {
					return { ...notification, disabled: isDisabled }
				}
				return notification
			})
		})
	}

	return (
		<div className={styles.notificationListViewContainer}>
			<div className={styles.notificationListViewHeader}>
				<span className={styles.mainTitle}>알림</span>
				<span className={styles.subTitle}>알림을 확인하세요.</span>
			</div>
			<div className={styles.notificationListContainer}>
				{sortedNotifications?.map((notification) => (
					<NotificationItem
						key={notification.id}
						data={notification}
						onDisabledChange={handleDisabledChange}
					/>
				))}
			</div>
		</div>
	)
}

export default NotificationListView
