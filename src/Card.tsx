interface CardProps {
  titulo: string;
  descricao: string;
  data?: string;
}

const Card = ({ titulo, descricao, data }: CardProps) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 m-4">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">{titulo}</h2>
      <p className="text-gray-700 mb-4">{descricao}</p>
      {data && <small className="text-gray-500">Data: {data}</small>}
    </div>
  );
};

export default Card;
