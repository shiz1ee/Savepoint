import { useAtom, useAtomValue } from "jotai";
import {
    isSocialModelVisibleAtom,
    selectedLinkAtom,
    selectedLinkDescriptionAtom,
} from "../store";

export default function SocialModal() {
    const [isVisible, setIsVisible] = useAtom(isSocialModelVisibleAtom);
    const selectedLink = useAtomValue(selectedLinkAtom);
    const selectedLinkDescription = useAtomValue(selectedLinkDescriptionAtom);

    const close = () => {
        setIsVisible(false);
        document.getElementById("game")?.focus();
    };

    if (!isVisible) return null;

    return (
        <div className="modal">
            <div className="modal-content">
                <h1>Redeem this prize?</h1>
                <span>{selectedLink}</span>
                <p>{selectedLinkDescription}</p>

                <div className="modal-btn-container">
                    <a href={selectedLink} className="modal-btn" target="_blank" rel="noopener noreferrer">
                        Redeem
                    </a>

                    <button className="modal-btn" onClick={close}>
                        Not now
                    </button>
                </div>
            </div>
        </div>
    )
}