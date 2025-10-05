import { useState } from 'react';
import GenerateButton from '../GenerateButton';

export default function GenerateButtonExample() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="p-6 flex justify-center">
      <GenerateButton onClick={handleClick} loading={loading} />
    </div>
  );
}
