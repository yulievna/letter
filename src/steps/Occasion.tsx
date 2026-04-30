import {useCardStore} from "../store/cardStore.ts";
import '../styles/occasion.scss'
import type {OccasionId} from "../colors/colors.ts";

const occasions: {id: OccasionId, label: string}[] = [
    { id: 'justso', label: 'просто так'},
    { id: 'congratulate', label: 'поздравление'},
    { id: 'support', label: 'поддержка'},
    { id: 'love', label: 'любовь'},
    { id: 'thanks', label: 'благодарность'},
    { id: 'sorry', label: 'извинение'},
]

const Occasion = () => {

    const activeOccasion = useCardStore(s => s.occasion)
    const setOccasion = useCardStore(s => s.setOccasion)

    return (
        <div>
            <ul className="occasions">
                {occasions.map(({id, label}) => {
                    const active = activeOccasion === id;
                    return (
                        <li
                            key={id}
                            className={`occasion ${active ? "active" : ""}`}
                            onClick={() => setOccasion(id)}
                        >
                            <span>{label}</span>
                        </li>
                    )
                })}
            </ul>

        </div>
    );
};

export default Occasion;