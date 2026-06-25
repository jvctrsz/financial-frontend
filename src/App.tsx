import { Input, PasswordInput } from "./components/ui";

const App = () => {
  return (
    <div className="p-2">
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
    </div>
  );
};

export default App;
