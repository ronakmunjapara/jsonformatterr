import { Header } from "@/components/Header";
import { JsonEditor } from "@/components/JsonEditor";
import { OutputPanel } from "@/components/OutputPanel";
import { ActionBar } from "@/components/ActionBar";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { useTheme } from "@/hooks/useTheme";
import { useJsonEditor } from "@/hooks/useJsonEditor";

const Index = () => {
  const { dark, toggle } = useTheme();
  const { input, setInput, validation, indent, setIndent, handleFormat, handleMinify, handlePaste } = useJsonEditor();

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header dark={dark} onToggleTheme={toggle} indent={indent} onIndentChange={setIndent} onLoadSample={setInput} />
      <div className="flex-1 min-h-0">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={45} minSize={25}>
            <div className="flex flex-col h-full">
              <JsonEditor value={input} onChange={setInput} onPaste={handlePaste} validation={validation} />
              <ActionBar input={input} parsed={validation.parsed} valid={validation.valid} onFormat={handleFormat} onMinify={handleMinify} />
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={55} minSize={25}>
            <OutputPanel input={input} parsed={validation.parsed} indent={indent} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default Index;
