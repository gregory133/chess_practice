import { useContext, useEffect, useState } from 'react'
import styles from './DatabaseLayout.module.scss'
import { FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { BoardContext, SettingsContext } from '../../../App'
import HightlightableButton from '../../HighlightableButton/HightlightableButton';
import Slider from '@mui/material/Slider';

// const ratings = [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500]
type TimeControls = 'ultraBullet' | 'bullet' | 'blitz' | 'rapid' | 'classical' | 'correspondence'

const formControlLabelSx = {
    "& .MuiFormControlLabel-label": {
        fontWeight: 500,
        fontSize: "1.2rem"
    },
}

const marks = [
  { value: 0, label: '0' },
  { value: 1, label: '1000' },
  { value: 2, label: '1200' },
  { value: 3, label: '1400' },
  { value: 4, label: '1600' },
  { value: 5, label: '1800' },
  { value: 6, label: '2000' },
  { value: 7, label: '2200' },
  { value: 8, label: '2500' },
]

export default function DatabaseLayout() {

    const {database, setDatabase, timeControls, setTimeControls} = useContext(SettingsContext)!

    const [minRatingSliderVal, setMinRatingSliderVal] = useState(5)
    const [maxRatingSliderVal, setMaxRatingSliderVal] = useState(8)


    function onChangeSelectedDatabase(event:any){
        const newVal = event.target.value as 'lichess' | 'masters'
        setDatabase(newVal)
    }

    function onTCSliderChange(_event: Event, newValue: number | number[]){

        newValue = newValue as number[]
        
        setMinRatingSliderVal(newValue[0])
        setMaxRatingSliderVal(newValue[1])

    }

    function toggleTimeControl(timeControl:TimeControls){

        if (!timeControls.includes(timeControl)){
            setTimeControls((prev:any) => [...prev, timeControl])
        }
        else{
            setTimeControls((prev:any) => prev.filter((item:any) => item !== timeControl))
        }
    }

    // useEffect(()=>{
    //     console.log(minRatingSliderVal, maxRatingSliderVal)
    // }, [minRatingSliderVal, maxRatingSliderVal])

    

    return (
        <div className={styles.main}>
            
            <RadioGroup sx={{
                    '& .MuiRadio-root' : {
                        color: 'white'
                    }
                }}   
                value={database}
                onChange={onChangeSelectedDatabase}
            >
                <FormControlLabel sx={formControlLabelSx} value="lichess" control={<Radio />} label="Lichess Database" />
                <FormControlLabel sx={formControlLabelSx} value="masters" control={<Radio />} label="Masters Database" />
                {/* <FormControlLabel  value="player" control={<Radio />} label="Lichess Player" /> */}


            </RadioGroup>

            {
                database == 'lichess'
                
                ? 

                <div>

                    <div className={styles.timeControls}>
                    
                        <HightlightableButton isActivated={timeControls.includes('ultraBullet')} text='💥' 
                        onClick={()=>{toggleTimeControl('ultraBullet')}} hoverText='UltraBullet'/>

                        <HightlightableButton isActivated={timeControls.includes('bullet')} text='🔫' 
                        onClick={()=>{toggleTimeControl('bullet')}} hoverText='Bullet'/>

                        <HightlightableButton isActivated={timeControls.includes('blitz')} text='🔥' 
                        onClick={()=>{toggleTimeControl('blitz')}} hoverText='Blitz'/>

                        <HightlightableButton isActivated={timeControls.includes('rapid')} text='🐇' 
                        onClick={()=>{toggleTimeControl('rapid')}} hoverText='Rapid'/>

                        <HightlightableButton isActivated={timeControls.includes('classical')} text='🐢' 
                        onClick={()=>{toggleTimeControl('classical')}} hoverText='Classical'/>

                        <HightlightableButton isActivated={timeControls.includes('correspondence')} text='📨' 
                        onClick={()=>{toggleTimeControl('correspondence')}} hoverText='Correspondence'/>

                    </div>

                    
                     <Slider
                        value={[minRatingSliderVal, maxRatingSliderVal]}
                        onChange={onTCSliderChange}
                        step={1}
                        min={0}
                        max={8}
                        marks={marks}
                        sx={{
                            '& .MuiSlider-mark': {
                            backgroundColor: 'white',
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            },
                            '& .MuiSlider-markLabel': {
                            color: 'white',
                            },
                        }}
                        />
                    
                </div>
                
                : null
            }
            

        </div>
    )
}
