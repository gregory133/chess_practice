import React,{ useState } from 'react'
import { HIGHTLIGHTED_COLOR, HOVERED_COLOR, UNHIGHLIGHTED_COLOR } from '../../classes/Constants';
import styles from './HightlightableButton.module.scss'

interface Props{
    isActivated:boolean,
    text:string,
    onClick: ()=>void,
    hoverText: string
}

export default function HightlightableButton(props:Props) {

    const [isButtonHovered, setIsButtonHovered] = useState(false)
    
    return (
        <div title={props.hoverText} className={styles.button} onMouseEnter={()=>setIsButtonHovered(true)} 
        onMouseLeave={()=>setIsButtonHovered(false)} onClick={props.onClick} style={{
            backgroundColor: props.isActivated 
                ? HIGHTLIGHTED_COLOR 
                : isButtonHovered 
                    ? HOVERED_COLOR 
                    : UNHIGHLIGHTED_COLOR
        }}>

            {props.text}
        </div>
    )
}
