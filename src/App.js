import { useState } from 'react';
import './App.css';
import Folder from './components/folder';
import folderData from './data/folderData.json'
import useTraverseTree from './hook/use-traverse-tree';

function App() {

  const [explorerData, setExplorerData] = useState(folderData.explorer);

  const {deleteNode, insertNode, updateNode } = useTraverseTree();

  const handleInsertData = (folderId, item, isFolder) => {
    let finalNode = insertNode(explorerData, folderId, item, isFolder);
    setExplorerData(finalNode);
  }

  const handleDataDelete = (folderId) => {
    let finalNode = deleteNode(explorerData, folderId);
    setExplorerData(finalNode);
  }

  const handleUpdateNode = (name, folderId) => {
    let finalNode = updateNode(explorerData, name, folderId);
    setExplorerData(finalNode);
  }

  return (
    <div className="App">
      <Folder handleDataDelete={handleDataDelete} handleInsertData={handleInsertData} handleUpdateNode={handleUpdateNode} explorer={explorerData} />
    </div>
  );
}

export default App;
