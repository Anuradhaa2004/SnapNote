import {usestate} from 'react';

export default function Alert(props) {
    return (
        props.alert && (
            <div className="alert theme-warning" role="alert">
                <strong>{props.alert.type}</strong>: {props.alert.msg}    
            </div>
        )
    )
}