export const MessageModal = ({ isModalVisible, content, ...props }) => {
	return (
		<div
			className={`modal ${isModalVisible ? 'show' : 'fade'} messageModal`}
			id="messageModal"
			data-bs-backdrop="static"
			tabIndex="-1"
			aria-labelledby="messageModalLabel"
			aria-hidden="true">
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-body">{content}</div>
					<div className="modal-footer py-1">
						<button
							type="button"
							className="btn btn-warning btn-sm"
							data-bs-dismiss="modal">
							확인
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}
