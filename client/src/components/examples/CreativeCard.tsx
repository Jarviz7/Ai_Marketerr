import CreativeCard from '../CreativeCard';

export default function CreativeCardExample() {
  const handleDownload = () => {
    console.log('Download triggered');
  };

  return (
    <div className="p-6">
      <div className="max-w-sm">
        <CreativeCard
          imageUrl="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1080&h=1080&fit=crop"
          index={0}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
}
