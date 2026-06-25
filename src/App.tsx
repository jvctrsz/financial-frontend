import { Input, PasswordInput } from "./components/ui";

const App = () => {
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
};

export default App;
