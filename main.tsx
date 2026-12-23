import { useSignal } from "@preact/signals";
import { render } from "preact";
import Counter from "./components/Counter.tsx";
import WebglTextureCanvas from "./components/WebglTextureCanvas.tsx";

function Home() {
  const count = useSignal(0);
  return (
    <div class="px-4 py-8 mx-auto fresh-gradient min-h-screen">
      <div class="hidden">
        <Counter count={count} />
      </div>
      <WebglTextureCanvas />
      <div class="max-w-3xl mx-auto flex flex-col items-center justify-center">
        ok, whatever I'll do it that way
      </div>
    </div>
  );
}

render(<Home />, document.getElementById("app")!);
