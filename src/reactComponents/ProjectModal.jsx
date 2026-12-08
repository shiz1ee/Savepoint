import { useAtom, useAtomValue } from "jotai";
import { chosenProjectDataAtom, isProjectModalVisibleAtom } from "../store";

export default function ProjectModal() {
    const projectData = useAtomValue(chosenProjectDataAtom);
    const [isVisible, setIsVisible] = useAtom(isProjectModalVisibleAtom);

    return (
        isVisible && (
            <div className="modal">
                <div className="modal-content">
                    <h1>{projectData.title}</h1>
                    <div className="modal-btn-container">
                        {projectData.links.map((linkData) => (
                            <a
                                key={linkData.id}
                                className="modal-btn"
                                href={linkData.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {linkData.name}
                            </a>
                        ))}
                        <button
                            className={"modal-btn"}
                            onClick={() => {
                                setIsVisible(false);
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        )
    );
}