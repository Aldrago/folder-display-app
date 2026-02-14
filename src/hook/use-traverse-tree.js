const useTraverseTree = () => {

    const insertNode = (tree, folderId, item, isFolder) => {

        if(tree.id === folderId && tree.isFolder){
            tree.items.unshift({
                id : new Date().getTime(),
                name : item,
                isFolder,
                items : []
            });
            return tree;
        }


        let latestNode = [];
        latestNode = tree.items.map( (obj) => {
            return insertNode(obj, folderId, item, isFolder);
        })

        return {...tree, items : latestNode}
    }

    const deleteNode = (tree, folderId) => {

        let latestNode = [];
        latestNode = tree.items.filter( (obj) => obj.id !== folderId)
        if(tree.items.length !== latestNode.length){
            return {...tree, items : latestNode}
        }
        
        latestNode = tree.items.map( (obj) => deleteNode(obj, folderId))
        return {...tree, items : latestNode}
    }

    const updateNode = (tree, name, folderId) => {
        
        if(tree.id === folderId){
            tree.name = name;
            return tree;
        }

        let latestNode = [];
        latestNode = tree.items.map( (obj) => updateNode(obj, name, folderId));
        return {...tree, items : latestNode}
        
    }

    return { deleteNode, insertNode, updateNode }    
} 

export default useTraverseTree;