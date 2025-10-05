import CreativeGallery from '../CreativeGallery';

export default function CreativeGalleryExample() {
  const mockCreatives = [
    { id: '1', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1080&h=1080&fit=crop' },
    { id: '2', imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1080&h=1080&fit=crop' },
    { id: '3', imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1080&h=1080&fit=crop' },
  ];

  const handleDownload = (creative: any) => {
    console.log('Download creative:', creative.id);
  };

  return (
    <div className="p-6">
      <CreativeGallery creatives={mockCreatives} onDownload={handleDownload} />
    </div>
  );
}
