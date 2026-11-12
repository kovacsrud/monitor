

function Modal({ title, body, commitFunction, closeFunction }) {
    return (
        <div className="modal" id="modal" popover="auto">
            <div className="modal-box">
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="py-4">{body}</p>
                <div className="modal-action">
                    <button onClick={commitFunction} popoverTarget="modal" popoverTargetAction="hide">Igen</button>
                    <button onClick={closeFunction} popoverTarget="modal" popoverTargetAction="hide">Mégse</button>
                </div>
            </div>
        </div>
    )
}

export default Modal