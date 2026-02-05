import "teddy-editor/dist/style.css";
import { TeddyEditor } from "teddy-editor";

function App() {
  return (
    <div className="p-6">
      <TeddyEditor
        content="<p>Initial content</p>"
        onChange={(content) => console.log("Content changed:", content)}
        onBlur={(editor) =>
          console.log("Editor lost focus:", editor.getContent())
        }
        onFocus={(editor) => console.log("Editor focused")}
        onReady={(editor) => console.log("Editor ready")}
        config={{
          showTextFormat: true,
          showInlineFormat: false,
          showAlignment: true,
          showList: true,
          showInsert: true,
          showCodeView: true,
        }}
      />
    </div>
  );
}

export default App;
