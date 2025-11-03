import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="p-8 max-w-2xl">
      <ProgressBar current={3} total={8} />
    </div>
  );
}
