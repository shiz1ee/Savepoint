import { useAtom, useAtomValue } from "jotai";
import { emailAtom, isEmailModalVisibleAtom } from "../store";
import { useState } from "react";

export default function EmailModal() {
    const [isVisible, setIsVisible] = useAtom(isEmailModalVisibleAtom);
    const email = useAtomValue(emailAtom);
    const [onCopyMessage, setOnCopyMessage] = useState("");

    const close = () => {
        setOnCopyMessage("");
        setIsVisible(false);
        document.getElementById("game")?.focus();
    };

    const copyEmail = async () => {
        try {
            await Navigator.clipboard.writeText(email);
            setOnCopyMessage("Email copied to clipboard!");
        } catch {
            setOnCopyMessage(
                "Couldn't copy automatically. Please copy the email manually."
            );
        }
    };

    if (!isVisible) return null;

    return (
        <div className="modal">
            <div className="modal-content">
                <h1>Copy my email to your clipboard?</h1>
                <span style={{ userSelect: "text" }}>{email}</span>
                <p role="status">{onCopyMessage}</p>

                <div className="modal-btn-container">
                    <button className="modal-btn" onClick={copyEmail}>
                        Copy
                    </button>
                    <button className="modal-btn" onClick={close}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}