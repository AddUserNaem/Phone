import React from 'react'
import styles from './Notification.module.css'

const Notification = ({ message, type }) => {
	if (!message) return null
	const className = type === 'error' ? styles.error : styles.success
	return <div className={className}>{message}</div>
}

export default Notification
