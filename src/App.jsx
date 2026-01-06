import {useAtom} from "jotai";

import {WelcomeScreen} from "./features/welcome";
import {GameScreen} from "./features/game";

import { isPlayingAtom} from "./store";


function App() {

    const [game, setGame] = useAtom(isPlayingAtom)

    return (
        <>
            {game ? <GameScreen/> : <WelcomeScreen onClick={() => setGame(true)}/>}
        </>
    )
}

export default App
