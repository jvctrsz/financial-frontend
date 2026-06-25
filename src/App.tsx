import { useState } from "react";
import { Input, PasswordInput } from "./components/ui";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Input
        name="teste"
        label="Teste"
        value="teste"
        onChange={() => {}}
        error="true"
      />
      <PasswordInput
        name="teste"
        label="Teste"
        value="teste"
        onChange={() => {}}
        error="true"
      />
    </>
  );
}

export default App;
