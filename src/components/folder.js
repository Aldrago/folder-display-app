import React, { useState } from "react";
import CustomContextMenu from "./CustomContextMenu";

const styles = {
    subfolder : {
        paddingLeft : 25
    },
    folder : {
        width : 450,
        justifyContent : 'space-between',
        display : 'flex',
        background : '#C5C5C5',
        marginTop : 6,
        padding : 3,
        cursor : 'pointer'
    },
    input : {
        width : 300,
        paddingLeft : 25,
        marginTop : 6,
    }
}

const Folder = (props) => {

    const initialContextMenu = {
        show : false,
        x : 0,
        y : 0
    }

    const data = props.explorer;
    const [expand, setExpand] = useState(false);
    const [showInput, setShowInput] = useState({visible : false, isFolder : null});
    const [showUpdateInput, setShowUpdateInput] = useState(false);
    const [contextMenu, setContextMenu] = useState(initialContextMenu);

    const addFolderHandler = (event, isFolder) => {
        event.stopPropagation();
        cancelConstextMenu();
        setShowInput({visible : true, isFolder});
        setExpand(true);
    }

    const onAddFolder = (event) => {
        if(event.keyCode === 13 && event.target.value) {
            props.handleInsertData(data.id, event.target.value, showInput.isFolder);
            setShowInput(false);
        }
    }

    const handleDelete = (event) => {
        event.stopPropagation();
        cancelConstextMenu();
        props.handleDataDelete(data.id);
    }

    const handleClickUpdate = (event) => {
        event.stopPropagation();
        cancelConstextMenu();
        setShowUpdateInput(true)
    }

    const handleUpdate = (event) => {
        if(event.keyCode === 13 && event.target.value){
            props.handleUpdateNode(event.target.value, data.id);
            setShowUpdateInput(false);
        }
    }

    const handleContextMenu = (event) => {
        event.preventDefault();
        const { pageX, pageY } = event;
        setContextMenu({ show : true, x : pageX, y : pageY })
    }

    const cancelConstextMenu = () => {
        setContextMenu(initialContextMenu)
    }
    
    if(data.isFolder)
    {
        return (
            <div>
                {contextMenu.show && <CustomContextMenu
                            x = {contextMenu.x}
                            y = {contextMenu.y}
                            addFolderHandler={addFolderHandler} 
                            handleClickUpdate={handleClickUpdate} 
                            handleDelete={handleDelete}
                            cancelConstextMenu={cancelConstextMenu}
                            id={data.id} 
                            isFolder={true}/>}
                <div onContextMenu={handleContextMenu} style={styles.folder} onClick={ () => setExpand(!expand)}>
                    {!showUpdateInput && <span>📁 {data.name}</span>}
                    {showUpdateInput && <span>📁 <input type="text" autoFocus onBlur={ () => setShowUpdateInput(false)} onKeyDown={handleUpdate}/> </span>}
                </div>

                {showInput.visible &&
                <div style={styles.input}>
                    <input type="text" autoFocus onBlur={ () => setShowInput(false)} onKeyDown={onAddFolder} />
                    
                </div>}  

            
                {expand &&
                <div style={styles.subfolder}>
                    {data.items.map((exp) => {
                        return (<span key={exp.id}> <Folder handleDataDelete={props.handleDataDelete} handleInsertData={props.handleInsertData} handleUpdateNode = {props.handleUpdateNode} explorer={exp} /> </span>)
                    })}
                </div>}  

            </div>
        )
    } else {
        return (
            
            <div onContextMenu={handleContextMenu} style={styles.folder}>
                {contextMenu.show && <CustomContextMenu
                            x = {contextMenu.x}
                            y = {contextMenu.y}
                            addFolderHandler={addFolderHandler} 
                            handleClickUpdate={handleClickUpdate} 
                            handleDelete={handleDelete}
                            cancelConstextMenu={cancelConstextMenu}
                            id={data.id} 
                            isFolder={false}/>}
                {!showUpdateInput && <span>📄 {data.name}</span>}
                {showUpdateInput && <span>📄 <input type="text" autoFocus onBlur={ () => setShowUpdateInput(false)} onKeyDown={handleUpdate}/> </span>}                
            </div>
        )
    }
}

export default Folder;