import './App.scss'
import {occasionGradients} from "./colors/colors.ts";
import {useCardStore} from "./store/cardStore.ts";
import './App.scss'
import Occasion from "./steps/Occasion.tsx";
import Sheet from "./components/Sheet.tsx";
import Title from "./components/shared/Title.tsx";

function App() {

    const occasion = useCardStore(s => s.occasion);

  return (
    <div
        className='main'
        style={{ background: occasionGradients[occasion] }}
    >
        <div className="main__content">
            <Sheet/>

            <div className="main__steps">
                <Title text='Выбери'/>
                <Occasion/>
            </div>
        </div>
    </div>
  )
}

export default App
