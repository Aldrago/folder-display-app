import { useRef } from "react";
import { useOnClickOutside } from "../hook/use-on-click-outside";

const CustomContextMenu = (props) => {

    const styles = {
        menu : {
            display : 'flex',
            flexDirection: 'column',
            width : 200,
            position : 'absolute'
        }
    }

    const menuRef = useRef(null)
    useOnClickOutside(menuRef, props.cancelConstextMenu)

    return (

        <div ref={menuRef} style={{...styles.menu , top : `${props.y}px`, left : `${props.x}px`}}>
                        {props.isFolder && <button onClick={(event) => props.addFolderHandler(event, true)}>Add 📁</button>}
                        {props.isFolder && <button onClick={(event) => props.addFolderHandler(event, false)}>Add 📄</button>}
                        <button onClick={props.handleClickUpdate}>Rename 📁</button>
                        {props.id !== "1" && <button onClick={props.handleDelete} >❌</button>}            
        </div>
    )
}

export default CustomContextMenu;