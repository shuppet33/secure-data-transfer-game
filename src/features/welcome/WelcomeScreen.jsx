import {ArrowRight} from "../../shared/ui/arrow-right";
import {Typewriter} from "../../shared/ui/typewriter";

import {SBackground, SDialogWindow, SStartingButton} from './WelcomeScreen.styled.js'


export const WelcomeScreen = ({onClick}) => {
    return (
        <SBackground>
            <div className='container'>
                <SDialogWindow>

                    <Typewriter speed={80}>
                        Звезды отражались в её глазах. Раньше, еще месяц назад их не было видно в черте города.
                    </Typewriter>

                    <div className='arrowContainer'>
                        <ArrowRight onClick={() => console.log('click')}/>
                    </div>

                </SDialogWindow>
                <SStartingButton onClick={onClick}> START </SStartingButton>
            </div>
        </SBackground>
    )
}