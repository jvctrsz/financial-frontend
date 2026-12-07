import { Link } from "react-router-dom";

interface PrerequisiteHintProps {
  message: string;
  to: string;
  linkLabel: string;
}

const PrerequisiteHint = ({ message, to, linkLabel }: PrerequisiteHintProps) => (
  <>
    {message}{" "}
    <Link to={to} className="font-semibold text-primary">
      {linkLabel}
    </Link>
  </>
);

export const NoSubcategoryHint = () => (
  <PrerequisiteHint
    message="Nenhuma subcategoria cadastrada."
    to="/categorias"
    linkLabel="Criar em Categorias"
  />
);

export const NoCardHint = () => (
  <PrerequisiteHint
    message="Nenhum cartão cadastrado."
    to="/cartoes"
    linkLabel="Cadastrar cartão"
  />
);
