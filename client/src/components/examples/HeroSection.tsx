import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return <HeroSection onStartQuiz={() => console.log('Quiz started')} />;
}
