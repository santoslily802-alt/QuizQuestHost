import QuizQuestion from '../QuizQuestion';

export default function QuizQuestionExample() {
  const options = [
    { id: '1', text: 'Fresco e Cítrico', icon: '🍋' },
    { id: '2', text: 'Amadeirado e Intenso', icon: '🌲' },
    { id: '3', text: 'Floral e Delicado', icon: '🌸' },
    { id: '4', text: 'Oriental e Sensual', icon: '✨' },
  ];
  
  return (
    <div className="p-8">
      <QuizQuestion 
        question="Que tipo de fragrância você prefere?" 
        options={options}
        onAnswer={(id) => console.log('Selected:', id)}
      />
    </div>
  );
}
